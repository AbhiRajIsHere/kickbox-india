import { useState, useEffect, useRef } from "react";

const PLANS = [
  {
    name: "STARTER",
    price: "799",
    tag: "For Casual Fans",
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
    name: "ELITE",
    price: "2,499",
    tag: "For Serious Players",
    color: "#eab308",
    features: [
      "2-3 Premium Gear Items",
      "Premium Jersey + Shorts",
      "4 Nutrition Items",
      "3+ Collectibles",
      "Premium Surprise Item",
      "Boots/Ball Every 2 Months",
    ],
    popular: false,
  },
];

const BOX_ITEMS = [
  { icon: "⚽", label: "Training Gear", desc: "Shin guards, grip socks, cones & pumps" },
  { icon: "👕", label: "Apparel", desc: "Jerseys, dri-fit tees & shorts" },
  { icon: "⚡", label: "Nutrition", desc: "Energy bars, electrolytes & protein" },
  { icon: "🏆", label: "Collectibles", desc: "Player cards, badges & posters" },
  { icon: "🎁", label: "Surprise Drop", desc: "The mystery item you didn't expect" },
  { icon: "👟", label: "Premium Drops", desc: "Boots & balls in higher tiers" },
];

const TESTIMONIALS = [
  { name: "Arjun K.", city: "Kolkata", text: "I play every weekend and this box keeps me stocked with fresh gear. The grip socks alone are worth the subscription!", rating: 5 },
  { name: "Priya M.", city: "Bangalore", text: "Got a Mbappe replica jersey in my first box. My friends couldn't believe it. Already told everyone to subscribe.", rating: 5 },
  { name: "Rohit S.", city: "Goa", text: "The energy bars and electrolytes are game-changers for my training sessions. Plus the surprise element is addictive!", rating: 5 },
];

