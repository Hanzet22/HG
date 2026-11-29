# Page Response Performance — 2026-11-29

## Scope

This work targets navigation response latency for the Astro portfolio served by the Netlify site `hypergaruda`. It does not deploy or change the published site.

## Architecture finding

The Astro application uses:

- `output: "server"`
- `@astrojs/netlify` adapter
- Static legacy HTML/CSS/JS documents imported as raw strings in `src/lib/legacy-assets.ts`
- A dynamic `/api/system.json` endpoint with a generated timestamp and `Cache-Control: no-store`

Before this change, both the homepage and the legacy catch-all endpoint explicitly used `prerender = false`. That caused content-only portfolio pages and shared assets to execute through the SSR runtime for every uncached request.

## Implemented response-path change

The public pages are now generated at build time:

- `/` is prerendered by `src/pages/index.astro`, which emits the existing `Index.html` source as static HTML.
- `/[...legacy]` uses `getStaticPaths()` to emit the known HTML documents, CSS, and JavaScript.
- `/api/system.json` remains dynamic and uncached because it intentionally reports a fresh timestamp.
- Astro remains in server output mode because the system API endpoint still needs runtime execution.
- The Netlify adapter remains installed; this preserves platform integration while static pages are delivered as static CDN objects.

Expected effect: normal portfolio navigation no longer needs a serverless SSR invocation. Static assets can be served directly by the Netlify CDN. This is an architectural improvement, not yet a measured speedup; the next successful CI build must validate the generated routes.

## Guardrail

Run:

```bash
npm run check:response
```

The audit ensures that:

1. The homepage is prerendered.
2. The legacy catch-all route enumerates the expected HTML/CSS/JS paths.
3. Only `src/pages/api/system.json.ts` remains explicitly dynamic.
4. Astro stays in server mode for that one dynamic endpoint.

GitHub Actions now runs this check before the production build. The workflow does not deploy.

## Netlify observability snapshot

A six-hour query returned only three cache-status observations, all marked `miss`. The response-duration series had only two populated hourly buckets, with reported median values around 1.16–1.18 seconds. This sample is far too small to establish a reliable baseline, and Netlify edge response duration is not identical to browser navigation TTFB.

Do not treat those values as a representative performance score. After a future approved deployment, collect a larger sample and compare:

- Browser navigation TTFB (field and repeatable lab runs)
- Netlify edge response duration and cache status
- FCP and LCP on mobile and desktop
- First-visit versus repeat-visit results

## Next.js companion response-path finding

A separate 24-hour Netlify observability query for `hypergaruda-next` reported 15 homepage requests, with p50 around 2.96 s, p75 around 5.50 s, p90 around 5.95 s, and p99 around 7.76 s. All 15 requests invoked both a serverless function and an edge function. This is still a small sample and measures Netlify edge response duration, not browser TTFB.

The source inspection found that `HyperGaruda-Next/app/page.tsx` forced dynamic rendering and awaited a `cache: "no-store"` request to the Astro `/api/system.json` endpoint before returning the page. This cross-site status check was on the critical path.

Implemented in the repository:

- Removed the homepage's `force-dynamic` setting and server-side status fetch.
- Added `AstroCoreStatus.tsx`, which checks the live Astro status in a client-side effect after the initial page render.
- Kept the status request uncached so its timestamp remains fresh; the request no longer blocks the page's initial HTML.
- Excluded the public homepage from the Next proxy matcher so its edge rate-limit function does not run for `/`.
- Extended `check:response` to guard both Astro and Next response paths.

Expected effect: Next's link hub can be statically rendered and delivered from the CDN, with Astro status loaded afterward. The homepage also avoids the edge proxy. The actual improvement remains unmeasured until an approved deploy and repeatable browser tests.

## Updated Netlify observation (24-hour window)

| Site / URL | Requests | Function invocations | Edge function invocations | p50 response duration |
|---|---:|---:|---:|---:|
| Astro `/` | 2 | 2 | 0 | 1.35 s |
| Astro `/api/system.json` | 16 | 16 | 0 | 1.04 s |
| Next `/` | 15 | 15 | 15 | 2.96 s |

The Astro homepage's 2-request sample and Next homepage's 15-request sample are not statistically robust. The API endpoint's p50/p75/p90 were approximately 1.04/1.19/1.25 seconds. Treat these as diagnostic observations, not performance guarantees.

## Measurement targets

Use web.dev's TTFB guidance as a rough diagnostic target: aim for a good 75th-percentile TTFB near or below 800 ms, while evaluating FCP/LCP as the user-facing outcomes. TTFB itself is not a Core Web Vital.

## Research references

- Astro on-demand rendering: https://docs.astro.build/en/guides/on-demand-rendering/
- Astro route caching: https://docs.astro.build/en/guides/caching/
- Astro on Netlify: https://docs.netlify.com/build/frameworks/framework-setup-guides/astro/
- Netlify advanced caching with Astro: https://developers.netlify.com/guides/how-to-do-advanced-caching-and-isr-with-astro/
- web.dev TTFB optimization: https://web.dev/articles/optimize-ttfb
- Next.js Proxy matcher: https://nextjs.org/docs/app/api-reference/file-conventions/proxy

## Validation result

GitHub Actions run #142 completed successfully on code commit `de84256acaf5ca67fee4e3bad3cb9bd0123a99c9`:

- Page-response architecture audit passed.
- Legacy asset registry and embedded-media audits passed.
- Astro type/content checks and production build passed.
- Chromium, Firefox, WebKit, and axe browser smoke tests passed.
- Next companion lint and production build passed.

The branch subsequently received a documentation-only update; no application code changed after the tested commit.

No Netlify deployment was performed. The latest published production deploys for both `hypergaruda` and `hypergaruda-next` remain the existing November 26 deploys. The performance changes are therefore committed and CI-validated, but not yet live or re-measured in production.

## Next steps

1. Validate the new static route generation in CI.
2. Inspect generated `dist/` output and confirm the expected routes are files rather than function-rendered pages.
3. Add a repeatable TTFB/FCP/LCP smoke benchmark for the branch preview.
4. Only consider CDN caching for dynamic routes if they become safe to cache; keep personalized or sensitive responses private and uncached.
5. After deployment approval, compare both sites again and confirm the static routes no longer invoke their SSR functions.
