import type { MetadataRoute } from "next";
import { SITE } from "@/lib/brand";

// Só a landing é pública; as demais páginas exigem login.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${SITE.url}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
