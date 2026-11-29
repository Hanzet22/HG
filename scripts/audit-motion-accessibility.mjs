import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const astroCss = readFileSync("Style.css", "utf8");
const astroJs = readFileSync("Script.js", "utf8");
const nextCss = readFileSync("HyperGaruda-Next/app/globals.css", "utf8");
const nextToggle = readFileSync("HyperGaruda-Next/app/components/AnimationModeToggle.tsx", "utf8");

function extractReducedMotionBlocks(source) {
  const blocks = [];
  const marker = "@media (prefers-reduced-motion: reduce)";
  let cursor = 0;

  while (true) {
    const mediaIndex = source.indexOf(marker, cursor);
    if (mediaIndex < 0) break;
    const open = source.indexOf("{", mediaIndex);
    if (open < 0) break;

    let depth = 0;
    for (let index = open; index < source.length; index += 1) {
      if (source[index] === "{") depth += 1;
      if (source[index] === "}") depth -= 1;
      if (depth === 0) {
        blocks.push(source.slice(open + 1, index));
        cursor = index + 1;
        break;
      }
    }
  }

  return blocks;
}

const astroReducedMotion = extractReducedMotionBlocks(astroCss).join("\n");
assert.ok(astroReducedMotion.length > 0, "Astro stylesheet must define reduced-motion overrides");

for (const selector of [
  ".projects-page",
  ".experience-page",
  ".missions-page",
  ".social-page",
  ".contact-page",
  ".error-panel",
  ".hg-cvd-dialog[open]",
]) {
  const escaped = selector.replaceAll(".", "\\.").replaceAll("[", "\\[").replaceAll("]", "\\]");
  const rule = new RegExp(escaped + "\\s*\\{[^}]*animation:\\s*none", "s");
  assert.match(astroReducedMotion, rule, selector + " entrance animation must be disabled for reduced motion");
}

assert.match(
  astroJs,
  /matchMedia\(\s*["']\(prefers-reduced-motion:\s*reduce\)["']\s*\)/,
  "Astro runtime must read the system reduced-motion preference"
);
assert.match(
  astroJs,
  /reducedMotionQuery\.addEventListener\(["']change["'],\s*applyPreference\)/,
  "Astro runtime must respond when the system motion preference changes"
);
assert.match(
  astroJs,
  /reducedMotionQuery\.addListener\(applyPreference\)/,
  "Astro runtime must retain a legacy MediaQueryList listener fallback"
);
assert.match(
  astroJs,
  /HG\.gsap\.globalTimeline[\s\S]*?\.forEach\(animation\s*=>\s*animation\.kill\(\)\)/,
  "Astro runtime must stop in-flight GSAP animations when reduced motion is enabled"
);

const nextReducedMotion = extractReducedMotionBlocks(nextCss).join("\n");
assert.match(
  nextReducedMotion,
  /animation:\s*none\s*!important/,
  "Next.js reduced-motion mode must disable CSS animations"
);
assert.match(
  nextReducedMotion,
  /transition-duration:\s*0\.01ms\s*!important/,
  "Next.js reduced-motion mode must minimize transitions"
);
assert.match(
  nextReducedMotion,
  /scroll-behavior:\s*auto\s*!important/,
  "Next.js reduced-motion mode must disable smooth scrolling"
);

assert.match(
  nextToggle,
  /localStorage\.getItem\(STORAGE_KEY\)\s*===\s*["']on["']/,
  "Advanced motion must remain off unless the user explicitly enabled it"
);
assert.match(
  nextToggle,
  /function getServerSnapshot\(\)\s*\{\s*return false;\s*\}/,
  "Advanced motion must default off during server rendering"
);
assert.match(
  nextCss,
  /html\[data-advanced-motion=["']on["']\]/,
  "Advanced motion effects must be scoped to the user-enabled mode"
);

console.log("Motion accessibility source audit passed: Astro live reduced-motion handling, page/dialog animation overrides, Next.js reduced-motion override, and opt-in advanced effects.");
