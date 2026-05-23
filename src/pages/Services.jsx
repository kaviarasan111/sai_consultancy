import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiAward, FiCheckCircle, FiDollarSign, FiZap } from "react-icons/fi";

/* ── Scroll-reveal hook ── */
const useReveal = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add("revealed"); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
};

const Reveal = ({ children, delay = 0, className = "" }) => {
  const ref = useReveal();
  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};

/* ── Data ── */
const SERVICES = [
  {
    id: "tax",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
        <rect x="8" y="4" width="32" height="40" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5"/>
        <path d="M16 16h16M16 24h16M16 32h10" stroke="#16a34a" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="36" cy="36" r="8" fill="#16a34a"/>
        <path d="M33 36l2 2 4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Income Tax Filing",
    short: "Accurate, timely ITR filing for salaried, self-employed & business individuals.",
    color: "#16a34a",
    includes: ["ITR-1 to ITR-6 filing", "Computation of income & tax", "Form 16 analysis", "Refund tracking", "Revised return filing"],
    forWhom: "Salaried employees, freelancers, consultants, business owners, NRIs",
    benefits: ["Avoid penalties and interest", "Maximize eligible deductions", "Hassle-free online process", "Expert review before submission"],
  },
  {
    id: "gst",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
        <rect x="4" y="12" width="40" height="28" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5"/>
        <path d="M4 20h40" stroke="#16a34a" strokeWidth="1.5"/>
        <circle cx="14" cy="30" r="4" fill="#16a34a"/>
        <path d="M22 28h14M22 32h10" stroke="#16a34a" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 8h16" stroke="#16a34a" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "GST Registration & Returns",
    short: "End-to-end GST compliance — registration, monthly returns & advisory.",
    color: "#15803d",
    includes: ["New GST registration", "GSTR-1, 3B, 9 filing", "Input tax credit reconciliation", "E-way bill support", "GST audit assistance"],
    forWhom: "Businesses with turnover above threshold, e-commerce sellers, exporters/importers",
    benefits: ["Stay 100% GST compliant", "Avoid late fees & notices", "Claim maximum ITC", "Expert guidance on GST law changes"],
  },
  {
    id: "bizreg",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
        <rect x="6" y="18" width="36" height="26" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5"/>
        <path d="M18 18v-6a6 6 0 0112 0v6" stroke="#16a34a" strokeWidth="1.5"/>
        <rect x="20" y="26" width="8" height="10" rx="2" fill="#16a34a"/>
        <circle cx="38" cy="10" r="6" fill="#16a34a"/>
        <path d="M35.5 10l1.5 1.5 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Business Registration",
    short: "Set up your startup, company or firm the right way — fast and fully compliant.",
    color: "#16a34a",
    includes: ["Sole Proprietorship / Partnership", "Private Limited Company (MCA)", "LLP Registration", "MSME / Udyam Registration", "Trade License & Shops Act"],
    forWhom: "Entrepreneurs, startups, freelancers formalizing their business, existing firms expanding",
    benefits: ["Legal recognition & protection", "Open business bank accounts", "Access to government schemes", "Build client & investor trust"],
  },
  {
    id: "accounting",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
        <rect x="6" y="6" width="36" height="36" rx="4" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5"/>
        <path d="M14 24h6M28 24h6M24 14v6M24 28v6" stroke="#16a34a" strokeWidth="2" strokeLinecap="round"/>
        <rect x="18" y="18" width="12" height="12" rx="2" fill="#16a34a" opacity=".2"/>
        <rect x="20" y="20" width="8" height="8" rx="1" fill="#16a34a"/>
      </svg>
    ),
    title: "Accounting & Bookkeeping",
    short: "Organized, accurate books so you always know where your business stands.",
    color: "#15803d",
    includes: ["Daily / monthly bookkeeping", "Bank reconciliation", "P&L and Balance Sheet", "Accounts payable/receivable", "Tally & cloud accounting"],
    forWhom: "Small businesses, retailers, service firms, growing startups needing clean records",
    benefits: ["Real-time financial visibility", "Audit-ready books at all times", "Informed business decisions", "Stress-free year-end filing"],
  },
  {
    id: "consulting",
    icon: (
      <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" width="40" height="40">
        <circle cx="24" cy="18" r="10" fill="#dcfce7" stroke="#16a34a" strokeWidth="1.5"/>
        <path d="M24 14v4l3 2" stroke="#16a34a" strokeWidth="2" strokeLinecap="round"/>
        <path d="M10 40c0-7.732 6.268-14 14-14s14 6.268 14 14" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="38" cy="38" r="6" fill="#16a34a"/>
        <path d="M36 38l1.5 1.5 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Financial Consulting",
    short: "Strategic advice on investments, cash flow, tax planning & business growth.",
    color: "#16a34a",
    includes: ["Personal financial planning", "Tax-saving strategies", "Cash flow management", "Business profitability review", "Investment advisory"],
    forWhom: "Individuals planning finances, business owners seeking growth, anyone needing a financial roadmap",
    benefits: ["Clarity on your financial position", "Legally minimize tax liability", "Grow wealth systematically", "Personalized, unbiased advice"],
  },
];

