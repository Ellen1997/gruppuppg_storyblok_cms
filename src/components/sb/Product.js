import { storyblokEditable } from "@storyblok/react/rsc";

export default function Product({ blok }) {

  const imageSrc = blok.image?.filename || null;

  return (
    <div {...storyblokEditable(blok)} className="product-card p-4 border rounded-lg shadow-sm">
      {imageSrc && (
        <img
          src={imageSrc}
          alt={blok.image?.alt || blok.title || "Product image"}
          className="w-full h-48 object-cover mb-2"
        />
      )}
      <h2 className="text-xl font-bold">{blok.title}</h2>
      {blok.price && <p className="mt-1 font-semibold">Price: ${blok.price}</p>}
      {blok.description && <p className="mt-2 text-gray-700">{blok.description}</p>}
    </div>
  );
}