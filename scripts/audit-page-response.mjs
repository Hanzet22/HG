import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const pagesRoot = path.join(root, "src/pages");
const astroConfig = await readFile(path.join(root, "astro.config.mjs"), "utf8");
const homepage = await readFile(path.join(pagesRoot, "index.ts"), "utf8");
const legacyRoute = await readFile(path.join(pagesRoot, "[...legacy].ts"), "utf8");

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
    else if (/\\.(astro|ts|tsx|js)$/.test(entry.name)) files.push(fullPath);
  }
  return files;
}

const pageFiles = await collectFiles(pagesRoot);
const dynamicRoutes = [];
for (const file of pageFiles) {
  const source = await readFile(file, "utf8");
  if (/export const prerender\\s*=\\s*false/.test(source)) {
    dynamicRoutes.push(path.relative(root, file).split(path.sep).join("/"));
  }
}

assert.deepEqual(dynamicRoutes, ["src/pages/api/system.json.ts"],
  "Only the generated system-status API should require per-request SSR.");

console.log("Page response audit passed: public portfolio pages are prerendered; only /api/system.json remains dynamic.");
