import { useState, useEffect, useRef } from "react";

const services = [
  { icon: "📄", title: "Marketing Materials", desc: "Flyers, brochures, catalogues & posters that captivate your audience", color: "#FF6B00", items: ["Flyers", "Brochures", "Catalogues", "Posters"] },
  { icon: "💼", title: "Branding Materials", desc: "Business cards, letterheads & envelopes for a professional identity", color: "#FFB300", items: ["Business Cards", "Letterheads", "Envelopes", "Stationery"] },
  { icon: "🖼️", title: "Large Format Printing", desc: "Flex banners, vinyl & foam board that make a bold statement", color: "#FF6B00", items: ["Flex Banners", "Vinyl Printing", "Foam Board", "Roll-Ups"] },
  { icon: "🎨", title: "Graphic Designing", desc: "Creative design services that transform your vision into reality", color: "#FFB300", items: ["Logo Design", "Brand Identity", "Social Media", "Illustrations"] },
  { icon: "🪧", title: "Signage Solutions", desc: "Indoor and outdoor signage that commands attention", color: "#FF6B00", items: ["Shop Signage", "ACP Boards", "Acrylic Letters", "Neon Signs"] },
  { icon: "📦", title: "Corporate Printing", desc: "Voucher books, bill books & bulk printing for enterprises", color: "#FFB300", items: ["Voucher Books", "Bill Books", "Sticker Labels", "Bulk Orders"] },
];

const stats = [
  { number: "12+", label: "Years Experience" },
  { number: "5000+", label: "Projects Completed" },
  { number: "1200+", label: "Happy Clients" },
  { number: "48hr", label: "Fast Turnaround" },
];

const portfolio = [
  { cat: "Business Cards", title: "Luxury Metal Card", bg: "linear-gradient(135deg,#1a0a00,#3d1a00)", accent: "#FF6B00" },
  { cat: "Banners", title: "Corporate Event Banner", bg: "linear-gradient(135deg,#0a0a1a,#1a1a3d)", accent: "#FFB300" },
  { cat: "Branding", title: "Restaurant Brand Kit", bg: "linear-gradient(135deg,#0a1a0a,#1a3d1a)", accent: "#FF6B00" },
  { cat: "Posters", title: "Movie Premiere Poster", bg: "linear-gradient(135deg,#1a0a1a,#3d1a3d)", accent: "#FFB300" },
  { cat: "Business Cards", title: "Startup Tech Card", bg: "linear-gradient(135deg,#001a1a,#003d3d)", accent: "#FF6B00" },
  { cat: "Banners", title: "Retail Sale Banner", bg: "linear-gradient(135deg,#1a1a0a,#3d3d1a)", accent: "#FFB300" },
];

const testimonials = [
  { name: "Arun Kumar", company: "TechStart Coimbatore", text: "Sunshine transformed our brand identity completely. The business cards are stunning — every client compliments them!", rating: 5, initials: "AK" },
  { name: "Priya Sharma", company: "Fashion Studio, Tiruppur", text: "Outstanding quality and incredibly fast turnaround. Our launch banners were ready in 36 hours!", rating: 5, initials: "PS" },
  { name: "Rajesh Nair", company: "Hotel Grand, Erode", text: "We've been their client for 8 years. Consistent excellence, fair pricing, and designs that wow our guests.", rating: 5, initials: "RN" },
  { name: "Meena Devi", company: "EduCare Institute", text: "The brochures they designed increased our enrollment inquiries by 40%. Truly premium work!", rating: 5, initials: "MD" },
];

const faqs = [
  { q: "What is your minimum order quantity?", a: "We cater to all sizes — from single prints for individuals to bulk orders of 10,000+ for enterprises. No minimum order required for most products." },
  { q: "How fast can you deliver?", a: "Standard delivery is 3–5 business days. We offer express 24–48 hour turnaround for urgent orders at a small premium. Same-day pickup available for select products." },
  { q: "Do you provide design services?", a: "Yes! Our in-house design team can create from scratch or refine your existing artwork. Design consultation is free with every order." },
  { q: "What file formats do you accept?", a: "We accept PDF, AI, PSD, CDR, EPS, and high-res JPG/PNG files. Files should be in CMYK color mode at 300 DPI minimum for best results." },
  { q: "Do you ship across India?", a: "Absolutely. We ship to all major cities across India via courier. Local delivery within Tiruppur is same-day or next-day." },
  { q: "What payment methods do you accept?", a: "We accept all major payment methods including UPI, bank transfer, credit/debit cards, and cash. For bulk orders, we offer flexible payment terms." },
];

const workflow = [
  { step: "01", title: "Consultation", desc: "Discuss your vision and requirements with our experts" },
  { step: "02", title: "Design", desc: "Our creative team crafts stunning designs for your approval" },
  { step: "03", title: "Printing", desc: "Premium quality printing on state-of-the-art machinery" },
  { step: "04", title: "Quality Check", desc: "Rigorous QC ensures every piece meets our high standards" },
  { step: "05", title: "Delivery", desc: "Fast, safe delivery to your doorstep or ready for pickup" },
];

