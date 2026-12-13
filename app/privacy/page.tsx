import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SITE_URL = "https://real-home-service.vercel.app";

export const metadata: Metadata = {
  title: "Privacy Policy | RMS Real Estate Ahmedabad",
  description:
    "Read the privacy policy of RMS Real Estate Ahmedabad to understand how website and enquiry information is collected and used.",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "Privacy Policy | RMS Real Estate",
    description:
      "Learn how RMS Real Estate handles information submitted through its website.",
    url: `${SITE_URL}/privacy`,
    siteName: "RMS Real Estate",
    locale: "en_IN",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <Header />

      <main className="container" style={{ padding: "30px 20px" }}>
        <h1>Privacy Policy</h1>

        <p>
          Welcome to RMS Real Estate. We respect your privacy
          and explain below how information submitted through
          our website may be used.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          We may collect information such as your name,
          email address, phone number and property enquiry
          details when you use our website.
        </p>

        <h2>2. How We Use Your Information</h2>
        <p>
          We may use submitted information to respond to
          enquiries, provide property-related services
          and improve our website.
        </p>

        <h2>3. Information Security</h2>
        <p>
          We take reasonable steps to protect information
          submitted through our website. However, no
          internet transmission or storage method can
          be guaranteed to be completely secure.
        </p>

        <h2>4. Sharing of Information</h2>
        <p>
          We do not sell personal information. Information
          may be shared when needed to respond to your
          request, provide a service or comply with
          applicable law.
        </p>

        <h2>5. Cookies</h2>
        <p>
          Our website may use cookies or similar
          technologies to support website functionality
          and improve user experience.
        </p>

        <h2>6. External Links</h2>
        <p>
          Our website may contain links to external
          websites. We are not responsible for the
          privacy practices of those websites.
        </p>

        <h2>7. Contact Us</h2>
        <p>
          For privacy-related questions, contact RMS
          Real Estate at:
        </p>

        <p>
          Email: rmsrealestatein@gmail.com
        </p>

        <p>
          Phone: 8107788899
        </p>

        <p>
          Last Updated: December 2026
        </p>
      </main>

      <Footer />
    </>
  );
}
