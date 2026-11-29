
import type { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";

const SITE_URL = "https://real-home-service.vercel.app";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1,
    },
    ...[
      "residential",
      "commercial",
      "land",
      "apartment",
      "villa",
    ].map((type) => ({
      url: `${SITE_URL}/category/${type}`,
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
  ];

  let start = 0;
  const pageSize = 1000;

  while (true) {
    const { data, error } = await supabase
      .from("properties")
      .select("id, created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .range(start, start + pageSize - 1);

    if (error || !data) {
      console.error("Sitemap error:", error?.message);
      break;
    }

    pages.push(
      ...data.map((property) => ({
        url: `${SITE_URL}/property/${property.id}`,
        lastModified: property.created_at
          ? new Date(property.created_at)
          : new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }))
    );

    if (data.length < pageSize) break;
    start += pageSize;
  }

  return pages;
}
