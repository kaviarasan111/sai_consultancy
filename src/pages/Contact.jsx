import { useState } from "react";
import emailjs from "@emailjs/browser";

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
const CONTACT_EMAIL = "kaviarasanraja14@yahoo.com";
const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.1234567890!2d80.3258714!3d13.2235864!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDEzJzI0LjkiTiA4MMKwMTknMzMuMSJF!5e0!3m2!1sen!2sin!4v1234567890";
const MAPS_URL = "https://maps.app.goo.gl/wzhaFgb8u4omLHev6";

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: #fff; color: #1a2e1a; overflow-x: hidden; }

  @keyframes fadeUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
  @keyframes spin { to { transform: rotate(360deg); } }

  .contact-page { width: 100%; }

  /* ── HERO SECTION ── */
  .hero {
    display: grid;
    grid-template-columns: 1fr 1fr;
    min-height: 420px;
    position: relative;
    overflow: hidden;
  }
  .hero-left {
    padding: 64px 56px 56px;
    background: #fff;
    display: flex;
    flex-direction: column;
    justify-content: center;
    position: relative;
    z-index: 2;
  }
  .hero-label {
    font-size: 11px; font-weight: 700; letter-spacing: 2.5px;
    text-transform: uppercase; color: #16a34a;
    margin-bottom: 18px; display: flex; align-items: center; gap: 8px;
  }
  .hero-label::before {
    content: ''; width: 24px; height: 2px; background: #16a34a; border-radius: 2px;
  }
  .hero-title {
    font-family: 'Playfair Display', serif;
    font-size: 3.2rem; font-weight: 700; line-height: 1.12;
    color: #111827; margin-bottom: 20px;
  }
  .hero-title em {
    font-style: normal; color: #16a34a;
    position: relative;
  }
  .hero-title em::after {
    content: '';
    position: absolute; left: 0; bottom: -4px;
    width: 100%; height: 3px;
    background: #16a34a; border-radius: 2px;
  }
  .hero-desc {
    font-size: .97rem; color: #4b5563; line-height: 1.75;
    max-width: 440px; margin-bottom: 36px;
  }
  .hero-badges {
    display: flex; flex-wrap: wrap; gap: 12px;
  }
  .badge-item {
    display: flex; align-items: center; gap: 10px;
    background: #f0fdf4; border: 1px solid #bbf7d0;
    border-radius: 100px; padding: 10px 16px;
  }
  .badge-icon {
    width: 30px; height: 30px; background: #16a34a;
    border-radius: 50%; display: flex; align-items: center;
    justify-content: center; flex-shrink: 0;
  }
  .badge-text strong { display: block; font-size: .82rem; font-weight: 700; color: #14532d; }
  .badge-text span { font-size: .76rem; color: #4b7c4f; }

  /* Hero decorations */
  .hero-dot-grid {
    position: absolute; top: 24px; right: 20px;
    display: grid; grid-template-columns: repeat(7, 8px);
    gap: 6px; opacity: .35;
  }
  .hero-dot-grid span {
    width: 4px; height: 4px; border-radius: 50%; background: #16a34a; display: block;
  }
  .hero-leaf {
    position: absolute; top: 0; right: 0;
    width: 80px; opacity: .18;
  }

  /* Map side */
  .hero-right {
    position: relative;
    background: #f0fdf4;
    overflow: hidden;
  }
  .map-frame {
    width: 100%; height: 100%; min-height: 420px;
    border: none; display: block; filter: saturate(0.9);
  }
  .map-pin-card {
    position: absolute; top: 24px; left: 50%;
    transform: translateX(-50%);
    background: #fff; border-radius: 12px;
    padding: 12px 18px; display: flex; align-items: center; gap: 10px;
    box-shadow: 0 8px 24px rgba(0,0,0,.14);
    white-space: nowrap; font-size: .82rem; font-weight: 600; color: #14532d;
    z-index: 10;
  }
  .map-pin-card svg { color: #16a34a; flex-shrink: 0; }

  /* Green corner accent */
  .hero::before {
    content: '';
    position: absolute; top: 0; right: 0;
    width: 160px; height: 160px;
    background: #14532d;
    clip-path: polygon(100% 0, 100% 100%, 0 0);
    z-index: 3; pointer-events: none;
    opacity: .92;
  }

  /* ── BOTTOM SECTION ── */
  .bottom {
    display: grid;
    grid-template-columns: 1.05fr .95fr;
    background: #fff;
    border-top: 1.5px solid #f3f4f6;
  }

  /* Form side */
  .form-side {
    padding: 56px 56px 64px;
    border-right: 1.5px solid #f3f4f6;
    animation: fadeUp .6s ease both;
  }
  .section-heading {
    font-family: 'Playfair Display', serif;
    font-size: 1.75rem; font-weight: 700; color: #111827;
    margin-bottom: 4px;
  }
  .section-underline {
    width: 40px; height: 3px; background: #16a34a;
    border-radius: 2px; margin-bottom: 28px; margin-top: 10px;
  }

  .field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
  .field { display: flex; flex-direction: column; margin-bottom: 16px; }
  .field:last-child { margin-bottom: 0; }
  .field label { font-size: .82rem; font-weight: 600; color: #374151; margin-bottom: 6px; }
  .field label em { color: #ef4444; font-style: normal; margin-left: 2px; }
  .field input, .field select, .field textarea {
    font-family: 'DM Sans', sans-serif; font-size: .9rem; color: #111827;
    background: #fafafa; border: 1.5px solid #e5e7eb;
    border-radius: 10px; padding: 12px 16px; outline: none; width: 100%;
    transition: border-color .22s, background .22s, box-shadow .22s;
    -webkit-appearance: none;
  }
  .field input::placeholder, .field textarea::placeholder { color: #9ca3af; }
  .field input:focus, .field select:focus, .field textarea:focus {
    border-color: #16a34a; background: #fff;
    box-shadow: 0 0 0 3px rgba(22,163,74,.1);
  }
  .field select {
    cursor: pointer;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
    background-repeat: no-repeat; background-position: right 14px center; padding-right: 38px;
  }
  .field textarea { resize: vertical; min-height: 110px; line-height: 1.65; }
  .field-err { font-size: .75rem; color: #ef4444; margin-top: 4px; }

  /* phone row with country code */
  .phone-row { display: flex; gap: 8px; align-items: center; }
  .country-select {
    width: 148px;
    flex: 0 0 148px;
    font-size: .95rem;
    padding: 12px 36px 12px 14px;
  }
  @media (max-width: 600px) {
    .country-select { width: 132px; flex: 0 0 132px; }
    .phone-row { gap: 6px; }
  }

  .submit-btn {
    display: flex; align-items: center; justify-content: center; gap: 8px;
    background: #16a34a; color: #fff;
    border: none; border-radius: 10px;
    padding: 14px 32px; font-family: 'DM Sans', sans-serif;
    font-size: .95rem; font-weight: 700; cursor: pointer;
    transition: background .22s, transform .2s, box-shadow .22s;
    box-shadow: 0 4px 16px rgba(22,163,74,.28);
    margin-top: 8px;
  }
  .submit-btn:hover { background: #15803d; transform: translateY(-2px); box-shadow: 0 8px 24px rgba(22,163,74,.36); }
  .submit-btn:active { transform: none; }
  .submit-btn:disabled { background: #86efac; cursor: not-allowed; transform: none; box-shadow: none; }
  .form-note {
    display: flex; align-items: center; gap: 6px;
    font-size: .78rem; color: #9ca3af; margin-top: 14px;
  }

  /* Success */
  .success-box {
    background: #f0fdf4; border: 1.5px solid #86efac; border-radius: 16px;
    padding: 32px 28px; text-align: center; animation: fadeUp .5s ease both;
  }
  .s-icon {
    width: 54px; height: 54px; background: #16a34a; border-radius: 50%;
    display: flex; align-items: center; justify-content: center; margin: 0 auto 14px;
  }
  .success-box h3 { font-family: 'Playfair Display', serif; font-size: 1.4rem; color: #14532d; margin-bottom: 8px; }
  .success-box p { font-size: .88rem; color: #4b5563; line-height: 1.7; }
  .reset-btn {
    margin-top: 16px; background: none; border: 1.5px solid #86efac;
    border-radius: 8px; padding: 8px 20px; color: #15803d;
    font-family: 'DM Sans', sans-serif; font-weight: 600; font-size: .85rem; cursor: pointer;
  }
  .reset-btn:hover { background: #dcfce7; }

  /* Contact side */
  .contact-side {
    padding: 56px 48px 64px;
    background: #f9fafb;
    display: flex; flex-direction: column;
    animation: fadeUp .6s .1s ease both;
    position: relative; overflow: hidden;
  }
  .contact-side::before {
    content: '';
    position: absolute; bottom: 0; left: 0;
    width: 200px; height: 200px;
    background: #14532d;
    clip-path: polygon(0 100%, 100% 100%, 0 0);
    opacity: .94;
  }
  .contact-side::after {
    content: '';
    position: absolute; bottom: 28px; left: 20px;
    width: 120px; height: 120px;
    background: #15803d;
    clip-path: polygon(0 100%, 100% 100%, 0 0);
    opacity: .6;
    z-index: 0;
  }
  .contact-content { position: relative; z-index: 1; }

  .contact-item {
    display: flex; align-items: flex-start; gap: 16px; margin-bottom: 28px;
  }
  .ci-icon {
    width: 44px; height: 44px; background: #fff; border: 1.5px solid #e5e7eb;
    border-radius: 12px; display: flex; align-items: center; justify-content: center;
    flex-shrink: 0; color: #16a34a;
  }
  .ci-label { font-size: 10px; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; color: #9ca3af; margin-bottom: 3px; }
  .ci-value { font-size: .92rem; font-weight: 500; color: #111827; }
  .ci-value a { color: #111827; text-decoration: none; }
  .ci-value a:hover { color: #16a34a; text-decoration: underline; }

  .cta-card {
    position: relative; z-index: 1;
    background: #fff; border: 1.5px solid #e5e7eb;
    border-radius: 16px; padding: 24px 22px;
    margin-top: auto;
  }
  .cta-card p {
    font-size: .9rem; color: #374151; line-height: 1.65; margin-bottom: 10px;
  }
  .cta-card em {
    display: block; font-style: italic;
    font-family: 'Playfair Display', serif;
    font-size: 1.05rem; color: #16a34a; line-height: 1.4;
  }
  .cta-underline { width: 32px; height: 2px; background: #16a34a; border-radius: 2px; margin-top: 10px; }

  /* Quote stripe */
  .quote-stripe {
    background: #14532d;
    padding: 28px 56px;
    display: flex; align-items: center; gap: 20px;
  }
  .quote-mark { font-family: 'Playfair Display', serif; font-size: 4rem; color: rgba(255,255,255,.25); line-height: 1; margin-top: -12px; }
  .quote-text { font-size: .97rem; color: #dcfce7; line-height: 1.7; }
  .quote-text em { font-style: italic; color: #bbf7d0; }

  /* Responsive */
  @media (max-width: 1024px) {
    .hero { grid-template-columns: 1fr; }
    .hero-right { min-height: 280px; }
    .map-frame { min-height: 280px; }
    .hero::before { display: none; }
    .bottom { grid-template-columns: 1fr; }
    .form-side { border-right: none; border-bottom: 1.5px solid #f3f4f6; padding: 40px 32px; }
    .contact-side { padding: 40px 32px; }
  }
  @media (max-width: 600px) {
    .hero-left { padding: 40px 24px; }
    .hero-title { font-size: 2.2rem; }
    .field-row { grid-template-columns: 1fr; }
    .quote-stripe { padding: 24px 24px; }
    .form-side, .contact-side { padding: 32px 20px; }
  }
`;

const SERVICES = [
  "Income Tax Filing",
  "GST Registration & Returns",
  "Business Registration",
  "Accounting & Bookkeeping",
  "Financial Consulting",
];

const INIT = { name: "", email: "", countryCode: "+91", phone: "", company: "", subject: "", message: "" };

const IconMail = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);
const IconPhone = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 10.8 19.79 19.79 0 01.07 2.18 2 2 0 012.04 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
  </svg>
);
const IconPin = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);
const IconClock = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12,6 12,12 16,14" />
  </svg>
);
const IconSend = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22,2 15,22 11,13 2,9" />
  </svg>
);
const IconCheck = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 6L9 17l-5-5" />
  </svg>
);
const IconShield = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
  </svg>
);

// Stable dot keys for decorative grid (avoid using array index as key)
const DOT_KEYS = Array.from({ length: 28 }, (_, i) => `dot-${i}`);

// Error renderer moved outside of component to avoid creating components during render
// inline error spans will be used for each field to avoid prop-types lint rules

export default function Contact() {
  const [form, setForm] = useState(INIT);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [sendError, setSendError] = useState("");

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    setErrors((err) => ({ ...err, [k]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Full name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email";
    if (!form.subject) e.subject = "Please select a service";
    return e;
  };

  const handleSubmit = async (ev) => {
    ev.preventDefault();

    const errs = validate();

    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setSendError("");
    setLoading(true);

    // Check EmailJS configuration
    if (
      !EMAILJS_SERVICE_ID ||
      !EMAILJS_TEMPLATE_ID ||
      !EMAILJS_PUBLIC_KEY
    ) {
      setLoading(false);

      setSendError(
        "Email service is not configured properly."
      );

      return;
    }

    try {
      const fullPhone = [
        form.countryCode || "+91",
        form.phone.trim(),
      ]
        .filter(Boolean)
        .join(" ");

      const templateParams = {
        user_name: form.name.trim(),
        user_email: form.email.trim(),
        phone: fullPhone || "N/A",
        company: form.company.trim() || "N/A",
        service: form.subject || "N/A",
        message: form.message.trim() || "N/A",
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );
      setSubmitted(true);
      setForm(INIT);
    } catch (err) {
      console.error("EmailJS error:", err);
      setSendError(
        err?.text ||
        "Failed to send. Please email us directly at " + CONTACT_EMAIL
      );
    }

    setLoading(false);
  };



  return (
    <>
      <style>{css}</style>
      <div className="contact-page">

        {/* ── HERO ── */}
        <section className="hero">
          <div className="hero-left">
            {/* dot grid decoration */}
            <div className="hero-dot-grid">
              {DOT_KEYS.map((k) => (
                <span key={k} />
              ))}
            </div>

            <div className="hero-label">Contact Us</div>
            <h1 className="hero-title">
              Build Your Business with <em>Confidence</em>
            </h1>
            <p className="hero-desc">
              Whether you're a salaried employee, freelancer, startup, or growing business — Sai Consultancy offers professional tax filing and compliance services designed to save your time and reduce stress.

            </p>

            <div className="hero-badges">
              <div className="badge-item">
                <div className="badge-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2v20M2 12h20" />
                  </svg>
                </div>
                <div className="badge-text">
                  <strong>Fast Response</strong>
                  <span>We reply quickly</span>
                </div>
              </div>

              <div className="badge-item">
                <div className="badge-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div className="badge-text">
                  <strong>Trusted Support</strong>
                  <span>Your data is safe with us</span>
                </div>
              </div>

              <div className="badge-item">
                <div className="badge-icon">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
                  </svg>
                </div>
                <div className="badge-text">
                  <strong>Let's Connect</strong>
                  <span>We're here to help</span>
                </div>
              </div>
            </div>
          </div>

          {/* Map */}
          <div className="hero-right">
            <div className="map-pin-card">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
              </svg>
              Our Location &nbsp;·&nbsp; 13.2235864, 80.3258714
            </div>
            <iframe
              className="map-frame"
              src={MAPS_EMBED_URL}
              title="Office location map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </section>

        {/* ── QUOTE STRIPE ── */}
        <div className="quote-stripe">
          <div className="quote-mark">"</div>
          <p className="quote-text">
            Great ideas deserve the right team. Let's create something impactful{" "}
            <em>together.</em>
          </p>
        </div>

        {/* ── BOTTOM: FORM + CONTACT ── */}
        <section className="bottom">

          {/* Form */}
          <div className="form-side">
            <h2 className="section-heading">Send us a message</h2>
            <div className="section-underline" />

            {submitted ? (
              <div className="success-box">
                <div className="s-icon"><IconCheck /></div>
                <h3>Message Sent!</h3>
                <p>Thank you for reaching out. R. Kaviarasan will review your enquiry and respond within 24–48 hours.</p>
                <button className="reset-btn" onClick={() => { setSubmitted(false); setForm(INIT); }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="contact-name">Your Name <em>*</em></label>
                    <input
                      id="contact-name"
                      type="text" placeholder="R. Kaviarasan"
                      value={form.name} onChange={set("name")}
                      style={errors.name ? { borderColor: "#ef4444" } : {}}
                    />
                    {errors.name && <span className="field-err">{errors.name}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="contact-email">Your Email <em>*</em></label>
                    <input
                      id="contact-email"
                      type="email" placeholder="you@example.com"
                      value={form.email} onChange={set("email")}
                      style={errors.email ? { borderColor: "#ef4444" } : {}}
                    />
                    {errors.email && <span className="field-err">{errors.email}</span>}
                  </div>
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="contact-phone">Phone Number</label>
                    <div className="phone-row">
                      <select
                        id="contact-country"
                        className="country-select"
                        value={form.countryCode}
                        onChange={set("countryCode")}
                        aria-label="Country code"
                      >
                        <option value="+91">India (+91)</option>
                        <option value="+1">USA/Canada (+1)</option>
                        <option value="+44">UK (+44)</option>
                        <option value="+61">Australia (+61)</option>
                        <option value="+971">UAE (+971)</option>
                        <option value="+49">Germany (+49)</option>
                        <option value="+86">China (+86)</option>
                        <option value="+81">Japan (+81)</option>
                        <option value="+7">Russia (+7)</option>
                      </select>
                      <input
                        id="contact-phone"
                        type="tel" placeholder="98765 43210"
                        value={form.phone} onChange={set("phone")}
                      />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="contact-company">Company / Business</label>
                    <input
                      id="contact-company"
                      type="text" placeholder="Your company name"
                      value={form.company} onChange={set("company")}
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="contact-subject">Subject / Service <em>*</em></label>
                  <select
                    id="contact-subject"
                    value={form.subject} onChange={set("subject")}
                    style={errors.subject ? { borderColor: "#ef4444" } : {}}
                  >
                    <option value="">— Select a service —</option>
                    {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                  {errors.subject && <span className="field-err">{errors.subject}</span>}
                </div>

                <div className="field">
                  <label htmlFor="contact-message">Your Message</label>
                  <textarea
                    id="contact-message"
                    placeholder="Describe your requirement — e.g. I need help filing my income tax return for FY 2024–25..."
                    value={form.message} onChange={set("message")} rows={5}
                  />
                </div>

                {sendError && (
                  <div style={{ background: "#fef2f2", border: "1.5px solid #fecaca", borderRadius: 10, padding: "12px 16px", fontSize: ".84rem", color: "#b91c1c", marginBottom: 12 }}>
                    {sendError}
                  </div>
                )}

                <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? (
                      <>
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ animation: "spin 1s linear infinite" }}>
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </svg>
                        Sending…
                      </>
                    ) : (
                      <> <IconSend /> Send Message </>
                    )}
                  </button>
                  <div className="form-note">
                    <IconShield /> We'll get back to you soon!
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Contact Info */}
          <div className="contact-side">
            <div className="contact-content">
              <h2 className="section-heading">Get in touch</h2>
              <div className="section-underline" style={{ marginBottom: 36 }} />

              <div className="contact-item">
                <div className="ci-icon"><IconPin /></div>
                <div>
                  <div className="ci-label">Our Location</div>
                  <div className="ci-value">
                    Ennore <br />
                    <span style={{ fontSize: ".82rem", color: "#6b7280" }}>Chennai, Tamil Nadu, India</span>
                    <br />
                    <a href={MAPS_URL} target="_blank" rel="noreferrer"
                      style={{ fontSize: ".8rem", color: "#16a34a", fontWeight: 600, marginTop: 4, display: "inline-block" }}>
                      View on Google Maps →
                    </a>
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <div className="ci-icon"><IconMail /></div>
                <div>
                  <div className="ci-label">Email Us</div>
                  <div className="ci-value">
                    <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
                  </div>
                </div>
              </div>

              <div className="contact-item">
                <div className="ci-icon"><IconPhone /></div>
                <div>
                  <div className="ci-label">Call Us</div>
                  <div className="ci-value">
                    <a href="tel:+918667665285">+91 86676 65285</a>
                  </div>
                </div>
              </div>

              <div className="contact-item" style={{ marginBottom: 32 }}>
                <div className="ci-icon"><IconClock /></div>
                <div>
                  <div className="ci-label">Working Hours</div>
                  <div className="ci-value">
                    Mon – Sat: 9:00 AM – 6:00 PM<br />
                    <span style={{ fontSize: ".82rem", color: "#6b7280" }}>Sunday: Closed</span>
                  </div>
                </div>
              </div>

              <div className="cta-card">
                <p>Let's turn your ideas into reality.</p>
                <em>We're excited to hear from you!</em>
                <div className="cta-underline" />
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}