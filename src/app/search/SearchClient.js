// "use client";

// import { useSearchParams } from "next/navigation";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { StoryblokServerComponent } from "@storyblok/react/rsc";

// export default function SearchClient({ products }) {
//   const searchParams = useSearchParams();
//   const query = searchParams.get("query")?.toLowerCase() || "";
//   const [results, setResults] = useState([]);

//   useEffect(() => {
//     if (query) {
//       const filtered = products.filter((p) =>
//         p.name.toLowerCase().includes(query)
//       );
//       setResults(filtered);
//     } else {
//       setResults([]);
//     }
//   }, [query, products]);

//   if (!query) {
//     return <p>Skriv något i sökfältet.</p>;
//   }

//   if (results.length === 0) {
//     return <p>Inga resultat hittades för "{query}".</p>;
//   }

//   return (
//     <div className="grid gap-6 md:grid-cols-3">
//         <h1 className="text-2xl font-bold mb-4">Sökresultat för "{query}": </h1>
//       {results.map((product) => (
//         <Link
//           key={product.uuid}
//           href={`/products/${product.slug}`}
//           className="block transition-transform hover:scale-105"
//         >
//           <div className="p-4 border rounded-lg shadow-sm">
//             <StoryblokServerComponent blok={product.content} />
//           </div>
//         </Link>
//       ))}
//     </div>
//   );
// }

