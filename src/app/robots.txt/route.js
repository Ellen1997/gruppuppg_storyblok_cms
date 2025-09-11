import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  // Bygg robots.txt-innehåll
  const content = `
User-agent: *
Disallow: /_next/
Disallow: /api/
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`.trim();

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain",
    },
  });
}