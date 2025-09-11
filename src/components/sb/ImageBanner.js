import { storyblokEditable } from "@storyblok/react/rsc";

export default function ImageBanner({ blok }) {
  return (
    <div
      {...storyblokEditable(blok)}
      className="relative w-full rounded-xl overflow-hidden shadow-md"
    >
      <img
        src={blok.image?.filename || "https://picsum.photos/1200/400"}
        alt={blok.image?.alt || blok.headline || "Banner image"}
        className="w-full h-64 md:h-96 object-cover"
      />

      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <div className="text-center text-white px-4">
          {blok.title && (
            <h2 className="text-3xl md:text-5xl font-bold">{blok.title}</h2>
          )}
          {blok.subheadline && (
            <p className="mt-2 text-lg md:text-xl">{blok.subheadline}</p>
          )}
        </div>
      </div>
    </div>
  );
}