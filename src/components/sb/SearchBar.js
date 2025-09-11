"use client"; 
import { storyblokEditable } from "@storyblok/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar({ blok }) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?query=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <form {...storyblokEditable(blok)} onSubmit={handleSubmit} className="search-bar">
      <input
        type="text"
        placeholder={blok.placeholder}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border rounded px-3 py-2 w-full"
      />
      <button type="submit" className="ml-2 px-4 py-2 bg-blue-600 text-white rounded">
        Sök
      </button>
    </form>
  );
}