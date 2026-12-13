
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

function getPropertyImages(images: unknown): string[] {
  if (!Array.isArray(images)) return [];

  return images.filter(
    (image): image is string =>
      typeof image === "string" && image.trim().length > 0
  );
}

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
      title: "Property Not Found",
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const propertyTitle = String(property.title || "Property");
  const location = String(property.locality || "Ahmedabad");
  const propertyType = String(property.property_type || "Property");

  const listingLabel =
    property.listing_type === "Rent" ? "for Rent" : "for Sale";

  const title = `${propertyTitle} ${listingLabel} in ${location}`;

  const rawDescription = String(
    property.description ||
      `${propertyType} ${listingLabel} in ${location}, Ahmedabad. Contact RMS Real Estate for property details.`
  )
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const description =
    rawDescription.length > 155
      ? `${rawDescription.slice(0, 152).trimEnd()}...`
      : rawDescription;

  const images = getPropertyImages(property.images);

  const canonical = `${SITE_URL}/property/${encodeURIComponent(id)}`;

  return {
    title,
    description,

    keywords: [
      propertyTitle,
      `${propertyType} ${listingLabel} Ahmedabad`,
      `${location} property`,
      "Real Estate Ahmedabad",
      "Property in Ahmedabad",
      "RMS Real Estate",
    ],

    alternates: {
      canonical,
    },

    openGraph: {
      type: "website",
      locale: "en_IN",
      url: canonical,
      siteName: "RMS Real Estate",
      title,
      description,
      ...(images.length > 0
        ? {
            images: images.slice(0, 4),
          }
        : {}),
    },

    twitter: {
      card: images.length > 0 ? "summary_large_image" : "summary",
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
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
      },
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

  const propertyImages = getPropertyImages(property.images);

  const propertyUrl = `${SITE_URL}/property/${encodeURIComponent(id)}`;

  const listingSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    identifier: {
      "@type": "PropertyValue",
      propertyID: "RMS Real Estate Property Code",
      value: String(property.property_code || property.id),
    },
    description:
      property.description ||
      `${property.property_type || "Property"} in ${property.locality || "Ahmedabad"}`,
    url: propertyUrl,
    ...(propertyImages.length > 0
      ? { image: propertyImages }
      : {}),
    ...(property.created_at
      ? { datePosted: property.created_at }
      : {}),
    address: {
      "@type": "PostalAddress",
      addressLocality: property.locality || "Ahmedabad",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    ...(property.price != null
      ? {
          offers: {
            "@type": "Offer",
            price: String(property.price),
            priceCurrency: "INR",
            availability: "https://schema.org/InStock",
            url: propertyUrl,
          },
        }
      : {}),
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
          images={propertyImages}
          title={property.title}
          height={400}
          priority
        />

        <h2>
          ₹ {Number(property.price).toLocaleString("en-IN")}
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
            <strong>BHK:</strong> {property.bhk}
          </p>
        )}

        {property.area_sqft && (
          <p>
            <strong>Area:</strong> {property.area_sqft} sq. ft.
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
