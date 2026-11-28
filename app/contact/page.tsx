
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabase } from "@/lib/supabase";

const companyName = "Real Home Service";
const companyEmail = "anily9536@gmail.com";
const companyPhone = "9173086572";

export default function ContactPage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (mounted) {
        setLoggedIn(!!data.session);
        setChecked(true);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) {
        setLoggedIn(!!session);
        setChecked(true);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  return (
    <>
      <Header />

      <main className="container" style={{ padding: "30px 20px" }}>
        {!checked ? (
          <p>Loading...</p>
        ) : !loggedIn ? (
          <section style={{ textAlign: "center", padding: 30 }}>
            <h1>Customer Login Required</h1>
            <p>Contact details dekhne ke liye pehle Customer Login karein.</p>
            <Link href="/login">Customer Login</Link>
          </section>
        ) : (
          <>
            <h1>Contact Us</h1>

            <p>
              Real Home Service में आपका स्वागत है।
              Property से जुड़ी जानकारी के लिए हमसे संपर्क करें।
            </p>

            <section
              style={{
                border: "1px solid #ddd",
                borderRadius: 12,
                padding: 20,
                margin: "25px 0",
                maxWidth: 600,
              }}
            >
              <h2>Company Contact Details</h2>

              <p>
                <strong>Company:</strong> {companyName}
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
                  {companyPhone}
                </a>
              </p>

              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 12,
                  marginTop: 20,
                }}
              >
                <a href={`tel:${companyPhone}`}>📞 Call Us</a>

                <a href={`mailto:${companyEmail}`}>✉️ Email Us</a>

                <a
                  href={`https://wa.me/91${companyPhone}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </div>
            </section>

            <h2>Send Us Your Enquiry</h2>
            <p>
              Enquiry submit karne ke liye Home Page par
              available Enquiry Form ka use karein.
            </p>
          </>
        )}
      </main>

      <Footer />
    </>
  );
}
