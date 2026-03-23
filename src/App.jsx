import { useState, useEffect, useRef } from "react";

const PLAYER_PLANS = [
  {
    name: "STARTER",
    price: "799",
    tag: "For Casual Players",
    color: "#22c55e",
    features: [
      "1 Football Gear Item",
      "Accessory (cap / wristband)",
      "2 Nutrition Items",
      "1-2 Fan Collectibles",
      "Small Surprise Item",
    ],
    popular: false,
  },
  {
    name: "PRO",
    price: "1,499",
    tag: "Most Popular",
    color: "#f97316",
    features: [
      "2 Football Gear Items",
      "Dri-fit Tee or Jersey",
      "3 Nutrition Items",
      "2-3 Fan Collectibles",
      "Medium Surprise Item",
      "Occasional Premium Drops",
    ],
    popular: true,
  },
  {
    name: "ELITE PLAYER",
    price: "2,499",
    tag: "For Serious Players",
    color: "#eab308",
    features: [
      "2-3 Premium Gear Items",
      "Premium Dri-fit + Shorts",
      "4 Nutrition Items",
      "Training Ball Every 3 Months",
      "Boots Drop Every 2 Months",
      "Priority Size Guarantee",
    ],
    popular: false,
  },
];

const COLLECTOR_PLANS = [
  {
    name: "FAN",
    price: "899",
    tag: "For Casual Collectors",
    color: "#22c55e",
    features: [
      "3-4 Player Cards (holographic)",
      "1 Team Badge / Pin",
      "Mini Poster or Sticker Pack",
      "1 Accessory (cap / scarf)",
      "Small Surprise Item",
    ],
    popular: false,
  },
  {
    name: "COLLECTOR",
    price: "1,699",
    tag: "Most Popular",
    color: "#a855f7",
    features: [
      "5-6 Premium Player Cards",
      "Replica Jersey (current season)",
      "2-3 Badges / Pins / Patches",
      "A3 Poster or Wall Art",
      "Limited Edition Mystery Item",
      "Monthly Collector's Card Binder",
    ],
    popular: true,
  },
  {
    name: "ELITE VAULT",
    price: "3,499",
    tag: "For Serious Collectors",
    color: "#eab308",
    features: [
      "Signed Memorabilia (quarterly)",
      "Retro / Classic Jersey",
      "Premium Card Set (full team)",
      "Framed Art Print",
      "Exclusive Numbered Items",
      "Early Access to Limited Drops",
    ],
    popular: false,
  },
];

const BOX_ITEMS = [
  { icon: "\u26BD", label: "Training Gear", desc: "Shin guards, grip socks, cones & pumps", for: "player" },
  { icon: "\uD83D\uDC55", label: "Apparel", desc: "Jerseys, dri-fit tees & shorts", for: "both" },
  { icon: "\u26A1", label: "Nutrition", desc: "Energy bars, electrolytes & protein", for: "player" },
  { icon: "\uD83C\uDFC6", label: "Collectibles", desc: "Player cards, badges & posters", for: "collector" },
  { icon: "\uD83C\uDF81", label: "Surprise Drop", desc: "The mystery item you didn't expect", for: "both" },
  { icon: "\uD83D\uDC5F", label: "Premium Drops", desc: "Boots & balls in higher tiers", for: "player" },
  { icon: "\uD83D\uDDBC\uFE0F", label: "Wall Art", desc: "Posters, framed prints & signed items", for: "collector" },
  { icon: "\uD83C\uDCCF", label: "Card Packs", desc: "Holographic, rare & limited edition cards", for: "collector" },
];

