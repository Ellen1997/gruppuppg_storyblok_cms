import { storyblokEditable, renderRichText } from "@storyblok/react/rsc";

export default function ImageWithText({ blok }) {
  const imageSrc = blok.image?.filename || null;

  return (
    <div {...storyblokEditable(blok)} className="image-with-text flex gap-6 items-center">
      {imageSrc && (
        <img src={imageSrc} alt={blok.image?.alt || blok.title || "Image"} className="w-1/2 object-cover" />
      )}
      <div className="text w-1/2">
        {blok.title && <h2 className="text-2xl font-bold mb-2">{blok.title}</h2>}
        {blok.text}
      </div>
    </div>
  );
}
