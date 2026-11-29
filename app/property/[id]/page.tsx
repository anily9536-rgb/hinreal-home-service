import { cache } from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import PropertyContactActions from "@/components/PropertyContactActions";
import PropertyImageGallery from "@/components/PropertyImageGallery";

const SITE_URL = "https://real-home-service.vercel.app";

type PageParams = {
  id: string;
};

const getProperty = cache(async (id: string) => {
  const { data, error } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .eq("status", "approved")
    .single();

  if (error || !data) return null;

    return data;
});

// SEO Metadata for every property
export async function generateMetadata({
  params,
}: {
  params: Promise<PageParams>;
}): Promise<Metadata> {
  const { id } = await params;
  const property = await getProperty(id);

  if (!property) {
    return {
      title: "Property Not Found | Real Home Service",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const propertyTitle = String(property.title || "Property");
  const location = String(property.locality || "Ahmedabad");
  const propertyType = String(property.property_type || "Property");

  const listingLabel =
    property.listing_type === "Rent"
      ? "for Rent"
      : "for Sale";

  const title = `${propertyTitle} ${listingLabel} in ${location}, Ahmedabad | Real Home Service`;

  const rawDescription =
    property.description ||
    `${propertyType} ${listingLabel} in ${location}, Ahmedabad. Contact Real Home Service for property details.`;

  const description =
    String(rawDescription).length > 155
      ? `${String(rawDescription).slice(0, 152).trimEnd()}...`
      : String(rawDescription);

  const images = Array.isArray(property.images)
    ? property.images.filter(
        (image: unknown): image is string =>
          typeof image === "string" && image.trim().length > 0
      )
    : [];

  const canonical = `${SITE_URL}/property/${id}`;

  return {
    title,
    description,

    keywords: [
      propertyTitle,
      `${propertyType} ${listingLabel} Ahmedabad`,
      `${location} property`,
      "Real Estate Ahmedabad",
      "Property in Ahmedabad",
      "Real Home Service",
    ],

    alternates: {
      canonical,
    },

    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      siteName: "Real Home Service",
      title,
      description,
      ...(images.length > 0
        ? {
            images: images.slice(0, 4),
          }
        : {}),
    },

    twitter: {
      card:
        images.length > 0
          ? "summary_large_image"
          : "summary",
      title,
      description,
      ...(images.length > 0
        ? {
            images: [images[0]],
          }
        : {}),
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function PropertyPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { id } = await params;
  const property = await getProperty(id);

  if (!property) {
    notFound();
  }

  const propertyImages = Array.isArray(property.images)
    ? property.images.filter(
        (image: unknown): image is string =>
          typeof image === "string" && image.trim().length > 0
      )
    : [];

  const propertyUrl = `${SITE_URL}/property/${id}`;

  // Google Structured Data
  const listingSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    identifier: {
  "@type": "PropertyValue",
  propertyID: "Real Home Service Property Code",
  value: String(property.property_code || property.id),
},
    description:
      property.description ||
      `${property.property_type || "Property"} in ${property.locality || "Ahmedabad"}`,
    url: propertyUrl,
    image: propertyImages,
    datePosted: property.created_at,

    address: {
      "@type": "PostalAddress",
      addressLocality: property.locality || "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },

    offers: {
      "@type": "Offer",
      price: String(property.price),
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      url: propertyUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(listingSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Header />

      <main className="container">
        <h1>{property.title}</h1>

        <p>
          <strong>Property ID:</strong>{" "}
          {property.property_code}
        </p>

        <PropertyImageGallery
  images={property.images}
  title={property.title}
  height={400}
  priority

        />

        <h2>
          ₹ {property.price}
        </h2>

        <p>
          <strong>Listing:</strong>{" "}
          {property.listing_type === "Rent"
            ? "For Rent"
            : "For Sale"}
        </p>

        <p>
          <strong>Location:</strong>{" "}
          {property.locality}
        </p>

        <p>
          <strong>Property Type:</strong>{" "}
          {property.property_type}
        </p>

        {property.bhk && (
          <p>
            <strong>BHK:</strong>{" "}
            {property.bhk}
          </p>
        )}

        {property.area_sqft && (
          <p>
            <strong>Area:</strong>{" "}
            {property.area_sqft} sq. ft.
          </p>
        )}

        <p>
          <strong>Description:</strong>{" "}
          {property.description}
        </p>

        <PropertyContactActions
          phone={property.phone}
          propertyId={String(property.id)}
        />
      </main>

      <Footer />
    </>
  );
}
