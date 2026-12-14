
"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SellYourProperty from "@/components/SellYourProperty";
import PropertyEnquiry from "@/components/PropertyEnquiry";
import PropertyImageGallery from "@/components/PropertyImageGallery";
import { supabase } from "@/lib/supabase";

const categories = [
  {
    name: "Residential",
    slug: "residential",
    logo: "/Residential Logo.png",
    description: "Homes and residential properties",
  },
  {
    name: "Commercial",
    slug: "commercial",
    logo: "/commercial Logo.png",
    description: "Shops, offices and commercial spaces",
  },
  {
    name: "Land",
    slug: "land",
    logo: "/land logo.png",
    description: "Residential plots and land",
  },
  {
    name: "Apartment",
    slug: "apartment",
    logo: "/Apartment Logo.png",
    description: "Flats and apartments",
  },
  {
    name: "Villa",
    slug: "villa",
    logo: "/Villa Logo.png",
    description: "Independent homes and villas",
  },
];

const areas = [
  { name: "Chandkheda", slug: "chandkheda" },
  { name: "Motera", slug: "motera" },
  { name: "Sabarmati", slug: "sabarmati" },
  { name: "Ranip", slug: "ranip" },
  { name: "Naranpura", slug: "naranpura" },
  { name: "Vadaj", slug: "vadaj" },
  { name: "Navrangpura", slug: "navrangpura" },
  { name: "Usmanpura", slug: "usmanpura" },
  { name: "Paldi", slug: "paldi" },
  { name: "Vasna", slug: "vasna" },
  { name: "Juhapura", slug: "juhapura" },
  { name: "Satellite", slug: "satellite" },
  { name: "Prahlad Nagar", slug: "prahlad-nagar" },
  { name: "Makarba", slug: "makarba" },
  { name: "Vastrapur", slug: "vastrapur" },
  { name: "Bodakdev", slug: "bodakdev" },
  { name: "Thaltej", slug: "thaltej" },
  { name: "Shilaj", slug: "shilaj" },
  { name: "SG Highway", slug: "sg-highway" },
  { name: "Bopal", slug: "bopal" },
  { name: "South Bopal", slug: "south-bopal" },
  { name: "Shela", slug: "shela" },
  { name: "Ghuma", slug: "ghuma" },
  { name: "Gota", slug: "gota" },
  { name: "Jagatpur", slug: "jagatpur" },
  { name: "Chandlodia", slug: "chandlodia" },
  { name: "Science City", slug: "science-city" },
  { name: "Sola", slug: "sola" },
];

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=75",
    alt: "Luxury residential property",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=75",
    alt: "Modern residential interior",
  },
  {
    src: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=75",
    alt: "Luxury villa",
  },
  {
    src: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=75",
    alt: "Modern apartment",
  },
  {
    src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=75",
    alt: "Commercial building",
  },
  {
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=75",
    alt: "Open land and property",
  },
];

