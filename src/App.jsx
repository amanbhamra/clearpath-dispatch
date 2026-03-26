import { useState } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;900&family=Barlow:wght@400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --black: #0a0a0a;
    --white: #f5f5f0;
    --gold: #e8a020;
    --gold-dark: #c4861a;
    --gray: #1a1a1a;
    --gray-mid: #2e2e2e;
    --text-muted: #888;
  }

  body { background: var(--black); color: var(--white); font-family: 'Barlow', sans-serif; overflow-x: hidden; }

  nav {
    position: fixed; top: 0; left: 0; right: 0; z-index: 100;
    display: flex; align-items: center; justify-content: space-between;
    padding: 20px 48px;
    background: rgba(10,10,10,0.85);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(232,160,32,0.15);
  }

  .nav-logo { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 1.6rem; letter-spacing: 0.04em; color: var(--white); text-transform: uppercase; }
  .nav-logo span { color: var(--gold); }
  .nav-right { display: flex; align-items: center; gap: 12px; }

  .nav-talk { background: transparent; color: var(--white); font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 0.95rem; letter-spacing: 0.08em; text-transform: uppercase; padding: 10px 24px; border: 1px solid rgba(255,255,255,0.2); cursor: pointer; transition: border-color 0.2s, color 0.2s; }
  .nav-talk:hover { border-color: var(--gold); color: var(--gold); }

  .nav-cta { background: var(--gold); color: var(--black); font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 0.95rem; letter-spacing: 0.08em; text-transform: uppercase; padding: 10px 24px; border: none; cursor: pointer; transition: background 0.2s; }
  .nav-cta:hover { background: var(--gold-dark); }

  .hero { min-height: 100vh; display: flex; flex-direction: column; justify-content: center; padding: 120px 48px 80px; position: relative; overflow: hidden; background: #0a0a0a; }
  .hero-bg { position: absolute; inset: 0; pointer-events: none; }
  .hero-content { position: relative; z-index: 1; }

  .hero-tag { display: inline-block; font-family: 'Barlow Condensed', sans-serif; font-size: 0.8rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); border: 1px solid rgba(232,160,32,0.4); padding: 6px 14px; margin-bottom: 28px; width: fit-content; }

  .hero h1 { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: clamp(3.5rem, 9vw, 8rem); line-height: 0.95; text-transform: uppercase; letter-spacing: -0.01em; max-width: 900px; margin-bottom: 28px; }
  .hero h1 em { font-style: normal; color: var(--gold); display: block; }

  .hero-sub { font-size: 1.15rem; color: var(--text-muted); max-width: 480px; line-height: 1.6; margin-bottom: 48px; }
  .hero-actions { display: flex; gap: 16px; flex-wrap: wrap; align-items: center; }

  .btn-primary { background: var(--gold); color: var(--black); font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 1rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 16px 36px; border: none; cursor: pointer; transition: background 0.2s, transform 0.15s; }
  .btn-primary:hover { background: var(--gold-dark); transform: translateY(-2px); }

  .btn-ghost { background: transparent; color: var(--white); font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 1rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 16px 36px; border: 1px solid rgba(255,255,255,0.25); cursor: pointer; transition: border-color 0.2s, color 0.2s; }
  .btn-ghost:hover { border-color: var(--gold); color: var(--gold); }

  .offer-banner { background: var(--gold); color: var(--black); padding: 28px 48px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap; }
  .offer-text { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: clamp(1.6rem, 4vw, 2.8rem); text-transform: uppercase; letter-spacing: 0.02em; line-height: 1; }
  .offer-sub { font-size: 0.95rem; font-weight: 600; margin-top: 6px; opacity: 0.75; letter-spacing: 0.04em; text-transform: uppercase; }
  .offer-btn { background: var(--black); color: var(--gold); font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 1rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 14px 32px; border: none; cursor: pointer; white-space: nowrap; transition: opacity 0.2s; flex-shrink: 0; }
  .offer-btn:hover { opacity: 0.85; }

  .stats { display: grid; grid-template-columns: repeat(3, 1fr); border-top: 1px solid rgba(255,255,255,0.08); border-bottom: 1px solid rgba(255,255,255,0.08); }
  .stat { padding: 48px; border-right: 1px solid rgba(255,255,255,0.08); }
  .stat:last-child { border-right: none; }
  .stat-num { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 3.5rem; color: var(--gold); line-height: 1; }
  .stat-label { font-size: 0.85rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.1em; margin-top: 8px; }

  .section { padding: 100px 48px; }
  .section-dark { background: var(--gray); }

  .section-tag { font-family: 'Barlow Condensed', sans-serif; font-size: 0.75rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); margin-bottom: 16px; }
  .section-title { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: clamp(2rem, 5vw, 4rem); text-transform: uppercase; line-height: 1; margin-bottom: 60px; max-width: 600px; }

  .features { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 2px; }
  .feature { background: var(--gray); padding: 40px 36px; border-left: 3px solid transparent; transition: border-color 0.2s, background 0.2s; }
  .feature:hover { border-color: var(--gold); background: var(--gray-mid); }
  .feature-icon { font-size: 2rem; margin-bottom: 20px; }
  .feature-title { font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 1.3rem; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 12px; }
  .feature-desc { font-size: 0.9rem; color: var(--text-muted); line-height: 1.7; }

  /* MID BANNER */
  .mid-banner { background: var(--gray); padding: 80px 48px; display: flex; align-items: center; gap: 80px; overflow: hidden; position: relative; }
  .mid-banner-text { flex: 1; position: relative; z-index: 1; }
  .mid-banner-title { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: clamp(2rem, 4vw, 3.5rem); text-transform: uppercase; line-height: 1; margin-bottom: 16px; }
  .mid-banner-title span { color: var(--gold); }
  .mid-banner-sub { font-size: 1rem; color: var(--text-muted); line-height: 1.7; max-width: 420px; }
  .mid-banner-visual { flex: 1; position: relative; z-index: 1; }

  /* HOW IT WORKS */
  .steps { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 2px; }
  .step { background: var(--black); padding: 48px 36px; border-top: 3px solid transparent; transition: border-color 0.2s; }
  .step:hover { border-color: var(--gold); }
  .step-number { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 4rem; color: rgba(232,160,32,0.15); line-height: 1; margin-bottom: 16px; }
  .step-title { font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 1.2rem; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 12px; }
  .step-desc { font-size: 0.9rem; color: var(--text-muted); line-height: 1.7; }

  /* FAQ */
  .faq-list { max-width: 800px; }
  .faq-item { border-bottom: 1px solid rgba(255,255,255,0.08); }
  .faq-question { width: 100%; background: none; border: none; color: var(--white); font-family: 'Barlow', sans-serif; font-size: 1rem; font-weight: 600; text-align: left; padding: 24px 0; cursor: pointer; display: flex; justify-content: space-between; align-items: center; gap: 16px; transition: color 0.2s; }
  .faq-question:hover { color: var(--gold); }
  .faq-icon { font-size: 1.4rem; color: var(--gold); flex-shrink: 0; transition: transform 0.25s; font-family: 'Barlow Condensed', sans-serif; }
  .faq-icon.open { transform: rotate(45deg); }
  .faq-answer { font-size: 0.95rem; color: var(--text-muted); line-height: 1.8; max-height: 0; overflow: hidden; transition: max-height 0.35s ease, padding-bottom 0.35s ease; }
  .faq-answer.open { max-height: 200px; padding-bottom: 24px; }

  /* APPLY */
  .apply-section { background: var(--gray); padding: 100px 48px; }
  .apply-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; max-width: 1100px; }
  .apply-pitch { font-size: 1rem; color: var(--text-muted); line-height: 1.8; margin-bottom: 40px; }
  .apply-perks { display: flex; flex-direction: column; gap: 16px; }
  .apply-perk { display: flex; align-items: flex-start; gap: 14px; }
  .perk-icon { color: var(--gold); font-size: 1.1rem; margin-top: 2px; flex-shrink: 0; }
  .perk-text { font-size: 0.95rem; color: var(--text-muted); line-height: 1.6; }
  .perk-text strong { color: var(--white); display: block; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 0.06em; margin-bottom: 2px; }

  .form-title { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 2rem; text-transform: uppercase; letter-spacing: 0.04em; margin-bottom: 8px; }
  .form-sub { font-size: 0.9rem; color: var(--text-muted); margin-bottom: 36px; }
  .form-group { margin-bottom: 16px; }
  .form-group label { display: block; font-size: 0.75rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--text-muted); margin-bottom: 8px; }
  .form-group input, .form-group textarea, .form-group select { width: 100%; background: var(--black); border: 1px solid rgba(255,255,255,0.1); color: var(--white); font-family: 'Barlow', sans-serif; font-size: 0.95rem; padding: 12px 16px; outline: none; transition: border-color 0.2s; appearance: none; }
  .form-group input:focus, .form-group textarea:focus, .form-group select:focus { border-color: var(--gold); }
  .form-group textarea { resize: vertical; min-height: 90px; }
  .form-submit { width: 100%; background: var(--gold); color: var(--black); font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 1rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 16px; border: none; cursor: pointer; margin-top: 8px; transition: background 0.2s; }
  .form-submit:hover { background: var(--gold-dark); }
  .success-msg { background: rgba(232,160,32,0.1); border: 1px solid var(--gold); color: var(--gold); padding: 16px; font-size: 0.9rem; margin-top: 16px; text-align: center; letter-spacing: 0.05em; }

  footer { padding: 40px 48px; border-top: 1px solid rgba(255,255,255,0.08); display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; }
  .footer-logo { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 1.2rem; text-transform: uppercase; letter-spacing: 0.06em; }
  .footer-logo span { color: var(--gold); }
  .footer-links { display: flex; gap: 24px; }
  .footer-links a { font-size: 0.85rem; color: var(--text-muted); text-decoration: none; transition: color 0.2s; }
  .footer-links a:hover { color: var(--gold); }
  .footer-copy { font-size: 0.8rem; color: var(--text-muted); }

  @media (max-width: 768px) {
    nav { padding: 16px 24px; }
    .hero { padding: 100px 24px 60px; }
    .offer-banner { padding: 24px; }
    .stats { grid-template-columns: 1fr; }
    .stat { border-right: none; border-bottom: 1px solid rgba(255,255,255,0.08); padding: 32px 24px; }
    .section { padding: 64px 24px; }
    .mid-banner { flex-direction: column; padding: 48px 24px; gap: 40px; }
    .apply-section { padding: 64px 24px; }
    .apply-inner { grid-template-columns: 1fr; gap: 48px; }
    footer { padding: 32px 24px; flex-direction: column; align-items: flex-start; }
  }
