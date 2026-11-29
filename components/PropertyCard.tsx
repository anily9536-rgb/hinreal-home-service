
import Link from "next/link";

type PropertyCardProps = {
  property: {
    id: string;
    title: string;
    locality: string;
    price: number | string;
    images?: string[] | null;
    property_type?: string | null;
    listing_type?: string | null;
  };
};

export default function PropertyCard({ property }: PropertyCardProps) {
  const propertyImage = property.images?.[0];

  return (
    <article className="property-card">
      {propertyImage ? (
        <img
          src={propertyImage}
          alt={property.title || "Real Home Service Property"}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          style={{
            display: "block",
            width: "100%",
            height: 220,
            objectFit: "cover",
            borderRadius: 8,
          }}
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: 220,
            background: "#e5e7eb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 8,
          }}
        >
          No Property Image
        </div>
      )}

      <h3>{property.title}</h3>

      <p>{property.locality}</p>

      {property.listing_type && (
        <p>
          {property.listing_type === "Rent"
            ? "For Rent"
            : "For Sale"}
        </p>
      )}

      {property.property_type && (
        <p>{property.property_type}</p>
      )}

      <h3>
        ₹{Number(property.price).toLocaleString("en-IN")}
      </h3>

      <Link href={`/property/${property.id}`}>
        View Details
      </Link>
    </article>
  );
}
