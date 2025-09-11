// import { getStoryblokApi } from "@/lib/storyblok";
// import SearchClient from "./SearchClient";

// export default async function SearchPage() {
//   const storyblokApi = getStoryblokApi();

//   const { data } = await storyblokApi.get("cdn/stories", {
//     version: "draft",
//     starts_with: "products/",
//   });

//   const products = data.stories || [];

//   return <SearchClient products={products} />;
// }


import Link from "next/link";
import { getStoryblokApi } from "@/lib/storyblok";
import Product from "@/components/sb/Product";

export const dynamic = "force-dynamic"; 

export default async function SearchPage({ searchParams }) {
  const rawQuery = searchParams?.query || "";
  const query = String(rawQuery).trim().toLowerCase();

  const storyblokApi = getStoryblokApi();
  const { data } = await storyblokApi.get("cdn/stories", {
    version: "draft",
    starts_with: "products/",
  });

  let products = data.stories || [];

  
  if (query) {
    products = products.filter((p) => {
      const name = (p.name || p.content?.title || "").toString().toLowerCase();
      return name.includes(query); 
    });
  } else {
    
    products = [];
  }

  return (
    <div className="page">
      <h1 className="text-2xl font-bold mb-4">
        {query ? `Sökresultat för "${query}"` : "Sök"}
      </h1>

      {query && products.length === 0 && (
        <p>Inga produkter hittades för "{query}".</p>
      )}

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((p) => {
        
          const slug =
            p.slug || (p.full_slug ? p.full_slug.split("/").pop() : undefined) || "";
          return (
            <Link
              key={p.uuid}
              
              href={`/products/${slug}`}
              className="block transition-transform hover:scale-105"
            >
              <Product blok={p.content} isSinglePage={false} />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
