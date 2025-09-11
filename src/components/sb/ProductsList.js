// import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";

// export default function ProductsList({ blok }) {
//   if (!blok.products?.length) return <p>No products selected</p>;

//   return (
//     <div {...storyblokEditable(blok)} className="products-list grid gap-6 md:grid-cols-3">
//       {blok.products.map((product) => {
//         if (!product.content) return null;
//         return <StoryblokServerComponent key={product.id} blok={product.content} />;
//       })}
//     </div>
//   );
// }

import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";

export default function ProductsList({ blok }) {
  if (!blok.Products?.length) return <p>No products selected</p>;

  return (
    <div {...storyblokEditable(blok)} className="products-list grid gap-6 md:grid-cols-3">
      {blok.Products.map((product) => {
        if (!product.content) return null;
        return <StoryblokServerComponent key={product.id} blok={product.content} />;
      })}
    </div>
  );
}
