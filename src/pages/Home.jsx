import { useState, useEffect, useRef } from "react";
import PropTypes from "prop-types";
import { useLocation } from "react-router-dom";

/* ═══════════════════════════════════════════════════════════
   DESIGN TOKENS
═══════════════════════════════════════════════════════════ */
const G = {
  900: "#052e16", 800: "#14532d", 700: "#15803d",
  600: "#16a34a", 500: "#22c55e", 400: "#4ade80",
  300: "#86efac", 200: "#bbf7d0", 100: "#dcfce7", 50: "#f0fdf4",
};

/* ═══════════════════════════════════════════════════════════
   GLOBAL CSS
═══════════════════════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700&family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --g6:#22c55e;--g8:#16a34a;--g1:#f0f7f2;--g05:#f8faf7;
  --ink:#1f2937;--muted:#6b7280;
  --ease:cubic-bezier(.4,0,.2,1);--bounce:cubic-bezier(.22,1,.36,1);
}
html{scroll-behavior:smooth;}
body{font-family:'DM Sans',sans-serif;color:var(--ink);background:var(--g05);overflow-x:hidden;cursor:auto;}

/* ── Cursor ── */
#__cur_dot{
  position:fixed;top:0;left:0;width:8px;height:8px;border-radius:50%;
  background:rgba(34,197,94,0.95);pointer-events:none;z-index:99999;
  transform:translate(-50%,-50%);transition:transform .12s;mix-blend-mode:normal;opacity:.9;
}
#__cur_ring{
  position:fixed;top:0;left:0;width:36px;height:36px;border-radius:50%;
  border:1.25px solid rgba(34,197,94,0.22);pointer-events:none;z-index:99998;
  transform:translate(-50%,-50%);
  transition:transform .18s var(--bounce),width .3s,height .3s,opacity .2s;
  opacity:.28;
}
body.ch #__cur_ring{width:56px;height:56px;opacity:.18;}

/* ── Keyframes ── */
@keyframes slideDown {from{opacity:0;transform:translateY(-20px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideUp   {from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)}}
@keyframes slideRight{from{opacity:0;transform:translateX(-30px)}to{opacity:1;transform:translateX(0)}}
@keyframes fadeIn    {from{opacity:0}to{opacity:1}}
@keyframes scaleIn   {from{opacity:0;transform:scale(.88)}to{opacity:1;transform:scale(1)}}
@keyframes float     {0%,100%{transform:translateY(0) rotate(0deg)}33%{transform:translateY(-14px) rotate(1deg)}66%{transform:translateY(-7px) rotate(-1deg)}}
@keyframes floatB    {0%,100%{transform:translateY(0)}50%{transform:translateY(-18px)}}
@keyframes spinSlow  {from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes spinRev   {from{transform:rotate(0deg)}to{transform:rotate(-360deg)}}
@keyframes pulse     {0%,100%{opacity:.4;transform:scale(1)}50%{opacity:.7;transform:scale(1.04)}}
@keyframes gradMove  {0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
@keyframes marquee   {from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes morph     {
  0%,100%{border-radius:40% 60% 55% 45%/45% 55% 60% 40%}
  33%    {border-radius:55% 45% 40% 60%/60% 40% 55% 45%}
  66%    {border-radius:45% 55% 60% 40%/55% 45% 40% 60%}
}
@keyframes drawLine  {from{stroke-dashoffset:400}to{stroke-dashoffset:0}}
@keyframes ripple    {0%{transform:scale(0);opacity:.4}100%{transform:scale(4);opacity:0}}
@keyframes countUp   {from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}}
@keyframes barFill   {from{width:0}to{width:var(--w)}}

/* ── Typography helpers ── */
.pf {font-family:'Playfair Display',serif;}
.syne{font-family:'Syne',sans-serif;}

/* ── Scroll reveal ── */
.rev{opacity:0;transform:translateY(32px);transition:opacity .7s var(--ease),transform .7s var(--ease);}
.rev.in{opacity:1;transform:translateY(0);}
.revL{opacity:0;transform:translateX(-32px);transition:opacity .7s var(--ease),transform .7s var(--ease);}
.revL.in{opacity:1;transform:translateX(0);}

/* ── Navbar ── */
.nav-root{
  position:fixed;top:14px;left:0;right:0;z-index:500;
  transition:all .45s var(--ease);animation:slideDown .6s .1s both;
}
.nav-root.sc{
  background:rgba(255,255,255,0.72);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  border-bottom:1px solid rgba(34,197,94,0.08);box-shadow:0 8px 28px rgba(31,41,55,0.06);
}
.nl{
  position:relative;font-family:'Syne',sans-serif;
  font-size:13.5px;font-weight:600;letter-spacing:.3px;
  color:#374151;text-decoration:none;padding:8px 0;
  transition:color .3s var(--ease);
}
.nl::before{
  content:'';position:absolute;bottom:0;left:50%;right:50%;
  height:2px;background:var(--g6);border-radius:2px;
  transition:left .3s var(--ease),right .3s var(--ease);
}
.nl:hover,.nl.act{color:var(--g6);}
.nl:hover::before,.nl.act::before{left:0;right:0;}

/* ── Buttons ── */
.btn-g{
  position:relative;overflow:hidden;
  display:inline-flex;align-items:center;gap:10px;
  background:linear-gradient(90deg,var(--g6),var(--g8));color:#fff;
  padding:12px 26px;border-radius:14px;
  font-family:'Syne',sans-serif;font-size:15px;font-weight:700;
  text-decoration:none;border:none;cursor:pointer;
  box-shadow:0 8px 18px rgba(34,197,94,0.10);
  transition:transform .28s,box-shadow .28s,background .28s;
}
.btn-g::before{
  content:'';position:absolute;inset:0;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,0.12),transparent);
  transform:translateX(-100%);transition:transform .5s;
}
.btn-g:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(34,197,94,0.12);}
.btn-g:hover::before{transform:translateX(100%);}
.btn-ghost{
  display:inline-flex;align-items:center;gap:10px;
  background:rgba(255,255,255,0.88);color:var(--g6);
  padding:11px 22px;border-radius:14px;
  font-family:'Syne',sans-serif;font-size:14px;font-weight:700;
  text-decoration:none;border:1px solid rgba(34,197,94,0.12);cursor:pointer;
  transition:all .22s;
}
.btn-ghost:hover{background:rgba(240,253,244,0.9);border-color:rgba(34,197,94,0.16);transform:translateY(-3px);}
.btn-wh{
  display:inline-flex;align-items:center;gap:9px;background:#fff;color:var(--g6);
  padding:12px 24px;border-radius:14px;font-family:'Syne',sans-serif;font-size:14.5px;font-weight:800;
  text-decoration:none;border:none;cursor:pointer;box-shadow:0 8px 22px rgba(31,41,55,0.06);transition:all .25s;
}
.btn-wh:hover{transform:translateY(-3px);box-shadow:0 14px 36px rgba(31,41,55,0.08);} 

