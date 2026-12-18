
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
  chandkheda: {
    overview: "Chandkheda mein property select karte waqt ghar ke size ke saath family ki daily routine, travel distance aur total ownership cost ka comparison karein. Flat, house ya plot mein se apni zaroorat ke mutabik option chunein.",
    checks: ["Carpet area aur built-up area ka difference samjhein.", "Parking aur society maintenance charges poochhein.", "Ownership documents aur property tax verify karein.", "Visit ke samay water supply aur ventilation check karein."]
  },
  motera: {
    overview: "Motera mein residential ya commercial property dekhte waqt pehle apna purpose clear karein. Property ki exact location, road access, building condition aur roz ke travel par hone wale kharch ko compare karein.",
    checks: ["Building approval aur permitted use verify karein.", "Approach road aur parking ki condition dekhein.", "Water supply aur drainage ki jankari lein.", "Payment schedule aur possession terms padhein."]
  },
  sabarmati: {
    overview: "Sabarmati mein property dekhte waqt construction ki age ke saath uski present condition samajhna zaroori hai. Purani building, renovated home aur naye construction ko repair cost aur maintenance ke hisaab se compare karein.",
    checks: ["Building ki age aur repair history poochhein.", "Property tax aur pending dues check karein.", "Seepage, cracks aur electrical condition inspect karein.", "Ownership chain aur registry documents verify karein."]
  },
  ranip: {
    overview: "Ranip mein ghar chunte waqt family size, room arrangement aur daily requirements ko dhyan mein rakhein. Sirf total price nahi, balki usable space aur monthly expenses ka bhi comparison karein.",
    checks: ["Bedrooms aur usable carpet area compare karein.", "Natural light aur ventilation dekhein.", "Water supply aur drainage check karein.", "Parking aur society rules samjhein."]
  },
  naranpura: {
    overview: "Naranpura mein property ka decision lene se pehle location, building maintenance aur ownership expenses ko ek saath compare karein. Resale ya rental purpose ho to property ki condition aur documents par bhi dhyan dein.",
    checks: ["Society maintenance aur other charges poochhein.", "Title documents aur ownership history verify karein.", "Building ke common areas inspect karein.", "Property tax aur utility dues check karein."]
  },
  vadaj: {
    overview: "Vadaj mein property visit karte waqt exact location aur building ki actual condition ko priority dein. Ghar ke andar ki condition ke saath aas-paas ke road access aur basic facilities ki availability bhi samjhein.",
    checks: ["Rainy season mein waterlogging ki history poochhein.", "Parking aur entry-exit inspect karein.", "Water pressure aur drainage check karein.", "Registry aur ownership papers verify karein."]
  },
  navrangpura: {
    overview: "Navrangpura mein property kharidne ya rent par lene se pehle residential ya commercial use ki requirement clear karein. Property ka permitted use, usable area aur access aapke purpose ke anukul hona chahiye.",
    checks: ["Property ka legally permitted use verify karein.", "Parking aur visitor access check karein.", "Building approvals aur title documents dekhein.", "Maintenance aur additional charges samjhein."]
  },
  usmanpura: {
    overview: "Usmanpura mein home, office ya investment ke purpose ke hisaab se property compare karein. Total area ke saath usable space, building facilities aur future maintenance expenses ko bhi samjhein.",
    checks: ["Actual usable area naap kar compare karein.", "Payment aur possession terms dhyan se padhein.", "Ownership documents verify karein.", "Building maintenance aur parking poochhein."]
  },
  paldi: {
    overview: "Paldi mein property select karte waqt family requirements, building condition aur monthly maintenance ko compare karein. Visit ke dauran ghar ke rooms, common areas aur basic utility arrangements ko check karein.",
    checks: ["Common areas aur building condition inspect karein.", "Water supply aur drainage ki jankari lein.", "Society charges aur rules poochhein.", "Title aur property tax records verify karein."]
  },
  vasna: {
    overview: "Vasna mein property dekhte waqt budget, exact location, construction quality aur daily commute ko saath mein evaluate karein. Property ke initial price ke alawa repair aur maintenance cost bhi calculate karein.",
    checks: ["Property ka physical inspection karein.", "Registry aur title documents verify karein.", "Electrical aur plumbing condition check karein.", "Parking aur road access dekhein."]
  },
  juhapura: {
    overview: "Juhapura mein property purchase ya rent se pehle legal paperwork, exact address aur building ki condition ko dhyan se samjhein. Property visit ke samay utilities aur access ki actual availability verify karein.",
    checks: ["Title documents ki legal jaanch karayein.", "Electricity aur water connections confirm karein.", "Building condition aur ventilation inspect karein.", "Property tax aur pending dues check karein."]
  },
  satellite: {
    overview: "Satellite mein property ka purpose, budget aur monthly maintenance cost pehle tay karein. Residential aur commercial options ko unke permitted use, location aur usable area ke hisaab se compare karein.",
    checks: ["Permitted property use verify karein.", "Parking aur building security check karein.", "Maintenance aur society rules samjhein.", "Ownership papers aur payment terms padhein."]
  },
  "prahlad-nagar": {
    overview: "Prahlad Nagar mein home ya workplace ke liye property dekhte waqt location, building facilities aur daily travel requirements compare karein. Commercial property mein permitted use aur access par khaas dhyan dein.",
    checks: ["Entry-exit aur parking arrangements dekhein.", "Building maintenance rules samjhein.", "Property approvals aur title verify karein.", "Monthly expenses aur additional charges poochhein."]
  },
  makarba: {
    overview: "Makarba mein property select karte waqt construction quality, possession status aur maintenance arrangements ko samjhein. Under-construction aur ready property ko alag-alag risks aur payment conditions ke hisaab se compare karein.",
    checks: ["Applicable RERA registration verify karein.", "Possession date aur agreement terms padhein.", "Construction quality aur common facilities inspect karein.", "Utility connections aur pending dues check karein."]
  },
  vastrapur: {
    overview: "Vastrapur mein property dekhte waqt family lifestyle, room layout aur daily travel requirements ko priority dein. Flat ke size ke saath society facilities aur monthly ownership expenses ka bhi comparison karein.",
    checks: ["Carpet area aur room layout compare karein.", "Facilities ki actual availability check karein.", "Parking aur maintenance charges poochhein.", "Building documents aur ownership verify karein."]
  },
  bodakdev: {
    overview: "Bodakdev mein residential ya commercial requirement ke mutabik property ki location aur building specifications compare karein. Purchase se pehle permitted use, construction details aur total expenses samajhna zaroori hai.",
    checks: ["Building approvals aur permitted use verify karein.", "Parking, lift aur common areas inspect karein.", "Title documents aur property tax check karein.", "Maintenance charges aur society rules samjhein."]
  },
  thaltej: {
    overview: "Thaltej mein property choose karne se pehle commute route, property type aur total ownership budget tay karein. Visit ke dauran actual road access, building quality aur available facilities ko check karein.",
    checks: ["Approach road aur entry-exit inspect karein.", "Ownership papers aur registry verify karein.", "Water, electricity aur drainage check karein.", "Carpet area aur maintenance cost compare karein."]
  },
  shilaj: {
    overview: "Shilaj mein house ya plot dekhte waqt construction status, land boundaries aur basic services ki availability confirm karein. Plot purchase mein measurement aur land records ko khas taur par verify karna chahiye.",
    checks: ["Plot measurement aur boundaries verify karein.", "Applicable land records aur title check karein.", "Water aur electricity availability confirm karein.", "Construction permission aur road access poochhein."]
  },
  "sg-highway": {
    overview: "SG Highway area mein residential ya commercial property dekhte waqt permitted use, entry-exit aur traffic conditions evaluate karein. Property ka actual access aur parking arrangement aapke intended use ke liye suitable hona chahiye.",
    checks: ["Approved property use verify karein.", "Parking aur entry-exit arrangements dekhein.", "Building approvals aur ownership papers check karein.", "Maintenance aur additional expenses samjhein."]
  },
  bopal: {
    overview: "Bopal mein flat ya house select karte waqt family requirements, society maintenance aur daily commute ko priority dein. Property ke total price ke saath usable space aur monthly expenses ka comparison karein.",
    checks: ["Society charges aur rules poochhein.", "Daily travel route aur road access check karein.", "Carpet area aur room layout compare karein.", "Ownership documents aur utility dues verify karein."]
  },
  "south-bopal": {
    overview: "South Bopal mein flat dekhte waqt property size, society facilities aur monthly expenses ko compare karein. Amenities ki list par hi bharosa na karein; visit ke samay unki actual condition aur availability check karein.",
    checks: ["Carpet area aur built-up area verify karein.", "Maintenance charges aur other expenses poochhein.", "Parking aur common facilities inspect karein.", "Possession status aur ownership papers check karein."]
  },
  shela: {
    overview: "Shela mein property choose karte waqt possession status, construction quality aur daily travel arrangements ko samjhein. Ready aur under-construction property ke payment terms aur completion details alag se verify karein.",
    checks: ["Ready possession ya expected date confirm karein.", "Water, electricity aur utility connections check karein.", "Applicable RERA details verify karein.", "Agreement aur payment schedule dhyan se padhein."]
  },
  ghuma: {
    overview: "Ghuma mein house ya plot ki exact location, boundaries aur basic services ko verify karein. Plot ke liye land records aur measurement, jabki constructed property ke liye building condition aur approvals check karein.",
    checks: ["Plot records aur boundaries verify karein.", "Water aur electricity availability confirm karein.", "Road access aur drainage inspect karein.", "Ownership history aur applicable permissions check karein."]
  },
  gota: {
    overview: "Gota mein flat ya residential property dekhte waqt building quality, exact location aur total budget compare karein. Property ki condition, possession status aur society ke monthly expenses ko purchase decision mein shamil karein.",
    checks: ["Applicable completion approvals dekhein.", "Parking aur water supply check karein.", "Carpet area aur maintenance charges compare karein.", "Title documents aur pending dues verify karein."]
  },
  jagatpur: {
    overview: "Jagatpur mein property select karte waqt construction details, possession terms aur daily connectivity compare karein. Agreement mein diye gaye payment schedule aur property specifications ko actual site condition se match karein.",
    checks: ["Completion aur possession details lein.", "Payment schedule aur agreement padhein.", "Building quality aur utilities inspect karein.", "Ownership documents aur approvals verify karein."]
  },
  chandlodia: {
    overview: "Chandlodia mein property dekhte waqt locality ki exact position, building condition aur daily needs ko compare karein. Ghar ya flat ki actual usability aur maintenance cost ko visit ke dauran samjhein.",
    checks: ["Property ka physical inspection karein.", "Title documents aur pending dues verify karein.", "Water supply aur drainage check karein.", "Parking aur road access inspect karein."]
  },
  "science-city": {
    overview: "Science City mein residential ya commercial property choose karte waqt intended use, budget aur commute requirements ko dhyan mein rakhein. Property ke permitted use, building facilities aur ownership cost ka comparison karein.",
    checks: ["Permitted use aur approvals verify karein.", "Maintenance cost aur society rules poochhein.", "Parking aur building access check karein.", "Ownership papers aur payment terms padhein."]
  },
  sola: {
    overview: "Sola mein property dekhte waqt ghar ki requirements, exact location aur ownership expenses compare karein. Property purchase se pehle road access, basic utilities aur building ki actual condition ko verify karein.",
    checks: ["Ownership history aur title verify karein.", "Road aur utility access check karein.", "Construction quality aur ventilation inspect karein.", "Property tax aur maintenance dues poochhein."]
  },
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
