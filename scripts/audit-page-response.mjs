import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const pagesRoot = path.join(root, "src/pages");
const astroConfig = await readFile(path.join(root, "astro.config.mjs"), "utf8");
const homepage = await readFile(path.join(pagesRoot, "index.astro"), "utf8");
const legacyRoute = await readFile(path.join(pagesRoot, "[...legacy].ts"), "utf8");
const statusApi = await readFile(path.join(pagesRoot, "api/system.json.ts"), "utf8");

assert.match(astroConfig, /output:\s*["']server["']/,
  "Keep server output because the system API endpoint is dynamic.");
assert.match(homepage, /export const prerender\s*=\s*true/,
  "The public homepage must be prerendered.");
assert.match(legacyRoute, /export const prerender\s*=\s*true/,
  "Legacy public documents and assets must be prerendered.");
assert.match(legacyRoute, /getStaticPaths/,
  "The catch-all legacy endpoint must enumerate its static routes.");

const expectedLegacyPaths = [
  "about.html", "projects.html", "experience.html", "missions.html",
  "socialmedia.html", "contact.html", "join.html", "403.html",
  "404.html", "418.html", "429.html", "style.css", "script.js",
];
for (const route of expectedLegacyPaths) {
  assert.match(legacyRoute, new RegExp(`["']${route.replace(".", "\\.")}["']`),
    `Missing prerendered legacy route: ${route}`);
}

async function collectFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...await collectFiles(fullPath));
    else if (/\.(astro|ts|tsx|js)$/.test(entry.name)) files.push(fullPath);
  }
  return files;
}

const pageFiles = await collectFiles(pagesRoot);
const dynamicRoutes = [];
for (const file of pageFiles) {
  const source = await readFile(file, "utf8");
  if (/export const prerender\s*=\s*false/.test(source)) {
    dynamicRoutes.push(path.relative(root, file).split(path.sep).join("/"));
  }
}

assert.deepEqual(dynamicRoutes, ["src/pages/api/system.json.ts"],
  "Only the generated system-status API should require per-request SSR.");
assert.match(statusApi, /Access-Control-Allow-Origin.*\*/,
  "The public status endpoint must allow the separate companion site to read it.");

const nextPage = await readFile(path.join(root, "HyperGaruda-Next/app/page.tsx"), "utf8");
const nextStatus = await readFile(
  path.join(root, "HyperGaruda-Next/app/components/AstroCoreStatus.tsx"),
  "utf8",
);
const nextProxy = await readFile(path.join(root, "HyperGaruda-Next/proxy.ts"), "utf8");

assert.doesNotMatch(nextPage, /force-dynamic|async function Home|await getSystemStatus/,
  "The Next.js link hub must not force dynamic rendering or wait for the Astro status API.");
assert.match(nextPage, /AstroCoreStatus/,
  "The link hub must use the deferred Astro status component.");
assert.match(nextStatus, /useEffect/,
  "The Astro status check must run after the initial page render.");
assert.match(nextStatus, /cache:\s*"no-store"/,
  "The live status request must remain fresh and must not be cached.");
assert.ok(nextProxy.includes("(?!$|_next/static"),
  "The public homepage must bypass the Netlify Edge rate-limit proxy.");

console.log("Page response audit passed: Astro public routes and the Next.js homepage are prerenderable; only the Astro system API remains dynamic.");
