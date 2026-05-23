import { useEffect, useState } from "react";
import { NavLink, Link, useNavigate, useLocation } from "react-router-dom";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },

  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const showLogo = !logoError;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close mobile menu on route change / outside click */
  const close = () => setMenuOpen(false);

  /* Handle CTA click - scroll to contact section or navigate */
  const handleCTAclick = () => {
    if (location.pathname === "/") {
      const contactSection = document.getElementById("contact-section");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
        setMenuOpen(false);
      } else {
        navigate("/contact", { state: { slide: 0 } });
      }
    } else {
      // If on other pages, navigate to contact page
      navigate("/contact", { state: { slide: 0 } });
    }
    setMenuOpen(false);
  };

  return (
    <>
      {/* ── Keyframes injected once ─────────────────────────── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Cormorant+Garamond:wght@600;700&display=swap');

        .sai-navbar {
          font-family: 'DM Sans', sans-serif;
          position: sticky;
          top: 0;
          z-index: 1000;
          margin: 12px 16px 0;
          border-radius: 22px;
          background: rgba(255,255,255,0.55);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255,255,255,0.65);
          box-shadow: 0 16px 40px rgba(15, 23, 42, 0.08), 0 2px 6px rgba(15, 23, 42, 0.04);
          transition: background 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease, border-color 0.35s ease;
        }

        .sai-navbar.scrolled {
          background: rgba(255,255,255,0.82);
          border-color: rgba(187,247,208,0.9);
          box-shadow: 0 18px 50px rgba(15, 23, 42, 0.10), 0 2px 10px rgba(15, 23, 42, 0.05);
        }

        /* ── Desktop nav links ── */
        .sai-nav-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          font-size: 14.5px;
          font-weight: 500;
          color: #374151;
          text-decoration: none;
          padding: 6px 4px;
          transition: all 0.3s ease;
          letter-spacing: -0.2px;
        }
        
        .sai-nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #22c55e, #16a34a, #15803d);
          border-radius: 2px;
          transition: width 0.35s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .sai-nav-link:hover { 
          color: #16a34a;
          transform: translateY(-1px);
        }
        
        .sai-nav-link:hover::after { 
          width: 100%; 
        }
        
        .sai-nav-link.active { 
          color: #16a34a;
          font-weight: 600;
        }
        
        .sai-nav-link.active::after { 
          width: 100%;
          background: linear-gradient(90deg, #22c55e, #16a34a);
        }

        /* ── Mobile links ── */
        .sai-mobile-link {
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 16px;
          font-weight: 500;
          color: #1f2937;
          text-decoration: none;
          padding: 12px 16px;
          border-radius: 12px;
          transition: all 0.25s ease;
          position: relative;
          overflow: hidden;
        }
        
        .sai-mobile-link::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 3px;
          height: 100%;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          transform: scaleY(0);
          transition: transform 0.25s ease;
          border-radius: 0 2px 2px 0;
        }
        
        .sai-mobile-link:hover {
          background: linear-gradient(135deg, rgba(34,197,94,0.05), rgba(22,163,74,0.08));
          color: #16a34a;
          transform: translateX(4px);
        }
        
        .sai-mobile-link:hover::before {
          transform: scaleY(1);
        }
        
        .sai-mobile-link.active {
          background: linear-gradient(135deg, rgba(34,197,94,0.08), rgba(22,163,74,0.12));
          color: #16a34a;
          font-weight: 600;
        }
        
        .sai-mobile-link.active::before {
          transform: scaleY(1);
        }

        /* ── Mobile drawer ── */
        .sai-drawer {
          overflow: hidden;
          max-height: 0;
          opacity: 0;
          transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s ease;
        }
        
        .sai-drawer.open {
          max-height: 420px;
          opacity: 1;
        }

        /* ── Hamburger ── */
        .sai-ham { 
          display: flex; 
          flex-direction: column; 
          gap: 5px; 
          cursor: pointer; 
          padding: 8px; 
          border: none; 
          background: rgba(34,197,94,0.05);
          border-radius: 10px;
          transition: background 0.3s ease;
        }
        
        .sai-ham:hover {
          background: rgba(34,197,94,0.1);
        }
        
        .sai-ham span {
          display: block;
          height: 2px;
          width: 22px;
          background: #374151;
          border-radius: 2px;
          transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
          transform-origin: center;
        }
        
        .sai-ham.open span:nth-child(1) { 
          transform: translateY(7px) rotate(45deg);
          background: #16a34a;
        }
        
        .sai-ham.open span:nth-child(2) { 
          opacity: 0; 
          transform: scaleX(0); 
        }
        
        .sai-ham.open span:nth-child(3) { 
          transform: translateY(-7px) rotate(-45deg);
          background: #16a34a;
        }

        /* ── Enhanced CTA button with email icon ── */
        .sai-cta {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          color: #fff;
          font-size: 13.5px;
          font-weight: 600;
          padding: 10px 22px;
          border-radius: 999px;
          text-decoration: none;
          border: none;
          cursor: pointer;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
          box-shadow: 0 10px 22px rgba(34,197,94,0.22);
        }
        
        .sai-cta::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255,255,255,0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }
        
        .sai-cta:hover::before {
          width: 300px;
          height: 300px;
        }
        
        .sai-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(34,197,94,0.25);
        }
        
        .sai-cta:active {
          transform: translateY(0);
        }

        /* ── Logo styles ── */
        .sai-brand {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          text-decoration: none;
          min-height: 48px;
          transition: transform 0.3s ease;
        }
        
        .sai-brand:hover {
          transform: translateX(2px);
        }
        
        .sai-logo-container {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: #ffffff;
          border: 1px solid rgba(34,197,94,0.14);
          box-shadow: 0 8px 18px rgba(15, 23, 42, 0.06), inset 0 0 0 1px rgba(187,247,208,0.24);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          position: relative;
          transition: all 0.3s ease;
          overflow: hidden;
        }
        
        .sai-logo-container::after {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: radial-gradient(circle at 30% 30%, rgba(34,197,94,0.12), rgba(22,163,74,0.04));
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: -1;
        }
        
        .sai-brand:hover .sai-logo-container::after {
          opacity: 0.1;
        }
        
        .sai-logo-img {
          width: 38px;
          height: 38px;
          object-fit: contain;
          display: block;
          transition: transform 0.3s ease;
          border-radius: 50%;
        }
        
        .sai-brand:hover .sai-logo-img {
          transform: scale(1.05);
        }
        
        .sai-brand-copy {
          display: flex;
          flex-direction: column;
          justify-content: center;
          line-height: 1.15;
          transform: translateY(1px);
        }
        
        .sai-wordmark {
          font-family: 'Cormorant Garamond', serif;
          font-size: 18px;
          font-weight: 700;
          background: linear-gradient(135deg, #0f172a, #1f2937);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          letter-spacing: -0.2px;
        }
        
        .sai-sub {
          font-size: 8.5px;
          font-weight: 700;
          letter-spacing: 1.8px;
          text-transform: uppercase;
          background: linear-gradient(135deg, #22c55e, #16a34a);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
        }

        /* Active dot indicator (mobile) */
        .sai-mobile-link.active::after {
          content: '';
          width: 5px;
          height: 5px;
          background: #16a34a;
          border-radius: 50%;
          margin-left: auto;
          flex-shrink: 0;
        }

        /* Divider */
        .sai-divider {
          width: 1px;
          height: 28px;
          background: linear-gradient(135deg, #e5e7eb, #d1d5db);
          margin: 0 8px;
        }

        /* Responsive */
        @media (min-width: 769px) {
          .sai-ham, .sai-drawer { display: none !important; }
        }
        
        @media (max-width: 768px) {
          .sai-desktop-links { display: none !important; }
        }
      `}</style>

      <nav className={`sai-navbar${scrolled ? " scrolled" : ""}`}>
        {/* ── Top bar ─────────────────────────────────────────── */}
        <div style={{
          maxWidth: 1280,
          margin: "0 auto",
          padding: "0 24px",
          height: 74,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}>

          {/* Logo with your logo.png */}
          <Link to="/" onClick={close} className="sai-brand">
            <div className="sai-logo-container">
              {showLogo ? (
                <img
                  src="/logo.png"
                  alt="SAI Consulting Services logo"
                  className="sai-logo-img"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: "24px",
                  fontWeight: 700,
                  color: "#16a34a"
                }}>S</span>
              )}
            </div>
            <div className="sai-brand-copy">
              <span className="sai-wordmark">SAI Consulting</span>
              <span className="sai-sub">Services</span>
            </div>
          </Link>

          {/* Desktop links + CTA */}
          <div className="sai-desktop-links" style={{ display: "flex", alignItems: "center", gap: 26 }}>
            {navLinks.map(({ label, to }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) => `sai-nav-link${isActive ? " active" : ""}`}
                onClick={(e) => {
                  e.preventDefault();
                  setMenuOpen(false);
                  navigate(to, { state: { slide: 0 } });
                }}
              >
                {label}
              </NavLink>
            ))}

            <div className="sai-divider" />

            <button onClick={handleCTAclick} className="sai-cta">
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Consult Now
            </button>
          </div>

          {/* Hamburger */}
          <button
            className={`sai-ham${menuOpen ? " open" : ""}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>

        {/* ── Mobile drawer ───────────────────────────────────── */}
        <div className={`sai-drawer${menuOpen ? " open" : ""}`} aria-hidden={!menuOpen}>
          <div style={{
            padding: "12px 24px 28px",
            borderTop: "1px solid rgba(34,197,94,0.08)",
            background: "rgba(255,255,255,0.98)",
            backdropFilter: "blur(8px)",
          }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, marginBottom: 20 }}>
              {navLinks.map(({ label, to }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={to === "/"}
                  className={({ isActive }) => `sai-mobile-link${isActive ? " active" : ""}`}
                  onClick={(e) => { e.preventDefault(); setMenuOpen(false); navigate(to, { state: { slide: 0 } }); }}
                >
                  {label}
                </NavLink>
              ))}
            </div>

            {/* Mobile CTA */}
            <button
              onClick={handleCTAclick}
              className="sai-cta"
              style={{ 
                width: "100%", 
                justifyContent: "center", 
                borderRadius: 12, 
                padding: "12px 20px", 
                fontSize: 15,
                background: "linear-gradient(135deg, #22c55e, #16a34a)"
              }}
            >
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              Let’s Connect
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}