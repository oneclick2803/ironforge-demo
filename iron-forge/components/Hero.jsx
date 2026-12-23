"use client";
import { useEffect, useRef } from "react";

// ---- caption bands (ranges validated by the flick test) ----
const BANDS = [
  { kick: "IRON FORGE", text: "Walk in. That's the hard part.", a: 0.0, b: 0.16, e: "e-approach" },
  { text: "No one here started strong.", a: 0.22, b: 0.42, e: "e-drift" },
  { text: "You never walk the floor alone.", a: 0.48, b: 0.66, e: "e-punch", em: ["never"] },
  {
    settle: true, a: 0.74, b: 1.0, e: "e-rise",
    text: "Your first session is on us.",
    sub: "No contract. No pressure. Just show up.",
  },
];

const VIDEO_URL = "/hero-scrub.mp4";
const VIDEO_BYTES = 6126470; // fallback if Content-Length missing (real hero footage)
const smoothstep = (p, e0, e1) => {
  const t = Math.min(1, Math.max(0, (p - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

function splitWords(text, emphasis = []) {
  const words = text.split(" ");
  const n = words.length;
  return words.map((w, i) => {
    const clean = w.replace(/[^a-z']/gi, "").toLowerCase();
    const em = emphasis.includes(clean);
    const th = (i / Math.max(1, n)) * 0.34; // gentle stagger
    return (
      <span className={"w" + (em ? " em" : "")} style={{ "--th": th }} key={i}>
        {w + (i < n - 1 ? " " : "")}
      </span>
    );
  });
}

const GATES = [
  "(max-width: 720px)",
  "(orientation: portrait) and (max-width: 1024px)",
  "(orientation: portrait) and (pointer: coarse)",
  "(orientation: landscape) and (pointer: coarse) and (max-height: 560px)",
  "(prefers-reduced-motion: reduce)",
];

export default function Hero() {
  const heroRef = useRef(null);
  const stageRef = useRef(null);
  const videoRef = useRef(null);
  const posterRef = useRef(null);
  const ringRef = useRef(null);
  const bandRefs = useRef([]);

  useEffect(() => {
    const hero = heroRef.current;
    const stage = stageRef.current;
    const video = videoRef.current;
    const poster = posterRef.current;
    const ring = ringRef.current;
    const bands = bandRefs.current;
    if (!hero || !stage || !video) return;

    let target = 0, shown = 0, rafId = null, lastTick = 0;
    let seekBusy = false, pendingTime = null;
    let heroOnScreen = true, scrubOn = false, started = false, loadStart = 0;
    const cache = bands.map(() => ({ op: -1, k: -1 }));

    const heroProgress = () => {
      const range = hero.offsetHeight - window.innerHeight;
      if (range <= 0) return 0;
      return clamp(-hero.getBoundingClientRect().top / range, 0, 1);
    };

    function requestSeek(t) {
      if (!video.duration) return;
      if (seekBusy) { pendingTime = t; return; }
      seekBusy = true;
      try { video.currentTime = t; } catch (e) { seekBusy = false; }
    }
    const onSeeked = () => {
      seekBusy = false;
      if (pendingTime !== null) { const t = pendingTime; pendingTime = null; requestSeek(t); }
    };
    const onErr = () => { seekBusy = false; pendingTime = null; failVideo(); };

    function updateCaptions(p) {
      const now = performance.now();
      const loadK = loadStart ? clamp((now - loadStart) / 650, 0, 1) : 1;
      for (let i = 0; i < bands.length; i++) {
        const el = bands[i]; if (!el) continue;
        const B = BANDS[i];
        const f = Math.min(0.02, (B.b - B.a) / 3);
        const inR = i === 0 ? 1 : smoothstep(p, B.a, B.a + f);
        const outR = i === bands.length - 1 ? 1 : 1 - smoothstep(p, B.b - f, B.b);
        let op = inR * outR;
        let k = clamp((p - B.a) / Math.min(0.03, (B.b - B.a) * 0.35), 0, 1);
        if (i === 0) k = Math.max(k, loadK); // band-one load ramp
        const c = cache[i];
        if (Math.abs(op - c.op) > 0.004) { el.style.opacity = op.toFixed(3); c.op = op; }
        if (Math.abs(k - c.k) > 0.008) { el.style.setProperty("--k", k.toFixed(3)); c.k = k; }
      }
    }

    function tick(now) {
      const dt = Math.min(100, now - (lastTick || now));
      lastTick = now;
      const kk = 0.16;
      shown += (target - shown) * (1 - Math.pow(1 - kk, dt / 16.667));
      if (Math.abs(target - shown) < 0.0005) { shown = target; rafId = null; lastTick = 0; }
      else rafId = requestAnimationFrame(tick);
      if (video.duration) requestSeek(shown * video.duration);
      updateCaptions(shown);
    }
    function onScroll() {
      target = heroProgress();
      if (rafId === null && heroOnScreen && scrubOn) rafId = requestAnimationFrame(tick);
    }

    // ---- streamed blob load with ring ----
    function startBlobFetch() {
      if (started) return; started = true;
      loadStart = performance.now();
      loadHeroBlob().catch(failVideo);
    }
    async function loadHeroBlob() {
      const ctrl = new AbortController();
      let watchdog = setTimeout(() => ctrl.abort(), 20000);
      let res;
      try { res = await fetch(VIDEO_URL, { signal: ctrl.signal }); }
      catch (e) { clearTimeout(watchdog); return failVideo(); }
      const total = Number(res.headers.get("Content-Length")) || VIDEO_BYTES;
      const reader = res.body.getReader();
      const chunks = []; let got = 0, lastRing = 0;
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        clearTimeout(watchdog);
        watchdog = setTimeout(() => ctrl.abort(), 20000);
        chunks.push(value); got += value.length;
        const frac = Math.min(1, got / total); const now = performance.now();
        if (ring && (now - lastRing > 100 || frac === 1)) {
          lastRing = now; ring.style.setProperty("--ld", Math.round(126 * (1 - frac)));
        }
      }
      clearTimeout(watchdog);
      if (ring) ring.style.setProperty("--ld", 0);
      video.src = URL.createObjectURL(new Blob(chunks));
      video.load();
      video.addEventListener("canplay", () => {
        onScroll();
        stage.classList.add("video-ready");
      }, { once: true });
    }
    function failVideo() { stage.classList.add("video-failed"); }

    // ---- init once (poster + blob) ----
    function initHeroOnce() {
      if (poster) poster.style.backgroundImage = "url('/hero-poster.jpg')";
      const img = new Image();
      img.onload = startBlobFetch; img.onerror = startBlobFetch;
      img.src = "/hero-poster.jpg";
      setTimeout(startBlobFetch, 4000);
    }

    function enableScrub() {
      if (scrubOn) return; scrubOn = true;
      initHeroOnce();
      window.addEventListener("scroll", onScroll, { passive: true });
      cache.forEach((c) => { c.op = -1; c.k = -1; });
      updateCaptions(heroProgress());
      onScroll();
    }
    function disableScrub() {
      if (!scrubOn) return; scrubOn = false;
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
    }
    function applyHeroMode() {
      if (GATES.some((q) => matchMedia(q).matches)) disableScrub();
      else enableScrub();
    }

    video.addEventListener("seeked", onSeeked);
    video.addEventListener("error", onErr);
    const io = new IntersectionObserver(
      ([e]) => { heroOnScreen = e.isIntersecting; if (heroOnScreen && scrubOn) onScroll(); },
      { threshold: 0 }
    );
    io.observe(hero);

    const MQLS = GATES.map((q) => matchMedia(q));
    MQLS.forEach((m) => m.addEventListener("change", applyHeroMode));
    applyHeroMode();

    const onVis = () => document.body.classList.toggle("paused", document.hidden);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      disableScrub();
      io.disconnect();
      MQLS.forEach((m) => m.removeEventListener("change", applyHeroMode));
      video.removeEventListener("seeked", onSeeked);
      video.removeEventListener("error", onErr);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <>
      <section className="hero" ref={heroRef} aria-label="Iron Forge intro">
        <div className="stage" ref={stageRef}>
          <div className="poster" ref={posterRef} />
          <video id="hero-video" ref={videoRef} muted playsInline preload="none"
            aria-hidden="true" tabIndex={-1} />
          <div className="scrim" />
          <svg className="ring" ref={ringRef} viewBox="0 0 48 48" aria-hidden="true">
            <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="3"
              strokeDasharray="126" style={{ strokeDashoffset: "var(--ld,126)" }} />
          </svg>

          <div className="bands">
            {BANDS.map((B, i) => (
              <div key={i} className={"band " + (B.settle ? "settle " : "") + B.e}
                ref={(el) => (bandRefs.current[i] = el)}>
                {B.kick && <div className="kick">{B.kick}</div>}
                <h2>
                  <span className="sr-only">{B.text}</span>
                  <span aria-hidden="true">{splitWords(B.text, B.em || [])}</span>
                </h2>
                {B.sub && <p className="sub">{B.sub}</p>}
                {B.settle && (
                  <div className="cta">
                    <a className="btn btn-primary btn-lg" href="#book" data-demo>Book your free first session</a>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="cue" aria-hidden="true">
            Scroll
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      </section>

      {/* Static hero for phones + reduced motion (five gates) */}
      <section className="static-hero" aria-label="Iron Forge">
        <div className="bg" style={{ backgroundImage: "url('/hero-ending.jpg')" }} />
        <div className="wrap">
          <div className="kick">IRON FORGE</div>
          <h1>Walk in. That's the hard part.</h1>
          <p>The gym for people the gym scares. A coach shows you around. You sign nothing.</p>
          <div className="cta">
            <a className="btn btn-primary btn-lg" href="#book" data-demo>Book your free first session</a>
            <a className="btn btn-ghost" href="#how">See how it works</a>
          </div>
        </div>
      </section>
    </>
  );
}
