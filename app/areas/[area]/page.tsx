
export const revalidate = 3600;
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

const SITE_URL = "https://real-home-service.vercel.app";

const areas: Record<string, { name: string; description: string; nearby: string[] }> = {
  chandkheda: { name: "Chandkheda", description: "Chandkheda Ahmedabad ka residential area hai. Yahan ghar, flat aur residential property kharidne ya rent par lene ke options dekhein.", nearby: ["Motera", "Sabarmati", "Tragad"] },
  motera: { name: "Motera", description: "Motera Ahmedabad ka jaana-pehchana residential locality hai. Yahan residential aur commercial property ke options dekhein.", nearby: ["Chandkheda", "Sabarmati", "Koteshwar"] },
  sabarmati: { name: "Sabarmati", description: "Sabarmati Ahmedabad ka purana aur viksit area hai. Is locality mein property kharidne aur rent par lene ke options dekhein.", nearby: ["Chandkheda", "Ranip", "Motera"] },
  ranip: { name: "Ranip", description: "Ranip Ahmedabad ka residential area hai. Yahan ghar aur anya property options dekhein.", nearby: ["Sabarmati", "Naranpura", "Vadaj"] },
  naranpura: { name: "Naranpura", description: "Naranpura Ahmedabad ka established residential locality hai. Yahan property buying aur renting ke options dekhein.", nearby: ["Ranip", "Vadaj", "Navrangpura"] },
  vadaj: { name: "Vadaj", description: "Vadaj Ahmedabad ka residential locality hai. Is area mein available property options dekhein.", nearby: ["Naranpura", "Ranip", "Usmanpura"] },
  navrangpura: { name: "Navrangpura", description: "Navrangpura Ahmedabad ka central locality hai. Yahan residential aur commercial property options dekhein.", nearby: ["Naranpura", "Usmanpura", "Paldi"] },
  usmanpura: { name: "Usmanpura", description: "Usmanpura Ahmedabad ka central area hai. Yahan property kharidne aur rent par lene ke options dekhein.", nearby: ["Navrangpura", "Vadaj", "Ashram Road"] },
  paldi: { name: "Paldi", description: "Paldi Ahmedabad ka residential aur commercial locality hai. Yahan property options dekhein.", nearby: ["Vasna", "Navrangpura", "Juhapura"] },
  vasna: { name: "Vasna", description: "Vasna Ahmedabad ka residential area hai. Is locality mein ghar, flat aur anya property options dekhein.", nearby: ["Paldi", "Juhapura", "Makarba"] },
  juhapura: { name: "Juhapura", description: "Juhapura Ahmedabad ka bada residential locality hai. Yahan property buying aur renting ke options dekhein.", nearby: ["Vasna", "Makarba", "Prahlad Nagar"] },
  satellite: { name: "Satellite", description: "Satellite Ahmedabad ka popular residential locality hai. Yahan residential aur commercial property options dekhein.", nearby: ["Bodakdev", "Vastrapur", "Prahlad Nagar"] },
  "prahlad-nagar": { name: "Prahlad Nagar", description: "Prahlad Nagar Ahmedabad ka residential aur commercial area hai. Yahan property buying aur renting ke options dekhein.", nearby: ["Satellite", "Makarba", "SG Highway"] },
  makarba: { name: "Makarba", description: "Makarba Ahmedabad ka developing residential aur commercial locality hai. Yahan property options dekhein.", nearby: ["Prahlad Nagar", "Juhapura", "SG Highway"] },
  vastrapur: { name: "Vastrapur", description: "Vastrapur Ahmedabad ka well-known residential locality hai. Yahan ghar aur flat ke options dekhein.", nearby: ["Satellite", "Bodakdev", "Thaltej"] },
  bodakdev: { name: "Bodakdev", description: "Bodakdev Ahmedabad ka residential aur commercial locality hai. Yahan property kharidne aur rent par lene ke options dekhein.", nearby: ["Vastrapur", "Satellite", "Thaltej"] },
  thaltej: { name: "Thaltej", description: "Thaltej Ahmedabad ka important residential locality hai. Yahan property options dekhein.", nearby: ["Bodakdev", "Shilaj", "SG Highway"] },
  shilaj: { name: "Shilaj", description: "Shilaj Ahmedabad ke western side ka residential area hai. Yahan property buying aur renting ke options dekhein.", nearby: ["Thaltej", "Shela", "South Bopal"] },
  "sg-highway": { name: "SG Highway", description: "SG Highway Ahmedabad ka important commercial aur residential corridor hai. Yahan property options dekhein.", nearby: ["Thaltej", "Prahlad Nagar", "Bodakdev"] },
  bopal: { name: "Bopal", description: "Bopal Ahmedabad ka popular residential locality hai. Yahan ghar, flat aur anya property options dekhein.", nearby: ["South Bopal", "Ghuma", "Shela"] },
  "south-bopal": { name: "South Bopal", description: "South Bopal Ahmedabad ka residential locality hai. Yahan property buying aur renting ke options dekhein.", nearby: ["Bopal", "Shela", "Ghuma"] },
  shela: { name: "Shela", description: "Shela Ahmedabad ke western side ka residential locality hai. Yahan residential property options dekhein.", nearby: ["South Bopal", "Bopal", "Shilaj"] },
  ghuma: { name: "Ghuma", description: "Ghuma Ahmedabad ke Bopal-South Bopal area ke paas sthit locality hai. Yahan property options dekhein.", nearby: ["Bopal", "South Bopal", "Shela"] },
  gota: { name: "Gota", description: "Gota Ahmedabad ka residential locality hai. Yahan ghar, flat aur anya property options dekhein.", nearby: ["Chandlodia", "Jagatpur", "Tragad"] },
  jagatpur: { name: "Jagatpur", description: "Jagatpur Ahmedabad ka developing residential locality hai. Yahan property buying aur renting ke options dekhein.", nearby: ["Gota", "Chandlodia", "Tragad"] },
  chandlodia: { name: "Chandlodia", description: "Chandlodia Ahmedabad ka residential locality hai. Is area mein property options dekhein.", nearby: ["Gota", "Ranip", "Jagatpur"] },
  "science-city": { name: "Science City", description: "Science City Ahmedabad ka well-known locality hai. Yahan residential aur commercial property options dekhein.", nearby: ["Thaltej", "Sola", "Gota"] },
  sola: { name: "Sola", description: "Sola Ahmedabad ka residential area hai. Yahan property buying aur renting ke options dekhein.", nearby: ["Science City", "Gota", "Thaltej"] },
};

