"use client";
import { useEffect, useRef, useState } from "react";
import { siteConfig } from "../config/site";

const biz = siteConfig.business;

const reduce = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- brand mark ---------- */
function Mark() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="currentColor" opacity="0" />
      <path d="M16 5c1 3.4 4.2 4.6 4.2 8.6a4.2 4.2 0 0 1-8.4 0c0-2.1 1-3.3 2.1-4.2 0 2.1 1 2.2 1 3.2a1.5 1.5 0 0 0 2.1-1.1c0-2.1-2.1-3.1-1-9.5Z" fill="#39FF88" />
      <rect x="8.5" y="24" width="15" height="2.6" rx="1.3" fill="#7DFFA6" />
    </svg>
  );
}
function Check() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
function Plus() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true">
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

/* ---------- data ---------- */
const STEPS = [
  { n: 1, img: "/step-book.jpg", h: "Book a free session", p: "Pick a time. We WhatsApp you back, not a sales script." },
  { n: 2, img: "/step-coach.jpg", h: "A coach shows you around", p: "Where things are, how they work, what to start with. No question is too basic." },
  { n: 3, img: "/step-quiet.jpg", h: "Come back when it suits you", p: "Month to month. Cancel anytime. No guilt, no exit fee." },
];
const PLACE = [
  { h: "Quiet hours, on purpose", p: "If crowds are the thing that scares you, we keep mornings and mid-afternoons calm." },
  { h: "Plain-language cards on every machine", p: "What it does, how to set it, in normal words. Read it, try it, ask if you want." },
  { h: "Room to breathe", p: "Well lit, clean, and never packed to the walls." },
];
const FAQS = [
  { q: "I've never lifted anything. Am I too out of shape to start?", a: "There's no fitness test at the door. Day one is a walkthrough, not a workout you can fail." },
  { q: "Will everyone be watching me?", a: "It's a small, friendly floor. Most people are deep in their own headphones. Nobody is keeping score on you." },
  { q: "What if I don't know how to use anything?", a: "That is exactly what your first session is for. A coach shows you every machine you care about, one at a time." },
  { q: "Am I locked into a contract?", a: "Never. Month to month, cancel anytime, no exit fee." },
  { q: "What does it cost?", a: "Fourteen hundred and ninety-nine rupees a month, and your first session costs nothing." },
];
const QUOTES = [
  { p: "I almost turned around in the parking lot. Now it's the calmest hour of my day.", who: "Priya, member 8 months" },
  { p: "Nobody laughed. Somebody actually showed me. That was all I needed.", who: "Marcus, member 1 year" },
  { p: "I signed up somewhere fancy first and never went. Here I just go.", who: "Dana, member 5 months" },
];