const VAULT_ITEMS = [
  { icon: "\u270D\uFE0F", title: "Signed Memorabilia", desc: "Autographed jerseys, boots & balls from real players \u2014 authenticated and numbered." },
  { icon: "\uD83D\uDC55", title: "Retro & Classic Jerseys", desc: "Iconic kits from legendary seasons \u2014 Brazil '02, Milan '07, Barcelona '11 replicas." },
  { icon: "\uD83C\uDCCF", title: "Premium Card Sets", desc: "Holographic, foil-stamped, and limited-run player cards with protective sleeves." },
  { icon: "\uD83D\uDDBC\uFE0F", title: "Framed Art & Prints", desc: "Museum-quality prints of iconic football moments, ready to hang." },
  { icon: "\uD83D\uDD22", title: "Numbered Exclusives", desc: "Each piece has a unique number \u2014 only 100 exist. Real scarcity, real value." },
  { icon: "\u26A1", title: "Early Access Drops", desc: "Get first dibs on limited collaborations and special edition releases before anyone else." },
];

const TESTIMONIALS = [
  { name: "Arjun K.", city: "Kolkata", type: "Player", text: "I play every weekend and this box keeps me stocked with fresh gear. The grip socks alone are worth the subscription!" },
  { name: "Priya M.", city: "Bangalore", type: "Collector", text: "Got a Mbappe replica jersey in my first box. My friends couldn't believe it. Already told everyone to subscribe." },
  { name: "Rohit S.", city: "Goa", type: "Player", text: "The energy bars and electrolytes are game-changers for my training sessions. Plus the surprise element is addictive!" },
  { name: "Sneha D.", city: "Mumbai", type: "Collector", text: "The signed memorabilia in the Elite Vault is unreal. I got a numbered Sunil Chhetri print \u2014 my entire shelf is KickBox now." },
];

const FAQ = [
  { q: "What exactly do I get each month?", a: "Depends on your plan! Player plans focus on gear, nutrition, and apparel. Collector plans focus on jerseys, cards, memorabilia, and art. Every box includes a surprise element." },
  { q: "What\u2019s the difference between Player and Collector plans?", a: "Player plans are for people who play football \u2014 you get gear you'll actually use on the pitch. Collector plans are for fans who love the culture \u2014 jerseys, cards, signed items, posters. Pick what matches your passion!" },
  { q: "Can I switch between Player and Collector plans?", a: "Yes! Switch anytime from your dashboard. Your new plan kicks in from the next billing cycle." },
  { q: "Are the signed items in Elite Vault authentic?", a: "Absolutely. Every signed item comes with a certificate of authenticity and a unique serial number. We source directly through licensed partners." },
  { q: "What if something doesn't fit?", a: "Easy exchange within 7 days. We also offer a size guarantee on all apparel items." },
  { q: "Can I cancel anytime?", a: "Absolutely. No lock-in, no questions asked. Cancel from your dashboard in one click." },
  { q: "Do you ship pan-India?", a: "Yes! We deliver to 25,000+ pin codes across India. All boxes ship between the 1st-5th of each month." },
];

function useInView(threshold = 0.15) {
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

function AnimSection({ children, className = "", delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} className={className} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(40px)", transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s` }}>
      {children}
    </div>
  );
}

