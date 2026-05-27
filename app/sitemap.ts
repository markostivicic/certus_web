import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://certusprojekt.hr",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: ["https://certusprojekt.hr/images/certus_logo.png"],
    },
  ];
}
