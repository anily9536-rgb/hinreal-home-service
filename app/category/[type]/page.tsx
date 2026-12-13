
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PropertyEnquiry from "@/components/PropertyEnquiry";
import PropertyImageGallery from "@/components/PropertyImageGallery";
import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { notFound } from "next/navigation";

const SITE_URL = "https://real-home-service.vercel.app";

const categories: Record<string, string> = {
  residential: "Residential",
  commercial: "Commercial",
  land: "Land",
  apartment: "Apartment",
  villa: "Villa",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const { type } = await params;
  const slug = type.toLowerCase();
  const category = categories[slug];

  if (!category) {
    return {
      title: "Category Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = `${category} Properties in Ahmedabad`;
  const description = `Explore ${category.toLowerCase()} properties for sale and rent in Ahmedabad, Gujarat. View property details and contact RMS Real Estate.`;

  const canonicalUrl = `${SITE_URL}/category/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: "website",
      title,
      description,
      url: canonicalUrl,
      siteName: "RMS Real Estate",
      locale: "en_IN",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  const category = categories[type.toLowerCase()];

  if (!category) notFound();

  const { data: properties, error } = await supabase
    .from("properties")
    .select("*")
    .in("status", ["approved", "sold"])
    .eq("property_type", category)
    .order("created_at", { ascending: false });

  return (
    <>
      <Header />

      <main className="container">
        <h1>{category} Properties in Ahmedabad</h1>
        <p>
          Explore {category.toLowerCase()} properties for sale and rent
          in Ahmedabad, Gujarat.
        </p>

        {error && (
          <p>Unable to load properties. Please try again.</p>
        )}

        {!error && (!properties || properties.length === 0) && (
          <p>
            No {category.toLowerCase()} properties available right now.
          </p>
        )}

        <div className="property-grid">
          {properties?.map((property) => (
            <article className="property-card" key={property.id}>
              <PropertyImageGallery
                images={property.images}
                title={property.title}
                height={220}
              />

              <h2>{property.title}</h2>
              <p>
                <strong>Property ID:</strong> {property.property_code}
              </p>
              <p>{property.locality}</p>

              <p>
                {property.listing_type === "Rent"
                  ? "For Rent"
                  : "For Sale"}
              </p>

              <h3>
                ₹{Number(property.price).toLocaleString("en-IN")}
              </h3>

              {property.status === "sold" && (
                <div
                  style={{
                    color: "#ffffff",
                    backgroundColor: "#dc2626",
                    padding: "10px 16px",
                    borderRadius: 6,
                    fontWeight: "bold",
                    textAlign: "center",
                    fontSize: 18,
                    marginTop: 10,
                    marginBottom: 10,
                  }}
                >
                  SOLD
                </div>
              )}

              <Link href={`/property/${property.id}`}>
                View Details
              </Link>

              {property.status !== "sold" && (
                <PropertyEnquiry
                  propertyId={String(property.id)}
                />
              )}
            </article>
          ))}
        </div>

        <p style={{ marginTop: 25 }}>
          <Link href="/">← Back to Home</Link>
        </p>
      </main>

      <Footer />
    </>
  );
}