`;

function HeroSVG() {
  return (
    <svg viewBox="0 0 1200 700" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" style={{width:"100%",height:"100%"}}>
      <defs>
        <linearGradient id="sky1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0a0f1e"/>
          <stop offset="100%" stopColor="#1a1a1a"/>
        </linearGradient>
        <linearGradient id="road1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1a1a"/>
          <stop offset="100%" stopColor="#0a0a0a"/>
        </linearGradient>
        <radialGradient id="goldglow" cx="75%" cy="55%" r="35%">
          <stop offset="0%" stopColor="#e8a020" stopOpacity="0.1"/>
          <stop offset="100%" stopColor="#e8a020" stopOpacity="0"/>
        </radialGradient>
      </defs>
      <rect width="1200" height="700" fill="url(#sky1)"/>
      <rect width="1200" height="700" fill="url(#goldglow)"/>
      {/* Stars */}
      {[[600,40],[700,80],[750,30],[820,60],[900,25],[950,70],[1050,40],[1100,85],[1150,30],[650,100],[800,110],[1000,95],[1120,115]].map(([x,y],i) => (
        <circle key={i} cx={x} cy={y} r="1.5" fill="white" opacity="0.5"/>
      ))}
      {/* Road */}
      <rect y="480" width="1200" height="220" fill="url(#road1)"/>
      <rect y="478" width="1200" height="2" fill="#222"/>
      {/* Lane dashes */}
      {[0,100,200,300,400,500,600,700,800,900,1000,1100].map((x,i) => (
        <rect key={i} x={x} y="545" width="70" height="4" fill="#e8a020" opacity="0.3"/>
      ))}
      {/* Horizon glow */}
      <ellipse cx="900" cy="480" rx="400" ry="40" fill="#e8a020" opacity="0.05"/>
      {/* Distant mountains */}
      <polygon points="500,480 620,380 740,480" fill="#111"/>
      <polygon points="650,480 800,350 950,480" fill="#0f0f0f"/>
      <polygon points="800,480 920,400 1040,480" fill="#111"/>
      {/* TRUCK - side view */}
      <g transform="translate(550, 340)">
        {/* Trailer */}
        <rect x="70" y="25" width="570" height="130" rx="3" fill="#1e1e1e" stroke="#2a2a2a" strokeWidth="2"/>
        <rect x="76" y="30" width="558" height="120" rx="2" fill="#191919"/>
        {/* Clearpath branding on trailer */}
        <text x="220" y="105" fontFamily="sans-serif" fontWeight="900" fontSize="32" fill="#e8a020" opacity="0.75" letterSpacing="5">CLEARPATH</text>
        <text x="235" y="125" fontFamily="sans-serif" fontSize="13" fill="#555" letterSpacing="7">DISPATCH</text>
        {/* Gold stripe */}
        <rect x="70" y="25" width="570" height="5" rx="1" fill="#e8a020" opacity="0.7"/>
        {/* Trailer door line */}
        <line x1="350" y1="30" x2="350" y2="155" stroke="#2a2a2a" strokeWidth="2"/>
        <rect x="630" y="40" width="4" height="100" rx="1" fill="#333"/>
        {/* CAB */}
        <rect x="0" y="18" width="80" height="137" rx="5" fill="#1a1a1a" stroke="#222" strokeWidth="1.5"/>
        <rect x="5" y="24" width="70" height="75" rx="3" fill="#0f1f2f" stroke="#1a2a3a" strokeWidth="1.5"/>
        <line x1="40" y1="24" x2="40" y2="99" stroke="#1a2a3a" strokeWidth="1.5"/>
        {/* Headlights */}
        <rect x="2" y="108" width="16" height="10" rx="2" fill="#fffde0"/>
        <ellipse cx="10" cy="113" rx="9" ry="6" fill="#fffde0" opacity="0.25"/>
        {/* Exhaust stacks */}
        <rect x="60" y="-20" width="8" height="44" rx="3" fill="#2a2a2a"/>
        <rect x="70" y="-14" width="8" height="38" rx="3" fill="#2a2a2a"/>
        <ellipse cx="64" cy="-24" rx="7" ry="12" fill="#161616" opacity="0.6"/>
        <ellipse cx="74" cy="-18" rx="6" ry="10" fill="#161616" opacity="0.5"/>
        {/* Wheels */}
        <circle cx="30" cy="162" r="24" fill="#0d0d0d" stroke="#2a2a2a" strokeWidth="3"/>
        <circle cx="30" cy="162" r="12" fill="#141414" stroke="#333" strokeWidth="2"/>
        <circle cx="600" cy="162" r="24" fill="#0d0d0d" stroke="#2a2a2a" strokeWidth="3"/>
        <circle cx="600" cy="162" r="12" fill="#141414" stroke="#333" strokeWidth="2"/>
        <circle cx="636" cy="162" r="24" fill="#0d0d0d" stroke="#2a2a2a" strokeWidth="3"/>
        <circle cx="636" cy="162" r="12" fill="#141414" stroke="#333" strokeWidth="2"/>
        {/* Fifth wheel */}
        <rect x="55" y="148" width="20" height="8" rx="2" fill="#222"/>
      </g>
      {/* Speed lines on left */}
      {[420,435,450,465,480].map((y,i) => (
        <line key={i} x1="0" y1={y} x2={30+i*8} y2={y} stroke="#e8a020" strokeWidth="1.2" opacity="0.2"/>
      ))}
      {/* Dark overlay on left for text readability */}
      <rect width="550" height="700" fill="url(#sky1)" opacity="0.6"/>
    </svg>
  );
}

function MidBannerSVG() {
  return (
    <svg viewBox="0 0 500 200" xmlns="http://www.w3.org/2000/svg" style={{width:"100%",borderRadius:"4px"}}>
      <defs>
        <linearGradient id="mbg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#111"/>
          <stop offset="100%" stopColor="#0f0f0f"/>
        </linearGradient>
      </defs>
      <rect width="500" height="200" fill="url(#mbg)" rx="4"/>
      <rect y="148" width="500" height="52" fill="#0a0a0a"/>
      {[0,65,130,195,260,325,390,455].map((x,i) => <rect key={i} x={x} y="166" width="48" height="3" fill="#e8a020" opacity="0.2"/>)}
      <g transform="translate(15,68)">
        <rect x="52" y="12" width="318" height="68" rx="2" fill="#1e1e1e" stroke="#2a2a2a" strokeWidth="1.5"/>
        <rect x="57" y="16" width="308" height="60" rx="1" fill="#191919"/>
        <text x="120" y="52" fontFamily="sans-serif" fontWeight="900" fontSize="17" fill="#e8a020" opacity="0.8" letterSpacing="3">CLEARPATH</text>
        <rect x="52" y="12" width="318" height="3.5" rx="1" fill="#e8a020" opacity="0.7"/>
        <rect x="0" y="6" width="60" height="74" rx="4" fill="#1a1a1a"/>
        <rect x="4" y="11" width="52" height="40" rx="2" fill="#0f1f2f" stroke="#1a2a3a" strokeWidth="1"/>
        <rect x="2" y="60" width="11" height="7" rx="1" fill="#fffde0"/>
        <rect x="54" y="-8" width="6" height="22" rx="2" fill="#2a2a2a"/>
        <rect x="62" y="-5" width="6" height="18" rx="2" fill="#2a2a2a"/>
        <circle cx="20" cy="88" r="14" fill="#0a0a0a" stroke="#2a2a2a" strokeWidth="2.5"/>
        <circle cx="20" cy="88" r="6" fill="#141414" stroke="#333" strokeWidth="1.5"/>
        <circle cx="338" cy="88" r="14" fill="#0a0a0a" stroke="#2a2a2a" strokeWidth="2.5"/>
        <circle cx="338" cy="88" r="6" fill="#141414" stroke="#333" strokeWidth="1.5"/>
        <circle cx="364" cy="88" r="14" fill="#0a0a0a" stroke="#2a2a2a" strokeWidth="2.5"/>
        <circle cx="364" cy="88" r="6" fill="#141414" stroke="#333" strokeWidth="1.5"/>
      </g>
      {[80,92,104,116,128].map((y,i) => (
        <line key={i} x1="460" y1={y} x2={492-i*4} y2={y} stroke="#e8a020" strokeWidth="1" opacity="0.25"/>
      ))}
    </svg>
  );
}

const faqs = [
  { q: "Do I need to sign a long-term contract?", a: "No contracts, ever. We earn your business every week. Start with our 14-day free trial and continue only if you're satisfied with the results." },
  { q: "How does the 14-day free trial work?", a: "Sign up, complete a quick onboarding call, and we start dispatching for you immediately. No credit card required. At the end of 14 days, if you want to continue, we set up a simple service agreement." },
  { q: "What do I need to get started?", a: "You need an active MC authority, valid CDL, and proof of insurance. We'll walk you through everything on your onboarding call." },
  { q: "What freight types do you specialize in?", a: "We are dry van specialists. We know the lanes, the brokers, and how to get top dollar for your miles — no flatbed, no reefer, just dry van done right." },
  { q: "How do you get paid?", a: "We charge a percentage of your gross load rate, billed weekly. You only pay when you're moving freight — no hidden fees, no monthly minimums during your trial." },
  { q: "Will you handle broker communication and paperwork?", a: "Yes — rate confirmations, check calls, BOLs, and all broker communication are handled by us. You drive, we handle the rest." },
];

function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="section">
      <div className="section-tag">Got Questions</div>
      <div className="section-title">Frequently Asked</div>
      <div className="faq-list">
        {faqs.map((faq, i) => (
          <div className="faq-item" key={i}>
            <button className="faq-question" onClick={() => setOpen(open === i ? null : i)}>
              {faq.q}
              <span className={`faq-icon${open === i ? " open" : ""}`}>+</span>
            </button>
            <div className={`faq-answer${open === i ? " open" : ""}`}>{faq.a}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ApplyForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("submitting");
    const data = new FormData(e.target);
    try {
      const res = await fetch("https://formspree.io/f/xwvwkrkb", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      });
      if (res.ok) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="apply-section" id="apply">
      <div className="apply-inner">
        <div className="apply-left">
          <div className="section-tag">Work With Us</div>
          <div className="section-title" style={{marginBottom:"24px"}}>Ready To Run With Clearpath?</div>
          <p className="apply-pitch">We're looking for serious dry van owner-operators who want a dispatcher that actually fights for their rate. Fill out the form and we'll reach out within 24 hours.</p>
          <div className="apply-perks">
            <div className="apply-perk"><span className="perk-icon">✓</span><div className="perk-text"><strong>14 Days Free</strong>No credit card, no contract. Just results.</div></div>
            <div className="apply-perk"><span className="perk-icon">✓</span><div className="perk-text"><strong>$7,500+ Weekly Gross</strong>We consistently hit this for our drivers.</div></div>
            <div className="apply-perk"><span className="perk-icon">✓</span><div className="perk-text"><strong>Dry Van Only</strong>We specialize so you don't have to generalize.</div></div>
            <div className="apply-perk"><span className="perk-icon">✓</span><div className="perk-text"><strong>24/7 Support</strong>We're available whenever the road needs us to be.</div></div>
          </div>
        </div>
        <div>
          <div className="form-title">Apply Now</div>
          <div className="form-sub">Tell us about your operation and we'll be in touch within 24 hours.</div>
          <form onSubmit={handleSubmit} method="POST">
            <div className="form-group"><label>Full Name</label><input type="text" name="name" placeholder="John Smith" required /></div>
            <div className="form-group"><label>Email</label><input type="email" name="email" placeholder="john@email.com" required /></div>
            <div className="form-group"><label>Phone Number</label><input type="tel" name="phone" placeholder="(555) 000-0000" required /></div>
            <div className="form-group"><label>MC Number</label><input type="text" name="mc_number" placeholder="MC-000000" required /></div>
            <div className="form-group">
              <label>CDL Class</label>
              <select name="cdl_class" required>
                <option value="">Select CDL Class</option>
                <option>Class A</option><option>Class B</option><option>Class C</option>
              </select>
            </div>
            <div className="form-group">
              <label>Years of Experience</label>
              <select name="experience" required>
                <option value="">Select Experience</option>
                <option>Less than 1 year</option><option>1–3 years</option><option>3–5 years</option><option>5+ years</option>
              </select>
            </div>
            <div className="form-group"><label>Equipment / Trailer Type</label><input type="text" name="equipment" placeholder="e.g. 53ft Dry Van" /></div>
            <div className="form-group"><label>Preferred Lanes or Notes</label><textarea name="message" placeholder="e.g. I run Southeast to Midwest, prefer no-touch freight..." /></div>
            <button className="form-submit" type="submit" disabled={status === "submitting"}>
              {status === "submitting" ? "Sending..." : "Submit Application"}
            </button>
            {status === "success" && <div className="success-msg">✓ Application received — we'll be in touch within 24 hours.</div>}
            {status === "error" && <div className="success-msg" style={{borderColor:"#e84040",color:"#e84040"}}>Something went wrong — please try again or email us directly.</div>}
          </form>
        </div>
      </div>
    </div>
  );
}

export default function ClearpathDispatch() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      <style>{style}</style>

      <nav>
        <div className="nav-logo">Clearpath<span>.</span></div>
        <div className="nav-right">
          <button className="nav-talk" onClick={() => scrollTo("apply")}>Talk To Us</button>
          <button className="nav-cta" onClick={() => scrollTo("apply")}>Start Free Trial</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-bg"><HeroSVG /></div>
        <div className="hero-content">
          <div className="hero-tag">Dry Van Dispatch Services</div>
          <h1>Your Load.<br /><em>Our Problem.</em></h1>
          <p className="hero-sub">Clearpath Dispatch handles your freight, negotiations, and paperwork — so you can keep the wheels turning and the money coming in.</p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo("offer")}>Claim Free Trial</button>
            <button className="btn-ghost" onClick={() => scrollTo("apply")}>Apply Now</button>
          </div>
        </div>
      </section>

      <div className="offer-banner" id="offer">
        <div>
          <div className="offer-text">14-Day Dispatch — Free. No BS.</div>
          <div className="offer-sub">No contracts. No credit card. Just results.</div>
        </div>
        <button className="offer-btn" onClick={() => scrollTo("apply")}>Get Started Now →</button>
      </div>

      <div className="stats">
        <div className="stat"><div className="stat-num">Dry Van</div><div className="stat-label">Specialists — That's All We Do</div></div>
        <div className="stat"><div className="stat-num">$7,500+</div><div className="stat-label">Weekly Gross for Our Drivers</div></div>
        <div className="stat"><div className="stat-num">24/7</div><div className="stat-label">Dispatch Support, Always On</div></div>
      </div>

      <section className="section">
        <div className="section-tag">Why Clearpath</div>
        <div className="section-title">We Work So You Don't Stop</div>
        <div className="features">
          <div className="feature"><div className="feature-icon">🚛</div><div className="feature-title">Load Finding</div><div className="feature-desc">We find the best loads on every major load board so you never deadhead. More miles, more money.</div></div>
          <div className="feature"><div className="feature-icon">💰</div><div className="feature-title">Rate Negotiation</div><div className="feature-desc">Our dispatchers fight for top dollar on every load. We know the market — and we use it to your advantage.</div></div>
          <div className="feature"><div className="feature-icon">📋</div><div className="feature-title">Paperwork Handled</div><div className="feature-desc">Rate confirmations, BOLs, check calls — we handle all the back-office work so you stay focused on driving.</div></div>
          <div className="feature"><div className="feature-icon">📞</div><div className="feature-title">24/7 Support</div><div className="feature-desc">Breakdown at 2am? Broker giving you trouble? We're always on the line, always in your corner.</div></div>
        </div>
      </section>

      <div className="mid-banner">
        <div className="mid-banner-text">
          <div className="mid-banner-title">Serious About Your <span>Miles?</span><br/>So Are We.</div>
          <div className="mid-banner-sub">We don't just find loads — we build routes that maximize your earnings week after week. No guesswork, just results.</div>
        </div>
        <div className="mid-banner-visual"><MidBannerSVG /></div>
      </div>

      <section className="section section-dark" id="how-it-works">
        <div className="section-tag">Simple Process</div>
        <div className="section-title">How It Works</div>
        <div className="steps">
          <div className="step"><div className="step-number">01</div><div className="step-title">Apply Online</div><div className="step-desc">Fill out our quick application. Tell us about your truck, CDL class, and the lanes you prefer to run.</div></div>
          <div className="step"><div className="step-number">02</div><div className="step-title">Onboarding Call</div><div className="step-desc">We hop on a quick call to get your MC info, insurance, and preferences locked in. Usually under 20 minutes.</div></div>
          <div className="step"><div className="step-number">03</div><div className="step-title">We Start Dispatching</div><div className="step-desc">Within 24 hours we're finding loads, negotiating rates, and handling all broker communication on your behalf.</div></div>
          <div className="step"><div className="step-number">04</div><div className="step-title">You Get Paid</div><div className="step-desc">Drive, deliver, repeat. We handle the paperwork and follow up on invoices so your cash flow stays consistent.</div></div>
        </div>
      </section>

      <FAQ />
      <ApplyForm />

      <footer>
        <div className="footer-logo">Clearpath<span>.</span> Dispatch</div>
        <div className="footer-links">
          <a href="#apply" onClick={e => { e.preventDefault(); document.getElementById('apply')?.scrollIntoView({behavior:'smooth'}); }}>Apply Now</a>
          <a href="#how-it-works" onClick={e => { e.preventDefault(); document.getElementById('how-it-works')?.scrollIntoView({behavior:'smooth'}); }}>How It Works</a>
        </div>
        <div className="footer-copy">© 2026 Clearpath Dispatch. All rights reserved.</div>
      </footer>
    </>
  );
}
