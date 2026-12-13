
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const SITE_URL = "https://real-home-service.vercel.app";
const companyEmail = "rmsrealestatein@gmail.com";
const companyPhone = "8107788899";

export const metadata: Metadata = {
  title: "Contact RMS Real Estate Ahmedabad",
  description:
    "Contact RMS Real Estate Ahmedabad for property buying, selling and rental enquiries. Call, email or WhatsApp our team.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ContactPage() {
  return (
    <>
      <Header />

      <main className="container" style={{ padding: "30px 20px" }}>
        <h1>Contact RMS Real Estate Ahmedabad</h1>

        <p>
          Property खरीदने, बेचने या किराए पर लेने की
          जानकारी के लिए RMS Real Estate से संपर्क करें।
        </p>

        <section>
          <h2>Company Contact Details</h2>

          <p>
            <strong>Company:</strong> RMS Real Estate
          </p>

          <p>
            <strong>Email:</strong>{" "}
            <a href={`mailto:${companyEmail}`}>
              {companyEmail}
            </a>
          </p>

          <p>
            <strong>Mobile:</strong>{" "}
            <a href={`tel:${companyPhone}`}>
              81077 88899
            </a>
          </p>

          <p>
            <a href={`https://wa.me/91${companyPhone}`}>
              WhatsApp पर संपर्क करें
            </a>
          </p>
        </section>

        <section>
          <h2>Our Services</h2>
          <ul>
            <li>Residential Property</li>
            <li>Commercial Property</li>
            <li>Property for Sale</li>
            <li>Property for Rent</li>
          </ul>
        </section>
      </main>

      <Footer />
    </>
  );
}
