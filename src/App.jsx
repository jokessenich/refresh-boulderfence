import { useState, useEffect, useRef, useCallback } from "react";

/* ═══════════════════════════════════════════
   CONSTANTS
   ═══════════════════════════════════════════ */
const PHONE = "+1(720) 605-7318";
const PHONE_LINK = "tel:+17206057318";
const EMAIL = "hello@fencingboulderco.com";

const img = {
  chainLink: "/images/chain-link-fencing-in-boulder-colorado.jpg",
  decorative: "/images/decorative-fencing-in-boulder-colorado.jpg",
  dogPet: "/images/dog-and-pet-fencing-in-boulder-colorado.jpg",
  dumpster: "/images/dumpster-enclosures-in-boulder-colorado.jpg",
  electric: "/images/electric-fence-in-boulder-colorado.jpg",
  installation: "/images/fence-installation-in-boulder-colorado.jpg",
  maintenance: "/images/fence-maintenance-in-boulder-colorado.jpg",
  repair: "/images/fence-repair-in-boulder-colorado.jpg",
  replacement: "/images/fence-replacements-in-boulder-colorado.jpg",
  gate: "/images/gate-installation-and-repair-in-boulder-colorado.jpg",
  manyMore: "/images/many-more-fencing-in-boulder-colorado.jpg",
  ornamental: "/images/ornamental-fencing-in-boulder-colorado.jpg",
  pool: "/images/pool-fencing-in-boulder-colorado.jpg",
  postRail: "/images/post-and-rail-fencing-in-boulder-colorado.jpg",
  privacy: "/images/privacy-fencing-in-boulder-colorado.jpg",
  aluminum: "/images/residential-aluminum-fence-in-boulder-colorado.jpg",
  security: "/images/security-fencing-in-boulder-colorado.jpg",
  soundBarrier: "/images/sound-barrier-fencing-in-boulder-colorado.jpg",
  vinyl: "/images/vinyl-fencing-in-boulder-colorado.jpg",
  wood: "/images/wood-fence-installation-in-boulder-colorado.jpg",
};

