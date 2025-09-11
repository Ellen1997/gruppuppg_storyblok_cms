import { getStoryblokApi } from "@/lib/storyblok";
import { NextResponse } from "next/server";

export async function GET() {   // <- named export för HTTP GET
  const storyblokApi = getStoryblokApi();

  const { data } = await storyblokApi.get("cdn/links", {
    version: "published",
  });

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const links = Object.values(data.links).filter(
    (link) => !link.is_folder && !link.slug.includes("global")
  );

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  ${links
    .map((link) => `
    <url>
      <loc>${baseUrl}/${link.slug === "home" ? "" : link.slug}</loc>
      <lastmod>${link.published_at ? new Date(link.published_at).toISOString() : new Date().toISOString()}</lastmod>
    </url>
  `)
    .join("")}
</urlset>`;

  return new NextResponse(sitemapXml, {
    status: 200,
    headers: { "Content-Type": "application/xml" },
  });
}