const FAQS = [
  { q: "What documents are needed for income tax filing?", a: "You'll typically need your PAN card, Aadhaar, Form 16 (salaried), bank statements, and investment proof documents such as 80C receipts, insurance premiums, and home loan interest certificates." },
  { q: "How long does GST registration take?", a: "GST registration is usually completed within 3–7 working days after all documents are submitted correctly. We handle the entire process on your behalf." },
  { q: "Can you register my business end-to-end?", a: "Absolutely. From choosing the right business structure to obtaining all required registrations and licenses, we manage the full setup process so you can focus on your business." },
  { q: "Do you offer monthly accounting packages?", a: "Yes. We offer flexible monthly retainer packages for bookkeeping and accounting tailored to the size and complexity of your business." },
  { q: "Is financial consulting only for large businesses?", a: "Not at all. Our consulting services are available for individuals, freelancers, and small businesses — anyone who wants a clearer picture of their finances and how to improve them." },
];

const WHY = [
  { icon: FiAward, title: "Experienced Professionals", desc: "Over a decade of hands-on expertise in taxation, compliance, and financial advisory across diverse industries." },
  { icon: FiCheckCircle, title: "Reliable & Accurate", desc: "Every filing and document is reviewed for accuracy before submission — zero errors, zero compliance risks." },
  { icon: FiDollarSign, title: "Affordable Pricing", desc: "Transparent fee structures with no hidden charges. Premium financial guidance at prices that make sense for every budget." },
  { icon: FiZap, title: "Quick Turnaround", desc: "We respect your time and deadlines. Most services are delivered well before due dates with proactive communication." },
];

/* ── FAQ Item ── */
const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div
      style={{
        border: "1.5px solid",
        borderColor: open ? "#86efac" : "#e5e7eb",
        borderRadius: 16,
        background: open ? "#f0fdf4" : "#fff",
        overflow: "hidden",
        transition: "border-color .25s, background .25s",
        marginBottom: 12,
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "20px 24px",
          background: "none",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
          gap: 12,
        }}
      >
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.97rem", color: "#14532d", lineHeight: 1.4 }}>{q}</span>
        <span style={{
          width: 28, height: 28, borderRadius: "50%", background: open ? "#16a34a" : "#f0fdf4",
          border: "1.5px solid", borderColor: open ? "#16a34a" : "#bbf7d0",
          display: "flex", alignItems: "center", justifyContent: "center",
          flexShrink: 0, transition: "background .25s, border-color .25s, transform .3s",
          transform: open ? "rotate(45deg)" : "rotate(0deg)",
          color: open ? "#fff" : "#16a34a", fontSize: "1.2rem", fontWeight: 300,
        }}>+</span>
      </button>
      <div style={{
        maxHeight: open ? 200 : 0,
        overflow: "hidden",
        transition: "max-height .35s ease",
      }}>
        <p style={{ padding: "0 24px 20px", fontFamily: "'DM Sans', sans-serif", fontSize: "0.92rem", color: "#4b5563", lineHeight: 1.8, margin: 0 }}>{a}</p>
      </div>
    </div>
  );
};

