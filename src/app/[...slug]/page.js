import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import { notFound } from "next/navigation";

export default async function Page({ params }) {
  const { slug } = params;
  try {

    const data = await fetchData(slug);

    if (!data?.data?.story) {
      return notFound();
    }

    return (
      <div className="page">
        <StoryblokStory story={data.data.story} />
      </div>
    );
  } catch (error) {
    return notFound();
  }
}

export async function fetchData(slug) {
  const storyblokApi = getStoryblokApi();
  return await storyblokApi.get(`cdn/stories/${slug.join("/")}`, {
    version: "draft",
    resolve_relations: "ProductList.Products,LatestProductsList.Products",
  });
}