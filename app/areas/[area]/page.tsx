

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

const SITE_URL = "https://real-home-service.vercel.app";

const areas: Record<
  string,
  {
    name: string;
    description: string;
    nearby: string[];
  }
> = {
  chandkheda: {
    name: "Chandkheda",
    description:
      "Chandkheda Ahmedabad ka ek residential area hai. Yahan ghar, flat aur residential property kharidne ya rent par lene ki jankari ke liye Real Home Service se sampark kar sakte hain.",
    nearby: ["Motera", "Sabarmati", "Tragad"],
  },
  motera: {
    name: "Motera",
    description:
      "Motera Ahmedabad ka ek jaana-pehchana residential locality hai. Yahan residential aur commercial property ki jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Chandkheda", "Sabarmati", "Koteshwar"],
  },
  sabarmati: {
    name: "Sabarmati",
    description:
      "Sabarmati Ahmedabad ka purana aur viksit area hai. Is locality mein property kharidne ya rent par lene ke options ki jankari ke liye humse sampark karein.",
    nearby: ["Chandkheda", "Ranip", "Motera"],
  },
  ranip: {
    name: "Ranip",
    description:
      "Ranip Ahmedabad ka residential area hai. Yahan ghar aur anya property options ke baare mein jankari ke liye Real Home Service madad kar sakta hai.",
    nearby: ["Sabarmati", "Naranpura", "Vadaj"],
  },
  naranpura: {
    name: "Naranpura",
    description:
      "Naranpura Ahmedabad ka established residential locality hai. Yahan property buying aur renting se judi jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Ranip", "Vadaj", "Navrangpura"],
  },
  vadaj: {
    name: "Vadaj",
    description:
      "Vadaj Ahmedabad ka ek residential locality hai. Is area mein available property options ki jankari ke liye Real Home Service se sampark kar sakte hain.",
    nearby: ["Naranpura", "Ranip", "Usmanpura"],
  },
  navrangpura: {
    name: "Navrangpura",
    description:
      "Navrangpura Ahmedabad ka central locality hai. Yahan residential aur commercial property ki jankari aur assistance ke liye humse sampark karein.",
    nearby: ["Naranpura", "Usmanpura", "Paldi"],
  },
  usmanpura: {
    name: "Usmanpura",
    description:
      "Usmanpura Ahmedabad ka central area hai. Yahan property kharidne ya rent par lene ke liye Real Home Service se jankari le sakte hain.",
    nearby: ["Navrangpura", "Vadaj", "Ashram Road"],
  },
  paldi: {
    name: "Paldi",
    description:
      "Paldi Ahmedabad ka residential aur commercial locality hai. Yahan property options ke baare mein jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Vasna", "Navrangpura", "Juhapura"],
  },
  vasna: {
    name: "Vasna",
    description:
      "Vasna Ahmedabad ka residential area hai. Is locality mein ghar, flat aur anya property options ki jankari ke liye humse sampark karein.",
    nearby: ["Paldi", "Juhapura", "Makarba"],
  },
  juhapura: {
    name: "Juhapura",
    description:
      "Juhapura Ahmedabad ka ek bada residential locality hai. Yahan property buying aur renting se judi jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Vasna", "Makarba", "Prahlad Nagar"],
  },
  satellite: {
    name: "Satellite",
    description:
      "Satellite Ahmedabad ka popular residential locality hai. Yahan residential aur commercial property ki jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Bodakdev", "Vastrapur", "Prahlad Nagar"],
  },
  "prahlad-nagar": {
    name: "Prahlad Nagar",
    description:
      "Prahlad Nagar Ahmedabad ka residential aur commercial area hai. Yahan property buying aur renting ke options ki jankari ke liye humse sampark karein.",
    nearby: ["Satellite", "Makarba", "SG Highway"],
  },
  makarba: {
    name: "Makarba",
    description:
      "Makarba Ahmedabad ka developing residential aur commercial locality hai. Is area mein property options ki jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Prahlad Nagar", "Juhapura", "SG Highway"],
  },
  vastrapur: {
    name: "Vastrapur",
    description:
      "Vastrapur Ahmedabad ka well-known residential locality hai. Yahan ghar aur flat ki property information ke liye Real Home Service se sampark karein.",
    nearby: ["Satellite", "Bodakdev", "Thaltej"],
  },
  bodakdev: {
    name: "Bodakdev",
    description:
      "Bodakdev Ahmedabad ka residential aur commercial locality hai. Yahan property kharidne ya rent par lene ki jankari ke liye humse sampark karein.",
    nearby: ["Vastrapur", "Satellite", "Thaltej"],
  },
  thaltej: {
    name: "Thaltej",
    description:
      "Thaltej Ahmedabad ka important residential locality hai. Yahan property options aur real estate assistance ke liye Real Home Service se sampark karein.",
    nearby: ["Bodakdev", "Shilaj", "SG Highway"],
  },
  shilaj: {
    name: "Shilaj",
    description:
      "Shilaj Ahmedabad ke western side ka residential area hai. Yahan property buying aur renting ki jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Thaltej", "Shela", "South Bopal"],
  },
  "sg-highway": {
    name: "SG Highway",
    description:
      "SG Highway Ahmedabad ka important commercial aur residential corridor hai. Is area mein property information ke liye Real Home Service se sampark karein.",
    nearby: ["Thaltej", "Prahlad Nagar", "Bodakdev"],
  },
  bopal: {
    name: "Bopal",
    description:
      "Bopal Ahmedabad ka popular residential locality hai. Yahan ghar, flat aur anya property options ki jankari ke liye Real Home Service se sampark karein.",
    nearby: ["South Bopal", "Ghuma", "Shela"],
  },
  "south-bopal": {
    name: "South Bopal",
    description:
      "South Bopal Ahmedabad ka residential locality hai. Yahan property buying aur renting ke options ki jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Bopal", "Shela", "Ghuma"],
  },
  shela: {
    name: "Shela",
    description:
      "Shela Ahmedabad ke western side ka residential locality hai. Yahan residential property ki jankari aur assistance ke liye Real Home Service se sampark karein.",
    nearby: ["South Bopal", "Bopal", "Shilaj"],
  },
  ghuma: {
    name: "Ghuma",
    description:
      "Ghuma Ahmedabad ke Bopal-South Bopal area ke paas sthit locality hai. Yahan property options ki jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Bopal", "South Bopal", "Shela"],
  },
  gota: {
    name: "Gota",
    description:
      "Gota Ahmedabad ka residential locality hai. Yahan ghar, flat aur anya property options ke baare mein jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Chandlodia", "Jagatpur", "Tragad"],
  },
  jagatpur: {
    name: "Jagatpur",
    description:
      "Jagatpur Ahmedabad ka developing residential locality hai. Yahan property buying aur renting ki jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Gota", "Chandlodia", "Tragad"],
  },
  chandlodia: {
    name: "Chandlodia",
    description:
      "Chandlodia Ahmedabad ka residential locality hai. Is area mein property options ki jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Gota", "Ranip", "Jagatpur"],
  },
  "science-city": {
    name: "Science City",
    description:
      "Science City Ahmedabad ka well-known locality hai. Yahan residential aur commercial property ki jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Thaltej", "Sola", "Gota"],
  },
  sola: {
    name: "Sola",
    description:
      "Sola Ahmedabad ka residential area hai. Yahan property buying aur renting se judi jankari ke liye Real Home Service se sampark karein.",
    nearby: ["Science City", "Gota", "Thaltej"],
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

  if (!location) return {};

  return {
    title: `${location.name} Ahmedabad Property | Real Home Service`,
    description: `${location.description} Real Home Service Ahmedabad mein property assistance ke liye sampark karein.`,
    alternates: {
      canonical: `${SITE_URL}/areas/${area}`,
    },
    openGraph: {
      title: `${location.name} Ahmedabad Real Estate | Real Home Service`,
      description: location.description,
      url: `${SITE_URL}/areas/${area}`,
      siteName: "Real Home Service",
      type: "website",
    },
    robots: {
      index: true,
      follow: true,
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

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${location.name} Ahmedabad Property`,
    description: location.description,
    url: `${SITE_URL}/areas/${area}`,
    isPartOf: {
      "@type": "WebSite",
      name: "Real Home Service",
      url: SITE_URL,
    },
  };

  return (
    <main
      style={{
        maxWidth: "1000px",
        margin: "0 auto",
        padding: "35px 18px",
        color: "#222",
        lineHeight: 1.7,
      }}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />

      <p style={{ color: "#987323", fontWeight: 600 }}>
        Real Home Service / Ahmedabad / {location.name}
      </p>

      <h1 style={{ fontSize: "30px", fontWeight: 700 }}>
        Property in {location.name}, Ahmedabad
      </h1>

      <p>{location.description}</p>

      <h2 style={{ fontSize: "22px", marginTop: "28px" }}>
        Property Buying and Renting in {location.name}
      </h2>

      <p>
        Agar aap {location.name} mein property kharidna ya rent par lena
        chahte hain, to property ka type, budget aur location ki
        requirements ke saath Real Home Service se sampark karein.
      </p>

      <h2 style={{ fontSize: "22px", marginTop: "28px" }}>
        Nearby Areas
      </h2>

      <ul>
        {location.nearby.map((nearby) => (
          <li key={nearby}>
            {nearby}
          </li>
        ))}
      </ul>

      <h2 style={{ fontSize: "22px", marginTop: "28px" }}>
        Current Property Availability
      </h2>

      <p>
        Filhal {location.name} ke liye website par koi confirmed
        property listing available nahi hai. Nayi property listings
        upload hone par website par update ki jayengi.
      </p>

      <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "25px" }}>
        <Link
          href="/contact"
          style={{
            background: "#b58a35",
            color: "#fff",
            padding: "12px 22px",
            borderRadius: "7px",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          Contact Us
        </Link>

        <Link
          href="/"
          style={{
            border: "1px solid #b58a35",
            color: "#8a6826",
            padding: "12px 22px",
            borderRadius: "7px",
            textDecoration: "none",
            fontWeight: 600,
          }}
        >
          View Website
        </Link>
      </div>

      <h2 style={{ fontSize: "22px", marginTop: "35px" }}>
        Other Ahmedabad Locations
      </h2>

      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        {Object.entries(areas)
          .filter(([slug]) => slug !== area)
          .map(([slug, item]) => (
            <Link
              key={slug}
              href={`/areas/${slug}`}
              style={{ color: "#8a6826" }}
            >
              {item.name}
            </Link>
          ))}
      </div>
    </main>
  );
}
