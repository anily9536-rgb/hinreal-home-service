
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";
import { notFound } from "next/navigation";
import PropertyContactActions from "@/components/PropertyContactActions";
import PropertyImageGallery from "@/components/PropertyImageGallery";
export default async function PropertyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const { data: property, error } = await supabase
    .from("properties")
    .select("*")
    .eq("id", id)
    .eq("status", "approved")
    .single();

  if (error || !property) {
    notFound();
  }

  return (
    <>
      <Header />

      <main className="container">
        <h1>{property.title}</h1>
<p><strong>Property ID:</strong> {property.property_code}</p>
        <PropertyImageGallery
  images={property.images}
  title={property.title}
  height={400}
/>

        <h2>₹ {property.price}</h2>

        <p>
          <strong>Listing:</strong>{" "}
          {property.listing_type === "Rent" ? "For Rent" : "For Sale"}
        </p>

        <p>
          <strong>Location:</strong> {property.locality}
        </p>

        <p>
          <strong>Property Type:</strong> {property.property_type}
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
          <strong>Description:</strong> {property.description}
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
