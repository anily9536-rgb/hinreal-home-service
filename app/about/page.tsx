import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SITE_URL = "https://real-home-service.vercel.app";

export const metadata: Metadata = {
  title: "About RMS Real Estate | Ahmedabad Property Services",
  description:
    "Learn about RMS Real Estate, a property platform in Ahmedabad for buying, selling and renting residential and commercial properties.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "About RMS Real Estate",
    description:
      "Learn about RMS Real Estate and our property services in Ahmedabad, Gujarat.",
    url: `${SITE_URL}/about`,
    siteName: "RMS Real Estate",
    locale: "en_IN",
  },
};

export default function AboutPage() {
  return (
    <>
      <Header />

      <main className="container" style={{ padding: "30px 20px" }}>
        <h1>About RMS Real Estate</h1>

        <p>
          RMS Real Estate is a property platform serving customers
          interested in buying, selling and renting properties in
          Ahmedabad, Gujarat.
        </p>

        <h2>Who We Are</h2>
        <p>
          We provide a platform to explore residential properties,
          commercial spaces, apartments, villas and land.
          Customers can view property details and contact us
          for enquiries.
        </p>

        <h2>Our Mission</h2>
        <p>
          Our mission is to make property search, buying,
          selling and renting simpler and more convenient.
        </p>

        <h2>Our Services</h2>
        <ul>
          <li>Residential properties</li>
          <li>Commercial properties</li>
          <li>Properties for sale</li>
          <li>Properties for rent</li>
          <li>Land, apartments and villas</li>
        </ul>

        <h2>Why Choose RMS Real Estate?</h2>
        <ul>
          <li>Explore property listings online</li>
          <li>View property images and details</li>
          <li>Send property enquiries</li>
          <li>Contact us for property information</li>
        </ul>

        <h2>Our Location</h2>
        <p>
          RMS Real Estate serves customers looking for properties
          in Ahmedabad, Gujarat, India.
        </p>
      </main>

      <Footer />
    </>
  );
}
