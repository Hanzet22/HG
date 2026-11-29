import type { APIRoute } from "astro";
import { legacyResponse } from "../lib/legacy-assets";

// The homepage is content-only. Generate it at build time and serve it
// directly from Netlify's CDN instead of invoking the SSR function per visit.
export const prerender = true;

export const GET: APIRoute = () => legacyResponse("/");
