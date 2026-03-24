import { useState, useEffect, useRef } from "react";

const BRAND = {
  navy: "#0B1D3A",
  navyLight: "#132B52",
  orange: "#E8651A",
  orangeLight: "#F07D3A",
  slate: "#3A4A5E",
  gray: "#6B7A8D",
  lightGray: "#E9ECF0",
  offWhite: "#F5F6F8",
  white: "#FFFFFF",
};

const sectionStyle = (bg = BRAND.white) => ({
  padding: "100px 0",
  background: bg,
  position: "relative",
});

const containerStyle = {
  maxWidth: 1200,
  margin: "0 auto",
  padding: "0 24px",
};

const headingStyle = {
  fontSize: "clamp(28px, 4vw, 42px)",
  fontWeight: 800,
  color: BRAND.navy,
  letterSpacing: "-0.02em",
  lineHeight: 1.15,
  margin: 0,
};

const subHeadStyle = {
  fontSize: 17,
  color: BRAND.gray,
  lineHeight: 1.7,
  maxWidth: 600,
  margin: "16px auto 0",
};

const badgeStyle = {
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
  background: `${BRAND.orange}14`,
  color: BRAND.orange,
  fontSize: 13,
  fontWeight: 700,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  padding: "6px 16px",
  borderRadius: 100,
  marginBottom: 18,
};

const btnPrimary = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  background: BRAND.orange,
  color: BRAND.white,
  border: "none",
  padding: "15px 32px",
  borderRadius: 8,
  fontSize: 15,
  fontWeight: 700,
  cursor: "pointer",
  transition: "all 0.25s",
  letterSpacing: "0.01em",
};

const btnOutline = {
  ...btnPrimary,
  background: "transparent",
  border: `2px solid ${BRAND.navy}22`,
  color: BRAND.navy,
};

