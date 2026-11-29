import type { APIRoute } from "astro";

export const prerender = true;

const siteUrl = "https://hypergaruda.netlify.app";
const publicPaths = [
  "/",
  "/about.html",
  "/projects.html",
  "/experience.html",
  "/missions.html",
  "/socialmedia.html",
  "/contact.html",
  "/join.html",
];

export const GET: APIRoute = () => {
  const urls = publicPaths
    .map(
      (path) => `  <url><loc>${siteUrl}${path}</loc></url>`,
    )
    .join("\n");

  return new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      urls,
      "</urlset>",
      "",
    ].join("\n"),
    {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600",
      },
    },
  );
};