/* ── Service Detail Modal/Expandable ── */
const ServiceDetail = ({ service }) => {
  const [open, setOpen] = useState(false);
  return (
    <div id={service.id} style={{
      background: "#fff",
      border: "1.5px solid",
      borderColor: open ? "#86efac" : "#e5e7eb",
      borderRadius: 24,
      overflow: "hidden",
      transition: "border-color .3s, box-shadow .3s, transform .3s",
      boxShadow: open ? "0 20px 60px rgba(22,163,74,.12)" : "0 4px 20px rgba(0,0,0,.04)",
      transform: open ? "translateY(-4px)" : "translateY(0)",
      cursor: "default",
    }}
      onMouseEnter={e => { if (!open) e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(22,163,74,.13)"; e.currentTarget.style.borderColor = "#86efac"; }}
      onMouseLeave={e => { if (!open) e.currentTarget.style.transform = "translateY(0)"; if (!open) e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,.04)"; if (!open) e.currentTarget.style.borderColor = "#e5e7eb"; }}
    >
      {/* Card top */}
      <div style={{ padding: "32px 28px 24px" }}>
        <div style={{
          width: 64, height: 64,
          background: "#f0fdf4",
          border: "1.5px solid #bbf7d0",
          borderRadius: 16,
          display: "flex", alignItems: "center", justifyContent: "center",
          marginBottom: 20,
        }}>
          {service.icon}
        </div>
        <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", fontWeight: 700, color: "#14532d", marginBottom: 10 }}>{service.title}</h3>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem", color: "#4b5563", lineHeight: 1.75, marginBottom: 20 }}>{service.short}</p>
        <button
          onClick={() => setOpen(!open)}
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: open ? "#16a34a" : "transparent",
            color: open ? "#fff" : "#16a34a",
            border: "1.5px solid #16a34a",
            borderRadius: 100, padding: "8px 20px",
            fontFamily: "'DM Sans', sans-serif", fontSize: "0.83rem", fontWeight: 600,
            cursor: "pointer", transition: "background .25s, color .25s",
          }}
        >
          {open ? "Show Less" : "View Details"}
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform .3s" }}>
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </button>
      </div>

      {/* Expanded detail */}
      <div style={{ maxHeight: open ? 500 : 0, overflow: "hidden", transition: "max-height .4s ease" }}>
        <div style={{ padding: "0 28px 28px", borderTop: "1.5px solid #f0fdf4" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 20 }}>
            <div>
              <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "#16a34a", marginBottom: 10, fontFamily: "'DM Sans', sans-serif" }}>What's Included</div>
              {service.includes.map(i => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0, marginTop: 2 }}><path d="M20 6L9 17l-5-5"/></svg>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.83rem", color: "#374151", lineHeight: 1.5 }}>{i}</span>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: "#16a34a", marginBottom: 10, fontFamily: "'DM Sans', sans-serif" }}>Key Benefits</div>
              {service.benefits.map(b => (
                <div key={b} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 8 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#16a34a", flexShrink: 0, marginTop: 5 }} />
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.83rem", color: "#374151", lineHeight: 1.5 }}>{b}</span>
                </div>
              ))}
              <div style={{ marginTop: 14, padding: "10px 14px", background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 10 }}>
                <div style={{ fontSize: "10px", fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: "#15803d", marginBottom: 4, fontFamily: "'DM Sans', sans-serif" }}>Ideal For</div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem", color: "#374151", lineHeight: 1.6, margin: 0 }}>{service.forWhom}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ── Styles ── */
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #fff; color: #1a2e1a; overflow-x: hidden; }

  @keyframes floatSoft {
    0%, 100% { transform: translateY(0px); }
    50% { transform: translateY(-7px); }
  }
  @keyframes pulseRing {
    0%, 100% { box-shadow: 0 0 0 0 rgba(22,163,74,.22); }
    70% { box-shadow: 0 0 0 12px rgba(22,163,74,0); }
  }
  @keyframes drift {
    0%, 100% { transform: translate3d(0,0,0); }
    50% { transform: translate3d(8px,-6px,0); }
  }
  @keyframes fadePop {
    from { opacity: 0; transform: translateY(14px) scale(.98); }
    to { opacity: 1; transform: translateY(0) scale(1); }
  }

  .reveal { opacity: 0; transform: translateY(24px); transition: opacity .65s ease, transform .65s ease; }
  .reveal.revealed { opacity: 1; transform: none; }

  .hero {
    min-height: 72vh; display: flex; align-items: center;
    background: linear-gradient(150deg, #f0fdf4 0%, #fff 55%, #ecfdf5 100%);
    position: relative; overflow: hidden;
  }
  .hero::before {
    content: ''; position: absolute; top: -100px; right: -100px;
    width: 500px; height: 500px; border-radius: 50%;
    background: radial-gradient(circle, #bbf7d0 0%, transparent 65%); pointer-events: none;
    animation: drift 9s ease-in-out infinite;
  }
  .hero::after {
    content: ''; position: absolute; bottom: -80px; left: -80px;
    width: 360px; height: 360px; border-radius: 50%;
    background: radial-gradient(circle, #dcfce7 0%, transparent 65%); pointer-events: none;
    animation: drift 11s ease-in-out infinite reverse;
  }
  .hero-inner {
    max-width: 1160px; margin: 0 auto; padding: 120px 2rem 80px;
    display: grid; grid-template-columns: 1fr 1fr; gap: 60px;
    align-items: center; position: relative; z-index: 1;
  }
  .hero-badge {
    display: inline-block; background: #dcfce7; color: #15803d;
    font-size: 11px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase;
    padding: 6px 16px; border-radius: 100px; margin-bottom: 20px; border: 1px solid #bbf7d0;
  }
  .hero-title {
    font-family: 'Playfair Display', serif; font-size: clamp(2.4rem, 4vw, 3.6rem);
    font-weight: 700; line-height: 1.12; color: #14532d; margin-bottom: 18px;
  }
  .hero-title em { color: #16a34a; font-style: normal; }
  .hero-sub { font-size: 1.05rem; font-weight: 300; color: #374151; line-height: 1.8; max-width: 420px; margin-bottom: 32px; }
  .hero-pills { display: flex; flex-wrap: wrap; gap: 8px; }
  .hero-pill {
    background: #fff; border: 1px solid #bbf7d0; color: #15803d;
    font-size: .8rem; font-weight: 500; padding: 6px 14px; border-radius: 100px;
    transition: transform .22s ease, background .22s ease;
  }
  .hero-pill:hover { transform: translateY(-2px); background: #f0fdf4; }
  .hero-visual {
    display: flex; align-items: center; justify-content: center;
  }
  .hero-grid-visual {
    display: grid; grid-template-columns: 1fr 1fr; gap: 14px; width: 340px;
  }
  .hv-card {
    background: #fff; border: 1.5px solid #bbf7d0; border-radius: 16px;
    padding: 20px 18px; transition: transform .3s;
    box-shadow: 0 4px 20px rgba(22,163,74,.08);
    animation: floatSoft 6.2s ease-in-out infinite;
  }
  .hv-card:nth-child(2) { animation-delay: .5s; }
  .hv-card:nth-child(3) { animation-delay: 1s; }
  .hv-card:nth-child(4) { animation-delay: 1.5s; }
  .hv-card:hover { transform: translateY(-4px); }
  .hv-card.accent { background: #16a34a; border-color: #16a34a; grid-column: span 2; display: flex; align-items: center; gap: 14px; }
  .hv-label { font-size: 10px; font-weight: 600; letter-spacing: 1.2px; text-transform: uppercase; color: #6b7280; margin-bottom: 6px; }
  .hv-val { font-family: 'Playfair Display', serif; font-size: 1.7rem; font-weight: 700; color: #14532d; }
  .hv-card.accent .hv-label { color: #bbf7d0; }
  .hv-card.accent .hv-val { color: #fff; }
  .hv-desc { font-size: .78rem; color: #6b7280; margin-top: 4px; }
  .hv-card.accent .hv-desc { color: #dcfce7; }

  .section { padding: 90px 2rem; }
  .container { max-width: 1160px; margin: 0 auto; }
  .sec-label { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #16a34a; margin-bottom: 12px; }
  .sec-title { font-family: 'Playfair Display', serif; font-size: clamp(1.8rem, 3vw, 2.5rem); font-weight: 700; color: #14532d; margin-bottom: 14px; line-height: 1.2; }
  .sec-body { font-size: .98rem; color: #4b5563; line-height: 1.85; max-width: 560px; }

  .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-top: 48px; }

  .why-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 24px; margin-top: 48px; }
  .why-card {
    background: #fff; border: 1.5px solid #e5e7eb; border-radius: 20px; padding: 32px 24px;
    transition: border-color .25s, transform .25s, box-shadow .25s;
    position: relative;
    overflow: hidden;
  }
  .why-card::after {
    content: '';
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 2px;
    background: linear-gradient(90deg, #16a34a, #4ade80);
    transform: scaleX(0);
    transform-origin: left;
    transition: transform .28s ease;
  }
  .why-card:hover { border-color: #86efac; transform: translateY(-5px); box-shadow: 0 16px 40px rgba(22,163,74,.1); }
  .why-card:hover::after { transform: scaleX(1); }
  .why-icon {
    width: 54px;
    height: 54px;
    border-radius: 14px;
    background: #f0fdf4;
    border: 1.5px solid #bbf7d0;
    margin-bottom: 16px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #16a34a;
    animation: pulseRing 2.6s ease-in-out infinite;
    transition: transform .24s ease, background .24s ease;
  }
  .why-card:hover .why-icon { transform: rotate(-7deg) scale(1.05); background: #dcfce7; }
  .why-icon svg { width: 23px; height: 23px; }
  .why-title { font-weight: 600; font-size: 1rem; color: #14532d; margin-bottom: 8px; }
  .why-desc { font-size: .85rem; color: #6b7280; line-height: 1.75; }

  .cta-section {
    background: linear-gradient(135deg, #14532d 0%, #16a34a 60%, #22c55e 100%);
    position: relative; overflow: hidden;
  }
  .cta-section::before {
    content: ''; position: absolute; top: -100px; right: -100px;
    width: 400px; height: 400px; border-radius: 50%;
    background: radial-gradient(circle, rgba(255,255,255,.1) 0%, transparent 70%);
  }
  .cta-inner { position: relative; z-index: 1; text-align: center; max-width: 640px; margin: 0 auto; }
  .cta-label { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: #bbf7d0; margin-bottom: 14px; }
  .cta-title { font-family: 'Playfair Display', serif; font-size: clamp(2rem, 3.5vw, 3rem); color: #fff; font-weight: 700; margin-bottom: 14px; line-height: 1.2; }
  .cta-sub { font-size: .98rem; color: #dcfce7; line-height: 1.8; margin-bottom: 36px; }
  .cta-btn {
    display: inline-flex; align-items: center; gap: 10px;
    background: #fff; color: #16a34a; font-size: .98rem; font-weight: 700;
    padding: 15px 38px; border-radius: 100px; text-decoration: none;
    transition: transform .25s, box-shadow .25s;
    box-shadow: 0 8px 32px rgba(0,0,0,.16);
  }
  .cta-btn:hover { transform: translateY(-3px); box-shadow: 0 16px 48px rgba(0,0,0,.22); }

  .faq-section { background: #f9fafb; }
  .services-grid .reveal.revealed,
  .why-grid .reveal.revealed { animation: fadePop .45s ease both; }

  @media (max-width: 960px) {
    .hero-inner { grid-template-columns: 1fr; text-align: center; gap: 48px; }
    .hero-sub { margin: 0 auto 32px; }
    .hero-pills { justify-content: center; }
    .hero-visual { display: none; }
    .services-grid { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 620px) {
    .section { padding: 68px 1.25rem; }
    .services-grid { grid-template-columns: 1fr; }
  }
`;

/* ── Page ── */
export default function Services() {
  const location = useLocation();

  useEffect(() => {
    // If navigation requested a specific slide, ensure we show the first slide and scroll top
    if (location && location.state && typeof location.state.slide !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);
  return (
    <>
      <style>{css}</style>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <Reveal>
            <div className="sec-label">Our Offerings</div>
            <h2 className="sec-title">Everything You Need, In One Place</h2>
            <p className="sec-body">
              Each service is delivered with expert guidance, transparent pricing, and a commitment to accuracy. Click any card to explore what's included.
            </p>
          </Reveal>
          <div className="services-grid">
            {SERVICES.map((svc, i) => (
              <Reveal key={svc.id} delay={i * 80}>
                <ServiceDetail service={svc} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section" style={{ background: "#f9fafb" }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center" }}>
              <div className="sec-label">Why Us</div>
              <h2 className="sec-title" style={{ margin: "0 auto" }}>Why Choose SAI Consulting?</h2>
              <p className="sec-body" style={{ margin: "12px auto 0", textAlign: "center" }}>
                We combine deep expertise with a personal, client-first approach — so you always feel informed and confident.
              </p>
            </div>
          </Reveal>
          <div className="why-grid">
            {WHY.map((w, i) => (
              <Reveal key={w.title} delay={i * 70}>
                <div className="why-card">
                  <span className="why-icon"><w.icon /></span>
                  <div className="why-title">{w.title}</div>
                  <div className="why-desc">{w.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section" id="contact">
        <div className="container">
          <Reveal>
            <div className="cta-inner">
              <div className="cta-label">Ready to Begin?</div>
              <h2 className="cta-title">Need help with your finances or business setup?</h2>
              <p className="cta-sub">
                Get in touch with R. Kaviarasan today for a free initial consultation. We'll assess your situation and recommend the right services for you.
              </p>
              <a href="mailto:sai@example.com" className="cta-btn">
                Contact Us
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq-section">
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 40 }}>
              <div className="sec-label">Common Questions</div>
              <h2 className="sec-title" style={{ margin: "0 auto" }}>Frequently Asked Questions</h2>
            </div>
          </Reveal>
          <div style={{ maxWidth: 760, margin: "0 auto" }}>
            {FAQS.map((faq, i) => (
              <Reveal key={i} delay={i * 60}>
                <FaqItem q={faq.q} a={faq.a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}