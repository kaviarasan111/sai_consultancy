import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { id: "home", label: "Home", href: "/" },
    { id: "about", label: "About Us", href: "/about" },
    { id: "services", label: "Services", href: "/services" },
    { id: "contact", label: "Contact", href: "/contact" },
  ];

  const services = [
    { id: "tax", label: "Income Tax Filing", href: "/services#tax" },
    { id: "gst-reg", label: "GST Registration", href: "/services#gst" },
    { id: "gst-ret", label: "GST Returns", href: "/services#gst" },
    { id: "company", label: "Company Registration", href: "/services#bizreg" },
    { id: "roc", label: "ROC Compliance", href: "/services#roc" },
  ];

 

  const social = [
    { id: "fb", href: "https://www.facebook.com/share/1CrpC3BbML/", icon: <FaFacebookF /> },
    { id: "ig", href: "https://www.instagram.com/kaviarasanraja14?igsh=MW1pd2U4NmRidmticg==", icon: <FaInstagram /> },
    { id: "li", href: "https://www.linkedin.com/in/kaviarasan-raja-b96314214?utm_source=share_via&utm_content=profile&utm_medium=member_android", icon: <FaLinkedinIn /> },
  ];

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div className="footer-card footer-card--about">
            <div className="brand">
              <img src="/logo.png" alt="SAI Consulting Services logo" className="brand-logo" />
              <div>
                <div className="brand-title">SAI Consulting Services</div>
                <div className="brand-sub">Financial Advisory</div>
              </div>
            </div>

            <p className="muted">Expert financial and tax consulting for individuals and SMEs across Tamil Nadu. Led by R. Kaviarasan (B.Com).</p>

            <div className="contact-list">
              <a href="tel:8667665285">+91 86676 65285</a>
              <a href="mailto:kaviarasanraja14@yahoo.com">kaviarasanraja14@yahoo.com</a>
              <a href="https://maps.app.goo.gl/wzhaFgb8u4omLHev6" target="_blank" rel="noreferrer">Chennai, Tamil Nadu</a>
            </div>

            <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
              {social.map((s) => (
                <a key={s.id} href={s.href} target="_blank" rel="noreferrer" style={{ width: 38, height: 38, borderRadius: 999, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', background: '#fff', border: '1px solid rgba(34,197,94,0.14)', color: '#16a34a', textDecoration: 'none', boxShadow: '0 8px 18px rgba(15,23,42,0.05)' }}>
                  <span style={{ fontSize: 14, lineHeight: 1 }}>{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer-card">
            <h4 className="card-title">Quick Links</h4>
            <ul className="card-list">
              {quickLinks.map((l) => (
                <li key={l.id}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div className="footer-card">
            <h4 className="card-title">Services</h4>
            <ul className="card-list">
              {services.map((s) => (
                <li key={s.id}><a href={s.href}>{s.label}</a></li>
              ))}
            </ul>
          </div>

          

        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-left">© {currentYear} SAI Consulting Services. All rights reserved.</div>
          <div className="footer-bottom-right">Crafted in Chennai</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
