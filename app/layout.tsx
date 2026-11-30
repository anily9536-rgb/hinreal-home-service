
import type { Metadata } from "next";
import "./globals.css";
import SessionExitHandler from "@/components/SessionExitHandler";

const SITE_URL = "https://real-home-service.vercel.app";
const FEATURE_IMAGE =
  "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&h=630&q=85";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: "RMS Real Estate | Buy, Sell & Rent Property in Ahmedabad",
    template: "%s | RMS Real Estate Ahmedabad",
  },

  description:
    "Buy, sell and rent residential and commercial properties in Ahmedabad, Gujarat. Explore property listings with RMS Real Estate.",

  keywords: [
    "RMS Real Estate",
    "Real Estate Ahmedabad",
    "Property in Ahmedabad",
    "Flats for Sale in Ahmedabad",
    "House for Rent in Ahmedabad",
    "Commercial Property Ahmedabad",
  ],

  alternates: {
    canonical: SITE_URL,
  },

  verification: {
    google: "am0GcFsS7Aq1vKEjvrmF91GL328Nc1l1fInZmdk3_0M",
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
    siteName: "RMS Real Estate",
    title: "RMS Real Estate | Ahmedabad Property",
    description:
      "Buy, sell and rent properties in Ahmedabad, Gujarat.",
    images: [{
      url: FEATURE_IMAGE,
      width: 1200,
      height: 630,
      alt: "Premium property featured by RMS Real Estate Ahmedabad",
    }],
  },

  twitter: {
    card: "summary_large_image",
    title: "RMS Real Estate Ahmedabad",
    description: "Buy, sell and rent properties in Ahmedabad.",
    images: [FEATURE_IMAGE],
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

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "RMS Real Estate",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  image: FEATURE_IMAGE,
  telephone: "+918107788899",
  email: "rmsrealestatein@gmail.com",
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
