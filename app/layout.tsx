
import type { Metadata } from "next";
import "./globals.css";
import SessionExitHandler from "@/components/SessionExitHandler";

const SITE_URL = "https://real-home-service.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  verification: {
    google: "am0GcFsS7Aq1vKEjvrmF91GL328Nc1l1fInZmdk3_0M",
  },

  title: {
    default: "Real Home Service | Buy, Sell & Rent Property in Ahmedabad",
    template: "%s | Real Home Service Ahmedabad",
  },

  description:
    "Find residential, commercial, apartment, villa and land properties for sale and rent in Ahmedabad, Gujarat. Explore property listings with Real Home Service.",

  keywords: [
    "Real Estate Ahmedabad",
    "Property in Ahmedabad",
    "Flats for Sale in Ahmedabad",
    "House for Rent in Ahmedabad",
    "Residential Property Ahmedabad",
    "Commercial Property Ahmedabad",
    "Land for Sale Ahmedabad",
    "Villas in Ahmedabad",
    "Buy Property Ahmedabad",
    "Rent Property Ahmedabad",
    "Real Home Service",
  ],

  alternates: {
    canonical: SITE_URL,
  },

  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Real Home Service",
    title: "Real Home Service | Ahmedabad Real Estate",
    description:
      "Explore properties for sale and rent in Ahmedabad, Gujarat.",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "Real Home Service",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Real Home Service",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: `${SITE_URL}/logo.png`,
  telephone: "+919173086572",
  email: "anily9536@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ahmedabad",
    addressRegion: "Gujarat",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Ahmedabad",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(businessSchema),
          }}
        />
        <SessionExitHandler />
        {children}
      </body>
    </html>
  );
}
