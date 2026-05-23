import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { FiAward, FiMapPin, FiTarget, FiStar, FiBriefcase, FiZap } from "react-icons/fi";
import { FaHandshake } from "react-icons/fa6";

const useScrollReveal = () => {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("revealed");
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
};

const RevealSection = ({ children, delay = 0 }) => {
  const ref = useScrollReveal();

  return (
    <div ref={ref} className="reveal-section" style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
};


const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'DM Sans', sans-serif;
    background: #ffffff;
    color: #1a2e1a;
    overflow-x: hidden;
  }

  .reveal-section {
    opacity: 0;
    transform: translateY(28px);
    transition: opacity 0.72s ease, transform 0.72s ease;
  }
  .reveal-section.revealed {
    opacity: 1;
    transform: translateY(0);
  }

  @keyframes floatCard {
    0%, 100% { transform: translateY(0) rotate(var(--rot, 0deg)); }
    50% { transform: translateY(-8px) rotate(var(--rot, 0deg)); }
  }
  @keyframes iconPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(22,163,74,0.16); }
    50% { box-shadow: 0 0 0 10px rgba(22,163,74,0); }
  }
  @keyframes sheen {
    0% { transform: translateX(-140%); }
    100% { transform: translateX(140%); }
  }

  /* Hero */
  .hero {
    background: linear-gradient(135deg, #f0faf3 0%, #ffffff 60%, #e8f5e9 100%);
    min-height: 88vh;
    display: flex;
    align-items: center;
    position: relative;
    overflow: hidden;
  }
  .hero::before {
    content: '';
    position: absolute;
    top: -120px; right: -120px;
    width: 480px; height: 480px;
    background: radial-gradient(circle, #bbf7d0 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }
  .hero::after {
    content: '';
    position: absolute;
    bottom: -80px; left: -60px;
    width: 320px; height: 320px;
    background: radial-gradient(circle, #dcfce7 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }
  .hero-inner {
    max-width: 1160px;
    margin: 0 auto;
    padding: 100px 2rem;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 64px;
    align-items: center;
    position: relative;
    z-index: 1;
  }
  .hero-badge {
    display: inline-block;
    background: #dcfce7;
    color: #15803d;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    padding: 6px 16px;
    border-radius: 100px;
    margin-bottom: 20px;
    border: 1px solid #bbf7d0;
  }
  .hero-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2.4rem, 4vw, 3.4rem);
    font-weight: 700;
    line-height: 1.15;
    color: #14532d;
    margin-bottom: 20px;
  }
  .hero-title span { color: #16a34a; }
  .hero-sub {
    font-size: 1.15rem;
    font-weight: 300;
    color: #374151;
    line-height: 1.75;
    max-width: 440px;
    margin-bottom: 36px;
  }
  .hero-cta {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #16a34a;
    color: #fff;
    font-size: 0.95rem;
    font-weight: 600;
    padding: 14px 32px;
    border-radius: 100px;
    text-decoration: none;
    transition: background 0.25s, transform 0.2s, box-shadow 0.25s;
    box-shadow: 0 4px 20px rgba(22,163,74,0.28);
  }
  .hero-cta:hover { background: #15803d; transform: translateY(-2px); box-shadow: 0 8px 28px rgba(22,163,74,0.36); }
  .hero-illustration {
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .hero-card-stack {
    position: relative;
    width: 320px;
    height: 320px;
  }
  .hcard {
    position: absolute;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 28px;
    animation: floatCard 6.5s ease-in-out infinite;
  }
  .hcard-1 {
    width: 260px; height: 160px;
    background: #16a34a;
    top: 20px; left: 30px;
    --rot: -4deg;
    transform: rotate(-4deg);
  }
  .hcard-2 {
    width: 280px; height: 180px;
    background: #fff;
    border: 1.5px solid #bbf7d0;
    top: 80px; left: 20px;
    --rot: 2deg;
    transform: rotate(2deg);
    box-shadow: 0 12px 40px rgba(22,163,74,0.12);
    animation-delay: 0.8s;
  }
  .hcard-3 {
    width: 200px; height: 110px;
    background: #f0fdf4;
    border: 1.5px solid #86efac;
    bottom: 10px; right: 0;
    --rot: -1deg;
    transform: rotate(-1deg);
    box-shadow: 0 6px 20px rgba(22,163,74,0.1);
    animation-delay: 1.6s;
  }
  .hcard-label { font-size: 11px; font-weight: 600; letter-spacing: 1px; text-transform: uppercase; }
  .hcard-value { font-size: 2rem; font-weight: 700; margin-top: 6px; }
  .hcard-1 .hcard-label { color: #bbf7d0; }
  .hcard-1 .hcard-value { color: #fff; }
  .hcard-2 .hcard-label { color: #6b7280; }
  .hcard-2 .hcard-value { color: #14532d; font-size: 1.5rem; }
  .hcard-3 .hcard-label { color: #15803d; }
  .hcard-3 .hcard-value { color: #14532d; font-size: 1.3rem; }
  .hcard-2-sub { font-size: 0.78rem; color: #9ca3af; margin-top: 4px; }

  /* Shared */
  .section { padding: 90px 2rem; }
  .container { max-width: 1160px; margin: 0 auto; }
  .section-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #16a34a;
    margin-bottom: 14px;
  }
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(1.8rem, 3vw, 2.6rem);
    font-weight: 700;
    color: #14532d;
    margin-bottom: 16px;
    line-height: 1.2;
  }
  .section-body {
    font-size: 1rem;
    color: #4b5563;
    line-height: 1.85;
    max-width: 620px;
  }

  /* About Company */
  .about-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 72px;
    align-items: center;
  }
  .service-pills { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 28px; }
  .pill {
    display: flex;
    align-items: center;
    gap: 8px;
    background: #f0fdf4;
    border: 1px solid #bbf7d0;
    color: #15803d;
    font-size: 0.85rem;
    font-weight: 500;
    padding: 8px 16px;
    border-radius: 100px;
    transition: background 0.2s, transform 0.2s;
  }
  .pill:hover { background: #dcfce7; transform: translateY(-2px); }
  .pill-dot { width: 6px; height: 6px; border-radius: 50%; background: #16a34a; flex-shrink: 0; }
  .stats-box {
    background: #f8fffe;
    border: 1.5px solid #bbf7d0;
    border-radius: 24px;
    padding: 40px 36px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
  .stat-item {}
  .stat-num {
    font-family: 'Playfair Display', serif;
    font-size: 2.6rem;
    font-weight: 700;
    color: #16a34a;
    line-height: 1;
  }
  .stat-desc { font-size: 0.82rem; color: #6b7280; margin-top: 4px; font-weight: 500; }

  /* Founder */
  .founder-section { background: #f0fdf4; }
  .founder-grid {
    display: grid;
    grid-template-columns: 340px 1fr;
    gap: 72px;
    align-items: center;
  }
  .founder-card {
    background: #fff;
    border: 1.5px solid #bbf7d0;
    border-radius: 24px;
    padding: 40px 32px;
    text-align: center;
    box-shadow: 0 12px 40px rgba(22,163,74,0.08);
    transition: transform 0.3s;
  }
  .founder-card:hover { transform: translateY(-6px); }
  .avatar img {
  width: 160px;              /* same as w-40 */
  height: 160px;             /* same as h-40 */
  border-radius: 50%;        /* rounded-full */
  object-fit: cover;         /* object-cover */
  display: block;
  margin: 0 auto;            /* mx-auto */
  box-shadow: 0 10px 25px rgba(0,0,0,0.2); /* shadow-lg */
  border: 4px solid #16a34a; /* green border */
  transition: transform 0.3s ease;
}

.avatar img:hover {
  transform: scale(1.05);   /* hover:scale-105 */
}
  .founder-name {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    color: #14532d;
    font-weight: 600;
  }
  .founder-qual {
    font-size: 0.85rem;
    color: #6b7280;
    margin-top: 4px;
    font-weight: 500;
  }
  .founder-tag {
    display: inline-block;
    background: #dcfce7;
    color: #15803d;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 1px;
    text-transform: uppercase;
    padding: 5px 14px;
    border-radius: 100px;
    margin-top: 14px;
  }
  .founder-divider {
    width: 40px;
    height: 2px;
    background: #bbf7d0;
    margin: 20px auto;
    border-radius: 2px;
  }
  .founder-body { font-size: 1rem; color: #4b5563; line-height: 1.85; }
  .founder-highlight {
    display: flex;
    align-items: center;
    gap: 12px;
    background: #f0fdf4;
    border-radius: 12px;
    padding: 14px 18px;
    margin-top: 20px;
    position: relative;
    overflow: hidden;
  }
  .founder-highlight::after {
    content: '';
    position: absolute;
    top: 0;
    bottom: 0;
    width: 38%;
    background: linear-gradient(110deg, transparent, rgba(255,255,255,0.45), transparent);
    animation: sheen 3.2s ease-in-out infinite;
  }
  .fh-icon {
    font-size: 1.2rem;
    width: 26px;
    height: 26px;
    color: #16a34a;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    animation: iconPulse 2.2s ease-in-out infinite;
    border-radius: 50%;
    background: #dcfce7;
  }
  .fh-text { font-size: 0.88rem; color: #15803d; font-weight: 500; }

  /* Mission & Vision */
  .mv-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-top: 48px; }
  .mv-card {
    border-radius: 24px;
    padding: 44px 36px;
    position: relative;
    overflow: hidden;
    transition: transform 0.3s, box-shadow 0.3s;
  }
  .mv-card:hover { transform: translateY(-6px); }
  .mv-card-mission {
    background: #16a34a;
    color: #fff;
    box-shadow: 0 16px 48px rgba(22,163,74,0.28);
  }
  .mv-card-mission:hover { box-shadow: 0 24px 60px rgba(22,163,74,0.36); }
  .mv-card-vision {
    background: #fff;
    border: 1.5px solid #bbf7d0;
    box-shadow: 0 8px 32px rgba(22,163,74,0.08);
  }
  .mv-card::before {
    content: '';
    position: absolute;
    top: -40px; right: -40px;
    width: 160px; height: 160px;
    border-radius: 50%;
    opacity: 0.12;
  }
  .mv-card-mission::before { background: #fff; }
  .mv-card-vision::before { background: #16a34a; }
  .mv-icon {
    font-size: 2.2rem;
    margin-bottom: 20px;
    display: inline-flex;
    transition: transform 0.35s ease;
  }
  .mv-card:hover .mv-icon { transform: translateY(-3px) rotate(-8deg); }
  .mv-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    margin-bottom: 10px;
  }
  .mv-card-mission .mv-label { color: #bbf7d0; }
  .mv-card-vision .mv-label { color: #16a34a; }
  .mv-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.7rem;
    font-weight: 700;
    margin-bottom: 14px;
    line-height: 1.2;
  }
  .mv-card-mission .mv-title { color: #fff; }
  .mv-card-vision .mv-title { color: #14532d; }
  .mv-body { font-size: 0.96rem; line-height: 1.8; }
  .mv-card-mission .mv-body { color: #dcfce7; }
  .mv-card-vision .mv-body { color: #4b5563; }

  /* Why Choose Us */
  .why-section { background: #f9fafb; }
  .why-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; margin-top: 48px; }
  .why-card {
    background: #fff;
    border: 1.5px solid #e5e7eb;
    border-radius: 20px;
    padding: 36px 28px;
    transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
  }
  .why-card:hover {
    border-color: #86efac;
    transform: translateY(-6px);
    box-shadow: 0 16px 40px rgba(22,163,74,0.1);
  }
  .why-icon-wrap {
    width: 56px; height: 56px;
    background: #f0fdf4;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.6rem;
    margin-bottom: 20px;
    border: 1px solid #bbf7d0;
    transition: background 0.25s, transform 0.25s;
  }
  .why-card:hover .why-icon-wrap { background: #dcfce7; transform: rotate(-6deg) scale(1.06); }
  .why-icon-wrap svg { width: 22px; height: 22px; color: #16a34a; }
  .why-title { font-size: 1.05rem; font-weight: 600; color: #14532d; margin-bottom: 8px; }
  .why-desc { font-size: 0.88rem; color: #6b7280; line-height: 1.75; }

  /* CTA */
  .cta-section {
    background: linear-gradient(135deg, #15803d 0%, #16a34a 50%, #22c55e 100%);
    position: relative;
    overflow: hidden;
  }
  .cta-section::before {
    content: '';
    position: absolute;
    top: -80px; right: -80px;
    width: 340px; height: 340px;
    background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
    border-radius: 50%;
  }
  .cta-section::after {
    content: '';
    position: absolute;
    bottom: -60px; left: -40px;
    width: 240px; height: 240px;
    background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
    border-radius: 50%;
  }
  .cta-inner {
    position: relative;
    z-index: 1;
    text-align: center;
    max-width: 640px;
    margin: 0 auto;
  }
  .cta-label {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 2px;
    text-transform: uppercase;
    color: #bbf7d0;
    margin-bottom: 16px;
  }
  .cta-title {
    font-family: 'Playfair Display', serif;
    font-size: clamp(2rem, 3.5vw, 3rem);
    font-weight: 700;
    color: #fff;
    margin-bottom: 16px;
    line-height: 1.2;
  }
  .cta-sub { font-size: 1rem; color: #dcfce7; line-height: 1.75; margin-bottom: 40px; }
  .cta-btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #fff;
    color: #16a34a;
    font-size: 1rem;
    font-weight: 700;
    padding: 16px 40px;
    border-radius: 100px;
    text-decoration: none;
    transition: transform 0.25s, box-shadow 0.25s;
    box-shadow: 0 8px 32px rgba(0,0,0,0.16);
    letter-spacing: 0.3px;
  }
  .cta-btn:hover { transform: translateY(-3px); box-shadow: 0 16px 48px rgba(0,0,0,0.2); }

  /* Responsive */
  @media (max-width: 900px) {
    .hero-inner { grid-template-columns: 1fr; gap: 48px; text-align: center; }
    .hero-sub { margin: 0 auto 36px; }
    .hero-illustration { display: none; }
    .about-grid { grid-template-columns: 1fr; gap: 48px; }
    .founder-grid { grid-template-columns: 1fr; gap: 40px; }
    .mv-grid { grid-template-columns: 1fr; }
    .stats-box { grid-template-columns: 1fr 1fr; }
  }
  @media (max-width: 600px) {
    .section { padding: 70px 1.25rem; }
    .stats-box { grid-template-columns: 1fr; }
    .why-grid { grid-template-columns: 1fr; }
  }
`;

const WHY_ITEMS = [
  {
    icon: FiAward,
    title: "Experienced Guidance",
    desc: "Years of hands-on experience in taxation, GST compliance, and financial advisory to help you make smarter decisions.",
  },
  {
    icon: FaHandshake,
    title: "Reliable Service",
    desc: "We build long-term relationships with our clients through consistent, accurate, and dependable service delivery.",
  },
  {
    icon: FiBriefcase,
    title: "Affordable Pricing",
    desc: "Transparent, fair pricing for individuals and businesses of all sizes — no hidden charges, ever.",
  },
  {
    icon: FiZap,
    title: "Quick Turnaround",
    desc: "We value your time. Documents, filings, and registrations are handled promptly with zero unnecessary delays.",
  },
];

const SERVICES = [
  "Income Tax Filing",
  "GST Registration & Returns",
  "Business Registration",
  "Financial Consulting",
  "Audit Support",
  "Investment Planning",
];

export default function About() {
  const location = useLocation();
  useEffect(() => {
    if (location?.state?.slide !== undefined) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);
  return (
    <>
      <style>{styles}</style>

      {/* About Company */}
      <section className="section">
        <div className="container">
          <div className="about-grid">
            <RevealSection>
              <div className="section-label">Who We Are</div>
              <h2 className="section-title">Simplifying Finance for Every Client</h2>
              <p className="section-body">
                SAI Consulting Services is a dedicated financial consulting firm based in Tamil Nadu, committed to providing comprehensive tax and business support. We work with salaried professionals, self-employed individuals, startups, and established businesses to ensure full compliance, efficiency, and financial well-being.
              </p>
              <p className="section-body" style={{ marginTop: 16 }}>
                Our approach is personal and practical — we take the time to understand your unique financial situation and offer solutions that are both legally sound and strategically advantageous.
              </p>
              <div className="service-pills">
                {SERVICES.map((s) => (
                  <div key={s} className="pill">
                    <div className="pill-dot" />
                    {s}
                  </div>
                ))}
              </div>
            </RevealSection>
            <RevealSection delay={120}>
              <div className="stats-box">
                {[
                  { num: "500+", desc: "Happy Clients Served" },
                  { num: "5+", desc: "Years of Experience" },
                  { num: "100%", desc: "Compliance Rate" },
                  { num: "48hr", desc: "Average Turnaround" },
                ].map((s) => (
                  <div key={s.num} className="stat-item">
                    <div className="stat-num">{s.num}</div>
                    <div className="stat-desc">{s.desc}</div>
                  </div>
                ))}
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="section founder-section">
        <div className="container">
          <div className="founder-grid">
            <RevealSection>
              <div className="founder-card">
                <div className="avatar"><img src="/admin.png" alt="R. Kaviarasan" /></div>
                <div className="founder-name">R. Kaviarasan</div>
                <div className="founder-qual">B.Com — Financial Consultant</div>
                <div className="founder-tag">Founder & Principal Advisor</div>
                <div className="founder-divider" />
                <div className="founder-highlight">
                  <span className="fh-icon"><FiAward /></span>
                  <span className="fh-text">5+ years in tax & financial advisory</span>
                </div>
                <div className="founder-highlight" style={{ marginTop: 10 }}>
                  <span className="fh-icon"><FiMapPin /></span>
                  <span className="fh-text">Serving clients across Tamil Nadu</span>
                </div>
              </div>
            </RevealSection>
            <RevealSection delay={120}>
              <div className="section-label">Meet the Founder</div>
              <h2 className="section-title">A Commitment to Your Financial Success</h2>
              <p className="founder-body">
                R. Kaviarasan, a qualified B.Com professional, founded SAI Consulting Services with a singular goal: to make financial management accessible, transparent, and stress-free for every client. Over more than a decade of experience, he has guided hundreds of individuals and businesses through the complexities of income tax, GST, and business compliance.
              </p>
              <p className="founder-body" style={{ marginTop: 16 }}>
                Known for his meticulous attention to detail, patient communication style, and unwavering ethical standards, Mr. Kaviarasan treats every client's financial matter with the care and dedication it deserves. His client-first philosophy means you always get honest advice — not just a service.
              </p>
              <p className="founder-body" style={{ marginTop: 16 }}>
                Whether you're a first-time tax filer or a growing enterprise, he brings the same level of professionalism and personal attention to ensure your financial goals are achieved efficiently and legally.
              </p>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section">
        <div className="container">
          <RevealSection>
            <div style={{ textAlign: "center" }}>
              <div className="section-label">Our Direction</div>
              <h2 className="section-title" style={{ margin: "0 auto" }}>Mission & Vision</h2>
            </div>
          </RevealSection>
          <div className="mv-grid">
            <RevealSection delay={80}>
              <div className="mv-card mv-card-mission">
                <span className="mv-icon"><FiTarget /></span>
                <div className="mv-label">Our Mission</div>
                <div className="mv-title">Empowering Through Financial Clarity</div>
                <div className="mv-body">
                  To help every client — individual or business — manage their finances efficiently, stay fully compliant with tax laws, and make informed decisions that drive sustainable growth and peace of mind.
                </div>
              </div>
            </RevealSection>
            <RevealSection delay={180}>
              <div className="mv-card mv-card-vision">
                <span className="mv-icon"><FiStar /></span>
                <div className="mv-label">Our Vision</div>
                <div className="mv-title">Tamil Nadu's Most Trusted Financial Partner</div>
                <div className="mv-body">
                  To be recognized as the most dependable and approachable financial consulting partner in the region — building lasting relationships founded on trust, accuracy, and genuine care for each client's prosperity.
                </div>
              </div>
            </RevealSection>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section why-section">
        <div className="container">
          <RevealSection>
            <div style={{ textAlign: "center" }}>
              <div className="section-label">Why Us</div>
              <h2 className="section-title" style={{ margin: "0 auto" }}>Why Choose SAI Consulting?</h2>
              <p className="section-body" style={{ margin: "12px auto 0", textAlign: "center" }}>
                We combine professional expertise with a personal touch, delivering real value to every client we serve.
              </p>
            </div>
          </RevealSection>
          <div className="why-grid">
            {WHY_ITEMS.map((item, i) => (
              <RevealSection key={item.title} delay={i * 80}>
                <div className="why-card">
                  <div className="why-icon-wrap"><item.icon /></div>
                  <div className="why-title">{item.title}</div>
                  <div className="why-desc">{item.desc}</div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section" id="contact">
        <div className="container">
          <RevealSection>
            <div className="cta-inner">
              <div className="cta-label">Take the Next Step</div>
              <h2 className="cta-title">Need Expert Financial Guidance?</h2>
              <p className="cta-sub">
                Whether it's tax filing, GST registration, or business setup — SAI Consulting Services is ready to help. Reach out today for a free initial consultation.
              </p>
              <a href="mailto:sai@example.com" className="cta-btn">
                Contact Us
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
              </a>
            </div>
          </RevealSection>
        </div>
      </section>
    </>
  );
}