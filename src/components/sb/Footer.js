import { storyblokEditable } from "@storyblok/react/rsc";
import { components } from "@/lib/storyblok";

export default function Footer({ blok }) {
  return (
    <footer
      {...storyblokEditable(blok)}
      className="bg-white shadow-md sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">

         {blok.footer_text && (
            <span className="text-xl font-semibold text-gray-900">
              {blok.footer_text}
            </span> )}
          {blok.footer_textarea && (
            <div className="flex-1 mx-4 text-gray-700">
              {blok.footer_textarea}
            </div> )}
        
      </div>
    </footer>
  );
}