/* ── Badge ── */
.badge{display:inline-flex;align-items:center;gap:8px;color:var(--g8);font-family:'Syne',sans-serif;font-size:11px;font-weight:700;letter-spacing:1.6px;text-transform:uppercase;margin-bottom:16px;}
.badge::before{content:'';width:6px;height:6px;border-radius:50%;background:var(--g6);box-shadow:0 0 8px rgba(34,197,94,0.08);}
.badge::after{content:'';display:inline-block;width:64px;height:1px;background:linear-gradient(90deg,rgba(34,197,94,0.28),rgba(34,197,94,0));}

/* ── Hero kicker (box-free) ── */
.hero-kicker{display:inline-flex;align-items:center;gap:10px;color:var(--g8);font-family:'Syne',sans-serif;font-size:12px;font-weight:800;letter-spacing:2px;text-transform:uppercase;margin-bottom:18px;}
.hero-kicker::before{content:'';width:8px;height:8px;border-radius:50%;background:var(--g6);box-shadow:0 0 12px rgba(34,197,94,0.06);animation:pulse 2.6s ease infinite;}
.hero-kicker::after{content:'';display:inline-block;width:84px;height:1px;background:linear-gradient(90deg,rgba(34,197,94,0.22),rgba(34,197,94,0));}

/* ── Service card ── */
.sc{background:#fff;border:1px solid rgba(34,197,94,0.06);border-radius:14px;padding:22px;position:relative;overflow:visible;transition:transform .28s var(--bounce),box-shadow .28s;border-bottom:none;cursor:default}
.sc::after{content:'';position:absolute;bottom:12px;left:12px;right:12px;height:2px;background:linear-gradient(90deg,var(--g6),var(--g8));transform:scaleX(0);transform-origin:left;transition:transform .35s var(--bounce);opacity:.08}
.sc:hover{transform:translateY(-6px);box-shadow:0 18px 40px rgba(31,41,55,0.06);}
.sc:hover::after{transform:scaleX(1);opacity:1}
.sc:hover .siw{transform:scale(1.03) rotate(-2deg);box-shadow:0 10px 26px rgba(34,197,94,0.06);} 
.sc .siw{background:linear-gradient(135deg,var(--g1),#ffffff);border-radius:12px}
.sc .snum{color:rgba(34,197,94,0.06)}
.siw{
  width:56px;height:56px;border-radius:14px;
  background:linear-gradient(135deg,var(--g1),#fff);
  display:flex;align-items:center;justify-content:center;
  margin-bottom:22px;
  box-shadow:0 4px 16px rgba(22,163,74,.15);
  transition:transform .3s,box-shadow .3s;
}
.snum{
  position:absolute;top:20px;right:24px;
  font-family:'Playfair Display',serif;font-size:56px;font-weight:900;
  color:rgba(22,163,74,.05);line-height:1;
  pointer-events:none;user-select:none;
  transition:color .3s,transform .3s;
}

/* ── Why card ── */
.wc{background:#fff;border:1px solid rgba(31,41,55,0.04);border-radius:14px;padding:22px;position:relative;overflow:visible;transition:transform .28s,box-shadow .28s}
.wc::before{content:''}
.wc:hover{transform:translateY(-6px);box-shadow:0 14px 34px rgba(31,41,55,0.06)}
.wc:hover .wi{transform:scale(1.08) rotate(-6deg)}
.wi{font-size:36px;margin-bottom:16px;display:block;transition:transform .3s;}

/* ── Testimonial card ── */
.tc{
  background:transparent;border:none;border-radius:0;padding:24px 0 20px;
  border-bottom:1px solid #e5e7eb;position:relative;overflow:visible;
  transition:transform .3s,border-color .3s;
}
.tc::before{
  content:'"';position:absolute;top:-10px;right:20px;
  font-family:'Playfair Display',serif;font-size:120px;line-height:1;
  color:rgba(22,163,74,.06);font-weight:900;pointer-events:none;
}
.tc:hover{transform:translateY(-4px);border-color:#86efac;}

/* ── Testimonial slider ── */
.testi-window{overflow:hidden;position:relative;}
.testi-track{display:flex;will-change:transform;transition:transform .7s var(--bounce);}
.testi-slide{min-width:100%;padding:0 4px;}
.testi-controls{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:24px;}
.testi-btns{display:flex;gap:8px;}
.testi-btn{
  width:38px;height:38px;border-radius:50%;border:1px solid rgba(22,163,74,.28);
  background:transparent;color:var(--g6);display:flex;align-items:center;justify-content:center;
  transition:all .25s;
}
.testi-btn:hover{background:rgba(22,163,74,.1);border-color:var(--g6);transform:translateY(-1px);}
.testi-dots{display:flex;gap:8px;align-items:center;justify-content:center;}
.testi-dot{width:8px;height:8px;border-radius:50%;background:#cbd5e1;transition:all .25s;border:none;}
.testi-dot.on{width:22px;border-radius:999px;background:var(--g6);}

/* ── Marquee ── */
.mq-track{display:flex;gap:0;animation:marquee 28s linear infinite;width:max-content;}
.mq-track:hover{animation-play-state:paused;}

/* ── CTA ── */
.cta-sec{
  background:linear-gradient(135deg,#052e16 0%,#14532d 40%,#16a34a 100%);
  background-size:200% 200%;animation:gradMove 8s ease infinite;
  position:relative;overflow:hidden;
}
.cta-sec::before{
  content:'';position:absolute;inset:0;
  background:url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E");
}

/* ── Footer ── */
.ft{background:#050f05;position:relative;overflow:hidden;}
.ft::before{
  content:'';position:absolute;inset:0;
  background:radial-gradient(ellipse at 20% 50%,rgba(22,163,74,.08) 0%,transparent 60%),
             radial-gradient(ellipse at 80% 20%,rgba(22,163,74,.05) 0%,transparent 50%);
  pointer-events:none;
}
.fl{font-size:14px;color:#6b7280;text-decoration:none;transition:color .2s,padding-left .2s;display:inline-block;}
.fl:hover{color:#22c55e;padding-left:6px;}

/* ── Ripple ── */
.rpl{position:absolute;border-radius:50%;background:rgba(22,163,74,.25);pointer-events:none;animation:ripple .6s ease-out forwards;}

/* ── Hero ── */
.hero-sec{
  min-height:100vh;
  background:linear-gradient(155deg,#f0fdf4 0%,#fff 45%,#f8fafc 100%);
  position:relative;overflow:hidden;display:flex;align-items:flex-start;
}
.hero-grid-bg{
  position:absolute;inset:0;
  background-image:
    linear-gradient(rgba(22,163,74,.04) 1px,transparent 1px),
    linear-gradient(90deg,rgba(22,163,74,.04) 1px,transparent 1px);
  background-size:60px 60px;pointer-events:none;
}
.hero-noise{
  position:absolute;inset:0;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
  opacity:.4;pointer-events:none;
}
.morph{animation:morph 10s ease-in-out infinite,floatB 7s ease-in-out infinite;}
.orbit{position:absolute;border-radius:50%;border:1px dashed rgba(22,163,74,.2);animation:spinSlow 20s linear infinite;}
.orbit-dot{position:absolute;width:8px;height:8px;background:var(--g6);border-radius:50%;top:-4px;left:50%;transform:translateX(-50%);box-shadow:0 0 12px var(--g6);}

/* ── Responsive ── */
@media(max-width:768px){
  .hr{display:none!important;}
  .sg{grid-template-columns:1fr!important;}
  .wl{flex-direction:column!important;}
  .tg{grid-template-columns:1fr!important;}
  .fc{grid-template-columns:1fr!important;gap:32px!important;}
  .ctab{flex-direction:column;align-items:center;}
  .dn{display:none!important;}
  .hb{display:flex!important;}
  .md{display:flex!important;}
  .sc-grid{grid-template-columns:1fr!important;}
}
@media(min-width:769px){.hb,.md{display:none!important;}}
`;

/* ═══════════════════════════════════════════════════════════
   ICONS
═══════════════════════════════════════════════════════════ */
const Ic = {
  Tax: () => <svg width="24" height="24" fill="none" stroke={G[600]} strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 12h8M8 8h4M8 16h6" /></svg>,
  Gst: () => <svg width="24" height="24" fill="none" stroke={G[600]} strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5M2 12l10 5 10-5" /></svg>,
  Biz: () => <svg width="24" height="24" fill="none" stroke={G[600]} strokeWidth="1.8" viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2M12 12v4M10 14h4" /></svg>,
  Fin: () => <svg width="24" height="24" fill="none" stroke={G[600]} strokeWidth="1.8" viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" /></svg>,
  Roc: () => <svg width="24" height="24" fill="none" stroke={G[600]} strokeWidth="1.8" viewBox="0 0 24 24"><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" /></svg>,
  Phone: () => <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 015.13 12.7 19.79 19.79 0 012.06 4.11 2 2 0 014.07 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>,
  Mail: () => <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>,
  Pin: () => <svg width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>,
  Arrow: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path d="M5 12h14M12 5l7 7-7 7" /></svg>,
  Star: () => <svg width="15" height="15" fill={G[600]} viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>,
  Medal: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="13" r="5" /><path d="M7 3h3l2 4 2-4h3l-2.5 5" /></svg>,
  Spark: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z" /></svg>,
  Shield: () => <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 5-3.5 8.8-7 10-3.5-1.2-7-5-7-10V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg>,
  Cap: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5-10-5z" /><path d="M6 11v4c0 1.5 2.7 3 6 3s6-1.5 6-3v-4" /></svg>,
  Trust: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M7 12l3 3 7-7" /><rect x="3" y="3" width="18" height="18" rx="3" /></svg>,
  Bolt: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" /></svg>,
  Wallet: () => <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="14" rx="2" /><path d="M16 13h4" /></svg>,
};

/* ═══════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════ */
const SERVICES = [
  { id: "income-tax-filing", icon: <Ic.Tax />, title: "Income Tax Filing", desc: "Accurate, timely ITR filing for salaried employees, freelancers, and business owners.", tag: "Most Popular" },
  { id: "gst-registration", icon: <Ic.Gst />, title: "GST Registration", desc: "Fast, compliant GST onboarding for new businesses and growing teams.", tag: null },
  { id: "gst-returns", icon: <Ic.Gst />, title: "GST Returns", desc: "Clean monthly and quarterly filing workflows with full compliance visibility.", tag: null },
  { id: "company-registration", icon: <Ic.Biz />, title: "Company Registration", desc: "Start your business with the right legal structure, filings, and registrations.", tag: null },
  { id: "roc-compliance", icon: <Ic.Roc />, title: "ROC Compliance", desc: "Stay audit-ready with annual MCA filings and statutory compliance support.", tag: null },
  { id: "financial-consulting", icon: <Ic.Fin />, title: "Financial Consulting", desc: "Practical tax planning, cash-flow advisory, and financial strategy for growth.", tag: "Premium" },
];
const WHY = [
  { id: "expert-tax-advisors", icon: <Ic.Cap />, title: "Expert Tax Advisors", desc: "Led by experienced professionals who understand filings, compliance, and strategy." },
  { id: "fast-processing", icon: <Ic.Bolt />, title: "Fast Processing", desc: "Responsive turnaround times with proactive follow-up and deadline-first execution." },
  { id: "secure-documentation", icon: <Ic.Trust />, title: "Secure Documentation", desc: "Private, organized, and reliable document handling for every client interaction." },
  { id: "affordable-pricing", icon: <Ic.Wallet />, title: "Affordable Pricing", desc: "Premium service quality with transparent pricing and no hidden fees." },
];
const TESTI = [
  {
    id: "arun-kumar",
    name: "Arun Kumar",
    role: "Small Business Owner",
    message:
      "SAI Consulting Services made my tax filing process completely stress-free. Highly professional and quick service!",
    rating: 5,
  },
  {
    id: "priya-sharma",
    name: "Priya Sharma",
    role: "Freelancer",
    message:
      "I was confused about GST registration, but they guided me perfectly. Very reliable and supportive team.",
    rating: 5,
  },
  {
    id: "rahul-verma",
    name: "Rahul Verma",
    role: "Startup Founder",
    message:
      "Excellent service! They helped me with business registration and financial planning. Highly recommended.",
    rating: 5,
  },
  {
    id: "sneha-iyer",
    name: "Sneha Iyer",
    role: "Working Professional",
    message:
      "Quick response and clear explanations. Filing my income tax has never been this easy.",
    rating: 5,
  },
  {
    id: "vikram-singh",
    name: "Vikram Singh",
    role: "Entrepreneur",
    message:
      "Professional, affordable, and efficient. I trust them for all my financial consulting needs.",
    rating: 5,
  },
];
const MARQUEE = [
  { id: "income-tax-filing", label: "Income Tax Filing" },
  { id: "gst-returns", label: "GST Returns" },
  { id: "business-registration", label: "Business Registration" },
  { id: "financial-planning", label: "Financial Planning" },
  { id: "roc-compliance", label: "ROC Compliance" },
  { id: "tax-advisory", label: "Tax Advisory" },
  { id: "investment-guidance", label: "Investment Guidance" },
  { id: "audit-support", label: "Audit Support" },
  { id: "income-tax-filing-repeat", label: "Income Tax Filing" },
  { id: "gst-returns-repeat", label: "GST Returns" },
  { id: "business-registration-repeat", label: "Business Registration" },
  { id: "financial-planning-repeat", label: "Financial Planning" },
  { id: "roc-compliance-repeat", label: "ROC Compliance" },
  { id: "tax-advisory-repeat", label: "Tax Advisory" },
  { id: "investment-guidance-repeat", label: "Investment Guidance" },
  { id: "audit-support-repeat", label: "Audit Support" },
];
const STATS = [
  { id: "happy-clients", val: 200, suf: "+", label: "Happy Clients" },
  { id: "years-experience", val: 5, suf: "+", label: "Years Experience" },
  { id: "compliance-rate", val: 100, suf: "%", label: "Compliance Rate" },
  { id: "returns-filed", val: 500, suf: "+", label: "Returns Filed" },
];

const PROOF = [
  { label: "Client Satisfaction", value: "4.9/5 average rating" },
  { label: "On-time Returns", value: "Deadline-first workflow" },
  { label: "Tax Benefits", value: "Optimization-led advisory" },
];

const HERO_BADGES = [
  { id: "secure", icon: <Ic.Shield key="secure-icon" />, label: "100% Secure" },
  { id: "certified", icon: <Ic.Medal key="certified-icon" />, label: "GST Certified" },
  { id: "clients", icon: <Ic.Trust key="clients-icon" />, label: "Trusted by 200+ Clients" },
];

const CHART_POINTS = [
  { id: "p1", x: 58, y: 162 },
  { id: "p2", x: 80, y: 146 },
  { id: "p3", x: 102, y: 155 },
  { id: "p4", x: 124, y: 138 },
  { id: "p5", x: 148, y: 143 },
  { id: "p6", x: 168, y: 132 },
];

/* ═══════════════════════════════════════════════════════════
   HOOKS
═══════════════════════════════════════════════════════════ */
function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(
      es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll(".rev,.revL").forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function useCounter(target, dur = 1400, go = false) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!go) return;
    let s = null;
    const tick = (ts) => {
      if (!s) s = ts;
      const p = Math.min((ts - s) / dur, 1);
      setN(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [go, target, dur]);
  return n;
}

/* ═══════════════════════════════════════════════════════════
   RIPPLE BUTTON
═══════════════════════════════════════════════════════════ */
function Btn({ cls, href, children, style: s }) {
  const ref = useRef(null);
  const click = e => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const rpl = document.createElement("span");
    rpl.className = "rpl";
    const sz = Math.max(r.width, r.height) * 0.5;
    rpl.style.cssText = `width:${sz}px;height:${sz}px;left:${e.clientX - r.left - sz / 2}px;top:${e.clientY - r.top - sz / 2}px`;
    el.appendChild(rpl);
    setTimeout(() => rpl.remove(), 700);
  };
  return (
    <a ref={ref} href={href || "#"} className={cls} style={{ position: "relative", overflow: "hidden", ...s }} onClick={click}>
      {children}
    </a>
  );
}

Btn.propTypes = {
  cls: PropTypes.string,
  href: PropTypes.string,
  children: PropTypes.node.isRequired,
  style: PropTypes.object,
};

/* ═══════════════════════════════════════════════════════════
   STAT COUNTER
═══════════════════════════════════════════════════════════ */
function Stat({ val, suf, label, delay, go }) {
  const n = useCounter(val, 1300, go);
  return (
    <div style={{ textAlign: "center", animation: go ? `countUp .5s ${delay}s both` : "none" }}>
      <div className="pf" style={{ fontSize: "clamp(32px,4vw,48px)", fontWeight: 900, color: G[600], lineHeight: 1 }}>
        {n}{suf}
      </div>
      <div className="syne" style={{ fontSize: 13, color: "#6b7280", fontWeight: 500, marginTop: 6, letterSpacing: ".5px" }}>{label}</div>
    </div>
  );
}

Stat.propTypes = {
  val: PropTypes.number.isRequired,
  suf: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  delay: PropTypes.number,
  go: PropTypes.bool,
};

/* ═══════════════════════════════════════════════════════════
   MAIN
═══════════════════════════════════════════════════════════ */
export default function SAIConsultingHome() {
  const location = useLocation();
  const [statsGo, setStatsGo] = useState(false);
  const [testiIndex, setTestiIndex] = useState(0);
  const [testiPerView, setTestiPerView] = useState(3);
  const statsRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useReveal();

  useEffect(() => {
    const el = statsRef.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setStatsGo(true); io.disconnect(); } }, { threshold: .3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const mv = e => {
      if (dotRef.current) { dotRef.current.style.left = e.clientX + "px"; dotRef.current.style.top = e.clientY + "px"; }
      if (ringRef.current) { ringRef.current.style.left = e.clientX + "px"; ringRef.current.style.top = e.clientY + "px"; }
    };
    const hi = () => document.body.classList.add("ch");
    const ho = () => document.body.classList.remove("ch");
    globalThis.addEventListener("mousemove", mv);
    document.querySelectorAll("a,button").forEach(el => { el.addEventListener("mouseenter", hi); el.addEventListener("mouseleave", ho); });
    return () => globalThis.removeEventListener("mousemove", mv);
  }, []);

  useEffect(() => {
    const computePerView = () => {
      const w = window.innerWidth;
      if (w < 760) return 1;
      if (w < 1100) return 2;
      return 3;
    };

    const apply = () => setTestiPerView(computePerView());
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  useEffect(() => {
    if (location?.state?.slide !== undefined) {
      // navigate to the first section when requested by the navbar
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  const maxTestiIndex = Math.max(0, TESTI.length - testiPerView);
  const clampedTestiIndex = Math.min(testiIndex, maxTestiIndex);

  useEffect(() => {
    if (maxTestiIndex === 0) return;
    const timer = setInterval(() => {
      setTestiIndex((i) => (i >= maxTestiIndex ? 0 : i + 1));
    }, 3600);
    return () => clearInterval(timer);
  }, [maxTestiIndex]);

  return (
    <>
      <style>{CSS}</style>
      <div id="__cur_dot" ref={dotRef} />
      <div id="__cur_ring" ref={ringRef} />



      {/* ══ HERO ════════════════════════════════════════════ */}
      <section className="hero-sec" style={{ paddingTop: 72 }}>
        <div className="hero-noise" />
        <div className="hero-grid-bg" />

        {/* Ambient blobs */}
        <div style={{ position: "absolute", width: 600, height: 600, borderRadius: "50%", background: `radial-gradient(circle,${G[200]}60 0%,transparent 70%)`, top: -200, right: -150, pointerEvents: "none", animation: "pulse 6s ease infinite" }} />
        <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: `radial-gradient(circle,${G[300]}30 0%,transparent 70%)`, bottom: -100, left: -80, pointerEvents: "none", animation: "pulse 8s ease infinite 2s" }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 28px 80px", width: "100%", position: "relative", zIndex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 80 }}>

            {/* LEFT */}
            <div style={{ flex: 1, maxWidth: 620 }}>
              <div className="hero-kicker" style={{ animation: "slideRight .6s .1s both" }}>
                Trusted Financial Experts
              </div>

              <h1 className="pf" style={{
                fontSize: "clamp(40px,5.5vw,68px)", fontWeight: 900,
                lineHeight: 1.08, letterSpacing: "-1.5px",
                color: "#0a0f0a", marginBottom: 24,
                animation: "slideUp .7s .2s both",
              }}>
                Simplifying Taxes.
                <br />
                <span style={{ background: `linear-gradient(135deg,${G[700]},${G[500]})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Empowering Businesses.</span>
              </h1>

              <p style={{ fontSize: 17, color: "#4b5563", lineHeight: 1.78, marginBottom: 40, maxWidth: 500, animation: "slideUp .7s .35s both" }}>
                Professional tax filing, GST compliance, and financial consulting solutions designed for individuals, startups, and enterprises.
              </p>

              <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 52, animation: "slideUp .7s .45s both" }}>
                <Btn href="/services" cls="btn-g">Get Started <Ic.Arrow /></Btn>
                <Btn href="/contact" cls="btn-ghost"><Ic.Phone /> Talk to Expert</Btn>
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", animation: "fadeIn .9s .7s both" }}>
                {HERO_BADGES.map((badge) => (
                  <div key={badge.id} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 13, color: "#6b7280" }}>
                    <span className="syne" style={{ fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,.9)", border: "1px solid rgba(187,247,208,.8)", borderRadius: 999, padding: "10px 14px", boxShadow: "0 10px 24px rgba(15,23,42,.05)" }}><span style={{ color: G[600], display: "inline-flex" }}>{badge.icon}</span> {badge.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT visual */}
            <div className="hr" style={{ flex: "0 0 420px", position: "relative" }}>
              <div style={{ position: "absolute", inset: -40, display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
                <div className="orbit" style={{ width: "100%", height: "100%" }}><div className="orbit-dot" /></div>
                <div className="orbit" style={{ width: "72%", height: "72%", animationDirection: "reverse", animationDuration: "15s" }}><div className="orbit-dot" style={{ background: G[400] }} /></div>
              </div>

              <div className="morph" style={{
                width: 380, height: 380,
                background: `linear-gradient(135deg,${G[100]} 0%,${G[200]} 100%)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                position: "relative", zIndex: 1,
              }}>
                <svg width="260" height="260" viewBox="0 0 260 260" fill="none">
                  <rect x="28" y="38" width="150" height="188" rx="14" fill="white" stroke={G[200]} strokeWidth="1.5" />
                  <rect x="48" y="72" width="110" height="12" rx="5" fill={G[100]} />
                  <rect x="48" y="94" width="85" height="9" rx="4" fill="#f8fafc" />
                  <rect x="48" y="113" width="95" height="9" rx="4" fill="#f8fafc" />
                  <rect x="48" y="135" width="110" height="36" rx="8" fill={G[600]} opacity="0.09" />
                  <polyline points="58,162 80,146 102,155 124,138 148,143 168,132" stroke={G[600]} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
                    style={{ strokeDasharray: 400, strokeDashoffset: 400, animation: "drawLine 1.5s .5s ease forwards" }} />
                  {CHART_POINTS.map((point, i) => (
                    <circle key={point.id} cx={point.x} cy={point.y} r="3.5" fill={G[600]} style={{ animation: `fadeIn .3s ${.5 + i * .15}s both` }} />
                  ))}
                  <rect x="48" y="183" width="48" height="9" rx="4" fill="#f0f0f0" />
                  <rect x="106" y="183" width="52" height="9" rx="4" fill="#f0f0f0" />
                  <rect x="148" y="28" width="96" height="62" rx="12" fill="white" stroke={G[200]} strokeWidth="1.5"
                    style={{ filter: "drop-shadow(0 8px 24px rgba(22,163,74,.12))", animation: "float 5s ease-in-out infinite" }} />
                  <text x="162" y="55" fontFamily="Georgia,serif" fontSize="24" fontWeight="800" fill={G[600]}>₹</text>
                  <rect x="186" y="44" width="42" height="9" rx="4" fill={G[100]} />
                  <rect x="186" y="61" width="30" height="7" rx="3" fill="#f0fdf4" />
                  <rect x="8" y="168" width="76" height="40" rx="10" fill="white" stroke={G[200]} strokeWidth="1.5"
                    style={{ animation: "floatB 6s 1s ease-in-out infinite" }} />
                  <circle cx="22" cy="187" r="6" fill={G[600]} />
                  <path d="M19.5 187 l2 2.5 4-4" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                  <text x="32" y="184" fontSize="9" fontFamily="'Syne',sans-serif" fill="#374151" fontWeight="700">VERIFIED</text>
                  <text x="32" y="195" fontSize="9" fontFamily="'Syne',sans-serif" fill={G[600]} fontWeight="700">Compliant</text>
                  <rect x="168" y="132" width="64" height="30" rx="8" fill={G[600]} style={{ animation: "scaleIn .5s 1.2s both" }} />
                  <text x="182" y="152" fontSize="12" fontFamily="'Syne',sans-serif" fill="white" fontWeight="800">GST ✓</text>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 32, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 6, opacity: .5 }}>
          <div className="syne" style={{ fontSize: 10, letterSpacing: "2px", textTransform: "uppercase", color: "#6b7280" }}>Scroll</div>
          <div style={{ width: 1, height: 32, background: `linear-gradient(${G[600]},transparent)`, animation: "pulse 2s ease infinite" }} />
        </div>
      </section>

      {/* ══ MARQUEE STRIP ═══════════════════════════════════ */}
      <div style={{ background: G[600], padding: "14px 0", overflow: "hidden" }}>
        <div style={{ display: "flex", overflow: "hidden" }}>
          <div className="mq-track">
            {MARQUEE.map((item) => (
              <span key={item.id} style={{ display: "inline-flex", alignItems: "center", gap: 16, padding: "0 32px", whiteSpace: "nowrap" }}
                className="syne">
                <span style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: "rgba(255,255,255,.85)" }}>{item.label}</span>
                <span style={{ color: G[300], fontSize: 16 }}>◆</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* ══ STATS ═══════════════════════════════════════════ */}
      <div ref={statsRef} style={{ background: "#fff", padding: "64px 28px", borderBottom: "1px solid #f3f4f6" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 40 }}>
          {STATS.map((s, i) => (
            <Stat key={s.id} val={s.val} suf={s.suf} label={s.label} delay={i * .1} go={statsGo} />
          ))}
        </div>
      </div>

      {/* ══ SERVICES ════════════════════════════════════════ */}
      <section id="services" style={{ padding: "100px 28px", background: "#fafafa" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="rev" style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="badge">What We Offer</div>
            <h2 className="pf" style={{ fontSize: "clamp(30px,4vw,48px)", fontWeight: 900, color: "#0a0f0a", marginBottom: 14, letterSpacing: "-0.8px" }}>Comprehensive Tax &amp; Financial Solutions</h2>
            <p style={{ color: "#6b7280", fontSize: 16.5, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>Everything you need to manage taxes, compliance, and business growth from one premium advisory partner.</p>
          </div>

          <div className="sc-grid rev" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}>
            {SERVICES.map((s, i) => (
              <article key={s.id} className="sc" style={{ transitionDelay: `${i * .04}s` }}>
                <div className="snum">{String(i + 1).padStart(2, "0")}</div>
                {s.tag && (
                  <div style={{ position: "absolute", top: 20, right: 0, color: G[600], fontSize: 10, fontWeight: 700, fontFamily: "'Syne',sans-serif", letterSpacing: "1px", textTransform: "uppercase" }}>{s.tag}</div>
                )}
                <div className="siw">{s.icon}</div>
                <h3 className="syne" style={{ fontSize: 17, fontWeight: 700, color: "#0a0f0a", marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 14.5, color: "#6b7280", lineHeight: 1.72 }}>{s.desc}</p>
                <div className="syne" style={{ marginTop: 22, display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13.5, color: G[600], fontWeight: 700, transition: "gap .2s" }}>
                  Enquire Now <Ic.Arrow />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ══ WHY CHOOSE US ═══════════════════════════════════ */}
      <section style={{ padding: "128px 28px", background: "#fff" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="wl" style={{ display: "flex", gap: 104, alignItems: "center" }}>

            <div className="revL" style={{ flex: "0 0 440px", minWidth: 320 }}>
              <div className="badge">Why Us</div>
              <h2 className="pf" style={{ fontSize: "clamp(36px,4.8vw,58px)", fontWeight: 900, color: "#0a0f0a", lineHeight: 1.08, marginBottom: 24, letterSpacing: "-1px" }}>
                We Make Taxes Easy,<br />
                So You Can Focus on <span style={{ background: `linear-gradient(135deg,${G[700]},${G[500]})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>What Matters</span>
              </h2>
              <p style={{ color: "#6b7280", fontSize: 17, lineHeight: 1.82, marginBottom: 40 }}>
                Our team blends accuracy, compliance, and a modern service mindset so every client feels guided with confidence at every step.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                {PROOF.map((item) => (
                  <div key={item.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 16, borderBottom: "1px solid #e5e7eb", paddingBottom: 12 }}>
                    <span className="syne" style={{ fontSize: 14.5, fontWeight: 700, color: "#1f2937" }}>{item.label}</span>
                    <span style={{ fontSize: 13.5, color: G[700], fontWeight: 700, whiteSpace: "nowrap" }}>{item.value}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 36 }}>
                <Btn href="/contact" cls="btn-g">Talk to an Expert <Ic.Arrow /></Btn>
              </div>
            </div>

            <div className="rev" style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, minWidth: 320 }}>
              {WHY.map((w, i) => (
                <div key={w.id} className="wc" style={{ transitionDelay: `${i * .08}s` }}>
                  <span className="wi" style={{ color: G[600], display: "inline-flex", alignItems: "center", justifyContent: "center", width: 40, height: 40 }}>{w.icon}</span>
                  <h3 className="syne" style={{ fontSize: 18, fontWeight: 700, color: "#0a0f0a", marginBottom: 10 }}>{w.title}</h3>
                  <p style={{ fontSize: 15, color: "#6b7280", lineHeight: 1.72 }}>{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ TESTIMONIALS ════════════════════════════════════ */}
      <section style={{ padding: "100px 28px", background: "#fafafa" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div className="rev" style={{ textAlign: "center", marginBottom: 64 }}>
            <div className="badge">Client Stories</div>
            <h2 className="pf" style={{ fontSize: "clamp(30px,4vw,48px)", fontWeight: 900, color: "#0a0f0a", letterSpacing: "-0.8px" }}>What Our Clients Say</h2>
          </div>
          <div className="rev">
            <div className="testi-window">
              <div className="testi-track" style={{ transform: `translateX(-${(clampedTestiIndex * 100) / testiPerView}%)` }}>
                {TESTI.map((t) => (
                  <article key={t.id} className="testi-slide" style={{ minWidth: `${100 / testiPerView}%` }}>
                    <div className="tc">
                      <div style={{ display: "flex", gap: 3, marginBottom: 18 }}>
                        {new Array(t.rating || 5).fill(0).map((_, starIdx) => <Ic.Star key={`${t.id}-star-${starIdx}`} />)}
                      </div>
                      <p style={{ fontSize: 15.5, color: "#374151", lineHeight: 1.86, marginBottom: 24, fontStyle: "italic", maxWidth: 760 }}>
                        "{t.message}"
                      </p>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg,${G[200]},${G[300]})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Playfair Display',serif", fontWeight: 800, color: G[800], fontSize: 16 }}>
                          {t.name[0]}
                        </div>
                        <div>
                          <div className="syne" style={{ fontSize: 14, fontWeight: 700, color: "#0a0f0a" }}>{t.name}</div>
                          <div style={{ fontSize: 12.5, color: "#9ca3af", marginTop: 2 }}>{t.role}</div>
                        </div>
                        <div style={{ marginLeft: "auto", fontSize: 11, fontFamily: "'Syne',sans-serif", fontWeight: 700, color: G[600] }}>Verified ✓</div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {maxTestiIndex > 0 && (
              <div className="testi-controls">
                <div className="testi-btns">
                  <button
                    type="button"
                    className="testi-btn"
                    aria-label="Previous testimonial"
                    onClick={() => setTestiIndex((i) => (i <= 0 ? maxTestiIndex : i - 1))}
                  >
                    <span aria-hidden="true">‹</span>
                  </button>
                  <button
                    type="button"
                    className="testi-btn"
                    aria-label="Next testimonial"
                    onClick={() => setTestiIndex((i) => (i >= maxTestiIndex ? 0 : i + 1))}
                  >
                    <span aria-hidden="true">›</span>
                  </button>
                </div>

                <div className="testi-dots">
                  {Array.from({ length: maxTestiIndex + 1 }, (_, pageIndex) => ({ id: `page-${pageIndex + 1}`, pageIndex: pageIndex + 1 })).map((page) => (
                    <button
                      key={page.id}
                      type="button"
                      className={`testi-dot ${page.pageIndex - 1 === clampedTestiIndex ? "on" : ""}`}
                      aria-label={`Go to testimonial ${page.pageIndex}`}
                      onClick={() => setTestiIndex(page.pageIndex - 1)}
                    />
                  ))}
                </div>

                <div className="syne" style={{ fontSize: 11.5, letterSpacing: ".8px", textTransform: "uppercase", color: G[600], fontWeight: 700 }}>
                  Live Rotation
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ══ CTA ══════════════════════════════════════════════ */}
      <section id="contact-section" className="cta-sec" style={{ padding: "96px 28px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
          <div className="rev badge" style={{ color: "#fff" }}>Ready to Get Started?</div>
          <h2 className="pf rev" style={{ fontSize: "clamp(32px,5vw,56px)", fontWeight: 900, color: "#fff", marginBottom: 18, lineHeight: 1.1, letterSpacing: "-1px" }}>
            Let’s Make Your Finances<br /><em>Stress-Free.</em>
          </h2>
          <p className="rev" style={{ color: "rgba(255,255,255,.75)", fontSize: 17, marginBottom: 44, lineHeight: 1.75 }}>
            Reach out to R. Kaviarasan (B.Com) for premium tax filing, GST compliance, and business advisory that feels clear, fast, and stress-free.
          </p>
          <div className="ctab rev" style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <Btn href="/contact" cls="btn-wh"><Ic.Medal /> Book Consultation</Btn>
            <Btn href="/contact" cls="btn-ghost"><Ic.Phone /> Contact Us</Btn>
          </div>
        </div>
      </section>

    </>
  );
}