"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { getStoryblokApi } from "@/lib/storyblok";
import Product from "@/components/sb/Product";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("query").toLocaleLowerCase() || "";
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (!query) return;

    const fetchProducts = async () => {
      try {
        const storyblokApi = getStoryblokApi();
        const { data } = await storyblokApi.get("cdn/stories", {
          version: "draft",
          starts_with: "products/",
        });

        const filtered = (data.stories || []).filter((p) =>
          p.name.toLocaleLowerCase().includes(query)
        );

        setProducts(filtered);
      } catch (err) {
        console.error("Error:", err);
      }
    };

    fetchProducts();
  }, [query]);

  return (
    <div>
      <h1>SÖKRESULTAT FÖR "{query}":</h1>
      <div className="grid gap-6 md:grid-cols-3">
        {products.map((p) => (
          <Product key={p.id} blok={p.content} />
        ))}
      </div>
    </div>
  );
}