/* ───── ICONS (inline SVGs) ───── */
const Icon = ({ d, size = 24, color = BRAND.orange, strokeWidth = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const icons = {
  printer: "M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z",
  package: "M16.5 9.4l-9-5.19M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16zM3.27 6.96L12 12.01l8.73-5.05M12 22.08V12",
  tool: "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
  cog: "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
  phone: "M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z",
  mail: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zM22 6l-10 7L2 6",
  mapPin: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0zM12 13a3 3 0 100-6 3 3 0 000 6z",
  star: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  check: "M20 6L9 17l-5-5",
  arrowRight: "M5 12h14M12 5l7 7-7 7",
  chevDown: "M6 9l6 6 6-6",
  users: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  clock: "M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 6v6l4 2",
  zap: "M13 2L3 14h9l-1 10 10-12h-9l1-10z",
};

/* ───── ANIMATE ON SCROLL HOOK ───── */
function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

const FadeIn = ({ children, delay = 0, style = {} }) => {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(32px)", transition: `opacity 0.7s ${delay}s, transform 0.7s ${delay}s`, ...style }}>
      {children}
    </div>
  );
};

/* ───── NAVBAR ───── */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = ["Services", "Products", "Pricing", "Team", "FAQ", "Contact"];
  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 999, background: scrolled ? "rgba(11,29,58,0.97)" : "transparent", backdropFilter: scrolled ? "blur(12px)" : "none", transition: "all 0.35s", borderBottom: scrolled ? "1px solid rgba(255,255,255,0.08)" : "none" }}>
      <div style={{ ...containerStyle, display: "flex", alignItems: "center", justifyContent: "space-between", height: 72 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 8, background: `linear-gradient(135deg, ${BRAND.orange}, ${BRAND.orangeLight})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: BRAND.white, fontSize: 16 }}>SL</div>
          <span style={{ fontWeight: 800, fontSize: 20, color: BRAND.white, letterSpacing: "-0.02em" }}>Smart Links</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none", fontSize: 14, fontWeight: 600, transition: "color 0.2s", display: window.innerWidth < 900 ? "none" : "block" }} onMouseEnter={(e) => (e.target.style.color = BRAND.orange)} onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.75)")}>
              {l}
            </a>
          ))}
          <button style={{ ...btnPrimary, padding: "10px 22px", fontSize: 13, display: window.innerWidth < 900 ? "none" : "inline-flex" }}>Get a Quote</button>
        </div>
      </div>
    </nav>
  );
};

/* ───── HERO ───── */
const Hero = () => (
  <section style={{ background: `linear-gradient(165deg, ${BRAND.navy} 0%, ${BRAND.navyLight} 60%, #1a3a6a 100%)`, minHeight: "100vh", display: "flex", alignItems: "center", position: "relative", overflow: "hidden" }}>
    {/* Grid pattern overlay */}
    <div style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${BRAND.orange}08 1px, transparent 1px)`, backgroundSize: "40px 40px" }} />
    {/* Glowing accent */}
    <div style={{ position: "absolute", top: "20%", right: "-10%", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${BRAND.orange}15, transparent 70%)` }} />
    <div style={{ ...containerStyle, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center", position: "relative", zIndex: 2 }}>
      <FadeIn>
        <div style={badgeStyle}>
          <Icon d={icons.shield} size={14} /> Since 2008 — Trusted Nationwide
        </div>
        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 900, color: BRAND.white, lineHeight: 1.08, letterSpacing: "-0.03em", margin: "0 0 24px" }}>
          Industrial Printing<br />
          <span style={{ color: BRAND.orange }}>& Packaging</span><br />
          Solutions
        </h1>
        <p style={{ fontSize: 18, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, maxWidth: 480, margin: "0 0 36px" }}>
          End-to-end coding, marking, and packaging systems for Pakistan's leading manufacturers. From CIJ printers to packing materials — one partner for your entire production line.
        </p>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <button style={btnPrimary} onMouseEnter={(e) => (e.target.style.background = BRAND.orangeLight)} onMouseLeave={(e) => (e.target.style.background = BRAND.orange)}>
            Request Free Consultation <Icon d={icons.arrowRight} size={16} color="#fff" />
          </button>
          <button style={{ ...btnOutline, borderColor: "rgba(255,255,255,0.2)", color: BRAND.white }}>View Product Catalog</button>
        </div>
        <div style={{ display: "flex", gap: 40, marginTop: 48 }}>
          {[["17+", "Years of Service"], ["500+", "Clients Served"], ["6+", "Industries Covered"]].map(([n, l]) => (
            <div key={l}>
              <div style={{ fontSize: 28, fontWeight: 900, color: BRAND.orange }}>{n}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", fontWeight: 600 }}>{l}</div>
            </div>
          ))}
        </div>
      </FadeIn>
      <FadeIn delay={0.2} style={{ display: "flex", justifyContent: "center" }}>
        <div style={{ width: "100%", maxWidth: 460, aspectRatio: "1", borderRadius: 24, background: `linear-gradient(145deg, ${BRAND.navyLight}, ${BRAND.navy})`, border: `1px solid rgba(255,255,255,0.06)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: `conic-gradient(from 180deg, ${BRAND.orange}08, transparent, ${BRAND.orange}05, transparent)` }} />
          {/* Machine illustration placeholder */}
          <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
            <rect x="30" y="50" width="120" height="80" rx="8" stroke={BRAND.orange} strokeWidth="2" fill={`${BRAND.orange}10`} />
            <rect x="50" y="65" width="40" height="25" rx="4" fill={`${BRAND.orange}20`} />
            <rect x="100" y="65" width="35" height="25" rx="4" fill={`${BRAND.orange}15`} />
            <circle cx="65" cy="110" r="8" fill={`${BRAND.orange}25`} stroke={BRAND.orange} strokeWidth="1.5" />
            <circle cx="115" cy="110" r="8" fill={`${BRAND.orange}25`} stroke={BRAND.orange} strokeWidth="1.5" />
            <rect x="55" y="40" width="70" height="12" rx="3" fill={`${BRAND.orange}15`} stroke={BRAND.orange} strokeWidth="1" />
            <line x1="90" y1="130" x2="90" y2="155" stroke={BRAND.orange} strokeWidth="2" />
            <rect x="60" y="155" width="60" height="8" rx="2" fill={`${BRAND.orange}20`} />
          </svg>
          <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase", position: "relative" }}>CIJ Printer Systems</div>
          <div style={{ display: "flex", gap: 12, position: "relative" }}>
            {["Imaje", "Domino", "Citronix"].map((b) => (
              <span key={b} style={{ padding: "6px 14px", borderRadius: 6, background: `${BRAND.orange}15`, color: BRAND.orange, fontSize: 12, fontWeight: 700 }}>{b}</span>
            ))}
          </div>
        </div>
      </FadeIn>
    </div>
  </section>
);

/* ───── SERVICES ───── */
const services = [
  { icon: icons.printer, title: "Industrial Printing", desc: "CIJ printers from Imaje, Domino, and Citronix. Complete coding and marking solutions for high-speed production lines across pharma, FMCG, and lubricant sectors." },
  { icon: icons.package, title: "Packaging Solutions", desc: "Conveyors, carton case sealers, auto feeders, winder re-winders, bottle filler plants, and contact coders. Turnkey packaging line setups." },
  { icon: icons.cog, title: "Fabrication & Manufacturing", desc: "Custom-built machinery and equipment tailored to your production specifications. Local fabrication backed by engineering expertise." },
  { icon: icons.tool, title: "Consumables & Spare Parts", desc: "Inks, makeups, hot ink rollers, digits, and OEM-grade replacement parts. Keeping your production running with minimal downtime." },
  { icon: icons.shield, title: "After-Sales Support", desc: "Dedicated technical support, preventive maintenance programs, and rapid response service across Pakistan. Long-term partnerships, not one-time sales." },
  { icon: icons.zap, title: "Packing Materials Supply", desc: "PP strap rolls, stretch film, POF shrink wrap, PE shrink film, adhesive tapes, and neck seals. Bulk supply at competitive wholesale pricing." },
];

const Services = () => (
  <section id="services" style={sectionStyle(BRAND.offWhite)}>
    <div style={containerStyle}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <FadeIn>
          <div style={badgeStyle}>Our Services</div>
          <h2 style={headingStyle}>Complete Industrial Solutions<br />Under One Roof</h2>
          <p style={subHeadStyle}>From machine supply and installation to consumables and aftermarket support — Smart Links covers every stage of your production and packaging workflow.</p>
        </FadeIn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340, 1fr))", gap: 24 }}>
        {services.map((s, i) => (
          <FadeIn key={s.title} delay={i * 0.08}>
            <div style={{ background: BRAND.white, borderRadius: 16, padding: 36, border: `1px solid ${BRAND.lightGray}`, transition: "all 0.3s", cursor: "default", height: "100%" }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 20px 60px ${BRAND.navy}12`; e.currentTarget.style.borderColor = BRAND.orange; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = BRAND.lightGray; e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{ width: 52, height: 52, borderRadius: 12, background: `${BRAND.orange}12`, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 20 }}>
                <Icon d={s.icon} size={24} />
              </div>
              <h3 style={{ fontSize: 19, fontWeight: 800, color: BRAND.navy, marginBottom: 10 }}>{s.title}</h3>
              <p style={{ fontSize: 15, color: BRAND.gray, lineHeight: 1.7, margin: 0 }}>{s.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

/* ───── PRODUCTS SHOWCASE ───── */
const productCategories = [
  { cat: "Machines", items: ["CIJ Printers (Imaje, Domino, Citronix)", "Industrial Conveyors", "Carton Case Sealers", "Auto Feeders", "Winder Re-Winders", "Bottle Filler Plants", "Contact Coder Machines"] },
  { cat: "Packing Materials", items: ["PP Strap Rolls", "Stretch Film", "POF Shrink Wrap", "PE Shrink Film", "Adhesive Tapes", "Neck Seals"] },
  { cat: "Consumables & Parts", items: ["Printer Inks", "Makeups", "Hot Ink Rollers", "Digits & Characters", "Sealer Spare Parts", "Printer Replacement Parts"] },
];

const Products = () => (
  <section id="products" style={sectionStyle()}>
    <div style={containerStyle}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <FadeIn>
          <div style={badgeStyle}>Product Portfolio</div>
          <h2 style={headingStyle}>Everything Your Production<br />Line Needs</h2>
          <p style={subHeadStyle}>Three integrated product lines ensuring you have a single, reliable source for machinery, materials, and ongoing consumables.</p>
        </FadeIn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
        {productCategories.map((p, i) => (
          <FadeIn key={p.cat} delay={i * 0.12}>
            <div style={{ borderRadius: 16, overflow: "hidden", border: `1px solid ${BRAND.lightGray}`, height: "100%" }}>
              <div style={{ padding: "28px 32px", background: i === 0 ? BRAND.navy : i === 1 ? BRAND.slate : BRAND.orange, color: BRAND.white }}>
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: 0 }}>{p.cat}</h3>
                <div style={{ fontSize: 13, opacity: 0.7, marginTop: 4 }}>{p.items.length} products</div>
              </div>
              <div style={{ padding: "24px 32px" }}>
                {p.items.map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0", borderBottom: `1px solid ${BRAND.lightGray}` }}>
                    <Icon d={icons.check} size={16} color={BRAND.orange} />
                    <span style={{ fontSize: 14, color: BRAND.slate, fontWeight: 500 }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

/* ───── TESTIMONIALS ───── */
const testimonials = [
  { name: "Faisal Mahmood", role: "Production Head, National Foods Ltd", text: "Smart Links has been our go-to partner for CIJ printing solutions since 2015. Their Imaje printers run flawlessly on our high-speed lines, and their after-sales response time is unmatched in the market.", rating: 5 },
  { name: "Dr. Samina Raza", role: "Quality Director, PharmaCare Laboratories", text: "Batch coding compliance is critical in pharma. Smart Links understood our regulatory requirements from day one and delivered a complete Domino printing setup with full validation support.", rating: 5 },
  { name: "Arif Hussain", role: "Plant Manager, Habib Oil Mills", text: "We source all our packaging materials and consumables from Smart Links. Consistent quality, competitive pricing, and they never let us run out of stock. A true production partner.", rating: 5 },
  { name: "Zeeshan Khan", role: "Operations Manager, Pearl Cosmetics", text: "Their custom-fabricated conveyor system transformed our packing line efficiency. From design to installation, the Smart Links team was professional and on-schedule throughout.", rating: 5 },
];

const Testimonials = () => (
  <section style={sectionStyle(BRAND.navy)}>
    <div style={containerStyle}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <FadeIn>
          <div style={{ ...badgeStyle, background: `${BRAND.orange}20` }}>Client Testimonials</div>
          <h2 style={{ ...headingStyle, color: BRAND.white }}>Trusted by Pakistan's Leading Manufacturers</h2>
          <p style={{ ...subHeadStyle, color: "rgba(255,255,255,0.5)" }}>Real feedback from production heads and plant managers who rely on Smart Links every day.</p>
        </FadeIn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 24 }}>
        {testimonials.map((t, i) => (
          <FadeIn key={t.name} delay={i * 0.1}>
            <div style={{ background: BRAND.navyLight, borderRadius: 16, padding: 36, border: "1px solid rgba(255,255,255,0.06)", height: "100%" }}>
              <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                {[...Array(t.rating)].map((_, j) => <Icon key={j} d={icons.star} size={16} color={BRAND.orange} />)}
              </div>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.7)", lineHeight: 1.8, margin: "0 0 24px", fontStyle: "italic" }}>"{t.text}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.orange}, ${BRAND.orangeLight})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, color: BRAND.white, fontSize: 16 }}>
                  {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
                </div>
                <div>
                  <div style={{ fontWeight: 700, color: BRAND.white, fontSize: 15 }}>{t.name}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)" }}>{t.role}</div>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

/* ───── PRICING ───── */
const plans = [
  { name: "Starter Package", desc: "For small-scale operations", price: "Custom Quote", features: ["Single CIJ Printer Setup", "Basic Installation & Training", "6-Month Parts Warranty", "Phone & Email Support", "Standard Consumables Kit"], highlight: false },
  { name: "Production Package", desc: "Most popular for mid-size plants", price: "Custom Quote", features: ["Multi-Unit Printer Deployment", "Full Line Integration (Conveyors + Sealers)", "1-Year Comprehensive Warranty", "Priority On-Site Support", "Quarterly Preventive Maintenance", "Bulk Consumable Pricing"], highlight: true },
  { name: "Enterprise Package", desc: "For large manufacturing facilities", price: "Custom Quote", features: ["Complete Turnkey Line Setup", "Custom Fabrication Included", "2-Year Extended Warranty", "Dedicated Account Manager", "Monthly Preventive Maintenance", "Inventory-Managed Consumables", "24/7 Emergency Support"], highlight: false },
];

const Pricing = () => (
  <section id="pricing" style={sectionStyle(BRAND.offWhite)}>
    <div style={containerStyle}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <FadeIn>
          <div style={badgeStyle}>Pricing Plans</div>
          <h2 style={headingStyle}>Solutions Sized for<br />Your Operation</h2>
          <p style={subHeadStyle}>Every plant is different. We build custom proposals based on your production volume, line count, and support requirements.</p>
        </FadeIn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
        {plans.map((p, i) => (
          <FadeIn key={p.name} delay={i * 0.1}>
            <div style={{
              borderRadius: 16, padding: 40, background: p.highlight ? BRAND.navy : BRAND.white,
              border: p.highlight ? `2px solid ${BRAND.orange}` : `1px solid ${BRAND.lightGray}`,
              position: "relative", overflow: "hidden", height: "100%", display: "flex", flexDirection: "column",
              boxShadow: p.highlight ? `0 24px 80px ${BRAND.navy}25` : "none",
              transform: p.highlight ? "scale(1.04)" : "none",
            }}>
              {p.highlight && (
                <div style={{ position: "absolute", top: 16, right: -32, background: BRAND.orange, color: BRAND.white, fontSize: 11, fontWeight: 800, padding: "4px 40px", transform: "rotate(45deg)", letterSpacing: "0.05em" }}>POPULAR</div>
              )}
              <div style={{ fontSize: 13, fontWeight: 700, color: BRAND.orange, textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>{p.name}</div>
              <div style={{ fontSize: 14, color: p.highlight ? "rgba(255,255,255,0.5)" : BRAND.gray, marginBottom: 20 }}>{p.desc}</div>
              <div style={{ fontSize: 28, fontWeight: 900, color: p.highlight ? BRAND.white : BRAND.navy, marginBottom: 28 }}>{p.price}</div>
              <div style={{ flex: 1 }}>
                {p.features.map((f) => (
                  <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0" }}>
                    <Icon d={icons.check} size={16} color={BRAND.orange} />
                    <span style={{ fontSize: 14, color: p.highlight ? "rgba(255,255,255,0.75)" : BRAND.slate }}>{f}</span>
                  </div>
                ))}
              </div>
              <button style={{ ...btnPrimary, width: "100%", justifyContent: "center", marginTop: 28, background: p.highlight ? BRAND.orange : "transparent", border: p.highlight ? "none" : `2px solid ${BRAND.navy}18`, color: p.highlight ? BRAND.white : BRAND.navy }}>
                Get a Quote
              </button>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

/* ───── TEAM ───── */
const team = [
  { name: "Muhammad Safdar", role: "Founder & CEO", desc: "17+ years in industrial printing. Built Smart Links from a single-product operation to a full-service solutions provider." },
  { name: "Kamran Ali", role: "Head of Engineering", desc: "Leads fabrication and custom machinery design. Expert in production line automation and integration." },
  { name: "Sana Fatima", role: "Sales & Client Relations", desc: "Manages key accounts across pharma, FMCG, and lubricant sectors. Focused on consultative selling." },
  { name: "Bilal Ahmed", role: "Technical Support Lead", desc: "Oversees nationwide after-sales operations. Ensures rapid response and preventive maintenance schedules." },
];

const Team = () => (
  <section id="team" style={sectionStyle()}>
    <div style={containerStyle}>
      <div style={{ textAlign: "center", marginBottom: 64 }}>
        <FadeIn>
          <div style={badgeStyle}>Our Team</div>
          <h2 style={headingStyle}>The People Behind<br />Your Production Uptime</h2>
          <p style={subHeadStyle}>A team of specialists who understand manufacturing floors, not just product catalogs.</p>
        </FadeIn>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 24 }}>
        {team.map((t, i) => (
          <FadeIn key={t.name} delay={i * 0.1}>
            <div style={{ textAlign: "center", padding: 32, borderRadius: 16, border: `1px solid ${BRAND.lightGray}`, transition: "all 0.3s" }}
              onMouseEnter={(e) => { e.currentTarget.style.boxShadow = `0 16px 48px ${BRAND.navy}10`; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.transform = "translateY(0)"; }}>
              <div style={{ width: 80, height: 80, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND.navy}, ${BRAND.navyLight})`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px", fontWeight: 800, color: BRAND.orange, fontSize: 24 }}>
                {t.name.split(" ").map((w) => w[0]).join("").slice(0, 2)}
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 800, color: BRAND.navy, margin: "0 0 4px" }}>{t.name}</h3>
              <div style={{ fontSize: 13, color: BRAND.orange, fontWeight: 700, marginBottom: 12 }}>{t.role}</div>
              <p style={{ fontSize: 14, color: BRAND.gray, lineHeight: 1.65, margin: 0 }}>{t.desc}</p>
            </div>
          </FadeIn>
        ))}
      </div>
    </div>
  </section>
);

/* ───── FAQ ───── */
const faqs = [
  { q: "Which industries do you primarily serve?", a: "We serve pharma, edible oil and ghee, lubricants, thread and yarn, cosmetics, and food and beverage manufacturers. Essentially, any FMCG or process manufacturing operation with high-volume production lines requiring coding, marking, or packaging." },
  { q: "Do you only sell imported printers or local equipment too?", a: "Both. We supply internationally branded CIJ printers (Imaje, Domino, Citronix) and also fabricate custom machinery locally — including conveyors, sealers, and specialized line equipment tailored to your facility." },
  { q: "What kind of after-sales support do you provide?", a: "We offer preventive maintenance contracts, rapid on-site technical response, phone and email support, and inventory-managed consumable supply. Our goal is zero unplanned downtime for your production lines." },
  { q: "Can you set up a complete packaging line from scratch?", a: "Absolutely. We handle turnkey projects from line design and equipment specification through installation, testing, and operator training. Our Production and Enterprise packages are built for exactly this." },
  { q: "How do I get a pricing quote?", a: "Contact us via the form below, email, or phone. We will assess your production requirements — line speed, product type, coding needs, and volume — and provide a detailed, no-obligation proposal within 48 hours." },
  { q: "Do you supply consumables on a recurring basis?", a: "Yes. Most of our clients are on recurring supply agreements for inks, makeups, rollers, and packing materials. We manage inventory levels so you never run out mid-production." },
];

const FAQItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: `1px solid ${BRAND.lightGray}`, padding: "20px 0" }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", background: "none", border: "none", cursor: "pointer", padding: 0, gap: 16, textAlign: "left" }}>
        <span style={{ fontSize: 16, fontWeight: 700, color: BRAND.navy }}>{q}</span>
        <span style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform 0.3s", flexShrink: 0 }}>
          <Icon d={icons.chevDown} size={20} color={BRAND.slate} />
        </span>
      </button>
      <div style={{ maxHeight: open ? 200 : 0, overflow: "hidden", transition: "max-height 0.4s ease" }}>
        <p style={{ fontSize: 15, color: BRAND.gray, lineHeight: 1.7, margin: "12px 0 0", paddingRight: 40 }}>{a}</p>
      </div>
    </div>
  );
};

const FAQ = () => (
  <section id="faq" style={sectionStyle(BRAND.offWhite)}>
    <div style={{ ...containerStyle, maxWidth: 800 }}>
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <FadeIn>
          <div style={badgeStyle}>FAQ</div>
          <h2 style={headingStyle}>Frequently Asked Questions</h2>
        </FadeIn>
      </div>
      <FadeIn>
        {faqs.map((f) => <FAQItem key={f.q} {...f} />)}
      </FadeIn>
    </div>
  </section>
);

/* ───── CONTACT ───── */
const Contact = () => {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" style={sectionStyle()}>
      <div style={containerStyle}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
          <FadeIn>
            <div style={badgeStyle}>Get in Touch</div>
            <h2 style={{ ...headingStyle, textAlign: "left" }}>Let's Discuss Your<br />Production Needs</h2>
            <p style={{ fontSize: 16, color: BRAND.gray, lineHeight: 1.7, margin: "16px 0 40px" }}>Whether you need a single printer or a complete packaging line, our team will put together a tailored proposal within 48 hours.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                { icon: icons.mapPin, label: "Head Office", value: "Karachi, Pakistan" },
                { icon: icons.phone, label: "Phone", value: "+92 21 1234 5678" },
                { icon: icons.mail, label: "Email", value: "info@smartlinks.com.pk" },
                { icon: icons.clock, label: "Hours", value: "Mon – Sat: 9:00 AM – 6:00 PM" },
              ].map((c) => (
                <div key={c.label} style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 10, background: `${BRAND.orange}12`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon d={c.icon} size={20} />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: BRAND.gray, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{c.label}</div>
                    <div style={{ fontSize: 15, color: BRAND.navy, fontWeight: 600 }}>{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div style={{ background: BRAND.offWhite, borderRadius: 16, padding: 40 }}>
              {sent ? (
                <div style={{ textAlign: "center", padding: "60px 0" }}>
                  <div style={{ width: 64, height: 64, borderRadius: "50%", background: `${BRAND.orange}15`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                    <Icon d={icons.check} size={32} />
                  </div>
                  <h3 style={{ fontSize: 22, fontWeight: 800, color: BRAND.navy }}>Message Sent!</h3>
                  <p style={{ color: BRAND.gray }}>We'll get back to you within 48 hours.</p>
                </div>
              ) : (
                <>
                  <h3 style={{ fontSize: 20, fontWeight: 800, color: BRAND.navy, margin: "0 0 24px" }}>Send us a Message</h3>
                  {[
                    { label: "Full Name", ph: "Your name" },
                    { label: "Email", ph: "you@company.com" },
                    { label: "Company", ph: "Company name" },
                    { label: "Phone", ph: "+92 300 000 0000" },
                  ].map((f) => (
                    <div key={f.label} style={{ marginBottom: 16 }}>
                      <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: BRAND.slate, marginBottom: 6 }}>{f.label}</label>
                      <input placeholder={f.ph} style={{ width: "100%", padding: "12px 16px", borderRadius: 8, border: `1px solid ${BRAND.lightGray}`, fontSize: 14, outline: "none", fontFamily: "inherit", boxSizing: "border-box" }} />
                    </div>
                  ))}
                  <div style={{ marginBottom: 20 }}>
                    <label style={{ display: "block", fontSize: 13, fontWeight: 700, color: BRAND.slate, marginBottom: 6 }}>Requirements</label>
                    <textarea placeholder="Tell us about your production line, equipment needs, or any specific requirements..." rows={4} style={{ width: "100%", padding: "12px 16px", borderRadius: 8, border: `1px solid ${BRAND.lightGray}`, fontSize: 14, outline: "none", fontFamily: "inherit", resize: "vertical", boxSizing: "border-box" }} />
                  </div>
                  <button style={{ ...btnPrimary, width: "100%", justifyContent: "center" }} onClick={() => setSent(true)}>
                    Submit Inquiry <Icon d={icons.arrowRight} size={16} color="#fff" />
                  </button>
                </>
              )}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

/* ───── FOOTER ───── */
const Footer = () => (
  <footer style={{ background: BRAND.navy, padding: "64px 0 32px", borderTop: `1px solid rgba(255,255,255,0.05)` }}>
    <div style={containerStyle}>
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr", gap: 48, marginBottom: 48 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
            <div style={{ width: 36, height: 36, borderRadius: 8, background: `linear-gradient(135deg, ${BRAND.orange}, ${BRAND.orangeLight})`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, color: BRAND.white, fontSize: 16 }}>SL</div>
            <span style={{ fontWeight: 800, fontSize: 20, color: BRAND.white }}>Smart Links</span>
          </div>
          <p style={{ fontSize: 14, color: "rgba(255,255,255,0.4)", lineHeight: 1.7, maxWidth: 300 }}>End-to-end industrial printing and packaging solutions since 2008. Serving Pakistan's manufacturing sector with quality, reliability, and long-term partnership.</p>
        </div>
        {[
          { title: "Solutions", links: ["CIJ Printers", "Packaging Lines", "Custom Fabrication", "Consumables"] },
          { title: "Industries", links: ["Pharma", "Food & Beverage", "Edible Oil & Ghee", "Cosmetics"] },
          { title: "Company", links: ["About Us", "Our Team", "Careers", "Contact"] },
        ].map((col) => (
          <div key={col.title}>
            <h4 style={{ fontSize: 14, fontWeight: 700, color: BRAND.white, marginBottom: 20, textTransform: "uppercase", letterSpacing: "0.06em" }}>{col.title}</h4>
            {col.links.map((l) => (
              <a key={l} href="#" style={{ display: "block", fontSize: 14, color: "rgba(255,255,255,0.4)", textDecoration: "none", padding: "6px 0", transition: "color 0.2s" }}
                onMouseEnter={(e) => (e.target.style.color = BRAND.orange)} onMouseLeave={(e) => (e.target.style.color = "rgba(255,255,255,0.4)")}>
                {l}
              </a>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>&copy; 2008–2026 Smart Links. All rights reserved.</span>
        <span style={{ fontSize: 13, color: "rgba(255,255,255,0.3)" }}>www.smartlinks.com.pk</span>
      </div>
    </div>
  </footer>
);

/* ───── INDUSTRIES SERVED BAR ───── */
const Industries = () => (
  <section style={{ padding: "48px 0", background: BRAND.white, borderTop: `1px solid ${BRAND.lightGray}`, borderBottom: `1px solid ${BRAND.lightGray}` }}>
    <div style={containerStyle}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 48, flexWrap: "wrap" }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: BRAND.gray, textTransform: "uppercase", letterSpacing: "0.08em" }}>Industries Served:</span>
        {["Pharma", "Edible Oil & Ghee", "Lubricants", "Thread & Yarn", "Cosmetics", "Food & Beverage"].map((ind) => (
          <span key={ind} style={{ fontSize: 14, fontWeight: 600, color: BRAND.slate, padding: "8px 18px", borderRadius: 100, background: BRAND.offWhite }}>{ind}</span>
        ))}
      </div>
    </div>
  </section>
);

/* ───── MAIN APP ───── */
export default function App() {
  return (
    <div style={{ fontFamily: "'Segoe UI', -apple-system, BlinkMacSystemFont, sans-serif", margin: 0, padding: 0, overflowX: "hidden", color: BRAND.navy }}>
      <style>{`
        * { box-sizing: border-box; margin: 0; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${BRAND.orange}30; color: ${BRAND.navy}; }
        @media (max-width: 900px) {
          section > div > div[style*="grid-template-columns: repeat(3"] { grid-template-columns: 1fr !important; }
          section > div > div[style*="grid-template-columns: repeat(4"] { grid-template-columns: repeat(2, 1fr) !important; }
          section > div > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
          section > div > div[style*="gridTemplateColumns"] { grid-template-columns: 1fr !important; }
        }
      `}</style>
      <Navbar />
      <Hero />
      <Industries />
      <Services />
      <Products />
      <Testimonials />
      <Pricing />
      <Team />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
