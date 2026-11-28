
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    let mounted = true;

    async function checkSession() {
      const { data } = await supabase.auth.getSession();
      if (mounted) setLoggedIn(!!data.session);
    }

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (mounted) setLoggedIn(!!session);
    });

    document.body.classList.add("public-site");

    return () => {
      mounted = false;
      subscription.unsubscribe();
      document.body.classList.remove("public-site");
    };
  }, []);

  async function handleLogout() {
    await fetch("/api/logout", { method: "POST" });
    await supabase.auth.signOut();
    setLoggedIn(false);
    setMenuOpen(false);
    router.push("/");
    router.refresh();
  }

  const linkStyle = {
    color: "#10264A",
    textDecoration: "none",
    fontSize: "15px",
    fontWeight: 700,
    padding: "8px 4px",
  };

  const buttonStyle = {
    background: "#C9A34A",
    color: "#10264A",
    border: "1px solid #A77B25",
    borderRadius: "7px",
    padding: "9px 13px",
    fontWeight: 800,
    cursor: "pointer",
    textDecoration: "none",
    textAlign: "center" as const,
  };

  return (
    <header
      style={{
        width: "100%",
        padding: "10px 15px",
        background: "#10264A",
        borderBottom: "3px solid #C9A34A",
        boxSizing: "border-box",
        position: "relative",
        zIndex: 1000,
      }}
    >
      <style jsx>{`
        .desktop-links {
          display: flex;
          align-items: center;
          gap: 13px;
        }
        .menu-button {
          display: none;
        }
        @media (max-width: 700px) {
          .desktop-links {
            display: none;
          }
          .menu-button {
            display: flex;
          }
        }
      `}</style>

      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          width: "100%",
          gap: 10,
        }}
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 9,
            minWidth: 0,
            color: "#fff",
            textDecoration: "none",
            fontSize: "clamp(14px, 2.5vw, 21px)",
            fontWeight: 800,
            whiteSpace: "nowrap",
          }}
        >
          <img
            src="/customer-logo.png"
            alt="Real Home Service logo"
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              objectFit: "cover",
              flexShrink: 0,
              border: "2px solid #C9A34A",
            }}
          />
          Real Home Service
        </Link>

        <div className="desktop-links">
          <Link href="/" style={{ ...linkStyle, color: "#fff" }}>Home</Link>
          <Link href="/about" style={{ ...linkStyle, color: "#fff" }}>About</Link>
          {loggedIn && (
  <Link href="/contact" style={{ ...linkStyle, color: "#fff" }}>
    Contact
  </Link>
)}

          {loggedIn ? (
            <button type="button" onClick={handleLogout} style={buttonStyle}>
              Logout
            </button>
          ) : (
            <>
              <Link href="/login" style={buttonStyle}>Customer Login</Link>
              <Link href="/register" style={buttonStyle}>Register</Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{
            fontSize: 25,
            width: 43,
            height: 43,
            border: 0,
            background: "#F8F3E9",
            borderRadius: 8,
            cursor: "pointer",
            color: "#10264A",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {menuOpen && (
        <div
          style={{
            position: "absolute",
            right: 12,
            top: 65,
            width: 230,
            background: "#10264A",
            border: "2px solid #C9A34A",
            borderRadius: 10,
            padding: 15,
            boxShadow: "0 5px 20px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            zIndex: 9999,
          }}
        >
          <Link href="/" style={{ ...linkStyle, color: "#fff" }} onClick={() => setMenuOpen(false)}>Home</Link>
          <Link href="/about" style={{ ...linkStyle, color: "#fff" }} onClick={() => setMenuOpen(false)}>About</Link>
          {loggedIn && (
  <Link
    href="/contact"
    style={{ ...linkStyle, color: "#fff" }}
    onClick={() => setMenuOpen(false)}
  >
    Contact
  </Link>
)}

          {loggedIn ? (
            <button type="button" onClick={handleLogout} style={buttonStyle}>Logout</button>
          ) : (
            <>
              <Link href="/login" style={buttonStyle} onClick={() => setMenuOpen(false)}>Customer Login</Link>
              <Link href="/register" style={buttonStyle} onClick={() => setMenuOpen(false)}>Register</Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
