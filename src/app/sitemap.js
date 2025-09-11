import { getStoryblokApi } from "@/lib/storyblok";

export default async function sitemap() {
  const storyblokApi = getStoryblokApi();

  const { data } = await storyblokApi.get("cdn/links", {
    version: "published", // bara publicerade sidor i sitemap
  });

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const links = Object.values(data.links).map((link) => {
    return {
      url: `${baseUrl}/${link.slug === "home" ? "" : link.slug}`,
      lastModified: new Date().toISOString(),
    };
});

  return links;
}