/* ---------- reveal-on-scroll ---------- */
function useReveal() {
  useEffect(() => {
    const els = [...document.querySelectorAll(".reveal")];
    if (reduce()) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver(
      (ents) => ents.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/* ---------- nav shrink ---------- */
function Nav() {
  const ref = useRef(null);
  useEffect(() => {
    const on = () => ref.current && ref.current.classList.toggle("scrolled", window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav className="nav" ref={ref}>
      <a className="brand" href="#top"><Mark /> IRON FORGE</a>
      <div className="nav-links">
        <a className="lnk" href="#how">How it works</a>
        <a className="lnk" href="#place">The place</a>
        <a className="lnk" href="#member">Membership</a>
        <a className="lnk" href="#faq">FAQ</a>
        <a className="btn btn-primary" href="#book" data-demo>Free first session</a>
      </div>
    </nav>
  );
}

/* ---------- signature heat-line ---------- */
function HeatLine() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (reduce()) { el.style.setProperty("--heat", "100%"); return; }
    let raf = null;
    const upd = () => {
      raf = null;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const f = h > 0 ? Math.min(1, window.scrollY / h) : 0;
      el.style.setProperty("--heat", (f * 100).toFixed(1) + "%");
    };
    const on = () => { if (raf === null) raf = requestAnimationFrame(upd); };
    upd(); window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  return <div className="heatline" aria-hidden="true"><i ref={ref} /></div>;
}

/* ---------- count-up stat ---------- */
function Stat({ target, label, prefix = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const fmt = (v) => prefix + Math.round(v).toLocaleString("en-IN");
    if (target === 0 || reduce()) { el.textContent = fmt(target); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      const dur = 1500, t0 = performance.now();
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = fmt(target * eased);
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }, { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, prefix]);
  return (
    <div className="stat reveal">
      <div className="num" ref={ref}>{prefix + "0"}</div>
      <div className="lab">{label}</div>
    </div>
  );
}

/* ---------- FAQ accordion ---------- */
function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="list">
      {FAQS.map((f, i) => {
        const isOpen = open === i;
        return (
          <div className="qa reveal" data-open={isOpen} key={i}>
            <button aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span>{f.q}</span>
              <span className="ic"><Plus /></span>
            </button>
            <div className="ans" style={{ maxHeight: isOpen ? "220px" : "0px" }}>
              <p>{f.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- booking form ---------- */
function Book() {
  const [time, setTime] = useState("Mornings");
  const [sent, setSent] = useState(false);
  return (
    <section className="section book" id="book">
      <div className="wrap">
        <div className="grid">
          <div>
            <span className="kicker">START HERE</span>
            <h2>Come see it before you decide anything.</h2>
            <p className="lede">Book a free first session. We'll show you around. You sign nothing today.</p>
          </div>
          {sent ? (
            <div className="card success" role="status">
              <div className="tick"><Check /></div>
              <h3>You're in.</h3>
              <p>On a real site this books your session and we WhatsApp to confirm. No sales call, ever.</p>
            </div>
          ) : (
            <form className="card" onSubmit={(e) => { e.preventDefault(); window.dispatchEvent(new Event("oneclick:open")); }}>
              <div className="field">
                <label htmlFor="nm">Your name</label>
                <input id="nm" name="name" required placeholder="Priya S." autoComplete="name" />
              </div>
              <div className="field">
                <label htmlFor="ph">Phone (WhatsApp)</label>
                <input id="ph" name="phone" required inputMode="tel" placeholder="+91 " autoComplete="tel" />
              </div>
              <div className="field">
                <label>Best time?</label>
                <div className="chips" role="group" aria-label="Best time">
                  {["Mornings", "Midday", "Evenings"].map((t) => (
                    <button type="button" key={t} className="chip-opt"
                      aria-pressed={time === t} onClick={() => setTime(t)}>{t}</button>
                  ))}
                </div>
              </div>
              <button className="btn btn-primary btn-lg" type="submit" style={{ width: "100%" }}>Book it</button>
              <p className="help">Free, no obligation. This is a demo, so nothing is actually sent.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

/* ============================================================ */
export default function Below() {
  useReveal();
  const [lit, setLit] = useState(false);

  return (
    <>
      <HeatLine />
      <Nav />
      <main id="main" tabIndex={-1}>
        {/* INTRO */}
        <section className="section intro" id="top">
          <div className="wrap">
            <span className="kicker reveal">EVERYONE STARTS RAW</span>
            <h2 className="big reveal">That's not a slogan. It's the whole <span className="amp">idea.</span></h2>
            <p className="lede reveal d1">Iron Forge is a small, bright gym for people who find gyms intimidating. No mirrored walls of strangers who look like they were born strong. Just a floor you can learn on, at your own pace, with someone in your corner.</p>
          </div>
        </section>

        {/* MOMENTUM */}
        <section className="section momentum on-dark">
          <div className="wrap">
            <span className="kicker reveal">YOU'RE IN GOOD COMPANY</span>
            <div className="grid">
              <Stat target={1200} label="first sessions booked" />
              <Stat target={0} label="contracts signed, ever" />
              <Stat target={1499} label="rupees a month, all in" prefix="₹" />
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section steps" id="how">
          <div className="wrap">
            <span className="kicker reveal">HOW IT WORKS</span>
            <h2 className="h2 reveal">Three steps. That's the whole thing.</h2>
            <div className="grid">
              {STEPS.map((s, i) => (
                <div className={"step reveal d" + (i + 1)} key={s.n} data-lit={lit ? "true" : undefined}
                  style={{ "--litdelay": i * 0.14 + "s" }}>
                  <div className="ph" style={{ backgroundImage: `url('${s.img}')` }}>
                    <span className="n">{s.n}</span>
                  </div>
                  <div className="txt">
                    <h3>{s.h}</h3>
                    <p>{s.p}</p>
                  </div>
                </div>
              ))}
            </div>
            <ForgeControl onLit={setLit} />
          </div>
        </section>

        {/* THE PLACE */}
        <section className="section place" id="place">
          <div className="wrap">
            <div className="grid">
              <div>
                <span className="kicker reveal">WHAT IT ACTUALLY FEELS LIKE</span>
                <h2 className="h2 reveal">Built for the nervous, not the show-offs.</h2>
                <div className="cards">
                  {PLACE.map((c, i) => (
                    <div className={"pcard reveal d" + (i + 1)} key={i}>
                      <h4>{c.h}</h4><p>{c.p}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="shot reveal d1" style={{ backgroundImage: "url('/place-floor.jpg')" }} />
            </div>
          </div>
        </section>

        {/* MEMBERSHIP */}
        <section className="section member on-dark" id="member">
          <div className="wrap">
            <span className="kicker reveal">MEMBERSHIP</span>
            <h2 className="h2 reveal" style={{ marginInline: "auto" }}>One plan. Fifteen hundred rupees. That's it.</h2>
            <div className="plan reveal d1">
              <div className="price">₹1,499<small> / month</small></div>
              <div className="sub">No joining fee. No contract.</div>
              <ul>
                <li><Check /> Your first session, free</li>
                <li><Check /> A coach-led walkthrough</li>
                <li><Check /> Quiet-hours access</li>
                <li><Check /> Month to month, cancel anytime</li>
              </ul>
              <a className="btn btn-primary btn-lg" href="#book" data-demo>Book your free first session</a>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section faq" id="faq">
          <div className="wrap">
            <span className="kicker reveal">STILL WONDERING</span>
            <h2 className="h2 reveal">The questions everyone asks first.</h2>
            <Faq />
          </div>
        </section>

        {/* QUOTES */}
        <section className="section quotes">
          <div className="wrap">
            <span className="kicker reveal">REAL FIRST-TIMERS</span>
            <h2 className="h2 reveal">They were nervous too.</h2>
            <div className="grid">
              {QUOTES.map((q, i) => (
                <figure className={"quote reveal d" + (i + 1)} key={i}>
                  <div className="mark">&ldquo;</div>
                  <blockquote><p>{q.p}</p></blockquote>
                  <figcaption className="who">{q.who}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* BOOK */}
        <Book />
      </main>

      <footer>
        <div className="wrap">
          <div className="grid">
            <div>
              <a className="brand" href="#top"><Mark /> {biz.name.toUpperCase()}</a>
              <p style={{ maxWidth: "34ch" }}>{biz.tagline}</p>
            </div>
            <div>
              <h5>Visit</h5>
              {biz.address && <span className="foot-line">{biz.address}</span>}
              {biz.hours && <span className="foot-line">{biz.hours}</span>}
              {biz.phone && <a href={`tel:${biz.phone.replace(/\s/g, "")}`}>{biz.phone}</a>}
              {biz.email && <a href={`mailto:${biz.email}`}>{biz.email}</a>}
            </div>
            <div>
              <h5>Follow</h5>
              {biz.social.instagram && <a href={biz.social.instagram} target="_blank" rel="noreferrer">Instagram</a>}
              {biz.social.whatsapp && <a href={biz.social.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>}
              {biz.social.youtube && <a href={biz.social.youtube} target="_blank" rel="noreferrer">YouTube</a>}
              {!biz.social.instagram && !biz.social.whatsapp && !biz.social.youtube && (
                <span className="foot-line">Coming soon</span>
              )}
            </div>
          </div>
          <p className="disc">{biz.name} is a fictional gym, created as a design demo. © {new Date().getFullYear()}.</p>
        </div>
      </footer>
    </>
  );
}

/* forge lives in the steps section so it can light the steps */
function ForgeControl({ onLit }) {
  const [heat, setHeat] = useState(0);
  const [lit, setLit] = useState(false);
  const heatRef = useRef(0);
  const holding = useRef(false);
  const raf = useRef(null);
  const barRef = useRef(null);
  const paint = (v) => { if (barRef.current) barRef.current.style.setProperty("--heatp", v.toFixed(3)); };
  useEffect(() => () => raf.current && cancelAnimationFrame(raf.current), []);
  const loop = () => {
    let v = heatRef.current + (holding.current ? 0.02 : -0.032);
    v = Math.max(0, Math.min(1, v));
    heatRef.current = v; paint(v); setHeat(v);
    if (v >= 1) { holding.current = false; setLit(true); onLit(true); raf.current = null; return; }
    if (v <= 0 && !holding.current) { raf.current = null; return; }
    raf.current = requestAnimationFrame(loop);
  };
  const start = (e) => {
    e.preventDefault(); if (lit) return;
    if (reduce()) { paint(1); heatRef.current = 1; setLit(true); onLit(true); return; }
    holding.current = true; if (raf.current === null) raf.current = requestAnimationFrame(loop);
  };
  const end = () => { holding.current = false; if (raf.current === null && heatRef.current > 0 && !lit) raf.current = requestAnimationFrame(loop); };
  return (
    <div className="forge reveal">
      <div>
        <h3>Iron doesn't start strong. It's made strong.</h3>
        <p>So are you. Press and hold to bring the iron up to heat, and the three steps above light up. That's the whole idea of this place: show up, and it happens.</p>
        <div className="hint">{lit ? "Forged. You're ready." : "Press and hold the button"}</div>
      </div>
      <div className="bar-wrap">
        <div className="anvil">
          <div className="bar" ref={barRef} />
          <div className="neck" />
          <div className="base" />
        </div>
        <button className={"hold-btn" + (lit ? " done" : "")}
          onPointerDown={start} onPointerUp={end} onPointerLeave={end} onPointerCancel={end}
          aria-label="Press and hold to bring the iron to heat">
          {lit ? "Forged" : "Hold to forge"}
        </button>
      </div>
    </div>
  );
}