const areaGuides: Record<string, { overview: string; checks: string[] }> = {
  chandkheda: { overview: "Chandkheda mein ghar ya flat dekhte waqt family needs, daily travel aur budget compare karein.", checks: ["Carpet area aur parking check karein.", "Ownership papers aur maintenance verify karein."] },
  motera: { overview: "Motera mein residential ya commercial use aur roz ke travel route ko dhyan mein rakhein.", checks: ["Building approvals verify karein.", "Water supply aur approach road check karein."] },
  sabarmati: { overview: "Sabarmati mein purani aur nayi construction ki condition aur repair history samjhein.", checks: ["Building age inspect karein.", "Property tax aur dues poochhein."] },
  ranip: { overview: "Ranip mein family size, room layout aur daily needs tak pahunch ko priority dein.", checks: ["Ventilation dekhein.", "Water aur drainage check karein."] },
  naranpura: { overview: "Naranpura mein location, building maintenance aur ownership cost compare karein.", checks: ["Society charges poochhein.", "Title documents verify karein."] },
  vadaj: { overview: "Vadaj mein ghar ki actual condition aur aas-paas ke access ko visit karke jaanchein.", checks: ["Waterlogging poochhein.", "Parking inspect karein."] },
  navrangpura: { overview: "Navrangpura mein property ka residential ya commercial purpose clear karein.", checks: ["Permitted use verify karein.", "Parking aur access check karein."] },
  usmanpura: { overview: "Usmanpura mein ghar, office ya investment ke purpose ke hisaab se usable area compare karein.", checks: ["Usable area naapien.", "Payment aur possession terms padhein."] },
  paldi: { overview: "Paldi mein family requirements, building condition aur monthly maintenance compare karein.", checks: ["Common areas inspect karein.", "Water supply poochhein."] },
  vasna: { overview: "Vasna mein budget, exact location, construction quality aur commute compare karein.", checks: ["Physical inspection karein.", "Registry aur title verify karein."] },
  juhapura: { overview: "Juhapura mein legal documents, road access aur ghar ki condition ko priority dein.", checks: ["Title ki legal jaanch karayein.", "Utilities check karein."] },
  satellite: { overview: "Satellite mein property purpose, budget aur maintenance cost ka comparison karein.", checks: ["Permitted use verify karein.", "Parking aur security poochhein."] },
  "prahlad-nagar": { overview: "Prahlad Nagar mein home ya workplace needs ke hisaab se location aur facilities compare karein.", checks: ["Access aur parking check karein.", "Maintenance rules samjhein."] },
  makarba: { overview: "Makarba mein construction quality, possession status aur maintenance par dhyan dein.", checks: ["RERA status check karein.", "Possession terms verify karein."] },
  vastrapur: { overview: "Vastrapur mein family lifestyle, room layout aur travel requirements compare karein.", checks: ["Facilities ki availability dekhein.", "Carpet area compare karein."] },
  bodakdev: { overview: "Bodakdev mein residential ya commercial requirement ke mutabik location aur building specs jaanchein.", checks: ["Approvals verify karein.", "Parking aur lift inspect karein."] },
  thaltej: { overview: "Thaltej mein commute route, property type aur ownership budget pehle tay karein.", checks: ["Approach road check karein.", "Ownership papers dekhein."] },
  shilaj: { overview: "Shilaj mein ghar ya plot ke construction status, boundaries aur basic services verify karein.", checks: ["Plot measurement verify karein.", "Utilities confirm karein."] },
  "sg-highway": { overview: "SG Highway par residential ya commercial use, entry-exit aur traffic conditions evaluate karein.", checks: ["Approved use check karein.", "Parking arrangements dekhein."] },
  bopal: { overview: "Bopal mein flat ya house ke family requirements, maintenance aur commute ko priority dein.", checks: ["Society charges poochhein.", "Daily route check karein."] },
  "south-bopal": { overview: "South Bopal mein flat size, society facilities aur monthly expenses compare karein.", checks: ["Carpet area verify karein.", "Maintenance charges poochhein."] },
  shela: { overview: "Shela mein possession status, construction quality aur daily travel arrangements samjhein.", checks: ["Ready status confirm karein.", "Utility connections check karein."] },
  ghuma: { overview: "Ghuma mein house ya plot ki exact location, boundaries aur basic services verify karein.", checks: ["Plot records check karein.", "Water aur electricity confirm karein."] },
  gota: { overview: "Gota mein flat ya residential property ki building quality, location aur budget compare karein.", checks: ["Completion approvals dekhein.", "Parking aur water supply check karein."] },
  jagatpur: { overview: "Jagatpur mein construction details, possession terms aur daily connectivity compare karein.", checks: ["Completion details lein.", "Payment schedule padhein."] },
  chandlodia: { overview: "Chandlodia mein locality ki exact position, building condition aur daily needs compare karein.", checks: ["Physical inspection karein.", "Title aur dues verify karein."] },
  "science-city": { overview: "Science City mein residential ya commercial purpose, budget aur commute requirements dhyan mein rakhein.", checks: ["Permitted use verify karein.", "Maintenance cost poochhein."] },
  sola: { overview: "Sola mein ghar ki zaroorat, exact location aur ownership expenses compare karein.", checks: ["Ownership history verify karein.", "Road aur utility access check karein."] },
};

