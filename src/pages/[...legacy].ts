import type { APIRoute, GetStaticPaths } from "astro";
import { legacyResponse } from "../lib/legacy-assets";

// These legacy documents and their shared assets are immutable between deploys.
// Emit them during the build so Netlify can serve them from its static CDN.
const legacyPaths = [
  "about.html",
  "projects.html",
  "experience.html",
  "missions.html",
  "socialmedia.html",
  "contact.html",
  "join.html",
  "403.html",
  "404.html",
  "418.html",
  "429.html",
  "style.css",
  "script.js",
];

export const prerender = true;

export const getStaticPaths: GetStaticPaths = () =>
  legacyPaths.map((legacy) => ({
    params: { legacy },
  }));

export const GET: APIRoute = ({ url }) =>
  legacyResponse(url.pathname);