/* ═══════════════════════════════════════════
   HOOKS
   ═══════════════════════════════════════════ */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function useParallax() {
  const [offset, setOffset] = useState(0);
  useEffect(() => {
    const onScroll = () => setOffset(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return offset;
}

/* ═══════════════════════════════════════════
   ANIMATED WRAPPER
   ═══════════════════════════════════════════ */
function Reveal({ children, delay = 0, className = "", style = {} }) {
  const [ref, vis] = useInView();
  return (
    <div ref={ref} className={className} style={{
      ...style,
      opacity: vis ? 1 : 0,
      transform: vis ? "translateY(0)" : "translateY(44px)",
      transition: `opacity 0.9s cubic-bezier(.16,1,.3,1) ${delay}s, transform 0.9s cubic-bezier(.16,1,.3,1) ${delay}s`,
    }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════
   HORIZONTAL GALLERY
   ═══════════════════════════════════════════ */
function HorizontalGallery({ items }) {
  const scrollRef = useRef(null);
  const [canLeft, setCanLeft] = useState(false);
  const [canRight, setCanRight] = useState(true);

  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanLeft(el.scrollLeft > 10);
    setCanRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();
    return () => el.removeEventListener("scroll", checkScroll);
  }, [checkScroll]);

  const scroll = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 420, behavior: "smooth" });
  };

  return (
    <div style={{ position: "relative" }}>
      {canLeft && (
        <button onClick={() => scroll(-1)} className="gallery-arrow gallery-arrow-left" aria-label="Scroll left">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6"/></svg>
        </button>
      )}
      {canRight && (
        <button onClick={() => scroll(1)} className="gallery-arrow gallery-arrow-right" aria-label="Scroll right">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6"/></svg>
        </button>
      )}
      <div ref={scrollRef} className="gallery-scroll">
        {items.map((item, i) => (
          <div key={i} className="gallery-card">
            <div className="gallery-card-img-wrap">
              <img src={item.image} alt={item.title} loading="lazy" />
            </div>
            <div className="gallery-card-body">
              <span className="gallery-card-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   FAQ ITEM
   ═══════════════════════════════════════════ */
function FAQItem({ question, answer, index }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={0.04 * index}>
      <div className={`faq-item ${open ? "faq-open" : ""}`} onClick={() => setOpen(!open)}>
        <div className="faq-header">
          <span className="faq-num">{String(index + 1).padStart(2, "0")}</span>
          <h3>{question}</h3>
          <div className="faq-toggle">{open ? "\u2212" : "+"}</div>
        </div>
        <div className="faq-body" style={{ maxHeight: open ? 250 : 0 }}>
          <p>{answer}</p>
        </div>
      </div>
    </Reveal>
  );
}

/* ═══════════════════════════════════════════
   CTA FORM
   ═══════════════════════════════════════════ */
function CTAForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="form-success">
        <div className="form-success-icon">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--copper)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h3>Thank You!</h3>
        <p>We've received your request and will get back to you within 24 hours with a free estimate.</p>
      </div>
    );
  }

  return (
    <div className="cta-form-wrap">
      <div className="cta-form-header">
        <span className="label-tag" style={{ color: "var(--copper-light)" }}>
          <span style={{ display: "inline-block", width: 40, height: 1, background: "var(--copper-light)", marginRight: 10, verticalAlign: "middle" }} />
          Free Estimate
        </span>
        <h3>Get Your Custom Quote</h3>
        <p>Tell us about your project and we'll provide a detailed, no-obligation estimate within 24 hours.</p>
      </div>
      <div className="cta-form-fields">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Full Name</label>
            <input id="name" name="name" type="text" placeholder="John Smith" value={form.name} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="phone">Phone</label>
            <input id="phone" name="phone" type="tel" placeholder="(720) 555-0123" value={form.phone} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" placeholder="john@example.com" value={form.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label htmlFor="service">Service Needed</label>
            <select id="service" name="service" value={form.service} onChange={handleChange} required>
              <option value="">Select a service...</option>
              <option>Fence Installation</option>
              <option>Fence Repair</option>
              <option>Fence Replacement</option>
              <option>Wood Fencing</option>
              <option>Vinyl Fencing</option>
              <option>Aluminum Fencing</option>
              <option>Privacy Fencing</option>
              <option>Pool Fencing</option>
              <option>Chain-Link Fencing</option>
              <option>Gate Installation</option>
              <option>Commercial Fencing</option>
              <option>Other</option>
            </select>
          </div>
        </div>
        <div className="form-group full">
          <label htmlFor="message">Project Details</label>
          <textarea id="message" name="message" rows="4" placeholder="Tell us about your fencing project \u2014 approximate length, material preferences, timeline..." value={form.message} onChange={handleChange} />
        </div>
        <button type="submit" className="btn-copper" onClick={handleSubmit}>
          Request Free Estimate
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
        </button>
        <p className="form-disclaimer">No spam, no obligation. We typically respond the same business day.</p>
      </div>
    </div>
  );
}


/* ═══════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════ */
export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollY = useParallax();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const residentialServices = [
    { image: img.installation, title: "Fence Installation", description: "Complete professional installation \u2014 measuring, digging, setting, and cleanup." },
    { image: img.repair, title: "Fence Repair", description: "Board replacement, post straightening, gate fixes, and full restoration." },
    { image: img.replacement, title: "Fence Replacement", description: "Full removal, disposal, and new construction from the ground up." },
    { image: img.maintenance, title: "Fence Maintenance", description: "Power washing, sealing, staining, painting, and hardware tightening." },
    { image: img.wood, title: "Wood Fencing", description: "Custom cedar, pine, and redwood fences built from quality lumber." },
    { image: img.vinyl, title: "Vinyl Fencing", description: "Low-maintenance vinyl that holds color and resists weathering for decades." },
    { image: img.aluminum, title: "Aluminum Fencing", description: "Durable, elegant aluminum precisely fitted to any property layout." },
    { image: img.gate, title: "Gate Installation", description: "Custom gates in wood, vinyl, ornamental iron \u2014 plus repairs." },
    { image: img.pool, title: "Pool Fencing", description: "Code-compliant safety fencing designed for pool security." },
    { image: img.privacy, title: "Privacy Fencing", description: "Solid-material fences that block views and buffer noise." },
    { image: img.dogPet, title: "Pet Fencing", description: "Durable pet-safe enclosures for worry-free outdoor play." },
    { image: img.ornamental, title: "Ornamental Fencing", description: "Decorative ironwork with elegant designs and lasting beauty." },
    { image: img.decorative, title: "Decorative Fencing", description: "Customized accents in wood, vinyl, or iron to match your home." },
    { image: img.manyMore, title: "Custom Solutions", description: "No project too big or small \u2014 we build to your exact vision." },
  ];

  const commercialServices = [
    { image: img.security, title: "Security Fencing", description: "Tall perimeter fencing with controlled access for commercial properties." },
    { image: img.chainLink, title: "Chain-Link Fencing", description: "Cost-effective protection with professional-grade chain-link systems." },
    { image: img.electric, title: "Electric Fencing", description: "Commercial-grade deterrent systems with breach monitoring." },
    { image: img.soundBarrier, title: "Sound Barriers", description: "Noise-absorbing fences for roadside and industrial properties." },
    { image: img.dumpster, title: "Dumpster Enclosures", description: "Custom-built enclosures that conceal waste areas cleanly." },
    { image: img.postRail, title: "Post & Rail", description: "Rustic ranch-style fencing for large properties and farms." },
  ];

  const faqs = [
    { q: "Do I need a permit to build a fence in Boulder?", a: "Yes, most new installations require a permit. Our team handles all permitting on your behalf to ensure full city compliance." },
    { q: "How tall can my fence be?", a: "Front yard fences can be up to 4 feet. Rear and side yards allow up to 6 feet. Anything over 30 inches requires a permit." },
    { q: "What materials work best in Boulder's climate?", a: "We recommend cedar, composite, or powder-coated metal \u2014 all proven to withstand Colorado's sun, wind, rain, and snow cycles." },
    { q: "What does a new fence typically cost?", a: "Most wood or composite privacy fences run $15\u2013$30 per linear foot installed. We provide detailed quotes after a free on-site assessment." },
    { q: "How long does installation take?", a: "Most residential projects are completed in 1\u20133 days. We schedule efficiently to minimize disruption to your property." },
    { q: "Do you offer repairs and maintenance?", a: "Absolutely. We provide same-week repairs, annual maintenance plans, and can replace any damaged components." },
  ];

  return (
    <div className="site-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400;1,500&family=Outfit:wght@300;400;500;600;700&display=swap');

        :root {
          --charcoal: #1c1c1c;
          --warm-black: #0f0f0e;
          --cream: #f5f0e8;
          --warm-white: #faf8f4;
          --copper: #b87333;
          --copper-light: #d4956a;
          --copper-dark: #8b5a2b;
          --sage: #7a8b6f;
          --sage-light: #a3b496;
          --stone: #9c958b;
          --stone-light: #c4bdb3;
          --parchment: #ede8df;
          --text-primary: #2a2a28;
          --text-secondary: #6b6560;
          --text-muted: #9c958b;
          --serif: 'Cormorant Garamond', Georgia, serif;
          --sans: 'Outfit', system-ui, sans-serif;
        }

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; -webkit-font-smoothing: antialiased; }
        body { margin: 0; overflow-x: hidden; background: var(--warm-white); color: var(--text-primary); }
        a { text-decoration: none; color: inherit; }
        img { display: block; }
        ::selection { background: var(--copper); color: #fff; }

        .site-root { font-family: var(--sans); background: var(--warm-white); }

        .noise-overlay {
          position: fixed; inset: 0; z-index: 9999; pointer-events: none; opacity: 0.022;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        @keyframes heroReveal { from { opacity:0; transform:translateY(50px) } to { opacity:1; transform:translateY(0) } }
        @keyframes lineGrow { from { width: 0 } to { width: 80px } }
        @keyframes slideInRight { from { opacity:0; transform:translateX(60px) } to { opacity:1; transform:translateX(0) } }
        @keyframes marquee { 0% { transform: translateX(0) } 100% { transform: translateX(-50%) } }
        @keyframes float { 0%,100% { transform: translateY(0) } 50% { transform: translateY(-12px) } }

        /* NAVBAR */
        .navbar { position: fixed; top: 0; left: 0; right: 0; z-index: 100; transition: all 0.5s cubic-bezier(.16,1,.3,1); padding: 24px 0; }
        .navbar.scrolled { background: rgba(250,248,244,0.92); backdrop-filter: blur(20px) saturate(1.2); padding: 14px 0; box-shadow: 0 1px 0 rgba(0,0,0,0.06); }
        .nav-inner { max-width: 1340px; margin: 0 auto; padding: 0 40px; display: flex; justify-content: space-between; align-items: center; }
        .nav-logo { display: flex; align-items: center; gap: 14px; }
        .nav-logo-mark { width: 44px; height: 44px; border: 2px solid var(--copper); display: flex; align-items: center; justify-content: center; transition: all 0.3s ease; }
        .nav-logo-text h2 { font-family: var(--serif); font-size: 20px; font-weight: 500; letter-spacing: 0.5px; transition: color 0.4s ease; }
        .nav-logo-text span { font-size: 10px; letter-spacing: 3.5px; text-transform: uppercase; font-weight: 500; transition: color 0.4s ease; }
        .nav-hero .nav-logo-text h2 { color: #fff; }
        .nav-hero .nav-logo-text span { color: rgba(255,255,255,0.5); }
        .nav-hero .nav-logo-mark { border-color: rgba(255,255,255,0.4); }
        .nav-hero .nav-logo-mark svg { stroke: rgba(255,255,255,0.8); }
        .nav-hero .nav-link { color: rgba(255,255,255,0.8); }
        .nav-hero .nav-link:hover { color: #fff; }
        .nav-hero .nav-cta { border-color: rgba(255,255,255,0.35); color: #fff; }
        .nav-hero .nav-cta:hover { background: rgba(255,255,255,0.1); }

        .nav-links-desktop { display: none; gap: 36px; align-items: center; }
        @media(min-width:960px) { .nav-links-desktop { display: flex; } .nav-hamburger { display: none !important; } }
        .nav-link { font-size: 13px; font-weight: 500; letter-spacing: 1.2px; text-transform: uppercase; color: var(--text-secondary); transition: color 0.3s ease; position: relative; }
        .nav-link:hover { color: var(--copper); }
        .nav-link::after { content: ''; position: absolute; bottom: -4px; left: 0; right: 0; height: 1px; background: var(--copper); transform: scaleX(0); transition: transform 0.3s ease; transform-origin: right; }
        .nav-link:hover::after { transform: scaleX(1); transform-origin: left; }
        .nav-cta { font-size: 12px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; padding: 12px 28px; border: 1.5px solid var(--copper); color: var(--copper); transition: all 0.4s ease; background: transparent; cursor: pointer; font-family: var(--sans); }
        .nav-cta:hover { background: var(--copper); color: #fff; }

        .nav-hamburger { cursor: pointer; padding: 8px; display: flex; flex-direction: column; gap: 6px; background: none; border: none; }
        .nav-hamburger span { width: 28px; height: 1.5px; background: var(--text-primary); transition: all 0.3s ease; display: block; }
        .nav-hero .nav-hamburger span { background: #fff; }
        .nav-hamburger.open span:nth-child(1) { transform: rotate(45deg) translate(5px,5px); }
        .nav-hamburger.open span:nth-child(2) { opacity: 0; }
        .nav-hamburger.open span:nth-child(3) { transform: rotate(-45deg) translate(5px,-5px); }

        .mobile-nav { max-height: 0; overflow: hidden; transition: max-height 0.5s cubic-bezier(.16,1,.3,1); background: rgba(250,248,244,0.98); backdrop-filter: blur(20px); }
        .mobile-nav.open { max-height: 500px; }
        .mobile-nav-inner { padding: 12px 40px 28px; display: flex; flex-direction: column; }
        .mobile-nav a { padding: 16px 0; font-size: 14px; font-weight: 500; letter-spacing: 1px; text-transform: uppercase; border-bottom: 1px solid rgba(0,0,0,0.06); color: var(--text-primary); }

        /* HERO */
        .hero { position: relative; min-height: 100vh; display: flex; align-items: center; overflow: hidden; background: var(--warm-black); }
        .hero-bg { position: absolute; inset: 0; background-size: cover; background-position: center; filter: brightness(0.35) saturate(0.7); transition: transform 0.1s linear; }
        .hero-gradient { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(15,15,14,0.3) 0%, rgba(15,15,14,0.7) 60%, rgba(15,15,14,0.95) 100%); }
        .hero-content { position: relative; z-index: 2; max-width: 1340px; margin: 0 auto; padding: 140px 40px 100px; display: grid; gap: 60px; }
        @media(min-width:960px) { .hero-content { grid-template-columns: 1.1fr 0.9fr; align-items: center; } }
        .hero-eyebrow { display: inline-flex; align-items: center; gap: 12px; margin-bottom: 32px; animation: heroReveal 1s cubic-bezier(.16,1,.3,1) 0.2s both; }
        .hero-eyebrow-line { width: 0; height: 1px; background: var(--copper); animation: lineGrow 0.8s ease 0.8s forwards; }
        .hero-eyebrow span { font-size: 11px; font-weight: 600; letter-spacing: 4px; text-transform: uppercase; color: var(--copper-light); }
        .hero h1 { font-family: var(--serif); font-weight: 300; font-size: clamp(44px, 6.5vw, 82px); line-height: 1.05; color: #fff; margin-bottom: 28px; animation: heroReveal 1s cubic-bezier(.16,1,.3,1) 0.35s both; }
        .hero h1 em { font-style: italic; color: var(--copper-light); font-weight: 400; }
        .hero-subtitle { font-size: 17px; line-height: 1.75; color: rgba(255,255,255,0.55); max-width: 480px; margin-bottom: 44px; font-weight: 300; animation: heroReveal 1s cubic-bezier(.16,1,.3,1) 0.5s both; }
        .hero-actions { display: flex; flex-wrap: wrap; gap: 16px; animation: heroReveal 1s cubic-bezier(.16,1,.3,1) 0.65s both; }
        .btn-copper { display: inline-flex; align-items: center; gap: 10px; padding: 16px 36px; background: var(--copper); color: #fff; font-family: var(--sans); font-size: 13px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; border: none; cursor: pointer; transition: all 0.4s ease; }
        .btn-copper:hover { background: var(--copper-dark); transform: translateY(-2px); box-shadow: 0 12px 32px rgba(184,115,51,0.3); }
        .btn-outline-light { display: inline-flex; align-items: center; gap: 10px; padding: 16px 36px; background: transparent; color: rgba(255,255,255,0.8); font-family: var(--sans); font-size: 13px; font-weight: 600; letter-spacing: 1.5px; text-transform: uppercase; border: 1.5px solid rgba(255,255,255,0.2); cursor: pointer; transition: all 0.4s ease; }
        .btn-outline-light:hover { border-color: rgba(255,255,255,0.5); color: #fff; }
        .hero-stats { display: flex; gap: 48px; margin-top: 64px; animation: heroReveal 1s cubic-bezier(.16,1,.3,1) 0.8s both; }
        .hero-stat-num { font-family: var(--serif); font-size: 42px; font-weight: 300; color: var(--copper-light); line-height: 1; }
        .hero-stat-label { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,0.35); margin-top: 8px; }
        .hero-right { animation: slideInRight 1.2s cubic-bezier(.16,1,.3,1) 0.6s both; }
        .hero-image-stack { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .hero-image-stack img { width: 100%; object-fit: cover; border-radius: 2px; filter: brightness(0.85) contrast(1.05); }
        .hero-image-stack img:nth-child(1) { height: 280px; grid-column: 1 / -1; }
        .hero-image-stack img:nth-child(2) { height: 200px; }
        .hero-image-stack img:nth-child(3) { height: 200px; }

        /* MARQUEE */
        .marquee-strip { background: var(--charcoal); overflow: hidden; padding: 18px 0; border-top: 1px solid rgba(255,255,255,0.06); border-bottom: 1px solid rgba(255,255,255,0.06); }
        .marquee-track { display: flex; width: max-content; animation: marquee 40s linear infinite; }
        .marquee-item { white-space: nowrap; padding: 0 40px; font-size: 12px; font-weight: 600; letter-spacing: 3px; text-transform: uppercase; color: rgba(255,255,255,0.25); display: flex; align-items: center; gap: 40px; }
        .marquee-dot { width: 4px; height: 4px; border-radius: 50%; background: var(--copper); opacity: 0.5; flex-shrink: 0; }

        /* SECTION */
        .container { max-width: 1340px; margin: 0 auto; padding: 0 40px; }
        .section-pad { padding: 120px 0; }
        @media(max-width:768px) { .section-pad { padding: 80px 0; } .container { padding: 0 24px; } .nav-inner { padding: 0 24px; } .hero-content { padding: 140px 24px 80px; } .mobile-nav-inner { padding: 12px 24px 28px; } }
        .label-tag { display: inline-flex; align-items: center; gap: 10px; font-size: 11px; font-weight: 700; letter-spacing: 3.5px; text-transform: uppercase; color: var(--copper); margin-bottom: 20px; }
        .label-tag::before { content: ''; width: 40px; height: 1px; background: var(--copper); }
        .section-heading { font-family: var(--serif); font-weight: 300; font-size: clamp(32px, 4.5vw, 56px); line-height: 1.1; color: var(--text-primary); margin-bottom: 20px; }
        .section-heading em { font-style: italic; color: var(--copper); font-weight: 400; }
        .section-subtitle { font-size: 16px; line-height: 1.75; color: var(--text-secondary); max-width: 560px; font-weight: 300; }

        /* GALLERY */
        .gallery-scroll { display: flex; gap: 24px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 20px 40px 40px; -webkit-overflow-scrolling: touch; scrollbar-width: none; }
        .gallery-scroll::-webkit-scrollbar { display: none; }
        .gallery-card { flex: 0 0 380px; scroll-snap-align: start; background: #fff; border: 1px solid rgba(0,0,0,0.06); overflow: hidden; transition: all 0.5s cubic-bezier(.16,1,.3,1); }
        @media(max-width:640px) { .gallery-card { flex: 0 0 300px; } }
        .gallery-card:hover { transform: translateY(-8px); box-shadow: 0 24px 64px rgba(0,0,0,0.08); }
        .gallery-card-img-wrap { overflow: hidden; height: 240px; }
        .gallery-card-img-wrap img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.7s cubic-bezier(.16,1,.3,1); filter: brightness(0.95); }
        .gallery-card:hover .gallery-card-img-wrap img { transform: scale(1.06); }
        .gallery-card-body { padding: 28px 28px 32px; }
        .gallery-card-num { font-family: var(--serif); font-size: 13px; color: var(--copper); font-weight: 600; margin-bottom: 8px; display: block; }
        .gallery-card-body h3 { font-family: var(--serif); font-size: 22px; font-weight: 500; color: var(--text-primary); margin-bottom: 10px; }
        .gallery-card-body p { font-size: 14px; line-height: 1.7; color: var(--text-secondary); font-weight: 300; }
        .gallery-arrow { position: absolute; top: 50%; z-index: 10; width: 48px; height: 48px; border-radius: 50%; background: rgba(255,255,255,0.95); border: 1px solid rgba(0,0,0,0.08); display: flex; align-items: center; justify-content: center; cursor: pointer; transition: all 0.3s ease; box-shadow: 0 4px 16px rgba(0,0,0,0.08); transform: translateY(-50%); }
        .gallery-arrow:hover { background: var(--copper); border-color: var(--copper); }
        .gallery-arrow:hover svg { stroke: #fff; }
        .gallery-arrow svg { stroke: var(--text-primary); transition: stroke 0.3s; }
        .gallery-arrow-left { left: 16px; }
        .gallery-arrow-right { right: 16px; }

        /* PROCESS */
        .process-bg { background: var(--charcoal); color: #fff; position: relative; overflow: hidden; }
        .process-bg::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 20% 50%, rgba(184,115,51,0.06) 0%, transparent 60%); }
        .process-grid { display: grid; gap: 0; }
        @media(min-width:768px) { .process-grid { grid-template-columns: repeat(3,1fr); } }
        .process-step { padding: 48px 36px; position: relative; border-bottom: 1px solid rgba(255,255,255,0.06); }
        @media(min-width:768px) { .process-step { border-right: 1px solid rgba(255,255,255,0.06); border-bottom: none; } .process-step:last-child { border-right: none; } }
        .process-step-num { font-family: var(--serif); font-size: 64px; font-weight: 300; color: rgba(184,115,51,0.15); line-height: 1; margin-bottom: 20px; }
        .process-step h3 { font-family: var(--serif); font-size: 24px; font-weight: 400; margin-bottom: 14px; color: #fff; }
        .process-step p { font-size: 14px; line-height: 1.75; color: rgba(255,255,255,0.45); font-weight: 300; }

        /* TESTIMONIALS */
        .testimonials-bg { background: var(--parchment); position: relative; }
        .testi-grid { display: grid; gap: 32px; }
        @media(min-width:768px) { .testi-grid { grid-template-columns: repeat(3,1fr); } }
        .testi-card { background: var(--warm-white); padding: 40px 32px; border: 1px solid rgba(0,0,0,0.05); position: relative; transition: all 0.4s ease; }
        .testi-card:hover { transform: translateY(-4px); box-shadow: 0 16px 48px rgba(0,0,0,0.06); }
        .testi-card::before { content: '\\201C'; position: absolute; top: 24px; right: 28px; font-family: var(--serif); font-size: 80px; line-height: 1; color: var(--copper); opacity: 0.12; }
        .testi-stars { display: flex; gap: 3px; margin-bottom: 20px; }
        .testi-stars svg { fill: var(--copper); }
        .testi-text { font-family: var(--serif); font-size: 18px; line-height: 1.7; font-style: italic; font-weight: 400; color: var(--text-primary); margin-bottom: 28px; }
        .testi-author { font-size: 14px; font-weight: 600; color: var(--text-primary); }
        .testi-location { font-size: 12px; color: var(--text-muted); margin-top: 2px; }

        /* ABOUT */
        .about-split { display: grid; gap: 0; }
        @media(min-width:768px) { .about-split { grid-template-columns: 1fr 1fr; min-height: 600px; } }
        .about-image { background-size: cover; background-position: center; min-height: 400px; position: relative; }
        .about-image::after { content: ''; position: absolute; inset: 0; background: linear-gradient(90deg, transparent 60%, var(--warm-white) 100%); }
        @media(max-width:767px) { .about-image::after { background: linear-gradient(180deg, transparent 60%, var(--warm-white) 100%); } }
        .about-text { display: flex; flex-direction: column; justify-content: center; padding: 80px 60px; }
        @media(max-width:768px) { .about-text { padding: 48px 24px; } }
        .about-text p { font-size: 16px; line-height: 1.8; color: var(--text-secondary); font-weight: 300; margin-bottom: 18px; }

        /* CTA FORM */
        .cta-section { background: var(--charcoal); position: relative; overflow: hidden; }
        .cta-section::before { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 80% 20%, rgba(184,115,51,0.08) 0%, transparent 50%), radial-gradient(ellipse at 20% 80%, rgba(122,139,111,0.06) 0%, transparent 50%); }
        .cta-grid { display: grid; gap: 60px; align-items: center; }
        @media(min-width:960px) { .cta-grid { grid-template-columns: 1fr 1.15fr; } }
        .cta-left h2 { font-family: var(--serif); font-weight: 300; font-size: clamp(34px, 4vw, 52px); line-height: 1.1; color: #fff; margin-bottom: 20px; }
        .cta-left h2 em { font-style: italic; color: var(--copper-light); font-weight: 400; }
        .cta-left p { font-size: 16px; line-height: 1.75; color: rgba(255,255,255,0.5); font-weight: 300; margin-bottom: 36px; }
        .cta-trust { display: flex; flex-wrap: wrap; gap: 24px; }
        .cta-trust-item { display: flex; align-items: center; gap: 10px; }
        .cta-trust-item svg { stroke: var(--copper); flex-shrink: 0; }
        .cta-trust-item span { font-size: 13px; color: rgba(255,255,255,0.6); font-weight: 400; }

        .cta-form-wrap { background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.08); backdrop-filter: blur(12px); padding: 0; overflow: hidden; }
        .cta-form-header { padding: 36px 36px 0; }
        .cta-form-header .label-tag { color: var(--copper-light); }
        .cta-form-header .label-tag::before { background: var(--copper-light); }
        .cta-form-header h3 { font-family: var(--serif); font-size: 28px; font-weight: 400; color: #fff; margin-bottom: 8px; }
        .cta-form-header p { font-size: 14px; color: rgba(255,255,255,0.45); font-weight: 300; line-height: 1.65; }
        .cta-form-fields { padding: 28px 36px 36px; }
        .form-row { display: grid; gap: 16px; margin-bottom: 16px; }
        @media(min-width:480px) { .form-row { grid-template-columns: 1fr 1fr; } }
        .form-group { display: flex; flex-direction: column; }
        .form-group.full { margin-bottom: 24px; }
        .form-group label { font-size: 11px; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-bottom: 8px; }
        .form-group input, .form-group select, .form-group textarea { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); padding: 14px 16px; color: #fff; font-family: var(--sans); font-size: 14px; font-weight: 400; outline: none; transition: border-color 0.3s ease; border-radius: 0; -webkit-appearance: none; appearance: none; }
        .form-group input::placeholder, .form-group textarea::placeholder { color: rgba(255,255,255,0.2); }
        .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: var(--copper); }
        .form-group select { cursor: pointer; color: rgba(255,255,255,0.6); }
        .form-group select option { background: var(--charcoal); color: #fff; }
        .form-group textarea { resize: vertical; min-height: 100px; }
        .form-disclaimer { font-size: 12px; color: rgba(255,255,255,0.25); margin-top: 14px; text-align: center; font-weight: 300; }
        .cta-form-fields .btn-copper { width: 100%; justify-content: center; padding: 18px; }

        .form-success { padding: 60px 36px; text-align: center; }
        .form-success-icon { margin-bottom: 20px; }
        .form-success h3 { font-family: var(--serif); font-size: 28px; color: #fff; margin-bottom: 12px; font-weight: 400; }
        .form-success p { font-size: 15px; color: rgba(255,255,255,0.5); line-height: 1.7; font-weight: 300; }

        /* FAQ */
        .faq-item { cursor: pointer; border-bottom: 1px solid rgba(0,0,0,0.07); padding: 28px 0; transition: all 0.3s ease; }
        .faq-header { display: flex; align-items: center; gap: 20px; }
        .faq-num { font-family: var(--serif); font-size: 14px; color: var(--copper); font-weight: 600; flex-shrink: 0; width: 28px; }
        .faq-header h3 { font-family: var(--serif); font-size: 19px; font-weight: 400; color: var(--text-primary); flex: 1; }
        .faq-toggle { width: 36px; height: 36px; border: 1px solid rgba(0,0,0,0.1); display: flex; align-items: center; justify-content: center; font-size: 20px; font-weight: 300; color: var(--text-secondary); flex-shrink: 0; transition: all 0.3s ease; }
        .faq-open .faq-toggle { background: var(--copper); border-color: var(--copper); color: #fff; }
        .faq-body { overflow: hidden; transition: max-height 0.5s cubic-bezier(.16,1,.3,1); }
        .faq-body p { font-size: 15px; line-height: 1.75; color: var(--text-secondary); font-weight: 300; padding: 16px 0 4px 48px; }

        /* AREAS */
        .area-tag { display: inline-block; padding: 8px 18px; border: 1px solid rgba(0,0,0,0.08); font-size: 12px; font-weight: 500; letter-spacing: 0.5px; color: var(--text-secondary); transition: all 0.3s ease; cursor: default; }
        .area-tag:hover { border-color: var(--copper); color: var(--copper); }

        /* FOOTER */
        .footer { background: var(--warm-black); color: rgba(255,255,255,0.4); padding: 80px 0 40px; }
        .footer-grid { display: grid; gap: 48px; }
        @media(min-width:768px) { .footer-grid { grid-template-columns: 2fr 1fr 1fr 1.3fr; } }
        .footer h4 { font-size: 11px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: rgba(255,255,255,0.2); margin-bottom: 24px; }
        .footer p, .footer a { font-size: 14px; line-height: 2.2; font-weight: 300; }
        .footer a:hover { color: var(--copper-light); }
        .footer-bottom { margin-top: 60px; padding-top: 28px; border-top: 1px solid rgba(255,255,255,0.06); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 12px; color: rgba(255,255,255,0.2); }
      `}</style>

      <div className="noise-overlay" />

      {/* NAVBAR */}
      <nav className={`navbar ${scrolled ? "scrolled" : "nav-hero"}`}>
        <div className="nav-inner">
          <a href="#" className="nav-logo">
            <div className="nav-logo-mark">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--copper)" strokeWidth="2" strokeLinecap="round"><path d="M4 4v16M12 4v16M20 4v16M4 8h16M4 14h16" /></svg>
            </div>
            <div className="nav-logo-text">
              <h2>Fence Co.</h2>
              <span>Boulder, Colorado</span>
            </div>
          </a>
          <div className="nav-links-desktop">
            {["Services", "Process", "About", "Reviews", "FAQ"].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="nav-link">{item}</a>
            ))}
            <a href="#quote" className="nav-cta">Get Quote</a>
          </div>
          <button className={`nav-hamburger ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
        <div className={`mobile-nav ${menuOpen ? "open" : ""}`}>
          <div className="mobile-nav-inner">
            {["Services", "Process", "About", "Reviews", "FAQ", "Get Quote"].map(item => (
              <a key={item} href={`#${item === "Get Quote" ? "quote" : item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>
            ))}
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${img.postRail})`, transform: `translateY(${scrollY * 0.3}px) scale(1.1)` }} />
        <div className="hero-gradient" />
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-eyebrow">
              <div className="hero-eyebrow-line" />
              <span>Boulder's Premier Fence Craftsmen</span>
            </div>
            <h1>Fences Crafted<br />with <em>Purpose</em></h1>
            <p className="hero-subtitle">Fifteen years of precision craftsmanship across Boulder County. We don't just build fences \u2014 we create boundaries that define how you experience your home.</p>
            <div className="hero-actions">
              <a href="#quote" className="btn-copper">
                Request Free Estimate
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
              </a>
              <a href={PHONE_LINK} className="btn-outline-light">Call {PHONE}</a>
            </div>
            <div className="hero-stats">
              {[{ num: "70+", label: "5-Star Reviews" }, { num: "15+", label: "Years in Boulder" }, { num: "100%", label: "Guaranteed" }].map((s, i) => (
                <div key={i}>
                  <div className="hero-stat-num">{s.num}</div>
                  <div className="hero-stat-label">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-right">
            <div className="hero-image-stack">
              <img src={img.wood} alt="Wood fence craftsmanship" />
              <img src={img.vinyl} alt="Vinyl fencing" />
              <img src={img.privacy} alt="Privacy fence" />
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-strip">
        <div className="marquee-track">
          {[...Array(2)].map((_, j) => (
            <div key={j} style={{ display: "flex" }}>
              {["Fence Installation", "Wood Fencing", "Vinyl Fencing", "Privacy Fencing", "Gate Repair", "Pool Fencing", "Security Fencing", "Aluminum Fencing", "Custom Design", "Fence Repair"].map((t, i) => (
                <div className="marquee-item" key={i}>{t} <div className="marquee-dot" /></div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* RESIDENTIAL */}
      <section id="services" className="section-pad">
        <div className="container" style={{ marginBottom: 48 }}>
          <Reveal>
            <span className="label-tag">Residential Services</span>
            <h2 className="section-heading">Every Fence Tells <em>a Story</em></h2>
            <p className="section-subtitle">From the first stake to the final coat, our residential fencing services are designed around how you actually live.</p>
          </Reveal>
        </div>
        <HorizontalGallery items={residentialServices} />
      </section>

      {/* COMMERCIAL */}
      <section className="section-pad" style={{ background: "var(--parchment)" }}>
        <div className="container" style={{ marginBottom: 48 }}>
          <Reveal>
            <span className="label-tag">Commercial Solutions</span>
            <h2 className="section-heading">Built for <em>Business</em></h2>
            <p className="section-subtitle">Professional-grade fencing engineered for security, compliance, and the daily demands of commercial properties.</p>
          </Reveal>
        </div>
        <HorizontalGallery items={commercialServices} />
      </section>

      {/* PROCESS */}
      <section id="process" className="process-bg section-pad">
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <span className="label-tag" style={{ color: "var(--copper-light)" }}>
                <span style={{ display: "inline-block", width: 40, height: 1, background: "var(--copper-light)", marginRight: 10, verticalAlign: "middle" }} />Our Process
              </span>
              <h2 className="section-heading" style={{ color: "#fff", margin: "0 auto" }}>Six Steps to Your <em>Perfect Fence</em></h2>
            </div>
          </Reveal>
          <div className="process-grid">
            {[
              { n: "01", t: "Consultation", d: "A free on-site visit where we listen, measure, and understand exactly what you need." },
              { n: "02", t: "Custom Design", d: "A blueprint that balances your aesthetic vision with structural integrity and local codes." },
              { n: "03", t: "Materials", d: "Hand-selected materials sourced from trusted suppliers \u2014 we guide you through every option." },
              { n: "04", t: "Installation", d: "Precise, efficient construction by our seasoned crew. Clean site, minimal disruption." },
              { n: "05", t: "Detail Work", d: "Finishing touches that separate good from exceptional \u2014 hardware, alignment, stain." },
              { n: "06", t: "Final Review", d: "A thorough quality inspection with you present. Done when you're genuinely thrilled." },
            ].map((s, i) => (
              <Reveal key={i} delay={0.08 * i}>
                <div className="process-step">
                  <div className="process-step-num">{s.n}</div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="about-split">
          <div className="about-image" style={{ backgroundImage: `url(${img.installation})` }} />
          <div className="about-text">
            <Reveal>
              <span className="label-tag">Our Story</span>
              <h2 className="section-heading" style={{ marginBottom: 28 }}>Fifteen Years of <em>Boulder Roots</em></h2>
              <p>Fence Company Boulder has been helping homeowners, businesses, and organizations across Boulder County install beautiful, functional fencing since 2009.</p>
              <p>Our licensed contractors have set thousands of feet of fencing \u2014 from simple chain link to ornate wrought iron. We buy wholesale from major manufacturers, passing significant savings to you.</p>
              <p>Whether your goal is privacy, security, or simply being able to let the dog out without worry \u2014 we'll make it happen.</p>
              <div style={{ marginTop: 16 }}><a href="#quote" className="btn-copper">Start Your Project</a></div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="reviews" className="testimonials-bg section-pad">
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <span className="label-tag">Testimonials</span>
              <h2 className="section-heading">What Our <em>Neighbors</em> Say</h2>
            </div>
          </Reveal>
          <div className="testi-grid">
            {[
              { name: "Carol Alex", loc: "Boulder, CO", text: "We couldn't be happier with the fencing service we received. The installers were professional and completed the job quickly. The finished product looks absolutely fantastic." },
              { name: "Mark Allen", loc: "Boulder, CO", text: "After getting quotes from several companies, this service provided the best value by far. They worked within our budget without cutting a single corner on quality." },
              { name: "Scott Handy", loc: "Boulder, CO", text: "I was referred by a friend and I'm so glad I called. Their staff was incredibly knowledgeable and helped me select the perfect fence for my property and lifestyle." },
            ].map((t, i) => (
              <Reveal key={i} delay={0.1 * i}>
                <div className="testi-card">
                  <div className="testi-stars">
                    {[...Array(5)].map((_, j) => (<svg key={j} width="16" height="16" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>))}
                  </div>
                  <p className="testi-text">{t.text}</p>
                  <p className="testi-author">{t.name}</p>
                  <p className="testi-location">{t.loc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + FORM */}
      <section id="quote" className="cta-section section-pad">
        <div className="container" style={{ position: "relative", zIndex: 2 }}>
          <div className="cta-grid">
            <div className="cta-left">
              <Reveal>
                <span className="label-tag" style={{ color: "var(--copper-light)" }}>
                  <span style={{ display: "inline-block", width: 40, height: 1, background: "var(--copper-light)", marginRight: 10, verticalAlign: "middle" }} />Get Started
                </span>
                <h2>Let's Build Something <em>Beautiful</em></h2>
                <p>Tell us about your project and receive a detailed, no-obligation estimate. We respond within one business day \u2014 usually much sooner.</p>
                <div className="cta-trust">
                  {[
                    { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>, text: "Free Estimates" },
                    { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, text: "Licensed & Insured" },
                    { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg>, text: "100% Satisfaction" },
                  ].map((item, i) => (
                    <div key={i} className="cta-trust-item">{item.icon}<span>{item.text}</span></div>
                  ))}
                </div>
              </Reveal>
            </div>
            <Reveal delay={0.15}><CTAForm /></Reveal>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section-pad">
        <div className="container" style={{ maxWidth: 840, margin: "0 auto", padding: "0 40px" }}>
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <span className="label-tag">FAQ</span>
              <h2 className="section-heading">Common <em>Questions</em></h2>
            </div>
          </Reveal>
          {faqs.map((faq, i) => (<FAQItem key={i} question={faq.q} answer={faq.a} index={i} />))}
        </div>
      </section>

      {/* SERVICE AREAS */}
      <section className="section-pad" style={{ background: "var(--parchment)", paddingTop: 80, paddingBottom: 80 }}>
        <div className="container">
          <Reveal>
            <div style={{ textAlign: "center", marginBottom: 36 }}>
              <span className="label-tag">Coverage</span>
              <h2 className="section-heading" style={{ fontSize: "clamp(26px,3vw,38px)" }}>Serving All of <em>Boulder County</em></h2>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
              {["Downtown Boulder", "North Boulder", "South Boulder", "East Boulder", "University Hill", "Mapleton Hill", "Newlands", "Chautauqua", "Gunbarrel", "Table Mesa", "Flatirons", "Baseline", "Shanahan Ridge", "Wonderland Lake", "Valmont", "Eldorado Springs"].map(area => (
                <span key={area} className="area-tag">{area}</span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <div style={{ width: 40, height: 40, border: "1.5px solid rgba(184,115,51,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--copper)" strokeWidth="2" strokeLinecap="round"><path d="M4 4v16M12 4v16M20 4v16M4 8h16M4 14h16" /></svg>
                </div>
                <div>
                  <div style={{ fontFamily: "var(--serif)", fontSize: 18, color: "#fff", fontWeight: 400 }}>Fence Co.</div>
                  <div style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "rgba(255,255,255,0.25)" }}>Boulder, Colorado</div>
                </div>
              </div>
              <p style={{ fontSize: 14, lineHeight: 1.8, maxWidth: 280, fontWeight: 300 }}>Fifteen years of precision fencing craftsmanship serving Boulder County homeowners and businesses.</p>
            </div>
            <div>
              <h4>Services</h4>
              {["Fence Installation", "Fence Repair", "Wood Fencing", "Vinyl Fencing", "Aluminum Fencing", "Privacy Fencing", "Commercial Fencing"].map(s => (<a key={s} href="#services" style={{ display: "block" }}>{s}</a>))}
            </div>
            <div>
              <h4>Company</h4>
              {["Our Process", "About Us", "Testimonials", "FAQ", "Service Areas", "Contact"].map(s => (<a key={s} href="#" style={{ display: "block" }}>{s}</a>))}
            </div>
            <div>
              <h4>Get in Touch</h4>
              <a href={PHONE_LINK} style={{ display: "block", color: "var(--copper-light)" }}>{PHONE}</a>
              <a href={`mailto:${EMAIL}`} style={{ display: "block" }}>{EMAIL}</a>
              <p>Boulder, Colorado</p>
              <p>Monday \u2013 Sunday, 9am \u2013 5pm</p>
              <div style={{ marginTop: 20 }}><a href="#quote" className="btn-copper" style={{ padding: "12px 28px", fontSize: 11 }}>Request Estimate</a></div>
            </div>
          </div>
          <div className="footer-bottom">
            <span>\u00A9 2026 Fence Company Boulder. All rights reserved.</span>
            <span>Designed with care in Boulder, CO</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
