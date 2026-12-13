
import type { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";

const SITE_URL = "https://real-home-service.vercel.app";

export const dynamic = "force-dynamic";

const areas = [
  "chandkheda",
  "motera",
  "sabarmati",
  "ranip",
  "naranpura",
  "vadaj",
  "navrangpura",
  "usmanpura",
  "paldi",
  "vasna",
  "juhapura",
  "satellite",
  "prahlad-nagar",
  "makarba",
  "vastrapur",
  "bodakdev",
  "thaltej",
  "shilaj",
  "sg-highway",
  "bopal",
  "south-bopal",
  "shela",
  "ghuma",
  "gota",
  "jagatpur",
  "chandlodia",
  "science-city",
  "sola",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: MetadataRoute.Sitemap = [
    {
      url: SITE_URL,
      changeFrequency: "daily",
      priority: 1,
    },

    ...[
      "about",
      "contact",
      "privacy",
      "terms",
      "property",
      "sell",
    ].map((path) => ({
      url: `${SITE_URL}/${path}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),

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

    ...areas.map((area) => ({
      url: `${SITE_URL}/areas/${area}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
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
          : undefined,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      }))
    );

    if (data.length < pageSize) break;
    start += pageSize;
  }

  return pages;
}
