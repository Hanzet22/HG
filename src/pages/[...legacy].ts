import type { APIRoute } from "astro";
import { legacyResponse } from "../lib/legacy-assets";

// Keep legacy documents on the existing Astro SSR route.
// The registry is the single source of truth for supported legacy paths.
export const prerender = false;

export const GET: APIRoute = ({ url }) =>
  legacyResponse(url.pathname);
