import { getStoryblokApi } from "@/lib/storyblok";
import SearchClient from "./SearchClient";

export default async function SearchPage() {
  const storyblokApi = getStoryblokApi();

  const { data } = await storyblokApi.get("cdn/stories", {
    version: "draft",
    starts_with: "products/",
  });

  const products = data.stories || [];

  return <SearchClient products={products} />;
}