export default function Home() {
  const [propertyType, setPropertyType] = useState("");
  const [listingType, setListingType] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [area, setArea] = useState("");

  const [results, setResults] = useState<any[]>([]);
  const [latestProperties, setLatestProperties] = useState<any[]>([]);
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // Latest properties slider
  const latestSliderRef = useRef<HTMLDivElement>(null);

  function scrollLatest(direction: number) {
    latestSliderRef.current?.scrollBy({
      left: direction * 320,
      behavior: "smooth",
    });
  }

  useEffect(() => {
    async function loadLatestProperties() {
      const thirtyDaysAgo = new Date(
        Date.now() - 30 * 24 * 60 * 60 * 1000
      ).toISOString();

      const { data, error } = await supabase
        .from("properties")
        .select("*")
        .eq("status", "approved")
        .gte("created_at", thirtyDaysAgo)
        .order("created_at", { ascending: false });

      if (!error) {
        setLatestProperties(data || []);
      }
    }

    loadLatestProperties();
  }, []);

  async function searchProperties(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const min = minPrice.trim() ? Number(minPrice) : null;
    const max = maxPrice.trim() ? Number(maxPrice) : null;

    if (min !== null && (!Number.isFinite(min) || min < 0)) {
      setMessage("Please enter a valid minimum price.");
      return;
    }

    if (max !== null && (!Number.isFinite(max) || max < 0)) {
      setMessage("Please enter a valid maximum price.");
      return;
    }

    if (min !== null && max !== null && min > max) {
      setMessage("Minimum price must be less than maximum price.");
      return;
    }

    setLoading(true);
    setSearched(true);
    setMessage("");
    setResults([]);

    try {
      let query = supabase
        .from("properties")
        .select("*")
        .eq("status", "approved")
        .order("created_at", { ascending: false });

      if (listingType) {
        query = query.eq("listing_type", listingType);
      }

      if (propertyType) {
        query = query.eq("property_type", propertyType);
      }

      if (min !== null) {
        query = query.gte("price", min);
      }

      if (max !== null) {
        query = query.lte("price", max);
      }

      if (area.trim()) {
        const searchText = area.trim();

        const filters = [
          `locality.ilike.%${searchText}%`,
          `address.ilike.%${searchText}%`,
        ];

        if (/^\d+$/.test(searchText)) {
          filters.push(`property_code.eq.${searchText}`);
        }

        query = query.or(filters.join(","));
      }

      const { data, error } = await query;

      if (error) {
        throw new Error(error.message);
      }

      setResults(data || []);

      if (!data || data.length === 0) {
        setMessage("No approved properties found for your search.");
      }
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Property search could not be completed."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Header />

      <main>
        {/* HOMEPAGE HERO */}
        <section
          style={{
            background: "#DDE8DF",
            color: "#10264A",
            textAlign: "center",
            padding: "35px 18px",
            borderBottom: "4px solid #C9A34A",
          }}
        >
          <img
            src="/logo.png"
            alt="RMS Real Estate Ahmedabad"
            width={140}
            height={140}
            loading="eager"
            fetchPriority="high"
            style={{
              width: 140,
              height: 140,
              objectFit: "contain",
              margin: "0 auto 15px",
            }}
          />

          <h1
            style={{
              fontSize: "clamp(28px, 5vw, 44px)",
              fontWeight: 900,
              margin: "10px 0",
            }}
          >
            RMS Real Estate - Find Your Dream Property in Ahmedabad
          </h1>

          <p
            style={{
              maxWidth: 800,
              margin: "12px auto",
              lineHeight: 1.8,
              fontSize: 17,
            }}
          >
            Explore residential properties, flats, apartments, villas,
            commercial spaces and land for sale or rent across Ahmedabad.
            Find property options in your preferred locality with RMS
            Real Estate.
          </p>

          <Link
            href="#property-search"
            style={{
              display: "inline-block",
              marginTop: 15,
              padding: "13px 25px",
              background: "#C9A34A",
              color: "#10264A",
              borderRadius: 8,
              textDecoration: "none",
              fontWeight: 800,
            }}
          >
            Search Properties
          </Link>
        </section>

        {/* PROPERTY SHOWCASE */}
        <section
          style={{
            maxWidth: 1100,
            margin: "35px auto",
            padding: "15px",
          }}
        >
          <h2
            style={{
              textAlign: "center",
              color: "#10264A",
              fontSize: 30,
            }}
          >
            Explore Real Estate Opportunities
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
              gap: 16,
              marginTop: 22,
            }}
          >
            {heroImages.map((item, index) => (
              <article
                key={item.src}
                style={{
                  background: "#F8F3E9",
                  border: "1px solid #C9A34A",
                  borderRadius: 12,
                  overflow: "hidden",
                }}
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  width={600}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  style={{
                    width: "100%",
                    height: 190,
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                <div style={{ padding: 15 }}>
                  <h3 style={{ color: "#10264A", margin: "5px 0" }}>
                    {[
                      "Residential Properties",
                      "Modern Homes",
                      "Luxury Villas",
                      "Apartments",
                      "Commercial Properties",
                      "Land and Plots",
                    ][index]}
                  </h3>

                  <p style={{ lineHeight: 1.6, color: "#344456" }}>
                    Explore property opportunities with RMS Real Estate
                    in Ahmedabad.
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SELL PROPERTY */}
        <section style={{ margin: "35px auto" }}>
          <div style={{ textAlign: "center", padding: 15 }}>
            <p
              style={{
                color: "#A77B25",
                letterSpacing: 4,
                fontWeight: 800,
              }}
            >
              RMS REAL ESTATE
            </p>

            <h2 style={{ color: "#10264A", fontSize: 32 }}>
              Sell Your Property
            </h2>

            <p>List your property with RMS Real Estate.</p>
          </div>

          <SellYourProperty />
        </section>

        {/* LATEST APPROVED PROPERTIES SLIDER */}
        <section
          style={{
            maxWidth: 1100,
            margin: "40px auto",
            padding: 18,
          }}
        >
          <h2
            style={{
              textAlign: "center",
              color: "#10264A",
              fontSize: 30,
            }}
          >
            Latest Properties in Ahmedabad
          </h2>

          <p style={{ textAlign: "center", color: "#445" }}>
            Recently approved property listings
          </p>

          {latestProperties.length > 0 ? (
            <>
              <div
                style={{
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 10,
                  margin: "18px 0",
                }}
              >
                <button
                  type="button"
                  onClick={() => scrollLatest(-1)}
                  aria-label="Previous properties"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    border: "1px solid #C9A34A",
                    background: "#10264A",
                    color: "#fff",
                    fontSize: 24,
                    cursor: "pointer",
                  }}
                >
                  ‹
                </button>

                <button
                  type="button"
                  onClick={() => scrollLatest(1)}
                  aria-label="Next properties"
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "50%",
                    border: "1px solid #C9A34A",
                    background: "#10264A",
                    color: "#fff",
                    fontSize: 24,
                    cursor: "pointer",
                  }}
                >
                  ›
                </button>
              </div>

              <div
                ref={latestSliderRef}
                style={{
                  display: "flex",
                  gap: 18,
                  overflowX: "auto",
                  scrollSnapType: "x mandatory",
                  scrollBehavior: "smooth",
                  paddingBottom: 15,
                  WebkitOverflowScrolling: "touch",
                }}
              >
                {latestProperties.map((property) => (
                  <article
                    key={property.id}
                    style={{
                      flex: "0 0 280px",
                      maxWidth: "85vw",
                      border: "1px solid #C9A34A",
                      borderRadius: 12,
                      padding: 12,
                      background: "#fff",
                      color: "#10264A",
                      scrollSnapAlign: "start",
                      boxSizing: "border-box",
                    }}
                  >
                    <PropertyImageGallery
                      images={property.images}
                      title={property.title}
                      height={180}
                    />

                    <h3>
                      {property.title || property.property_type || "Property"}
                    </h3>

                    <p>
                      <strong>Property Code:</strong>{" "}
                      {property.property_code || "N/A"}
                    </p>

                    <p>{property.property_type || "Property"}</p>

                    <p>
                      {property.listing_type === "Rent"
                        ? "For Rent"
                        : "For Sale"}
                    </p>

                    <p>
                      Location:{" "}
                      {property.locality ||
                        property.address ||
                        "Not provided"}
                    </p>

                    <h3>
                      ₹{Number(property.price || 0).toLocaleString("en-IN")}
                    </h3>

                    <Link
                      href={`/property/${property.id}`}
                      style={{
                        display: "block",
                        textAlign: "center",
                        padding: 10,
                        border: "1px solid #C9A34A",
                        borderRadius: 8,
                        color: "#10264A",
                        textDecoration: "none",
                        fontWeight: 700,
                      }}
                    >
                      View Property Details
                    </Link>

                    {property.status !== "sold" && (
                      <PropertyEnquiry propertyId={String(property.id)} />
                    )}
                  </article>
                ))}
              </div>
            </>
          ) : (
            <p style={{ textAlign: "center", padding: 20 }}>
              No new approved properties are available at the moment.
            </p>
          )}
        </section>

        {/* PROPERTY SEARCH */}
        <section
          id="property-search"
          style={{
            maxWidth: 900,
            margin: "35px auto",
            padding: 18,
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: 22,
              borderRadius: 14,
              border: "1px solid #dce5ee",
              boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
            }}
          >
            <h2 style={{ textAlign: "center", color: "#10264A" }}>
              Search Properties in Ahmedabad
            </h2>

            <form onSubmit={searchProperties}>
              <label style={{ display: "block", fontWeight: 700 }}>
                Buy or Rent
              </label>

              <select
                value={listingType}
                onChange={(e) => setListingType(e.target.value)}
                style={{
                  width: "100%",
                  padding: 13,
                  margin: "8px 0 16px",
                  border: "1px solid #ccc",
                  borderRadius: 8,
                  boxSizing: "border-box",
                }}
              >
                <option value="">All Properties</option>
                <option value="Buy">Buy / For Sale</option>
                <option value="Rent">Rent / For Rent</option>
              </select>

              <label style={{ display: "block", fontWeight: 700 }}>
                Property Type
              </label>

              <select
                value={propertyType}
                onChange={(e) => setPropertyType(e.target.value)}
                style={{
                  width: "100%",
                  padding: 13,
                  margin: "8px 0 16px",
                  border: "1px solid #ccc",
                  borderRadius: 8,
                  boxSizing: "border-box",
                }}
              >
                <option value="">All Property Types</option>
                {categories.map((category) => (
                  <option key={category.slug} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                  gap: 12,
                }}
              >
                <div>
                  <label style={{ fontWeight: 700 }}>
                    Minimum Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    placeholder="Minimum price"
                    style={{
                      width: "100%",
                      padding: 12,
                      marginTop: 8,
                      border: "1px solid #ccc",
                      borderRadius: 8,
                      boxSizing: "border-box",
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontWeight: 700 }}>
                    Maximum Price (₹)
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    placeholder="Maximum price"
                    style={{
                      width: "100%",
                      padding: 12,
                      marginTop: 8,
                      border: "1px solid #ccc",
                      borderRadius: 8,
                      boxSizing: "border-box",
                    }}
                  />
                </div>
              </div>

              <label
                style={{
                  display: "block",
                  fontWeight: 700,
                  marginTop: 16,
                }}
              >
                Area, Location or Property ID
              </label>

              <input
                type="text"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="Example: Bopal, Satellite or Property ID"
                style={{
                  width: "100%",
                  padding: 13,
                  marginTop: 8,
                  border: "1px solid #ccc",
                  borderRadius: 8,
                  boxSizing: "border-box",
                }}
              />

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: "100%",
                  padding: 14,
                  marginTop: 20,
                  background: "#C9A34A",
                  color: "#10264A",
                  border: 0,
                  borderRadius: 8,
                  fontSize: 17,
                  fontWeight: 800,
                  cursor: "pointer",
                }}
              >
                {loading ? "Searching..." : "Search Property"}
              </button>
            </form>

            {message && (
              <p style={{ textAlign: "center", marginTop: 15 }}>
                {message}
              </p>
            )}
          </div>

          {/* SEARCH RESULTS */}
          {searched && results.length > 0 && (
            <section style={{ marginTop: 30 }}>
              <h2>Search Results ({results.length})</h2>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
                  gap: 18,
                }}
              >
                {results.map((property) => (
                  <article
                    key={property.id}
                    style={{
                      border: "1px solid #ddd",
                      borderRadius: 10,
                      padding: 12,
                    }}
                  >
                    <PropertyImageGallery
                      images={property.images}
                      title={property.title}
                      height={190}
                    />

                    <h3>{property.title || "Property"}</h3>

                    <p>
                      Property ID: {property.property_code || property.id}
                    </p>

                    <p>{property.property_type}</p>
                    <p>Location: {property.locality || property.address}</p>

                    <p>
                      {property.listing_type === "Rent"
                        ? "For Rent"
                        : "For Sale"}
                    </p>

                    <h3>
                      ₹{Number(property.price || 0).toLocaleString("en-IN")}
                    </h3>

                    <Link href={`/property/${property.id}`}>
                      View Full Details
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </section>

        {/* PROPERTY CATEGORIES */}
        <section
          style={{
            maxWidth: 1100,
            margin: "45px auto",
            padding: 18,
          }}
        >
          <h2
            style={{
              textAlign: "center",
              color: "#10264A",
              fontSize: 30,
            }}
          >
            Explore Property Categories
          </h2>

          <p style={{ textAlign: "center", color: "#445" }}>
            Browse different types of properties available in Ahmedabad.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
              gap: 18,
              marginTop: 22,
            }}
          >
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/category/${category.slug}`}
                style={{
                  display: "block",
                  textAlign: "center",
                  padding: 20,
                  border: "2px solid #D4AF37",
                  borderRadius: 12,
                  background: "#F8F3E9",
                  color: "#10264A",
                  textDecoration: "none",
                }}
              >
                <img
                  src={category.logo}
                  alt={`${category.name} properties in Ahmedabad`}
                  width={230}
                  height={150}
                  loading="lazy"
                  style={{
                    display: "block",
                    width: "100%",
                    maxWidth: 230,
                    height: 140,
                    objectFit: "contain",
                    margin: "0 auto 12px",
                  }}
                />

                <h3>{category.name}</h3>
                <p>{category.description}</p>
                <strong>View Properties →</strong>
              </Link>
            ))}
          </div>
        </section>

        {/* AHMEDABAD AREA LINKS */}
        <section
          aria-labelledby="ahmedabad-areas-heading"
          style={{
            maxWidth: 1100,
            margin: "40px auto",
            padding: "25px 18px",
            background: "#F8F3E9",
            borderRadius: 14,
          }}
        >
          <h2
            id="ahmedabad-areas-heading"
            style={{
              textAlign: "center",
              color: "#10264A",
              fontSize: 28,
            }}
          >
            Explore Properties by Area in Ahmedabad
          </h2>

          <p
            style={{
              maxWidth: 850,
              margin: "12px auto 22px",
              textAlign: "center",
              lineHeight: 1.8,
              color: "#344456",
            }}
          >
            Explore residential and commercial property information
            across Ahmedabad. Choose your preferred locality to see
            area details and available property listings. Contact
            RMS Real Estate for property buying and rental enquiries.
          </p>

          <nav
            aria-label="Ahmedabad property locations"
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 10,
            }}
          >
            {areas.map((item) => (
              <Link
                key={item.slug}
                href={`/areas/${item.slug}`}
                style={{
                  display: "inline-block",
                  padding: "9px 13px",
                  border: "1px solid #C9A34A",
                  borderRadius: 20,
                  color: "#10264A",
                  background: "#fff",
                  textDecoration: "none",
                  fontWeight: 600,
                }}
              >
                Property in {item.name}
              </Link>
            ))}
          </nav>
        </section>

        {/* CONTACT SECTION */}
        <section
          style={{
            textAlign: "center",
            padding: "35px 18px",
            background: "#EAF1EB",
            marginTop: 35,
          }}
        >
          <h2 style={{ color: "#10264A" }}>
            Looking for Property in Ahmedabad?
          </h2>

          <p>
            Contact RMS Real Estate for property information and enquiries.
          </p>

          <Link
            href="/contact"
            style={{
              display: "inline-block",
              marginTop: 12,
              padding: "12px 25px",
              background: "#C9A34A",
              color: "#10264A",
              borderRadius: 8,
              fontWeight: 800,
              textDecoration: "none",
            }}
          >
            Contact RMS Real Estate
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