export function generateStaticParams() {
  return Object.keys(areas).map((area) => ({ area }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ area: string }>;
}): Promise<Metadata> {
  const { area } = await params;
  const location = areas[area];

  if (!location) {
    return {
      title: "Area Not Found",
      robots: { index: false, follow: true },
    };
  }

  const title = `Property in ${location.name}, Ahmedabad | RMS Real Estate`;
  const description = `${location.description} ${areaGuides[area].overview} Contact RMS Real Estate for property details in ${location.name}, Ahmedabad.`.slice(0, 300);
  const canonical = `${SITE_URL}/areas/${area}`;

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      locale: "en_IN",
      title,
      description,
      url: canonical,
      siteName: "RMS Real Estate",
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

export default async function AreaPage({
  params,
}: {
  params: Promise<{ area: string }>;
}) {
  const { area } = await params;
  const location = areas[area];

  if (!location) notFound();

  const allProperties: any[] = [];
  let offset = 0;
  const pageSize = 1000;
  let error: any = null;

  while (true) {
    const result = await supabase
      .from("properties")
      .select("id, title, property_code, locality, property_type, price, listing_type, status, created_at")
      .eq("status", "approved")
      .order("created_at", { ascending: false })
      .range(offset, offset + pageSize - 1);

    if (result.error) {
      error = result.error;
      break;
    }

    const batch = result.data || [];
    allProperties.push(...batch);

    if (batch.length < pageSize) break;
    offset += pageSize;
  }

  const normalizeArea = (value: string) =>
    value.toLowerCase().replace(/[^a-z0-9]/g, "");

  const properties = allProperties.filter((property) => {
    const propertyArea = normalizeArea(property.locality || "");
    const pageArea = normalizeArea(location.name);
    return propertyArea === pageArea;
  });

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Property in ${location.name}, Ahmedabad`,
    description: `${location.description} ${areaGuides[area].overview}`,
    url: `${SITE_URL}/areas/${area}`,
    isPartOf: {
      "@type": "WebSite",
      name: "RMS Real Estate",
      url: SITE_URL,
    },
  };

  return (
    <main style={{ maxWidth: "1000px", margin: "0 auto", padding: "35px 18px", color: "#222", lineHeight: 1.7 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <p style={{ color: "#987323", fontWeight: 600 }}>
        <Link href="/">RMS Real Estate</Link> / Ahmedabad / {location.name}
      </p>

      <h1 style={{ fontSize: "30px", fontWeight: 700 }}>
        Property in {location.name}, Ahmedabad
      </h1>

      <p>{location.description}</p>

      <section style={{ marginTop: "24px", padding: "20px", border: "1px solid #e5e0d5", borderRadius: "10px", background: "#fffdf8" }}>
        <h2 style={{ fontSize: "22px", marginTop: 0 }}>
          Local Property Guide: {location.name}
        </h2>
        <p>{areaGuides[area].overview}</p>
        <h3 style={{ fontSize: "18px" }}>
          Property dekhte waqt kya check karein?
        </h3>
        <ul>
          {areaGuides[area].checks.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>
          Property final karne se pehle original documents verify karein.
          Zaroorat par qualified property lawyer se salah lein.
          Availability aur details seller se confirm karein.
        </p>
      </section>

      <h2 style={{ fontSize: "22px", marginTop: "28px" }}>
        Buy or Rent Property in {location.name}
      </h2>

      <p>
        Find available properties in {location.name}, Ahmedabad.
        You can explore residential homes, flats, commercial spaces
        and other property options. Contact RMS Real Estate to ask
        about property availability, price and viewing details.
      </p>

      <h2 style={{ fontSize: "22px", marginTop: "28px" }}>
        Available Properties in {location.name}
      </h2>

      {error && (
        <p>
          Property listings abhi load nahi ho pa rahi hain.
          Kripya baad mein try karein.
        </p>
      )}

      {!error && properties.length === 0 && (
        <p>
          Filhal {location.name} ke liye koi approved property listing
          nahi mili. Nayi listings ke liye dobara check karein ya
          humse sampark karein.
        </p>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "18px", marginTop: "20px" }}>
        {properties.map((property) => (
          <article key={property.id} style={{ border: "1px solid #ddd", borderRadius: "9px", padding: "16px" }}>
            <h3>{property.title}</h3>
            <p>
              <strong>Property ID:</strong>{" "}
              {property.property_code || property.id}
            </p>
            <p>{property.locality}</p>
            <p>{property.property_type}</p>
            <p>
              {property.listing_type === "Rent" ? "For Rent" : "For Sale"}
            </p>
            <p style={{ fontWeight: 700 }}>
              ₹{Number(property.price).toLocaleString("en-IN")}
            </p>
            <Link
              href={`/property/${property.id}`}
              style={{ display: "inline-block", background: "#b58a35", color: "#fff", padding: "9px 16px", borderRadius: "6px", textDecoration: "none" }}
            >
              View Details
            </Link>
          </article>
        ))}
      </div>

      <h2 style={{ fontSize: "22px", marginTop: "28px" }}>
        Nearby Areas
      </h2>
      <ul>
        {location.nearby.map((nearby) => {
          const nearbySlug = Object.keys(areas).find(
            (slug) => areas[slug].name.toLowerCase() === nearby.toLowerCase()
          );

          return (
            <li key={nearby}>
              {nearbySlug ? (
                <Link href={`/areas/${nearbySlug}`}>{nearby}</Link>
              ) : (
                nearby
              )}
            </li>
          );
        })}
      </ul>

      <h2 style={{ fontSize: "22px", marginTop: "28px" }}>
        Other Ahmedabad Locations
      </h2>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        {Object.entries(areas)
          .filter(([slug]) => slug !== area)
          .map(([slug, item]) => (
            <Link key={slug} href={`/areas/${slug}`} style={{ color: "#8a6826" }}>
              {item.name}
            </Link>
          ))}
      </div>

      <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "30px" }}>
        <Link
          href="/contact"
          style={{ background: "#b58a35", color: "#fff", padding: "12px 22px", borderRadius: "7px", textDecoration: "none", fontWeight: 600 }}
        >
          Contact Us
        </Link>
        <Link
          href="/"
          style={{ border: "1px solid #b58a35", color: "#8a6826", padding: "12px 22px", borderRadius: "7px", textDecoration: "none", fontWeight: 600 }}
        >
          View Website
        </Link>
      </div>
    </main>
  );
}
