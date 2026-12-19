import type { MetadataRoute } from "next";
import { allaBilder } from "@/content/images";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

// Bilderna listas också, så att Google hittar dem till bildsök.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      changeFrequency: "weekly",
      priority: 1,
      images: allaBilder.map((b) => absoluteUrl(b.src)),
    },
  ];
}