function AnimatedCounter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const startedRef = useRef(false);
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !startedRef.current) {
        startedRef.current = true;
        const num = parseInt(target);
        const dur = 2000;
        const step = dur / num;
        let cur = 0;
        const t = setInterval(() => {
          cur += Math.ceil(num / 60);
          if (cur >= num) { setCount(num); clearInterval(t); }
          else setCount(cur);
        }, step > 16 ? step : 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  return <span ref={ref}>{count}{suffix}</span>;
}

function StarRating({ n }) {
  return <div style={{ display: "flex", gap: 2 }}>{Array.from({ length: n }).map((_, i) => <span key={i} style={{ color: "#FFB300", fontSize: 14 }}>★</span>)}</div>;
}

export default function SunshineDigitalPrint() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeFaq, setActiveFaq] = useState(null);
  const [testimIdx, setTestimIdx] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quoteStep, setQuoteStep] = useState(1);
  const [quoteData, setQuoteData] = useState({ type: "", material: "", qty: 100, delivery: "standard" });
  const [scrolled, setScrolled] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    const p = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(p);
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTestimIdx(i => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  const cats = ["All", ...new Set(portfolio.map(p => p.cat))];
  const filtered = activeFilter === "All" ? portfolio : portfolio.filter(p => p.cat === activeFilter);

  const price = () => {
    const base = { "Flyers": 500, "Brochures": 800, "Business Cards": 600, "Banners": 1200, "Posters": 700, "": 500 };
    const b = base[quoteData.type] || 500;
    const qty = quoteData.qty;
    const disc = qty > 500 ? 0.7 : qty > 200 ? 0.85 : qty > 100 ? 0.92 : 1;
    const deliv = quoteData.delivery === "express" ? 1.2 : 1;
    return Math.round(b * disc * deliv * (qty / 100));
  };

  const navLinks = ["Home", "About", "Services", "Portfolio", "Pricing", "Contact"];

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #080808; }
    .sdp-root { font-family: 'DM Sans', sans-serif; background: #080808; color: #F0EDE8; overflow-x: hidden; }
    .sdp-root h1,h2,h3,h4 { font-family: 'Syne', sans-serif; }
    ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: #111; } ::-webkit-scrollbar-thumb { background: #FF6B00; border-radius: 2px; }
    .glow-orange { box-shadow: 0 0 40px rgba(255,107,0,0.3); }
    .glow-amber { box-shadow: 0 0 40px rgba(255,179,0,0.2); }
    @keyframes float { 0%,100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-20px) rotate(3deg); } }
    @keyframes floatR { 0%,100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-15px) rotate(-2deg); } }
    @keyframes particleDrift { 0% { transform: translateY(0) scale(1); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 0.5; } 100% { transform: translateY(-100vh) scale(0); opacity: 0; } }
    @keyframes gradientShift { 0%,100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; } }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.5; } }
    @keyframes slideIn { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
    @keyframes spinSlow { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
    @keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
    .nav-glass { backdrop-filter: blur(20px); background: rgba(8,8,8,0.85); border-bottom: 1px solid rgba(255,107,0,0.15); }
    .btn-primary { background: linear-gradient(135deg, #FF6B00, #FFB300); color: #080808; font-family: 'Syne', sans-serif; font-weight: 700; border: none; cursor: pointer; transition: all 0.3s; letter-spacing: 0.05em; }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 8px 30px rgba(255,107,0,0.5); }
    .btn-ghost { background: transparent; border: 1px solid rgba(255,107,0,0.5); color: #FF6B00; font-family: 'Syne', sans-serif; font-weight: 600; cursor: pointer; transition: all 0.3s; }
    .btn-ghost:hover { background: rgba(255,107,0,0.1); border-color: #FF6B00; transform: translateY(-2px); }
    .glass-card { background: rgba(255,255,255,0.03); backdrop-filter: blur(10px); border: 1px solid rgba(255,107,0,0.12); }
    .service-card:hover { transform: translateY(-8px); border-color: rgba(255,107,0,0.4); background: rgba(255,107,0,0.05); }
    .service-card { transition: all 0.4s ease; }
    .portfolio-card:hover .port-overlay { opacity: 1; }
    .portfolio-card:hover { transform: scale(1.02); }
    .portfolio-card { transition: all 0.4s ease; }
    .port-overlay { opacity: 0; transition: opacity 0.3s ease; }
    .faq-content { overflow: hidden; transition: max-height 0.4s ease, padding 0.3s ease; }
    .whatsapp-float { position: fixed; bottom: 30px; right: 30px; z-index: 9999; width: 60px; height: 60px; border-radius: 50%; background: #25D366; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 20px rgba(37,211,102,0.4); cursor: pointer; transition: transform 0.3s; animation: pulse 2s infinite; font-size: 28px; text-decoration: none; }
    .whatsapp-float:hover { transform: scale(1.1); }
    .gradient-text { background: linear-gradient(135deg, #FF6B00, #FFB300, #FF6B00); background-size: 200% auto; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; animation: shimmer 3s linear infinite; }
    .section-fade { animation: slideIn 0.8s ease forwards; }
    @media (max-width: 768px) {
      .hero-title { font-size: 36px !important; }
      .hero-grid { grid-template-columns: 1fr !important; }
      .stats-grid { grid-template-columns: repeat(2,1fr) !important; }
      .services-grid { grid-template-columns: 1fr !important; }
      .port-grid { grid-template-columns: 1fr !important; }
      .pricing-grid { grid-template-columns: 1fr !important; }
      .workflow-grid { grid-template-columns: 1fr !important; }
      .bento-grid { grid-template-columns: 1fr !important; }
      .nav-links { display: none; }
      .mobile-menu { display: block !important; }
    }
  `;

  return (
    <div className="sdp-root">
      <style>{css}</style>

      {/* NAV */}
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000, padding: "16px 40px", display: "flex", alignItems: "center", justifyContent: "space-between" }} className={scrolled ? "nav-glass" : ""}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: "50%", background: "linear-gradient(135deg,#FF6B00,#FFB300)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>☀️</div>
          <div>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 17, letterSpacing: "0.02em", lineHeight: 1 }}>Sunshine</div>
            <div style={{ fontSize: 10, color: "#FFB300", letterSpacing: "0.15em", fontWeight: 500 }}>DIGITAL PRINT</div>
          </div>
        </div>
        <div className="nav-links" style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {navLinks.map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ color: "#C8C0B0", fontSize: 14, textDecoration: "none", fontWeight: 500, transition: "color 0.2s", letterSpacing: "0.03em" }}
              onMouseEnter={e => e.target.style.color = "#FF6B00"} onMouseLeave={e => e.target.style.color = "#C8C0B0"}>{l}</a>
          ))}
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <a href="tel:+919876543210" style={{ color: "#FFB300", fontSize: 13, textDecoration: "none", fontWeight: 600 }}>📞 +91 98765 43210</a>
          <button className="btn-primary" style={{ padding: "8px 20px", borderRadius: 6, fontSize: 13 }}>Get Quote</button>
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "1px solid rgba(255,107,0,0.3)", color: "#FF6B00", borderRadius: 6, padding: "8px 10px", cursor: "pointer", display: "none" }} className="mobile-menu">☰</button>
        </div>
      </nav>

      {menuOpen && (
        <div style={{ position: "fixed", top: 72, left: 0, right: 0, background: "rgba(8,8,8,0.97)", zIndex: 999, padding: "20px 40px", borderBottom: "1px solid rgba(255,107,0,0.2)", display: "flex", flexDirection: "column", gap: 16 }}>
          {navLinks.map(l => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} style={{ color: "#C8C0B0", textDecoration: "none", fontSize: 16, fontWeight: 500 }}>{l}</a>)}
        </div>
      )}

      {/* HERO */}
      <section id="home" style={{ minHeight: "100vh", position: "relative", display: "flex", alignItems: "center", overflow: "hidden", paddingTop: 80 }}>
        {/* Background */}
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,107,0,0.12) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 80%, rgba(255,179,0,0.08) 0%, transparent 50%)" }} />
        {/* Grid lines */}
        <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,107,0,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,107,0,0.04) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        {/* Particles */}
        {particles.map(p => (
          <div key={p.id} style={{ position: "absolute", left: `${p.x}%`, bottom: 0, width: p.size, height: p.size, borderRadius: "50%", background: p.id % 2 ? "#FF6B00" : "#FFB300", animation: `particleDrift ${p.speed}s ${p.delay}s linear infinite`, opacity: 0 }} />
        ))}

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "80px 40px", width: "100%" }}>
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            {/* Left */}
            <div style={{ animation: "slideIn 1s ease" }}>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,107,0,0.1)", border: "1px solid rgba(255,107,0,0.3)", borderRadius: 20, padding: "6px 16px", marginBottom: 24 }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#FF6B00", animation: "pulse 1.5s infinite" }} />
                <span style={{ fontSize: 12, color: "#FFB300", fontWeight: 600, letterSpacing: "0.1em" }}>PREMIUM DIGITAL PRINTING · TIRUPPUR</span>
              </div>
              <h1 className="hero-title" style={{ fontFamily: "Syne, sans-serif", fontSize: 58, fontWeight: 800, lineHeight: 1.05, marginBottom: 24 }}>
                <span className="gradient-text">Premium</span>{" "}
                <span style={{ color: "#F0EDE8" }}>Printing</span>
                <br />
                <span style={{ color: "#F0EDE8" }}>Solutions</span>{" "}
                <span style={{ color: "#888" }}>For</span>
                <br />
                <span style={{ color: "#F0EDE8" }}>Modern</span>{" "}
                <span className="gradient-text">Businesses</span>
              </h1>
              <p style={{ fontSize: 16, color: "#9A9080", lineHeight: 1.7, marginBottom: 36, maxWidth: 480 }}>
                High-quality digital printing, branding, signage & promotional materials designed to elevate your business identity. Trusted by 1200+ businesses across South India.
              </p>
              <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
                <button className="btn-primary" style={{ padding: "14px 32px", borderRadius: 8, fontSize: 15 }}>
                  Get Free Quote →
                </button>
                <button className="btn-ghost" style={{ padding: "14px 32px", borderRadius: 8, fontSize: 15 }}>
                  View Portfolio ↗
                </button>
              </div>
              <div style={{ display: "flex", gap: 32, marginTop: 40 }}>
                {[["⚡", "48hr Delivery"], ["✅", "5000+ Projects"], ["🏆", "Premium Quality"]].map(([icon, label]) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 18 }}>{icon}</span>
                    <span style={{ fontSize: 12, color: "#888", fontWeight: 500 }}>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — floating mockups */}
            <div style={{ position: "relative", height: 500, display: "flex", alignItems: "center", justifyContent: "center" }}>
              {/* Main card */}
              <div style={{ position: "absolute", width: 220, height: 130, background: "linear-gradient(135deg,#1A0800,#3D1800)", border: "1px solid rgba(255,107,0,0.4)", borderRadius: 12, padding: 20, animation: "float 6s ease-in-out infinite", top: "20%", left: "10%", boxShadow: "0 20px 60px rgba(255,107,0,0.2)" }}>
                <div style={{ fontSize: 10, color: "#FF6B00", letterSpacing: "0.1em", marginBottom: 8, fontWeight: 700 }}>BUSINESS CARD</div>
                <div style={{ fontFamily: "Syne, sans-serif", fontSize: 16, fontWeight: 700, color: "#F0EDE8" }}>Sunshine Digital</div>
                <div style={{ fontSize: 11, color: "#888", marginTop: 4 }}>Premium Print Co.</div>
                <div style={{ position: "absolute", right: 16, bottom: 16, width: 28, height: 28, borderRadius: "50%", background: "linear-gradient(135deg,#FF6B00,#FFB300)" }} />
              </div>
              {/* Banner mockup */}
              <div style={{ position: "absolute", width: 260, height: 80, background: "linear-gradient(90deg,#0A0A1A,#1A1A3D)", border: "1px solid rgba(255,179,0,0.3)", borderRadius: 8, padding: "12px 20px", animation: "floatR 8s ease-in-out infinite", top: "8%", right: "5%", display: "flex", alignItems: "center", gap: 12, boxShadow: "0 20px 60px rgba(255,179,0,0.15)" }}>
                <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#FF6B00,#FFB300)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>☀️</div>
                <div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontSize: 12, fontWeight: 700, color: "#FFB300" }}>FLEX BANNER</div>
                  <div style={{ fontSize: 10, color: "#666" }}>6ft × 3ft Premium Print</div>
                </div>
              </div>
              {/* Brochure */}
              <div style={{ position: "absolute", width: 180, height: 240, background: "linear-gradient(160deg,#0A1A0A,#1A3D1A)", border: "1px solid rgba(255,107,0,0.25)", borderRadius: 10, padding: 16, animation: "float 7s ease-in-out infinite 2s", bottom: "5%", left: "15%", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
                <div style={{ fontSize: 9, color: "#FF6B00", letterSpacing: "0.1em", marginBottom: 12, fontWeight: 700 }}>BROCHURE</div>
                <div style={{ height: 80, background: "rgba(255,107,0,0.1)", borderRadius: 6, marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🖨️</div>
                <div style={{ height: 8, background: "rgba(255,255,255,0.1)", borderRadius: 4, marginBottom: 8 }} />
                <div style={{ height: 8, background: "rgba(255,255,255,0.07)", borderRadius: 4, marginBottom: 8, width: "80%" }} />
                <div style={{ height: 8, background: "rgba(255,255,255,0.05)", borderRadius: 4, width: "60%" }} />
              </div>
              {/* Poster */}
              <div style={{ position: "absolute", width: 160, height: 200, background: "linear-gradient(160deg,#1A0A1A,#3D1A3D)", border: "1px solid rgba(255,179,0,0.2)", borderRadius: 10, padding: 16, animation: "floatR 9s ease-in-out infinite 1s", bottom: "5%", right: "5%", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
                <div style={{ fontSize: 9, color: "#FFB300", letterSpacing: "0.1em", marginBottom: 10, fontWeight: 700 }}>POSTER DESIGN</div>
                <div style={{ height: 100, background: "rgba(255,179,0,0.08)", borderRadius: 6, marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24 }}>🎨</div>
                <div style={{ height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 3, marginBottom: 6 }} />
                <div style={{ height: 6, background: "rgba(255,255,255,0.07)", borderRadius: 3, width: "70%" }} />
              </div>
              {/* Center glow */}
              <div style={{ width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,107,0,0.15) 0%, transparent 70%)", filter: "blur(20px)" }} />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div style={{ position: "absolute", bottom: 30, left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11, color: "#555", letterSpacing: "0.1em" }}>SCROLL</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(#FF6B00, transparent)", animation: "pulse 2s infinite" }} />
        </div>
      </section>

      {/* STATS */}
      <section style={{ padding: "60px 40px", borderTop: "1px solid rgba(255,107,0,0.1)", borderBottom: "1px solid rgba(255,107,0,0.1)", background: "rgba(255,107,0,0.02)" }}>
        <div className="stats-grid" style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 20 }}>
          {stats.map(s => (
            <div key={s.label} className="glass-card" style={{ textAlign: "center", borderRadius: 16, padding: "28px 20px" }}>
              <div style={{ fontFamily: "Syne, sans-serif", fontSize: 44, fontWeight: 800, lineHeight: 1 }} className="gradient-text">
                {s.number.includes("+") ? <><AnimatedCounter target={s.number.replace(/\D/g, "")} />+</> :
                  s.number.includes("hr") ? <><AnimatedCounter target={s.number.replace(/\D/g, "")} />hr</> :
                    <AnimatedCounter target={s.number} />}
              </div>
              <div style={{ fontSize: 13, color: "#777", marginTop: 8, fontWeight: 500, letterSpacing: "0.05em" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" style={{ padding: "100px 40px", maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }} className="hero-grid">
          <div>
            <div style={{ fontSize: 12, color: "#FF6B00", letterSpacing: "0.2em", fontWeight: 700, marginBottom: 16 }}>ABOUT US</div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 44, fontWeight: 800, lineHeight: 1.1, marginBottom: 20 }}>
              Tiruppur's Most{" "}
              <span className="gradient-text">Trusted</span>
              <br />Print Partner
            </h2>
            <p style={{ color: "#7A7060", lineHeight: 1.8, marginBottom: 20, fontSize: 15 }}>
              Founded over 12 years ago, Sunshine Digital Print has grown from a small local print shop into one of South India's premier digital printing and branding companies. We serve businesses of all sizes — from startups to Fortune 500 enterprises.
            </p>
            <p style={{ color: "#7A7060", lineHeight: 1.8, marginBottom: 32, fontSize: 15 }}>
              Our state-of-the-art printing facility combines cutting-edge technology with exceptional craftsmanship to deliver print materials that truly stand out.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 32 }}>
              {["ISO Certified Quality", "Eco-Friendly Inks", "In-house Design Team", "Pan-India Shipping"].map(f => (
                <div key={f} style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ color: "#FF6B00", fontSize: 16 }}>✓</span>
                  <span style={{ fontSize: 14, color: "#AAA" }}>{f}</span>
                </div>
              ))}
            </div>
            <button className="btn-primary" style={{ padding: "12px 28px", borderRadius: 8, fontSize: 14 }}>Our Story →</button>
          </div>
          <div style={{ position: "relative" }}>
            <div style={{ background: "linear-gradient(135deg,rgba(255,107,0,0.08),rgba(255,179,0,0.04))", border: "1px solid rgba(255,107,0,0.15)", borderRadius: 24, padding: 40, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,107,0,0.1) 0%, transparent 70%)" }} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                {[["🖨️", "State-of-art Printers", "6 Industrial machines"], ["🎨", "Design Studio", "15+ Creative pros"], ["⚡", "Express Service", "24hr turnaround"], ["🌍", "Wide Reach", "All India delivery"]].map(([icon, title, sub]) => (
                  <div key={title} className="glass-card" style={{ borderRadius: 12, padding: 20 }}>
                    <div style={{ fontSize: 28, marginBottom: 10 }}>{icon}</div>
                    <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{title}</div>
                    <div style={{ fontSize: 12, color: "#666" }}>{sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={{ padding: "100px 40px", background: "rgba(255,107,0,0.02)", borderTop: "1px solid rgba(255,107,0,0.08)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontSize: 12, color: "#FF6B00", letterSpacing: "0.2em", fontWeight: 700, marginBottom: 16 }}>WHAT WE DO</div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 48, fontWeight: 800, lineHeight: 1.1 }}>
              Print Services That{" "}
              <span className="gradient-text">Impress</span>
            </h2>
            <p style={{ color: "#7A7060", marginTop: 16, fontSize: 16, maxWidth: 500, margin: "16px auto 0" }}>
              From a single business card to a full brand launch — we deliver print excellence at every scale.
            </p>
          </div>
          <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {services.map((s, i) => (
              <div key={s.title} className="service-card glass-card" style={{ borderRadius: 20, padding: 32, cursor: "pointer", animationDelay: `${i * 0.1}s` }}>
                <div style={{ width: 56, height: 56, borderRadius: 14, background: `linear-gradient(135deg,${s.color}22,${s.color}11)`, border: `1px solid ${s.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, marginBottom: 20 }}>{s.icon}</div>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 19, fontWeight: 700, marginBottom: 10 }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: "#7A7060", lineHeight: 1.6, marginBottom: 20 }}>{s.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 20 }}>
                  {s.items.map(item => (
                    <span key={item} style={{ fontSize: 11, background: `${s.color}15`, color: s.color, border: `1px solid ${s.color}30`, borderRadius: 20, padding: "3px 10px", fontWeight: 600 }}>{item}</span>
                  ))}
                </div>
                <button className="btn-ghost" style={{ padding: "8px 20px", borderRadius: 6, fontSize: 13, width: "100%" }}>Learn More →</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="portfolio" style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 12, color: "#FF6B00", letterSpacing: "0.2em", fontWeight: 700, marginBottom: 16 }}>OUR WORK</div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 48, fontWeight: 800 }}>
              Portfolio That <span className="gradient-text">Speaks</span>
            </h2>
          </div>
          {/* Filters */}
          <div style={{ display: "flex", gap: 12, justifyContent: "center", marginBottom: 40, flexWrap: "wrap" }}>
            {cats.map(c => (
              <button key={c} onClick={() => setActiveFilter(c)} style={{ padding: "8px 20px", borderRadius: 20, fontSize: 13, fontWeight: 600, border: "1px solid", cursor: "pointer", transition: "all 0.3s", background: activeFilter === c ? "linear-gradient(135deg,#FF6B00,#FFB300)" : "transparent", color: activeFilter === c ? "#080808" : "#888", borderColor: activeFilter === c ? "transparent" : "rgba(255,255,255,0.1)" }}>
                {c}
              </button>
            ))}
          </div>
          <div className="port-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {filtered.map((p, i) => (
              <div key={i} className="portfolio-card" style={{ borderRadius: 16, overflow: "hidden", cursor: "pointer", position: "relative", aspectRatio: "4/3" }}>
                <div style={{ width: "100%", height: "100%", background: p.bg, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: 24, border: `1px solid ${p.accent}22` }}>
                  <div style={{ fontSize: 48, marginBottom: 16 }}>{i % 2 ? "🖨️" : "🎨"}</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: "#F0EDE8", textAlign: "center" }}>{p.title}</div>
                  <div style={{ fontSize: 12, color: p.accent, marginTop: 6, fontWeight: 600 }}>{p.cat}</div>
                </div>
                <div className="port-overlay" style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <button className="btn-primary" style={{ padding: "10px 24px", borderRadius: 8, fontSize: 13 }}>View Details</button>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <button className="btn-ghost" style={{ padding: "12px 32px", borderRadius: 8, fontSize: 14 }}>View All Projects →</button>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US — Bento Grid */}
      <section style={{ padding: "100px 40px", background: "rgba(255,107,0,0.02)", borderTop: "1px solid rgba(255,107,0,0.08)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontSize: 12, color: "#FF6B00", letterSpacing: "0.2em", fontWeight: 700, marginBottom: 16 }}>WHY SUNSHINE</div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 48, fontWeight: 800 }}>
              The <span className="gradient-text">Difference</span> Is Clear
            </h2>
          </div>
          <div className="bento-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {[
              { icon: "🏆", title: "Premium Quality", desc: "Archival-grade inks, premium substrates, and precision printing ensure your brand shines.", span: 1 },
              { icon: "⚡", title: "48-Hour Turnaround", desc: "Industry-leading fast delivery without compromising quality. Express orders ready in 24 hours.", span: 1 },
              { icon: "💰", title: "Competitive Pricing", desc: "Transparent pricing with no hidden costs. Volume discounts up to 40% on bulk orders.", span: 1 },
              { icon: "🎨", title: "Creative Design Support", desc: "Our award-winning design team transforms ideas into stunning visuals that drive results.", span: 2 },
              { icon: "🌐", title: "Pan-India Shipping", desc: "Fast, secure delivery nationwide.", span: 1 },
              { icon: "♻️", title: "Eco-Friendly Printing", desc: "Sustainable practices with certified eco-friendly inks and recycled materials.", span: 1 },
              { icon: "📞", title: "24/7 Support", desc: "Dedicated account manager with round-the-clock assistance for all your printing needs.", span: 2 },
            ].map((item, i) => (
              <div key={i} className="glass-card" style={{ borderRadius: 20, padding: 32, gridColumn: item.span > 1 ? `span ${item.span}` : "span 1", transition: "all 0.3s", cursor: "default" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,107,0,0.4)"; e.currentTarget.style.background = "rgba(255,107,0,0.05)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,107,0,0.12)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}>
                <div style={{ fontSize: 32, marginBottom: 16 }}>{item.icon}</div>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 18, fontWeight: 700, marginBottom: 10 }}>{item.title}</h3>
                <p style={{ fontSize: 14, color: "#7A7060", lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontSize: 12, color: "#FF6B00", letterSpacing: "0.2em", fontWeight: 700, marginBottom: 16 }}>HOW IT WORKS</div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 48, fontWeight: 800 }}>
              From <span className="gradient-text">Idea</span> To Reality
            </h2>
          </div>
          <div className="workflow-grid" style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 0 }}>
            {workflow.map((w, i) => (
              <div key={w.step} style={{ textAlign: "center", position: "relative" }}>
                {i < workflow.length - 1 && (
                  <div style={{ position: "absolute", top: 28, left: "60%", right: "-40%", height: 1, background: "linear-gradient(90deg,#FF6B00,rgba(255,107,0,0.2))", zIndex: 0 }} />
                )}
                <div style={{ position: "relative", zIndex: 1 }}>
                  <div style={{ width: 56, height: 56, borderRadius: "50%", background: "linear-gradient(135deg,#FF6B00,#FFB300)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 16, color: "#080808" }}>{w.step}</div>
                  <h4 style={{ fontFamily: "Syne, sans-serif", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{w.title}</h4>
                  <p style={{ fontSize: 11, color: "#666", lineHeight: 1.5, padding: "0 8px" }}>{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ padding: "100px 40px", background: "rgba(255,107,0,0.02)", borderTop: "1px solid rgba(255,107,0,0.08)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <div style={{ fontSize: 12, color: "#FF6B00", letterSpacing: "0.2em", fontWeight: 700, marginBottom: 16 }}>TESTIMONIALS</div>
          <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 48, fontWeight: 800, marginBottom: 48 }}>
            What Clients <span className="gradient-text">Say</span>
          </h2>
          <div className="glass-card" style={{ borderRadius: 24, padding: 48, position: "relative", minHeight: 200 }}>
            <div style={{ fontSize: 48, color: "#FF6B00", lineHeight: 1, marginBottom: 16 }}>"</div>
            <p style={{ fontSize: 17, color: "#C8C0B0", lineHeight: 1.7, marginBottom: 28, fontStyle: "italic" }}>
              {testimonials[testimIdx].text}
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 16 }}>
              <div style={{ width: 48, height: 48, borderRadius: "50%", background: "linear-gradient(135deg,#FF6B00,#FFB300)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, color: "#080808" }}>
                {testimonials[testimIdx].initials}
              </div>
              <div style={{ textAlign: "left" }}>
                <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>{testimonials[testimIdx].name}</div>
                <div style={{ fontSize: 12, color: "#888" }}>{testimonials[testimIdx].company}</div>
              </div>
              <StarRating n={testimonials[testimIdx].rating} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 24 }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setTestimIdx(i)} style={{ width: i === testimIdx ? 24 : 8, height: 8, borderRadius: 4, border: "none", background: i === testimIdx ? "#FF6B00" : "#333", cursor: "pointer", transition: "all 0.3s" }} />
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontSize: 12, color: "#FF6B00", letterSpacing: "0.2em", fontWeight: 700, marginBottom: 16 }}>PRICING</div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 48, fontWeight: 800 }}>
              Simple, <span className="gradient-text">Transparent</span> Pricing
            </h2>
            <p style={{ color: "#7A7060", marginTop: 16, fontSize: 15 }}>No hidden fees. Pay only for what you need.</p>
          </div>
          <div className="pricing-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 24 }}>
            {[
              { plan: "Basic", price: "₹999", period: "/order", desc: "Perfect for individuals & small businesses", features: ["Up to 100 prints", "Standard paper quality", "2 design revisions", "3-5 day delivery", "Email support"], highlight: false },
              { plan: "Business", price: "₹2,999", period: "/order", desc: "Ideal for growing businesses", features: ["Up to 500 prints", "Premium paper quality", "Unlimited revisions", "48-hour delivery", "Phone & WhatsApp support", "Brand guidelines doc", "Free design consultation"], highlight: true },
              { plan: "Enterprise", price: "Custom", period: "", desc: "For large-scale corporate needs", features: ["Unlimited quantity", "All premium materials", "Dedicated designer", "24-hour express delivery", "Account manager", "Invoice & credit terms", "Analytics dashboard"], highlight: false },
            ].map(p => (
              <div key={p.plan} className="glass-card" style={{ borderRadius: 24, padding: 36, position: "relative", border: p.highlight ? "2px solid #FF6B00" : "1px solid rgba(255,107,0,0.12)", transform: p.highlight ? "scale(1.03)" : "scale(1)", transition: "all 0.3s" }}
                onMouseEnter={e => { if (!p.highlight) { e.currentTarget.style.borderColor = "rgba(255,107,0,0.4)"; e.currentTarget.style.transform = "scale(1.02)"; } }}
                onMouseLeave={e => { if (!p.highlight) { e.currentTarget.style.borderColor = "rgba(255,107,0,0.12)"; e.currentTarget.style.transform = "scale(1)"; } }}>
                {p.highlight && <div style={{ position: "absolute", top: -14, left: "50%", transform: "translateX(-50%)", background: "linear-gradient(135deg,#FF6B00,#FFB300)", color: "#080808", fontSize: 11, fontWeight: 700, padding: "4px 16px", borderRadius: 20, letterSpacing: "0.1em" }}>MOST POPULAR</div>}
                <div style={{ fontSize: 12, color: "#FF6B00", letterSpacing: "0.15em", fontWeight: 700, marginBottom: 8 }}>{p.plan.toUpperCase()}</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 8 }}>
                  <span style={{ fontFamily: "Syne, sans-serif", fontSize: 40, fontWeight: 800, color: p.highlight ? "#FF6B00" : "#F0EDE8" }}>{p.price}</span>
                  <span style={{ fontSize: 13, color: "#888" }}>{p.period}</span>
                </div>
                <p style={{ fontSize: 13, color: "#7A7060", marginBottom: 24, lineHeight: 1.5 }}>{p.desc}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 28 }}>
                  {p.features.map(f => (
                    <div key={f} style={{ display: "flex", gap: 10, alignItems: "center" }}>
                      <span style={{ color: "#FF6B00", fontSize: 14 }}>✓</span>
                      <span style={{ fontSize: 13, color: "#AAA" }}>{f}</span>
                    </div>
                  ))}
                </div>
                <button className={p.highlight ? "btn-primary" : "btn-ghost"} style={{ width: "100%", padding: "12px", borderRadius: 8, fontSize: 14 }}>
                  {p.plan === "Enterprise" ? "Contact Us" : "Get Started →"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE SYSTEM */}
      <section style={{ padding: "100px 40px", background: "rgba(255,107,0,0.02)", borderTop: "1px solid rgba(255,107,0,0.08)" }}>
        <div style={{ maxWidth: 700, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <div style={{ fontSize: 12, color: "#FF6B00", letterSpacing: "0.2em", fontWeight: 700, marginBottom: 16 }}>INSTANT QUOTE</div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 44, fontWeight: 800 }}>
              Get Your <span className="gradient-text">Price</span> Now
            </h2>
          </div>
          {/* Steps indicator */}
          <div style={{ display: "flex", justifyContent: "center", gap: 0, marginBottom: 40 }}>
            {[1, 2, 3].map((s, i) => (
              <div key={s} style={{ display: "flex", alignItems: "center" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: quoteStep >= s ? "linear-gradient(135deg,#FF6B00,#FFB300)" : "rgba(255,255,255,0.05)", border: quoteStep >= s ? "none" : "1px solid rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, color: quoteStep >= s ? "#080808" : "#555", transition: "all 0.3s" }}>{s}</div>
                {i < 2 && <div style={{ width: 60, height: 1, background: quoteStep > s ? "#FF6B00" : "rgba(255,255,255,0.1)", transition: "all 0.3s" }} />}
              </div>
            ))}
          </div>
          <div className="glass-card" style={{ borderRadius: 24, padding: 40 }}>
            {quoteStep === 1 && (
              <div>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Select Print Type</h3>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 24 }}>
                  {["Flyers", "Brochures", "Business Cards", "Banners", "Posters", "Catalogues"].map(t => (
                    <button key={t} onClick={() => setQuoteData(d => ({ ...d, type: t }))} style={{ padding: "12px 8px", borderRadius: 10, border: `1px solid ${quoteData.type === t ? "#FF6B00" : "rgba(255,255,255,0.1)"}`, background: quoteData.type === t ? "rgba(255,107,0,0.15)" : "transparent", color: quoteData.type === t ? "#FF6B00" : "#888", fontSize: 13, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>{t}</button>
                  ))}
                </div>
                <button className="btn-primary" onClick={() => quoteData.type && setQuoteStep(2)} style={{ width: "100%", padding: 14, borderRadius: 8, fontSize: 15, opacity: quoteData.type ? 1 : 0.5 }}>
                  Next: Quantity →
                </button>
              </div>
            )}
            {quoteStep === 2 && (
              <div>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Set Quantity & Delivery</h3>
                <div style={{ marginBottom: 28 }}>
                  <label style={{ fontSize: 13, color: "#888", display: "block", marginBottom: 12 }}>Quantity: <strong style={{ color: "#FFB300" }}>{quoteData.qty} units</strong></label>
                  <input type="range" min={10} max={1000} step={10} value={quoteData.qty} onChange={e => setQuoteData(d => ({ ...d, qty: +e.target.value }))} style={{ width: "100%", accentColor: "#FF6B00" }} />
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#555", marginTop: 4 }}>
                    <span>10</span><span>500</span><span>1000</span>
                  </div>
                </div>
                <div style={{ marginBottom: 28 }}>
                  <label style={{ fontSize: 13, color: "#888", display: "block", marginBottom: 12 }}>Delivery Speed</label>
                  <div style={{ display: "flex", gap: 12 }}>
                    {[["standard", "Standard 3-5 days"], ["express", "Express 24-48 hrs +20%"]].map(([val, label]) => (
                      <button key={val} onClick={() => setQuoteData(d => ({ ...d, delivery: val }))} style={{ flex: 1, padding: "12px", borderRadius: 10, border: `1px solid ${quoteData.delivery === val ? "#FF6B00" : "rgba(255,255,255,0.1)"}`, background: quoteData.delivery === val ? "rgba(255,107,0,0.1)" : "transparent", color: quoteData.delivery === val ? "#FF6B00" : "#888", fontSize: 12, fontWeight: 600, cursor: "pointer", transition: "all 0.2s" }}>{label}</button>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  <button className="btn-ghost" onClick={() => setQuoteStep(1)} style={{ flex: 1, padding: 14, borderRadius: 8, fontSize: 14 }}>← Back</button>
                  <button className="btn-primary" onClick={() => setQuoteStep(3)} style={{ flex: 2, padding: 14, borderRadius: 8, fontSize: 14 }}>Get Estimate →</button>
                </div>
              </div>
            )}
            {quoteStep === 3 && (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
                <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Your Estimate</h3>
                <div style={{ background: "rgba(255,107,0,0.08)", border: "1px solid rgba(255,107,0,0.2)", borderRadius: 16, padding: 24, margin: "20px 0" }}>
                  <div style={{ fontSize: 13, color: "#888", marginBottom: 4 }}>{quoteData.type} · {quoteData.qty} units · {quoteData.delivery}</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontSize: 52, fontWeight: 800 }} className="gradient-text">₹{price().toLocaleString()}</div>
                  <div style={{ fontSize: 12, color: "#666", marginTop: 4 }}>*Estimate only. Final price confirmed on order.</div>
                </div>
                <div style={{ display: "flex", gap: 12 }}>
                  <button className="btn-ghost" onClick={() => { setQuoteStep(1); setQuoteData({ type: "", material: "", qty: 100, delivery: "standard" }); }} style={{ flex: 1, padding: 14, borderRadius: 8, fontSize: 14 }}>Start Over</button>
                  <button className="btn-primary" style={{ flex: 2, padding: 14, borderRadius: 8, fontSize: 14 }}>📞 Confirm Order</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section style={{ padding: "100px 40px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontSize: 12, color: "#FF6B00", letterSpacing: "0.2em", fontWeight: 700, marginBottom: 16 }}>FAQ</div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 48, fontWeight: 800 }}>
              Common <span className="gradient-text">Questions</span>
            </h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {faqs.map((f, i) => (
              <div key={i} className="glass-card" style={{ borderRadius: 16, overflow: "hidden" }}>
                <button onClick={() => setActiveFaq(activeFaq === i ? null : i)} style={{ width: "100%", padding: "20px 24px", background: "transparent", border: "none", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", textAlign: "left" }}>
                  <span style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15, color: "#F0EDE8" }}>{f.q}</span>
                  <span style={{ color: "#FF6B00", fontSize: 20, transition: "transform 0.3s", transform: activeFaq === i ? "rotate(45deg)" : "rotate(0deg)", flexShrink: 0 }}>+</span>
                </button>
                <div className="faq-content" style={{ maxHeight: activeFaq === i ? 200 : 0, padding: activeFaq === i ? "0 24px 20px" : "0 24px" }}>
                  <p style={{ fontSize: 14, color: "#7A7060", lineHeight: 1.7 }}>{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={{ padding: "100px 40px", background: "rgba(255,107,0,0.02)", borderTop: "1px solid rgba(255,107,0,0.08)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 64 }}>
            <div style={{ fontSize: 12, color: "#FF6B00", letterSpacing: "0.2em", fontWeight: 700, marginBottom: 16 }}>GET IN TOUCH</div>
            <h2 style={{ fontFamily: "Syne, sans-serif", fontSize: 48, fontWeight: 800 }}>
              Let's Create Something <span className="gradient-text">Amazing</span>
            </h2>
          </div>
          <div className="hero-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 48 }}>
            {/* Info */}
            <div>
              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                {[
                  { icon: "📍", title: "Visit Us", info: "123 Print Street, Tiruppur, Tamil Nadu 641601" },
                  { icon: "📞", title: "Call Us", info: "+91 98765 43210 / +91 87654 32109" },
                  { icon: "✉️", title: "Email Us", info: "hello@sunshinedigitalprint.com" },
                  { icon: "⏰", title: "Working Hours", info: "Mon–Sat: 9AM–8PM | Sun: 10AM–5PM" },
                ].map(item => (
                  <div key={item.title} className="glass-card" style={{ borderRadius: 16, padding: 20, display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,107,0,0.1)", border: "1px solid rgba(255,107,0,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>{item.icon}</div>
                    <div>
                      <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, marginBottom: 4, color: "#FF6B00" }}>{item.title}</div>
                      <div style={{ fontSize: 13, color: "#888", lineHeight: 1.5 }}>{item.info}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
                {["Facebook", "Instagram", "WhatsApp", "Twitter"].map(s => (
                  <button key={s} className="btn-ghost" style={{ padding: "8px 14px", borderRadius: 8, fontSize: 12 }}>{s}</button>
                ))}
              </div>
            </div>
            {/* Form */}
            <div className="glass-card" style={{ borderRadius: 24, padding: 36 }}>
              <h3 style={{ fontFamily: "Syne, sans-serif", fontSize: 22, fontWeight: 700, marginBottom: 24 }}>Send Us a Message</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  {["Your Name", "Your Email"].map(ph => (
                    <input key={ph} placeholder={ph} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,107,0,0.15)", borderRadius: 10, padding: "12px 16px", color: "#F0EDE8", fontSize: 14, outline: "none", fontFamily: "DM Sans, sans-serif", transition: "border-color 0.2s" }}
                      onFocus={e => e.target.style.borderColor = "#FF6B00"} onBlur={e => e.target.style.borderColor = "rgba(255,107,0,0.15)"} />
                  ))}
                </div>
                <input placeholder="Phone Number" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,107,0,0.15)", borderRadius: 10, padding: "12px 16px", color: "#F0EDE8", fontSize: 14, outline: "none", fontFamily: "DM Sans, sans-serif", transition: "border-color 0.2s" }}
                  onFocus={e => e.target.style.borderColor = "#FF6B00"} onBlur={e => e.target.style.borderColor = "rgba(255,107,0,0.15)"} />
                <select style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,107,0,0.15)", borderRadius: 10, padding: "12px 16px", color: "#888", fontSize: 14, outline: "none", fontFamily: "DM Sans, sans-serif" }}>
                  <option>Select Service</option>
                  {services.map(s => <option key={s.title}>{s.title}</option>)}
                </select>
                <textarea placeholder="Tell us about your project..." rows={4} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,107,0,0.15)", borderRadius: 10, padding: "12px 16px", color: "#F0EDE8", fontSize: 14, outline: "none", resize: "vertical", fontFamily: "DM Sans, sans-serif", transition: "border-color 0.2s" }}
                  onFocus={e => e.target.style.borderColor = "#FF6B00"} onBlur={e => e.target.style.borderColor = "rgba(255,107,0,0.15)"} />
                <button className="btn-primary" style={{ padding: "14px", borderRadius: 10, fontSize: 15 }}>Send Message ✉️</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: "#050505", borderTop: "1px solid rgba(255,107,0,0.1)", padding: "60px 40px 30px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 40, marginBottom: 48 }} className="stats-grid">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                <div style={{ width: 40, height: 40, borderRadius: "50%", background: "linear-gradient(135deg,#FF6B00,#FFB300)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>☀️</div>
                <div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18 }}>Sunshine Digital Print</div>
                  <div style={{ fontSize: 10, color: "#FF6B00", letterSpacing: "0.15em" }}>PREMIUM PRINTING SOLUTIONS</div>
                </div>
              </div>
              <p style={{ fontSize: 13, color: "#555", lineHeight: 1.7, maxWidth: 300 }}>Elevating brands through premium print solutions since 2012. Tiruppur's most trusted printing partner for businesses of all sizes.</p>
            </div>
            {[
              { title: "Services", links: ["Flyers & Brochures", "Business Cards", "Flex Banners", "Signage", "Graphic Design"] },
              { title: "Company", links: ["About Us", "Portfolio", "Pricing", "Careers", "Blog"] },
              { title: "Support", links: ["Contact Us", "FAQ", "Track Order", "Get Quote", "WhatsApp Us"] },
            ].map(col => (
              <div key={col.title}>
                <h4 style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 14, marginBottom: 20, color: "#FF6B00" }}>{col.title}</h4>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {col.links.map(l => <a key={l} href="#" style={{ fontSize: 13, color: "#555", textDecoration: "none", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = "#FF6B00"} onMouseLeave={e => e.target.style.color = "#555"}>{l}</a>)}
                </div>
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.05)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
            <p style={{ fontSize: 12, color: "#444" }}>© 2024 Sunshine Digital Print. All rights reserved. | Tiruppur, Tamil Nadu, India</p>
            <div style={{ display: "flex", gap: 20 }}>
              {["Privacy Policy", "Terms of Service", "Sitemap"].map(l => <a key={l} href="#" style={{ fontSize: 12, color: "#444", textDecoration: "none" }}>{l}</a>)}
            </div>
          </div>
        </div>
      </footer>

      {/* WhatsApp Float */}
      <a href="https://wa.me/919876543210" target="_blank" rel="noreferrer" className="whatsapp-float" title="Chat on WhatsApp">
        💬
      </a>
    </div>
  );
}