const FAQ = [
  { q: "What exactly do I get each month?", a: "A curated mystery box with football gear, apparel, nutrition, fan collectibles, and a surprise item. Contents vary each month to keep it exciting!" },
  { q: "Can I choose what's in my box?", a: "You select your size, position preference, and whether you're a player or fan. We curate the rest — that's the magic of the mystery!" },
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
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

export default function KickBoxIndia() {
  const [openFaq, setOpenFaq] = useState(null);
  const [email, setEmail] = useState("");
  const [selectedPlan, setSelectedPlan] = useState(1);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [heroCount, setHeroCount] = useState({ subs: 0, cities: 0, items: 0 });

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => {
    const targets = { subs: 2400, cities: 45, items: 15000 };
    const dur = 2000;
    const steps = 60;
    const interval = dur / steps;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      const p = Math.min(step / steps, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setHeroCount({
        subs: Math.round(targets.subs * ease),
        cities: Math.round(targets.cities * ease),
        items: Math.round(targets.items * ease),
      });
      if (step >= steps) clearInterval(timer);
    }, interval);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenu(false);
  };

  return (
    <div style={{ fontFamily: "'Barlow', 'Barlow Condensed', sans-serif", background: "#0a0a0a", color: "#fff", minHeight: "100vh", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Barlow:wght@400;500;600;700;800;900&family=Barlow+Condensed:wght@600;700;800;900&display=swap" rel="stylesheet" />

      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: #f97316; color: #000; }
        
        .kb-nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; transition: all 0.3s ease; }
        .kb-nav.scrolled { background: rgba(10,10,10,0.95); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,255,255,0.06); }
        
        .kb-btn {
          display: inline-flex; align-items: center; gap: 8px;
          padding: 14px 32px; border: none; border-radius: 4px;
          font-family: 'Barlow Condensed', sans-serif; font-weight: 700;
          font-size: 15px; letter-spacing: 1.5px; text-transform: uppercase;
          cursor: pointer; transition: all 0.3s ease; position: relative; overflow: hidden;
        }
        .kb-btn-primary { background: #f97316; color: #000; }
        .kb-btn-primary:hover { background: #fb923c; transform: translateY(-2px); box-shadow: 0 8px 30px rgba(249,115,22,0.3); }
        .kb-btn-outline { background: transparent; color: #fff; border: 2px solid rgba(255,255,255,0.2); }
        .kb-btn-outline:hover { border-color: #f97316; color: #f97316; }
        .kb-btn-green { background: #22c55e; color: #000; }
        .kb-btn-green:hover { background: #4ade80; transform: translateY(-2px); box-shadow: 0 8px 30px rgba(34,197,94,0.3); }

        .field-pattern {
          position: absolute; inset: 0;
          background: 
            repeating-linear-gradient(90deg, transparent, transparent 49px, rgba(34,197,94,0.04) 49px, rgba(34,197,94,0.04) 50px),
            repeating-linear-gradient(0deg, transparent, transparent 49px, rgba(34,197,94,0.04) 49px, rgba(34,197,94,0.04) 50px);
          pointer-events: none;
        }

        .hero-section {
          position: relative; min-height: 100vh; display: flex; align-items: center;
          overflow: hidden;
        }
        .hero-gradient {
          position: absolute; inset: 0;
          background: 
            radial-gradient(ellipse at 20% 50%, rgba(34,197,94,0.12) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(249,115,22,0.08) 0%, transparent 50%),
            linear-gradient(180deg, #0a0a0a 0%, #0d1a0f 50%, #0a0a0a 100%);
        }
        .hero-line {
          position: absolute; height: 100%; width: 1px;
          background: linear-gradient(180deg, transparent, rgba(34,197,94,0.15), transparent);
        }
        
        .diagonal-stripe {
          position: absolute; top: -50%; right: -10%; width: 500px; height: 200%;
          background: repeating-linear-gradient(
            -45deg, transparent, transparent 40px, rgba(249,115,22,0.03) 40px, rgba(249,115,22,0.03) 42px
          );
          pointer-events: none;
        }

        .stat-number {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900; font-size: 48px; line-height: 1;
          background: linear-gradient(135deg, #22c55e, #4ade80);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
        }

        .plan-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 8px; padding: 36px 28px;
          transition: all 0.4s ease; position: relative; overflow: hidden;
        }
        .plan-card:hover { transform: translateY(-8px); }
        .plan-card.popular {
          border-color: rgba(249,115,22,0.4);
          background: rgba(249,115,22,0.05);
        }
        .plan-card.popular::before {
          content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
          background: linear-gradient(90deg, #f97316, #fbbf24);
        }

        .item-card {
          background: rgba(255,255,255,0.02);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 8px; padding: 32px 24px;
          transition: all 0.4s ease; text-align: center;
        }
        .item-card:hover {
          border-color: rgba(34,197,94,0.3);
          background: rgba(34,197,94,0.04);
          transform: translateY(-4px);
        }

        .faq-item {
          border-bottom: 1px solid rgba(255,255,255,0.06);
          cursor: pointer; transition: all 0.3s ease;
        }
        .faq-item:hover { background: rgba(255,255,255,0.02); }

        .testimonial-card {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 8px; padding: 32px;
          position: relative;
        }
        .testimonial-card::before {
          content: '"'; position: absolute; top: 12px; left: 20px;
          font-size: 64px; font-family: Georgia, serif;
          color: rgba(34,197,94,0.15); line-height: 1;
        }

        .section-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700; font-size: 13px; letter-spacing: 3px;
          text-transform: uppercase; color: #22c55e;
          margin-bottom: 12px;
        }
        .section-title {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900; font-size: clamp(32px, 5vw, 52px);
          text-transform: uppercase; line-height: 1.05;
          letter-spacing: -0.5px;
        }

        .marquee-track {
          display: flex; gap: 60px; animation: marquee 20s linear infinite;
          white-space: nowrap;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-text {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 900; font-size: 72px; text-transform: uppercase;
          color: transparent;
          -webkit-text-stroke: 1px rgba(255,255,255,0.06);
          flex-shrink: 0;
        }

        .pulse-dot {
          width: 8px; height: 8px; border-radius: 50%; background: #22c55e;
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.5); }
        }

        .footer-link { color: rgba(255,255,255,0.5); text-decoration: none; transition: color 0.3s; font-size: 14px; }
        .footer-link:hover { color: #22c55e; }

        .mobile-menu {
          position: fixed; inset: 0; z-index: 99; background: rgba(10,10,10,0.98);
          backdrop-filter: blur(20px); display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 32px;
        }
        .mobile-menu a {
          font-family: 'Barlow Condensed', sans-serif;
          font-weight: 700; font-size: 28px; text-transform: uppercase;
          letter-spacing: 2px; color: #fff; text-decoration: none;
          transition: color 0.3s;
        }
        .mobile-menu a:hover { color: #f97316; }

        @media (max-width: 768px) {
          .stat-number { font-size: 36px; }
          .plan-card { padding: 28px 20px; }
          .section-title { font-size: 28px; }
        }
      `}</style>

      {/* ── NAVBAR ── */}
      <nav className={`kb-nav ${scrolled ? "scrolled" : ""}`}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => scrollTo("hero")}>
            <div style={{ width: 36, height: 36, borderRadius: 4, background: "linear-gradient(135deg, #22c55e, #16a34a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>⚽</div>
            <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 22, letterSpacing: 1, textTransform: "uppercase" }}>
              Kick<span style={{ color: "#f97316" }}>Box</span>
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 32 }} className="hide-mobile">
            {["What's Inside", "Plans", "Reviews", "FAQ"].map((t, i) => (
              <a key={i} onClick={() => scrollTo(["inside", "plans", "reviews", "faq"][i])}
                style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 600, fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,0.6)", textDecoration: "none", cursor: "pointer", transition: "color 0.3s" }}
                onMouseEnter={e => e.target.style.color = "#fff"}
                onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.6)"}
              >{t}</a>
            ))}
            <button className="kb-btn kb-btn-primary" onClick={() => scrollTo("plans")} style={{ padding: "10px 24px", fontSize: 13 }}>Subscribe</button>
          </div>

          <button onClick={() => setMobileMenu(!mobileMenu)}
            style={{ display: "none", background: "none", border: "none", color: "#fff", fontSize: 28, cursor: "pointer" }}
            className="show-mobile">☰</button>
        </div>
        <style>{`
          @media (max-width: 768px) {
            .hide-mobile { display: none !important; }
            .show-mobile { display: block !important; }
          }
        `}</style>
      </nav>

      {mobileMenu && (
        <div className="mobile-menu">
          <button onClick={() => setMobileMenu(false)} style={{ position: "absolute", top: 20, right: 24, background: "none", border: "none", color: "#fff", fontSize: 32, cursor: "pointer" }}>✕</button>
          {["What's Inside", "Plans", "Reviews", "FAQ"].map((t, i) => (
            <a key={i} onClick={() => scrollTo(["inside", "plans", "reviews", "faq"][i])}>{t}</a>
          ))}
          <button className="kb-btn kb-btn-primary" onClick={() => { scrollTo("plans"); setMobileMenu(false); }} style={{ marginTop: 16 }}>Subscribe Now</button>
        </div>
      )}

      {/* ── HERO ── */}
      <section className="hero-section" id="hero">
        <div className="hero-gradient" />
        <div className="field-pattern" />
        <div className="diagonal-stripe" />
        {[15, 30, 50, 70, 85].map((l, i) => (
          <div key={i} className="hero-line" style={{ left: `${l}%` }} />
        ))}

        <div style={{ position: "relative", zIndex: 2, maxWidth: 1200, margin: "0 auto", padding: "140px 24px 80px", width: "100%" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 48 }}>
            <div>
              <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.2)", borderRadius: 40, padding: "8px 18px", marginBottom: 28 }}>
                <div className="pulse-dot" />
                <span style={{ fontFamily: "'Barlow', sans-serif", fontWeight: 600, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "#4ade80" }}>
                  Now shipping across India
                </span>
              </div>

              <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: "clamp(48px, 8vw, 88px)", lineHeight: 0.95, textTransform: "uppercase", letterSpacing: -1, marginBottom: 24 }}>
                Your Monthly<br />
                <span style={{ background: "linear-gradient(135deg, #22c55e 0%, #4ade80 50%, #fbbf24 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Football
                </span>{" "}
                Fuel<br />
                <span style={{ color: "#f97316" }}>Delivered.</span>
              </h1>

              <p style={{ fontFamily: "'Barlow', sans-serif", fontSize: 18, lineHeight: 1.7, color: "rgba(255,255,255,0.55)", maxWidth: 540, marginBottom: 36 }}>
                Gear, nutrition, apparel, and surprise drops — curated for players and fans. 
                One mystery box. Every month. Pure football lifestyle.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 16, marginBottom: 56 }}>
                <button className="kb-btn kb-btn-primary" onClick={() => scrollTo("plans")}>
                  Choose Your Plan →
                </button>
                <button className="kb-btn kb-btn-outline" onClick={() => scrollTo("inside")}>
                  See What's Inside
                </button>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 48 }}>
                {[
                  { n: heroCount.subs.toLocaleString() + "+", l: "Subscribers" },
                  { n: heroCount.cities + "+", l: "Cities" },
                  { n: heroCount.items.toLocaleString() + "+", l: "Items Delivered" },
                ].map((s, i) => (
                  <div key={i}>
                    <div className="stat-number">{s.n}</div>
                    <div style={{ fontFamily: "'Barlow', sans-serif", fontSize: 13, letterSpacing: 1.5, textTransform: "uppercase", color: "rgba(255,255,255,0.4)", marginTop: 4 }}>{s.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div style={{ overflow: "hidden", padding: "20px 0", borderTop: "1px solid rgba(255,255,255,0.04)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
        <div className="marquee-track">
          {Array(2).fill(null).map((_, j) => (
            ["Grip Socks", "Jerseys", "Energy Bars", "Shin Guards", "Collectibles", "Training Cones", "Mystery Drops", "Footballs"].map((t, i) => (
              <span key={`${j}-${i}`} className="marquee-text">
                {t} <span style={{ WebkitTextStroke: "1px rgba(249,115,22,0.1)" }}>●</span>
              </span>
            ))
          ))}
        </div>
      </div>

      {/* ── WHAT'S INSIDE ── */}
      <section id="inside" style={{ position: "relative", padding: "100px 24px", overflow: "hidden" }}>
        <div className="field-pattern" />
        <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="section-label">What's Inside</div>
              <div className="section-title">Every Box Is A <span style={{ color: "#f97316" }}>Game Day</span> Experience</div>
              <p style={{ color: "rgba(255,255,255,0.45)", maxWidth: 560, margin: "16px auto 0", lineHeight: 1.7 }}>
                Each month we curate 5-6 items across these categories. You pick your size and preference — we handle the rest.
              </p>
            </div>
          </AnimSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 20 }}>
            {BOX_ITEMS.map((item, i) => (
              <AnimSection key={i} delay={i * 0.08}>
                <div className="item-card">
                  <div style={{ fontSize: 40, marginBottom: 16 }}>{item.icon}</div>
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 16, textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>{item.label}</div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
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
              { step: "01", title: "Pick Your Plan", desc: "Choose Starter, Pro, or Elite based on your budget and passion level.", icon: "📋" },
              { step: "02", title: "Tell Us Your Style", desc: "Select your size, position, and whether you're a player or fan. That's it.", icon: "⚙️" },
              { step: "03", title: "Unbox Every Month", desc: "Get a surprise box of football gear, apparel, nutrition, and collectibles.", icon: "📦" },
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

      {/* ── PLANS ── */}
      <section id="plans" style={{ position: "relative", padding: "100px 24px", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 0%, rgba(249,115,22,0.06) 0%, transparent 60%)" }} />
        <div style={{ maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="section-label">Pricing</div>
              <div className="section-title">Choose Your <span style={{ color: "#f97316" }}>Formation</span></div>
              <p style={{ color: "rgba(255,255,255,0.45)", maxWidth: 480, margin: "16px auto 0", lineHeight: 1.7 }}>
                No lock-in. Cancel anytime. Every plan includes the mystery surprise element.
              </p>
            </div>
          </AnimSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {PLANS.map((plan, i) => (
              <AnimSection key={i} delay={i * 0.1}>
                <div
                  className={`plan-card ${plan.popular ? "popular" : ""}`}
                  onClick={() => setSelectedPlan(i)}
                  style={{ cursor: "pointer", borderColor: selectedPlan === i ? (plan.popular ? "rgba(249,115,22,0.5)" : "rgba(34,197,94,0.3)") : undefined }}
                >
                  {plan.popular && (
                    <div style={{ position: "absolute", top: 16, right: 16, background: "#f97316", color: "#000", fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", padding: "4px 12px", borderRadius: 3 }}>
                      Most Popular
                    </div>
                  )}

                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 800, fontSize: 13, letterSpacing: 3, textTransform: "uppercase", color: plan.color, marginBottom: 8 }}>{plan.name}</div>
                  <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 4 }}>
                    <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 48, lineHeight: 1 }}>₹{plan.price}</span>
                    <span style={{ fontSize: 14, color: "rgba(255,255,255,0.4)" }}>/month</span>
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.4)", marginBottom: 28 }}>{plan.tag}</div>

                  <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32 }}>
                    {plan.features.map((f, fi) => (
                      <div key={fi} style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 14, color: "rgba(255,255,255,0.7)" }}>
                        <span style={{ color: plan.color, fontSize: 14 }}>✓</span> {f}
                      </div>
                    ))}
                  </div>

                  <button className={`kb-btn ${plan.popular ? "kb-btn-primary" : "kb-btn-outline"}`} style={{ width: "100%", justifyContent: "center" }}>
                    {plan.popular ? "Get Started →" : "Select Plan"}
                  </button>
                </div>
              </AnimSection>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="reviews" style={{ padding: "100px 24px", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimSection>
            <div style={{ textAlign: "center", marginBottom: 64 }}>
              <div className="section-label">Reviews</div>
              <div className="section-title">From Our <span style={{ color: "#22c55e" }}>Squad</span></div>
            </div>
          </AnimSection>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <AnimSection key={i} delay={i * 0.1}>
                <div className="testimonial-card">
                  <div style={{ display: "flex", gap: 2, marginBottom: 16 }}>
                    {Array(t.rating).fill("⭐").map((s, si) => (
                      <span key={si} style={{ fontSize: 14 }}>{s}</span>
                    ))}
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

      {/* ── FAQ ── */}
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
                  <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 17, textTransform: "uppercase", letterSpacing: 0.5 }}>{f.q}</div>
                  <div style={{ fontSize: 22, color: "#22c55e", transition: "transform 0.3s", transform: openFaq === i ? "rotate(45deg)" : "rotate(0)" }}>+</div>
                </div>
                <div style={{ maxHeight: openFaq === i ? 200 : 0, overflow: "hidden", transition: "max-height 0.4s ease" }}>
                  <p style={{ fontSize: 14, lineHeight: 1.7, color: "rgba(255,255,255,0.5)", paddingTop: 12 }}>{f.a}</p>
                </div>
              </div>
            </AnimSection>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ position: "relative", padding: "100px 24px", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(34,197,94,0.08), rgba(249,115,22,0.06))" }} />
        <div className="field-pattern" />
        <div style={{ maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 2 }}>
          <AnimSection>
            <div className="section-label">Ready?</div>
            <div className="section-title" style={{ marginBottom: 20 }}>
              Join The <span style={{ color: "#22c55e" }}>Starting XI</span>
            </div>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, marginBottom: 36, maxWidth: 500, margin: "0 auto 36px" }}>
              Enter your email and be the first to know when the next drop goes live. Early subscribers get exclusive pricing.
            </p>

            <div style={{ display: "flex", gap: 12, maxWidth: 480, margin: "0 auto", flexWrap: "wrap", justifyContent: "center" }}>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email"
                style={{
                  flex: 1, minWidth: 240, padding: "14px 20px",
                  background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: 4, color: "#fff", fontSize: 15,
                  fontFamily: "'Barlow', sans-serif", outline: "none",
                }}
                onFocus={e => e.target.style.borderColor = "#22c55e"}
                onBlur={e => e.target.style.borderColor = "rgba(255,255,255,0.1)"}
              />
              <button className="kb-btn kb-btn-green">Join Waitlist</button>
            </div>
            <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginTop: 16 }}>No spam. Unsubscribe anytime. We respect the game and your inbox.</p>
          </AnimSection>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ borderTop: "1px solid rgba(255,255,255,0.06)", padding: "48px 24px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: 32, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                <div style={{ width: 32, height: 32, borderRadius: 4, background: "linear-gradient(135deg, #22c55e, #16a34a)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>⚽</div>
                <span style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, fontSize: 20, letterSpacing: 1, textTransform: "uppercase" }}>
                  Kick<span style={{ color: "#f97316" }}>Box</span>
                </span>
              </div>
              <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", maxWidth: 280, lineHeight: 1.6 }}>
                India's first monthly surprise box for football players and fans. Fuel your passion, every month.
              </p>
            </div>

            <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
              <div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 16 }}>Company</div>
                {["About", "Careers", "Press", "Contact"].map(l => (
                  <div key={l} style={{ marginBottom: 10 }}><a href="#" className="footer-link">{l}</a></div>
                ))}
              </div>
              <div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 16 }}>Support</div>
                {["Shipping", "Returns", "Size Guide", "FAQ"].map(l => (
                  <div key={l} style={{ marginBottom: 10 }}><a href="#" className="footer-link">{l}</a></div>
                ))}
              </div>
              <div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 700, fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: "rgba(255,255,255,0.3)", marginBottom: 16 }}>Social</div>
                {["Instagram", "YouTube", "Twitter / X", "Discord"].map(l => (
                  <div key={l} style={{ marginBottom: 10 }}><a href="#" className="footer-link">{l}</a></div>
                ))}
              </div>
            </div>
          </div>

          <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 24, display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 12 }}>
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.25)" }}>© 2026 KickBox India. All rights reserved.</span>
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
