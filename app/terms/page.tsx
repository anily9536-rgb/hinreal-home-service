import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SITE_URL = "https://real-home-service.vercel.app";

export const metadata: Metadata = {
  title: "Terms and Conditions | RMS Real Estate",
  description:
    "Read the terms and conditions for using RMS Real Estate, an Ahmedabad property platform for buying, selling and renting properties.",
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    title: "Terms and Conditions | RMS Real Estate",
    description:
      "Terms and conditions for using RMS Real Estate property services in Ahmedabad.",
    url: `${SITE_URL}/terms`,
    siteName: "RMS Real Estate",
    locale: "en_IN",
  },
};

export default function TermsPage() {
  return (
    <>
      <Header />

      <main className="container" style={{ padding: "30px 20px" }}>
        <h1>Terms and Conditions</h1>

        <p>
          Welcome to RMS Real Estate. By accessing or using
          this website, you agree to follow these terms
          and conditions.
        </p>

        <h2>1. Website Services</h2>
        <p>
          Our website provides property information and
          helps users explore properties for buying,
          selling and renting.
        </p>

        <h2>2. User Responsibilities</h2>
        <p>
          Users should provide accurate information when
          submitting enquiries or posting property details.
          Users must not misuse the website.
        </p>

        <h2>3. Property Listings</h2>
        <p>
          Property information is provided for general
          information. Availability, prices, images and
          other details may change. Users should confirm
          details before making a decision.
        </p>

        <h2>4. Independent Verification</h2>
        <p>
          Users should independently verify property
          ownership, approvals, legal documents and
          other relevant details before completing
          any property transaction.
        </p>

        <h2>5. Account Security</h2>
        <p>
          If you create an account, you are responsible
          for keeping your login credentials secure
          and for activity under your account.
        </p>

        <h2>6. External Links</h2>
        <p>
          Our website may contain links to third-party
          websites. We are not responsible for their
          content or services.
        </p>

        <h2>7. Changes to These Terms</h2>
        <p>
          We may update these terms when necessary.
          Updated terms will be published on this page.
        </p>

        <h2>8. Contact Us</h2>
        <p>
          For questions about these terms, contact
          RMS Real Estate.
        </p>

        <p>Email: rmsrealestatein@gmail.com</p>
        <p>Phone: 8107788899</p>
      </main>

      <Footer />
    </>
  );
}
