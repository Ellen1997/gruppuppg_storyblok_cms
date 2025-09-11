import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";
import { getStoryblokApi } from "@/lib/storyblok";
import Link from "next/link";

export default async function LatestProductsList({ blok }) {
  const storyblokApi = getStoryblokApi();

  const { data } = await storyblokApi.get("cdn/stories", {
    version: "draft",
    starts_with: "products/",
    sort_by: "created_at:desc",
    per_page: 3,
  });

  const latestProducts = data.stories || [];

  return (
    <div {...storyblokEditable(blok)} className="latest-products">
      {blok.title && <h2 className="text-2xl font-bold mb-4">{blok.title}</h2>}
      {blok.text && <p className="mb-6">{blok.text}</p>}
      <div className="grid gap-6 md:grid-cols-3">
        {latestProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.slug}`} className="block">
          <StoryblokServerComponent blok={product.content} />
            </Link>
        ))}
      </div>
    </div>
  );
}