export default function KickBoxIndia() {
  const [openFaq, setOpenFaq] = useState(null);
  const [email, setEmail] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(1);
  const [planMode, setPlanMode] = useState("player");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroCount, setHeroCount] = useState({ subs: 0, cities: 0, items: 0 });

  const activePlans = planMode === "player" ? PLAYER_PLANS : COLLECTOR_PLANS;

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const targets = { subs: 2400, cities: 45, items: 15000 };
    const dur = 2000, steps = 60, interval = dur / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const p = Math.min(step / steps, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setHeroCount({ subs: Math.round(targets.subs * ease), cities: Math.round(targets.cities * ease), items: Math.round(targets.items * ease) });
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id) => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); setMobileMenu(false); };

  return (
    <div style={{ fontFamily: "'Barlow', 'Barlow Condensed', sans-serif", background: "#0a0a0a", color: "#fff", minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&family=Barlow+Condensed:wght@600;700;800;900&display=swap" rel="stylesheet" />
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: #f97316; color: #000; }
        .kb-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; transition: all 0.3s ease; }
        .kb-nav.scrolled { background: rgba(10,10,10,0.95); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,255,255,0.06); }
        .kb-btn { display: inline-flex; align-items: center; gap: 8px; padding: 14px 32px; border: none; border-radius: 4px; font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 15px; letter-spacing: 1.5px; text-transform: uppercase; cursor: pointer; transition: all 0.3s ease; position: relative; overflow: hidden; }
        .kb-btn-primary { background: #f97316; color: #000; }
        .kb-btn-primary:hover { background: #fb923c; transform: translateY(-2px); box-shadow: 0 8px 30px rgba(249,115,22,0.3); }
        .kb-btn-outline { background: transparent; color: #fff; border: 2px solid rgba(255,255,255,0.2); }
        .kb-btn-outline:hover { border-color: #f97316; color: #f97316; }
        .kb-btn-green { background: #22c55e; color: #000; }
        .kb-btn-green:hover { background: #4ade80; transform: translateY(-2px); box-shadow: 0 8px 30px rgba(34,197,94,0.3); }
        .kb-btn-purple { background: #a855f7; color: #000; }
        .kb-btn-purple:hover { background: #c084fc; transform: translateY(-2px); box-shadow: 0 8px 30px rgba(168,85,247,0.3); }
        .field-pattern { position: absolute; inset: 0; background: repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(34,197,94,0.04) 49px, rgba(34,197,94,0.04) 50px), repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(34,197,94,0.04) 49px, rgba(34,197,94,0.04) 50px); pointer-events: none; }
        .hero-section { position: relative; min-height: 100vh; display: flex; align-items: center; overflow: hidden; }
        .hero-gradient { position: absolute; inset: 0; background: radial-gradient(ellipse at 20% 50%, rgba(34,197,94,0.12) 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, rgba(249,115,22,0.08) 0%, transparent 50%), linear-gradient(180deg, #0a0a0a 0%, #0d1a0f 50%, #0a0a0a 100%); }
        .hero-line { position: absolute; height: 100%; width: 1px; background: linear-gradient(180deg, transparent, rgba(34,197,94,0.15), transparent); }
        .diagonal-stripe { position: absolute; top: -50%; right: -10%; width: 500px; height: 200%; background: repeating-linear-gradient(-45deg, transparent, transparent 40px, rgba(249,115,22,0.03) 40px, rgba(249,115,22,0.03) 42px); pointer-events: none; }
        .stat-number { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 48px; line-height: 1; background: linear-gradient(135deg, #22c55e, #4ade80); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
        .plan-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 36px 28px; transition: all 0.4s ease; position: relative; overflow: hidden; }
        .plan-card:hover { transform: translateY(-8px); }
        .plan-card.popular { border-color: rgba(249,115,22,0.4); background: rgba(249,115,22,0.05); }
        .plan-card.popular-purple { border-color: rgba(168,85,247,0.4); background: rgba(168,85,247,0.05); }
        .plan-card.popular::before, .plan-card.popular-purple::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; }
        .plan-card.popular::before { background: linear-gradient(90deg, #f97316, #fbbf24); }
        .plan-card.popular-purple::before { background: linear-gradient(90deg, #a855f7, #c084fc); }
        .item-card { background: rgba(255,255,255,0.02); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 32px 24px; transition: all 0.4s ease; text-align: center; }
        .item-card:hover { border-color: rgba(34,197,94,0.3); background: rgba(34,197,94,0.04); transform: translateY(-4px); }
        .vault-card { background: rgba(168,85,247,0.04); border: 1px solid rgba(168,85,247,0.15); border-radius: 8px; padding: 28px 24px; transition: all 0.4s ease; }
        .vault-card:hover { border-color: rgba(168,85,247,0.35); background: rgba(168,85,247,0.08); transform: translateY(-4px); }
        .faq-item { border-bottom: 1px solid rgba(255,255,255,0.06); cursor: pointer; transition: all 0.3s ease; }
        .faq-item:hover { background: rgba(255,255,255,0.02); }
        .testimonial-card { background: rgba(255,255,255,0.03); border: 1px solid rgba(255,255,255,0.06); border-radius: 8px; padding: 32px; position: relative; }
        .testimonial-card::before { content: '"'; position: absolute; top: 12px; left: 20px; font-size: 64px; font-family: Georgia, serif; color: rgba(34,197,94,0.15); line-height: 1; }
        .section-label { font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 13px; letter-spacing: 3px; text-transform: uppercase; color: #22c55e; margin-bottom: 12px; }
        .section-title { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: clamp(32px, 5vw, 52px); text-transform: uppercase; line-height: 1.05; letter-spacing: -0.5px; }
        .mode-toggle { display: inline-flex; background: rgba(255,255,255,0.06); border-radius: 6px; padding: 4px; gap: 4px; }
        .mode-btn { padding: 12px 28px; border: none; border-radius: 4px; font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 14px; letter-spacing: 1.5px; text-transform: uppercase; cursor: pointer; transition: all 0.3s ease; background: transparent; color: rgba(255,255,255,0.5); }
        .mode-btn.active-player { background: #22c55e; color: #000; }
        .mode-btn.active-collector { background: #a855f7; color: #000; }
        .marquee-track { display: flex; gap: 60px; animation: marquee 20s linear infinite; white-space: nowrap; }
        @keyframes marquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .marquee-text { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 72px; text-transform: uppercase; color: transparent; -webkit-text-stroke: 1px rgba(255,255,255,0.06); flex-shrink: 0; }
        .pulse-dot { width: 8px; height: 8px; border-radius: 50%; background: #22c55e; animation: pulse 2s ease-in-out infinite; }
        @keyframes pulse { 0%, 100% { opacity: 0.5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.5); } }
        .type-badge { display: inline-block; padding: 3px 10px; border-radius: 3px; font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 10px; letter-spacing: 1.5px; text-transform: uppercase; }
        .footer-link { color: rgba(255,255,255,0.5); text-decoration: none; transition: color 0.3s; font-size: 14px; }
        .footer-link:hover { color: #22c55e; }
        .mobile-menu { position: fixed; inset: 0; z-index: 99; background: rgba(10,10,10,0.98); backdrop-filter: blur(20px); display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 32px; }
        .mobile-menu a { font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 28px; text-transform: uppercase; letter-spacing: 2px; color: #fff; text-decoration: none; transition: color 0.3s; }
        .mobile-menu a:hover { color: #f97316; }
        @media (max-width: 768px) { .stat-number { font-size: 36px; } .plan-card { padding: 28px 20px; } .section-title { font-size: 28px; } .mode-btn { padding: 10px 18px; font-size: 12px; } }
      `}</style>

      {/* NAV */}
      <nav className={`kb-nav ${scrolled ? "scrolled" : ""}`}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("hero")}>
            <div style={{ width: 36, height: 36, borderRadius: 4, background: "linear-gradient(135deg, #22c55e, #16a34a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>{"\u26BD"}</div>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 22, letterSpacing: 1, textTransform: "uppercase" }}>Kick<span style={{ color: "#f97316" }}>Box</span></span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="hide-mobile">
            {["What's Inside", "Plans", "Collector's Vault", "Reviews", "FAQ"].map((t, i) => (
              <a key={i} onClick={() => scrollTo(["inside", "plans", "vault", "reviews", "faq"][i])} style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,0.6)", textDecoration: "none", cursor: "pointer", transition: "color 0.3s" }} onMouseEnter={e => e.target.style.color = "#fff"} onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.6)"}>{t}</a>
            ))}
            <button className="kb-btn kb-btn-primary" onClick={() => scrollTo("plans")} style={{ padding: "10px 24px", fontSize: 13 }}>Subscribe</button>
          </div>
          <button onClick={() => setMobileMenu(!mobileMenu)} style={{ display: "none", background: "none", border: "none", color: "#fff", fontSize: 28, cursor: "pointer" }} className="show-mobile">{"\u2630"}</button>
        </div>
        <style>{`@media (max-width: 768px) { .hide-mobile { display: none !important; } .show-mobile { display: block !important; } }`}</style>
      </nav>

      {mobileMenu && (
        <div className="mobile-menu">
          <button onClick={() => setMobileMenu(false)} style={{ position: "absolute", top: 20, right: 24, background: "none", border: "none", color: "#fff", fontSize: 32, cursor: "pointer" }}>{"\u2715"}</button>
          {["What's Inside", "Plans", "Collector's Vault", "Reviews", "FAQ"].map((t, i) => (
            <a key={i} onClick={() => scrollTo(["inside", "plans", "vault", "reviews", "faq"][i])}>{t}</a>
          ))}
          <button className="kb-btn kb-btn-primary" onClick={() => { scrollTo("plans"); setMobileMenu(false); }} style={{ marginTop: 16 }}>Subscribe Now</button>
        </div>
      )}

      {/* HERO */}
      <section className="hero-section" id="hero">
        <div className="hero-gradient" />
        <div className="field-pattern" />
        <div className="diagonal-stripe" />
        {[15, 30, 50, 70, 85].map((l, i) => (<div key={i} className="hero-line" style={{ left: `${l}%` }} />))}
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", padding: "140px 24px 80px", width: "100%" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 40, padding: "8px 18px", marginBottom: 28 }}>
              <div className="pulse-dot" />
              <span style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 600, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "#4ade80" }}>Now shipping across India</span>
            </div>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(48px, 8vw, 88px)", lineHeight: 0.95, textTransform: "uppercase", letterSpacing: -1, marginBottom: 24 }}>
              Your Monthly<br />
              <span style={{ background: "linear-gradient(135deg, #22c55e 0%, #4ade80 50%, #fbbf24 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Football</span>{" "}Fuel<br />
              <span style={{ color: "#f97316" }}>Delivered.</span>
            </h1>
            <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 18, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", maxWidth: 560, marginBottom: 36 }}>
              Whether you play on the pitch or collect off it {"\u2014"} gear, memorabilia, jerseys, and surprise drops curated just for you. Two worlds. One box.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginBottom: 56 }}>
              <button className="kb-btn kb-btn-primary" onClick={() => scrollTo("plans")}>{"I'm A Player \u2192"}</button>
              <button className="kb-btn kb-btn-purple" onClick={() => { setPlanMode("collector"); scrollTo("plans"); }}>{"I'm A Collector \u2192"}</button>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 48 }}>
              {[{ n: heroCount.subs.toLocaleString() + "+", l: "Subscribers" }, { n: heroCount.cities + "+", l: "Cities" }, { n: heroCount.items.toLocaleString() + "+", l: "Items Delivered" }].map((s, i) => (
                <div key={i}>
                  <div className="stat-number">{s.n}</div>
                  <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ overflow: "hidden", padding: "20px 0", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="marquee-track">
          {Array(2).fill(null).map((_, j) => (
            ["Grip Socks", "Jerseys", "Energy Bars", "Shin Guards", "Signed Items", "Training Cones", "Mystery Drops", "Player Cards"].map((t, i) => (
              <span key={`${j}-${i}`} className="marquee-text">{t} <span style={{ WebkitTextStroke: "1px rgba(249,115,22,0.1)" }}>{"\u25CF"}</span></span>
            ))
          ))}
        </div>
      </div>

      {/* WHAT'S INSIDE */}
      <section id="inside" style={{ position: "relative", padding: "100px 24px", overflow: "hidden" }}>
        <div className="field-pattern" />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="section-label">What's Inside</div>
              <div className="section-title">Two Worlds. <span style={{ color: "#f97316" }}>One Box.</span></div>
              <p style={{ color: "rgba(255,255,255,0.45)", maxWidth: 580, margin: "16px auto 0", lineHeight: 1.7 }}>Players get gear they'll use on the pitch. Collectors get memorabilia they'll treasure forever. Both get the surprise.</p>
            </div>
          </AnimSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 18 }}>
            {BOX_ITEMS.map((item, i) => (
              <AnimSection key={i} delay={i * 0.06}>
                <div className="item-card" style={{ position: "relative" }}>
                  <div style={{ position: "absolute", top: 10, right: 10, padding: "2px 8px", borderRadius: 3, fontSize: 9, fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", background: item.for === "player" ? "rgba(34,197,94,0.15)" : item.for === "collector" ? "rgba(168,85,247,0.15)" : "rgba(249,115,22,0.15)", color: item.for === "player" ? "#4ade80" : item.for === "collector" ? "#c084fc" : "#fb923c" }}>
                    {item.for === "both" ? "Both" : item.for === "player" ? "Player" : "Collector"}
                  </div>
                  <div style={{ fontSize: 36, marginBottom: 14 }}>{item.icon}</div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{item.label}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={{ padding: "80px 24px", background: "rgba(255,255,255,0.01)", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="section-label">How It Works</div>
              <div className="section-title">Three Steps To <span style={{ color: "#22c55e" }}>Kickoff</span></div>
            </div>
          </AnimSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 40 }}>
            {[
              { step: "01", title: "Player or Collector?", desc: "Tell us who you are. Players get gear & nutrition. Collectors get jerseys & memorabilia.", icon: "\uD83C\uDFAF" },
              { step: "02", title: "Pick Your Tier", desc: "Choose a plan that fits your budget \u2014 from casual fan to elite vault access.", icon: "\u2699\uFE0F" },
              { step: "03", title: "Unbox Every Month", desc: "A surprise box arrives at your door. Share the unboxing, flex the contents.", icon: "\uD83D\uDCE6" },
            ].map((s, i) => (
              <AnimSection key={i} delay={i * 0.12}>
                <div style={{ textAlign: "center", padding: "0 12px" }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 64, color: "rgba(34,197,94,0.1)", lineHeight: 1 }}>{s.step}</div>
                  <div style={{ fontSize: 36, margin: "-20px 0 16px" }}>{s.icon}</div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 20, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>{s.title}</div>
                  <div style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.7 }}>{s.desc}</div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* PLANS */}
      <section id="plans" style={{ position: "relative", padding: "100px 24px", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: planMode === "player" ? "radial-gradient(ellipse at 50% 0%, rgba(249,115,22,0.06) 0%, transparent 60%)" : "radial-gradient(ellipse at 50% 0%, rgba(168,85,247,0.08) 0%, transparent 60%)", transition: "background 0.5s ease" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 48 }}>
              <div className="section-label">Pricing</div>
              <div className="section-title">Choose Your <span style={{ color: planMode === "player" ? "#f97316" : "#a855f7" }}>Formation</span></div>
              <p style={{ color: "rgba(255,255,255,0.45)", maxWidth: 480, margin: "16px auto 0", lineHeight: 1.7 }}>No lock-in. Cancel anytime. Switch between Player and Collector plans whenever you want.</p>
            </div>
          </AnimSection>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 48 }}>
            <div className="mode-toggle">
              <button className={`mode-btn ${planMode === "player" ? "active-player" : ""}`} onClick={() => { setPlanMode("player"); setSelectedPlan(1); }}>{"\u26BD"} For Players</button>
              <button className={`mode-btn ${planMode === "collector" ? "active-collector" : ""}`} onClick={() => { setPlanMode("collector"); setSelectedPlan(1); }}>{"\uD83C\uDFC6"} For Collectors</button>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {activePlans.map((plan, i) => (
              <AnimSection key={`${planMode}-${i}`} delay={i * 0.1}>
                <div className={`plan-card ${plan.popular ? (planMode === "collector" ? "popular-purple" : "popular") : ""}`} onClick={() => setSelectedPlan(i)} style={{ cursor: "pointer", borderColor: selectedPlan === i ? (plan.popular ? (planMode === "collector" ? "rgba(168,85,247,0.5)" : "rgba(249,115,22,0.5)") : "rgba(34,197,94,0.3)") : undefined }}>
                  {plan.popular && (
                    <div style={{ position: "absolute", top: 16, right: 16, background: planMode === "collector" ? "#a855f7" : "#f97316", color: "#000", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", padding: "4px 12px", borderRadius: 3 }}>Most Popular</div>
                  )}
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 13, letterSpacing: 3, textTransform: "uppercase", color: plan.color, marginBottom: 8 }}>{plan.name}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 4 }}>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 48, lineHeight: 1 }}>{"\u20B9"}{plan.price}</span>
                    <span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>/month</span>
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 28 }}>{plan.tag}</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32 }}>
                    {plan.features.map((f, fi) => (
                      <div key={fi} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "rgba(255,255,255,0.7)" }}>
                        <span style={{ color: plan.color, fontSize: 14 }}>{"\u2713"}</span> {f}
                      </div>
                    ))}
                  </div>
                  <button className={`kb-btn ${plan.popular ? (planMode === "collector" ? "kb-btn-purple" : "kb-btn-primary") : "kb-btn-outline"}`} style={{ width: "100%", justifyContent: "center" }}>
                    {plan.popular ? "Get Started \u2192" : "Select Plan"}
                  </button>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTOR'S VAULT */}
      <section id="vault" style={{ position: "relative", padding: "100px 24px", overflow: "hidden", borderTop: "1px solid rgba(168,85,247,0.1)" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 30% 50%, rgba(168,85,247,0.06) 0%, transparent 60%), radial-gradient(ellipse at 70% 20%, rgba(234,179,8,0.04) 0%, transparent 50%)" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 16 }}>
              <div className="section-label" style={{ color: "#a855f7" }}>Exclusive</div>
              <div className="section-title">The Collector's <span style={{ color: "#a855f7" }}>Vault</span></div>
              <p style={{ color: "rgba(255,255,255,0.45)", maxWidth: 560, margin: "16px auto 0", lineHeight: 1.7 }}>Not everyone plays. Some live for the culture {"\u2014"} the jerseys on the wall, the signed boots in a case, the cards in a binder. This section is for you.</p>
            </div>
          </AnimSection>
          <AnimSection>
            <div style={{ margin: "40px auto 48px", maxWidth: 700, padding: "24px 32px", background: "linear-gradient(135deg, rgba(168,85,247,0.1), rgba(234,179,8,0.08))", border: "1px solid rgba(168,85,247,0.2)", borderRadius: 8, textAlign: "center" }}>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 18, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>Why Collectors Choose <span style={{ color: "#a855f7" }}>KickBox</span> Over Buying Themselves</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7 }}>Sourcing authentic signed memorabilia, rare jerseys, and limited cards individually costs 3-5x more and takes hours of hunting. We do the sourcing {"\u2014"} you do the collecting.</div>
            </div>
          </AnimSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
            {VAULT_ITEMS.map((item, i) => (
              <AnimSection key={i} delay={i * 0.08}>
                <div className="vault-card">
                  <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                    <div style={{ fontSize: 28, flexShrink: 0, width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(168,85,247,0.1)", borderRadius: 8 }}>{item.icon}</div>
                    <div>
                      <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 16, textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 4, color: "#e9d5ff" }}>{item.title}</div>
                      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.6 }}>{item.desc}</div>
                    </div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
          <AnimSection>
            <div style={{ textAlign: "center", marginTop: 48 }}>
              <button className="kb-btn kb-btn-purple" onClick={() => { setPlanMode("collector"); scrollTo("plans"); }}>{"View Collector Plans \u2192"}</button>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section id="reviews" style={{ padding: "100px 24px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="section-label">Reviews</div>
              <div className="section-title">From Our <span style={{ color: "#22c55e" }}>Squad</span></div>
            </div>
          </AnimSection>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <AnimSection key={i} delay={i * 0.1}>
                <div className="testimonial-card">
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                    <div style={{ display: "flex", gap: 2 }}>{Array(5).fill("\u2B50").map((s, si) => (<span key={si} style={{ fontSize: 13 }}>{s}</span>))}</div>
                    <span className="type-badge" style={{ background: t.type === "Player" ? "rgba(34,197,94,0.15)" : "rgba(168,85,247,0.15)", color: t.type === "Player" ? "#4ade80" : "#c084fc" }}>{t.type}</span>
                  </div>
                  <p style={{ fontSize: 15, lineHeight: 1.7, color: "rgba(255,255,255,0.7)", marginBottom: 20, fontStyle: "italic" }}>"{t.text}"</p>
                  <div>
                    <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 15, textTransform: "uppercase", letterSpacing: 0.5 }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{t.city}</div>
                  </div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" style={{ padding: "100px 24px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 56 }}>
              <div className="section-label">FAQ</div>
              <div className="section-title">Got <span style={{ color: "#f97316" }}>Questions?</span></div>
            </div>
          </AnimSection>
          {FAQ.map((f, i) => (
            <AnimSection key={i} delay={i * 0.06}>
              <div className="faq-item" onClick={() => setOpenFaq(openFaq === i ? null : i)} style={{ padding: "20px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 17, textTransform: "uppercase", letterSpacing: 0.5, paddingRight: 16 }}>{f.q}</div>
                  <div style={{ fontSize: 22, color: "#22c55e", transition: "transform 0.3s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0)", flexShrink: 0 }}>+</div>
                </div>
                <div style={{ maxHeight: openFaq === i ? 200 : 0, overflow: "hidden", transition: "max-height 0.4s ease" }}>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.5)", paddingTop: 12 }}>{f.a}</p>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ position: "relative", padding: "100px 24px", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(34,197,94,0.08), rgba(168,85,247,0.06))" }} />
        <div className="field-pattern" />
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 2 }}>
          <AnimSection>
            <div className="section-label">Ready?</div>
            <div className="section-title" style={{ marginBottom: 20 }}>Join The <span style={{ color: "#22c55e" }}>Starting XI</span></div>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: 36, maxWidth: 500, margin: "0 auto 36px" }}>Whether you play or collect {"\u2014"} enter your email and be the first to know when the next drop goes live.</p>
            <div style={{ display: "flex", gap: 12, maxWidth: 480, margin: "0 auto", flexWrap: "wrap", justifyContent: "center" }}>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Enter your email" style={{ flex: 1, minWidth: 240, padding: "14px 20px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 4, color: "#fff", fontSize: 15, fontFamily: "'Barlow', sans-serif", outline: "none" }} onFocus={e => e.target.style.borderColor = "#22c55e"} onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"} />
              <button className="kb-btn kb-btn-green">Join Waitlist</button>
            </div>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 16 }}>No spam. Unsubscribe anytime. We respect the game and your inbox.</p>
          </AnimSection>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "48px 24px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: 32, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 4, background: "linear-gradient(135deg, #22c55e, #16a34a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>{"\u26BD"}</div>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 20, letterSpacing: 1, textTransform: "uppercase" }}>Kick<span style={{ color: "#f97316" }}>Box</span></span>
              </div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", maxWidth: 280, lineHeight: 1.6 }}>India's first monthly surprise box for football players and collectors. Two passions. One brand.</p>
            </div>
            <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
              <div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 16 }}>Company</div>
                {["About", "Careers", "Press", "Contact"].map(l => (<div key={l} style={{ marginBottom: 10 }}><a href="#" className="footer-link">{l}</a></div>))}
              </div>
              <div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 16 }}>Support</div>
                {["Shipping", "Returns", "Size Guide", "FAQ"].map(l => (<div key={l} style={{ marginBottom: 10 }}><a href="#" className="footer-link">{l}</a></div>))}
              </div>
              <div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 16 }}>Social</div>
                {["Instagram", "YouTube", "Twitter / X", "Discord"].map(l => (<div key={l} style={{ marginBottom: 10 }}><a href="#" className="footer-link">{l}</a></div>))}
              </div>
            </div>
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12 }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>{"\u00A9"} 2026 KickBox India. All rights reserved.</span>
            <div style={{ display: "flex", gap: 24 }}>
              <a href="#" className="footer-link" style={{ fontSize: 12 }}>Privacy Policy</a>
              <a href="#" className="footer-link" style={{ fontSize: 12 }}>Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
