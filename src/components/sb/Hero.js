
import { storyblokEditable } from "@storyblok/react/rsc";

export default function Hero({ blok }) {

    

    const heroClasses = "relative w-full rounded-xl overflow-hidden shadow-md"
    const backgroundImage = blok?.background_image?.filename || "";


    return (
        <div 
        {...storyblokEditable(blok)} className={heroClasses} >

      <img
        src={backgroundImage || "https://picsum.photos/1200/400"}
        className="w-full h-64 md:h-96 object-cover"
      />

      <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
        <div className="text-center text-white px-4">
          {blok.title && (
            <h2 className="text-3xl md:text-5xl font-bold">{blok.title}</h2>
          )}
          {blok.description && (
            <p className="mt-2 text-lg md:text-xl">{blok.description}</p>
          )}
        </div>
      </div>
        </div>
    )
}