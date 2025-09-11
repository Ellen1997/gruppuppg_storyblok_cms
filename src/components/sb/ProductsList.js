import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";
import { getStoryblokApi } from "@/lib/storyblok";
import Link from "next/link";

export default async function ProductsList({ blok }) {
    const storyblokApi = getStoryblokApi();

      const { data } = await storyblokApi.get("cdn/stories", {
        version: "draft",
        starts_with: "products/",
        sort_by: "name:asc",
        per_page: 100,
  });

    const allProducts = data.stories || [];


  return (
    <div {...storyblokEditable(blok)} className="products-list grid gap-6 md:grid-cols-3">
      <div className="grid gap-6 md:grid-cols-3">
        {allProducts.map((product) => (
            <Link key={product.id} href={`/products/${product.slug}`} className="block">
          <StoryblokServerComponent blok={product.content} />
            </Link>
        ))}

      </div>
    </div>
  );
}
