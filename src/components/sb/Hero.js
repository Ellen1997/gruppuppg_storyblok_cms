import { storyblokEditable, StoryblokServerComponent } from "@storyblok/react/rsc";

export default function Hero({ blok }) {
  const imageSrc = blok.background_image?.filename || null;

  return (
    <div
      {...storyblokEditable(blok)}
      className="hero h-[50vh] flex flex-col justify-center items-center bg-cover bg-center"
      style={{ backgroundImage: imageSrc ? `url(${imageSrc})` : "none" }}
    >
      {blok.title && <h1 className="text-4xl font-bold mb-2">{blok.title}</h1>}
      {blok.description && <p className="text-lg mb-4">{blok.description}</p>}

      {blok.body?.map((nestedBlock) => {
        if (nestedBlock.component === "button_holder") {
          const cta = nestedBlock.cta_button;
          if (cta?.cta_button_text && cta?.cta_button_link) {
            return (
              <a
                key={nestedBlock._uid}
                href={cta.cta_button_link}
                className="px-6 py-2 bg-amber-400 text-white rounded hover:bg-amber-500 transition mb-4"
              >
                {cta.cta_button_text}
              </a>
            );
          }
        }
        return null;
      })}

      {blok.body?.map((nestedBlock) => {
        if (nestedBlock.component === "latestproducts_holder" && nestedBlock.body?.length > 0) {
          return (
            <div key={nestedBlock._uid} className="hero-nestable mt-6">
              {nestedBlock.body.map((innerBlock) => (
                <StoryblokServerComponent key={innerBlock._uid} blok={innerBlock} />
              ))}
            </div>
          );
        }
        return null;
      })}
    </div>
  );
}

