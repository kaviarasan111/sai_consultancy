import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Contact", href: "/contact" },
  ];

  const services = [
    { label: "Income Tax Filing", href: "/services#tax" },
    { label: "GST Registration", href: "/services#gst" },
    { label: "GST Returns", href: "/services#gst" },
    { label: "Company Registration", href: "/services#bizreg" },
    { label: "ROC Compliance", href: "/services#roc" },
  ];

  return (
    <footer
      style={{
        background: "linear-gradient(180deg, #ffffff 0%, #f8fffb 100%)",
        color: "#0f172a",
        padding: "72px 24px 28px",
        borderTop: "1px solid rgba(34,197,94,0.14)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.7)",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr",
            gap: 28,
            marginBottom: 40,
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 16,
                  background: "rgba(255,255,255,0.92)",
                  border: "1px solid rgba(34,197,94,0.14)",
                  boxShadow: "0 10px 24px rgba(15,23,42,0.06)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                  flexShrink: 0,
                }}
              >
                <img
                  src="/logo.png"
                  alt="SAI Consulting Services logo"
                  style={{ width: 38, height: 38, objectFit: "contain", background: "transparent", display: "block" }}
                />
              </div>
              <div>
                <div style={{ fontSize: 17, fontWeight: 800, color: "#0f172a", lineHeight: 1.1 }}>
                  SAI Consulting Services
                </div>
                <div
                  style={{
                    marginTop: 4,
                    fontSize: 10,
                    letterSpacing: "1.6px",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    color: "#16a34a",
                  }}
                >
                  Financial Advisory
                </div>
              </div>
            </div>

            <p style={{ fontSize: 14, lineHeight: 1.8, color: "#475569", maxWidth: 360, marginBottom: 22 }}>
              Expert financial and tax consulting for individuals and SMEs across Tamil Nadu. Led by R. Kaviarasan (B.Com).
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 14, color: "#475569" }}>
              <a href="tel:8667665285" style={{ color: "inherit", textDecoration: "none" }}>+91 86676 65285</a>
              <a href="mailto:kaviarasanraja14@yahoo.com" style={{ color: "inherit", textDecoration: "none" }}>kaviarasanraja14@yahoo.com</a>
              <a href="https://maps.app.goo.gl/wzhaFgb8u4omLHev6" target="_blank" rel="noreferrer" style={{ color: "inherit", textDecoration: "none" }}>Chennai, Tamil Nadu</a>
            </div>
          </div>

          <div>
            <h4 style={{ color: "#0f172a", fontSize: 13, fontWeight: 700, letterSpacing: "1.4px", textTransform: "uppercase", marginBottom: 20 }}>
              Quick Links
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  style={{ fontSize: 14, color: "#475569", textDecoration: "none" }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: "#0f172a", fontSize: 13, fontWeight: 700, letterSpacing: "1.4px", textTransform: "uppercase", marginBottom: 20 }}>
              Services
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {services.map((service) => (
                <a
                  key={service.label}
                  href={service.href}
                  style={{ fontSize: 14, color: "#475569", textDecoration: "none" }}
                >
                  {service.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ color: "#0f172a", fontSize: 13, fontWeight: 700, letterSpacing: "1.4px", textTransform: "uppercase", marginBottom: 20 }}>
              Social
            </h4>
            <div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
              {[
                { label: "Facebook", href: "https://www.facebook.com/share/1CrpC3BbML/", icon: <FaFacebookF /> },
                { label: "Instagram", href: "https://www.instagram.com/kaviarasanraja14?igsh=MW1pd2U4NmRidmticg==", icon: <FaInstagram /> },
                { label: "LinkedIn", href: "", icon: <FaLinkedinIn /> },
              ].map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer" style={{ width: 38, height: 38, borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center", background: "#fff", border: "1px solid rgba(34,197,94,0.14)", color: "#16a34a", textDecoration: "none", boxShadow: "0 8px 18px rgba(15,23,42,0.05)" }}>
                  <span style={{ fontSize: 14, lineHeight: 1, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{social.icon}</span>
                </a>
              ))}
            </div>
            <p style={{ fontSize: 13, lineHeight: 1.7, color: "#64748b", margin: 0 }}>
              Premium tax filing, GST support, and financial consulting with a clean modern service experience.
            </p>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(34,197,94,0.10)",
            paddingTop: 22,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <p style={{ fontSize: 13, color: "#64748b" }}>© {currentYear} SAI Consulting Services. All rights reserved.</p>
          <p style={{ fontSize: 13, color: "#64748b" }}>Crafted in Chennai</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
