// src/components/Header.jsx
import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { label: "Shop", href: "/" },
  { label: "Our Story", href: "/about" },
  { label: "How To Use", href: "/how-to-use" },
  { label: "Privacy Policy", href: "/privacy-policy" },

];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();
  const location = useLocation(); // get current path

  // Close when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  return (
    <header
      style={{
        width: "100%",
        background: "#fff",
        borderBottom: "1px solid #eee",
        padding: "0",
        boxSizing: "border-box",
        position: "relative",
        zIndex: 300,
      }}
      ref={menuRef}
    >
      <nav
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "18px 4vw",
          fontFamily: "Poppins, sans-serif",
          position: "relative",
        }}
      >
        {/* Logo */}
        <div
          style={{
            fontWeight: 700,
            fontSize: "1.5rem",
            color: "#1c2d56",
            letterSpacing: "0.02em",
          }}
        >
          Dr. Pimple Patch
        </div>

        {/* Desktop links */}
        <ul
          className="nav-links"
          style={{
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            gap: "2em",
            alignItems: "center",
          }}
        >
          {navItems.map((item) => (
            <li key={item.label} style={{ position: "relative" }}>
              {item.href.startsWith("#") ? (
                <a
                  href={item.href}
                  style={{
                    textDecoration: "none",
                    color: "#1c2d56",
                    fontWeight: 500,
                    fontSize: "1.15rem",
                    paddingBottom: "2px",
                    borderBottom:
                      location.pathname === item.href
                        ? "2px solid #1c2d56"
                        : "2px solid transparent",
                    transition: "border-bottom 0.2s",
                  }}
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  to={item.href}
                  style={{
                    textDecoration: "none",
                    color: "#1c2d56",
                    fontWeight: 500,
                    fontSize: "1.15rem",
                    paddingBottom: "2px",
                    borderBottom:
                      location.pathname === item.href
                        ? "2px solid #1c2d56"
                        : "2px solid transparent",
                    transition: "border-bottom 0.2s",
                  }}
                >
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Hamburger */}
        <button
          className="menu-btn"
          aria-label="Toggle menu"
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "6px",
          }}
          onClick={(e) => {
            e.stopPropagation();
            setMenuOpen(!menuOpen);
          }}
        >
          <div
            style={{
              width: "24px",
              height: "2px",
              background: "#1c2d56",
              margin: "5px 0",
            }}
          ></div>
          <div
            style={{
              width: "24px",
              height: "2px",
              background: "#1c2d56",
              margin: "5px 0",
            }}
          ></div>
          <div
            style={{
              width: "24px",
              height: "2px",
              background: "#1c2d56",
              margin: "5px 0",
            }}
          ></div>
        </button>
      </nav>

      {/* Mobile menu */}
      <ul
        className="mobile-nav"
        style={{
          listStyle: "none",
          margin: 0,
          padding: 0,
          display: menuOpen ? "flex" : "none",
          flexDirection: "column",
          position: "absolute",
          top: "68px",
          right: "4vw",
          background: "#fff",
          boxShadow: "0 2px 16px rgba(20,30,60,0.13)",
          borderRadius: "10px",
          padding: "16px 24px",
          gap: "12px",
          zIndex: 200,
        }}
      >
        {navItems.map((item) => (
          <li key={item.label}>
            {item.href.startsWith("#") ? (
              <a
                href={item.href}
                style={{
                  textDecoration: "none",
                  color: "#1c2d56",
                  fontWeight: 500,
                  fontSize: "1rem",
                  display: "block",
                  padding: "8px 0",
                  borderBottom: "1px solid #f0f0f0",
                }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ) : (
              <Link
                to={item.href}
                style={{
                  textDecoration: "none",
                  color: "#1c2d56",
                  fontWeight: 500,
                  fontSize: "1rem",
                  display: "block",
                  padding: "8px 0",
                  borderBottom: "1px solid #f0f0f0",
                }}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>

      <style>{`
        @media (max-width: 700px) {
          .nav-links {
            display: none !important;
          }
          .menu-btn {
            display: block !important;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;
