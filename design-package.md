# Iron Forge — Design Package (Tier 1, Next.js, bring-your-own-media)

Concept: **Gym Tour / Walk In, energetic cut.** One continuous first-person shot driving with pace
through a bright, ACTIVE, buzzing gym (people mid-rep, movement everywhere, friendly and hyped, never
elite or intimidating), resting on a strong open frame with a coach welcoming you in. Real footage
supplied by the user, filmed to the brief below. Brand is fictional (demo); footer discloses it.

Tone: **energetic and motivational.** Welcoming to a nervous beginner, but the feeling is momentum, not
calm. Bold color blocks, snappy overshoot motion, big motivational type, count-up stats. Not a spa.

## 1. Brand premise
Iron doesn't start strong. It's made strong. Everyone on the floor started raw, knowing nothing, a
little scared. Iron Forge is built for exactly that person: you don't arrive finished, you don't need to
know a single machine, you just walk in and a coach walks it with you. The one idea the whole site
teaches and sells: **everyone starts raw, and walking in is the hard part we make easy.**

## 2. Palette (CSS tokens) — direction set now, exact values tuned to the footage after it lands
```css
:root{
  --canvas:#F6F1EA;        /* warm bright dawn paper, never pure white */
  --panel:#FCF8F2;         /* raised cards, a touch brighter than canvas */
  --panel-deep:#ECE3D7;    /* recessed warm surface for alternating sections */
  --ink:#241A13;           /* deep warm iron, primary text, never pure black */
  --text-primary:#241A13;
  --text-secondary:#6E6053;/* warm stone, secondary text (check 4.5:1 on canvas) */
  --accent:#E1531A;        /* molten ember orange: CTA + rare emphasis only */
  --accent-hover:#C24310;
  --accent-muted:#F0A469;  /* ember at whisper: glows, particles, drawn lines */
  --gold:#D99A2B;          /* warm forge gold, secondary emphasis, sparingly */
}
```
--ink-block (#1B130D) is a dark, high-energy "power" section: a near-black warm charcoal block with
ember text and big motivational type, alternated against the bright sections for punch and drama.
Canvas stays bright and warm and welcoming; the dark blocks and the bold ember bring the energy.
Accent (ember orange) is used boldly here (CTA, stat numbers, big emphasis) but never wall to wall.
Not a serif+terracotta editorial look: display is a sturdy grotesque, and the warmth is the forge's
real material world.

Added energetic tokens:
```css
:root{
  --ink-block:#1B130D;     /* dark power sections */
  --on-ink:#F6EFE6;        /* text on dark blocks */
  --spark:#FFB020;         /* bright forge gold, energetic highlights and counters */
}
```

Motion is energetic: reveals use an overshoot ease (cubic-bezier(.22,1.2,.36,1) / back.out feel),
faster steps (~300-420ms), count-up stats, bold hover color shifts. Nothing sleepy.

## 3. Type trio (Google Fonts, trimmed weights)
- **Display: Bricolage Grotesque** (700, 800). Sturdy, a little hand-worked, real character. Headlines, hero bands.
- **Body: Hanken Grotesk** (400, 500, 600). Warm, friendly, clean. Paragraphs, UI.
- **Labels/mono: Space Mono** (400, 700). Kickers, step numbers, small "forge-stamp" labels.
Never Inter or Roboto as display.

## 4. Band map (hero captions, scroll progress; starting points, flick-tested later)
Tour spine: through the door -> down the floor -> a coach on the floor -> rest on open space.
Captions ride the calm regions (lower third + sides); the walking path stays clear.

| Band | Range | Footage moment | Copy (verbatim) | Entrance |
|---|---|---|---|---|
| 1 | 0.00-0.16 | approaching / through the warm doorway | "Walk in. That's the hard part." | approach-from-depth |
| 2 | 0.22-0.42 | gliding down the main floor, light and space | "No one here started strong." | drift-down |
| 3 | 0.48-0.66 | a coach on the floor, friendly, mid-distance | "You never walk the floor alone." | word-punch |
| 4 | 0.74-1.00 | rest on the open, welcoming floor, warm light | H: "Your first session is on us." / sub: "No contract. No pressure. Just show up." / CTA: "Book your free first session" | word-by-word rise into staged settle |

## 5. Static-hero copy block (phones + reduced motion, over the resting frame)
- Headline: "Walk in. That's the hard part."
- Subline: "The gym for people the gym scares. A coach shows you around. You sign nothing."
- CTA: "Book your free first session"

## 6. Below-fold outline (in order, copy verbatim, all funnels to ONE CTA: the free first session)
**Nav:** IRON FORGE mark · How it works · The place · Membership · FAQ · [Free first session]

**Intro strip (right after settle):**
- Kicker: "EVERYONE STARTS RAW"
- Line: "That's not a slogan. It's the whole idea."
- Para: "Iron Forge is a small, bright gym for people who find gyms intimidating. No mirrored walls of strangers who look like they were born strong. Just a floor you can learn on, at your own pace, with someone in your corner."

**Momentum strip (dark power block, count-up stats on scroll):**
- Kicker: "YOU'RE IN GOOD COMPANY"
- Three counters that count up when they scroll into view:
  - "1,200" — "first sessions booked"
  - "0" — "contracts signed, ever"
  - "1,499" — "rupees a month, all in"
(Energetic motion: numbers race up with an overshoot; reduced motion shows final numbers instantly.)

**How it works (3 steps, each with its own image; holds the interactive moment):**
1. "Book a free session" — "Pick a time. We WhatsApp you back, not a sales script."
2. "A coach shows you around" — "Where things are, how they work, what to start with. No question is too basic."
3. "Come back when it suits you" — "Month to month. Cancel anytime. No guilt, no exit fee."
Interactive moment: **press and hold to bring the iron to heat** — a cold bar glows up to forging ember
as you hold, and each of the 3 steps lights up in sequence when it reaches heat. Release early and the
heat eases back down. Reduced motion: steps shown lit instantly, no hold.

**The place (what it actually feels like, beginner assurances):**
- "Quiet hours, on purpose." — "If crowds are the thing that scares you, we keep mornings and mid-afternoons calm."
- "Plain-language cards on every machine." — "What it does, how to set it, in normal words. Read it, try it, ask if you want."
- "Room to breathe." — "Well lit, clean, and never packed to the walls."
Uses the reused ending frame + one supporting still.

**Membership (honest, one plan):**
- "One plan. Fifteen hundred rupees. That's it."
- Included: "Your first session, free · A coach-led walkthrough · Quiet-hours access · Month to month, cancel anytime"
- Price line: "Rupees 1,499 / month. No joining fee. No contract."

**FAQ (answers the real objections from research, in beginners' words):**
- "I've never lifted anything. Am I too out of shape to start?" — "There's no fitness test at the door. Day one is a walkthrough, not a workout you can fail."
- "Will everyone be watching me?" — "It's a small, friendly floor. Most people are deep in their own headphones. Nobody is keeping score on you."
- "What if I don't know how to use anything?" — "That is exactly what your first session is for. A coach shows you every machine you care about, one at a time."
- "Am I locked into a contract?" — "Never. Month to month, cancel in two taps, no exit fee."
- "What does it cost?" — "Fourteen hundred and ninety-nine rupees a month, and your first session costs nothing."

**Quotes (fictional members, beginner voice, 2-3):**
- "I almost turned around in the parking lot. Now it's the calmest hour of my day." — Priya, member 8 months
- "Nobody laughed. Somebody actually showed me. That was all I needed." — Marcus, member 1 year
- "I signed up somewhere fancy first and never went. Here I just go." — Dana, member 5 months

**Final CTA + form:**
- Headline: "Come see it before you decide anything."
- Sub: "Book a free first session. We'll show you around. You sign nothing today."
- Form fields: Name · Phone (WhatsApp) · "Best time?" (Mornings / Midday / Evenings) · [Book it]
- Handling: JS-only success state (this is a demo, so a submission goes nowhere). Success copy:
  "You're in. On a real site this books your session and we WhatsApp to confirm. No sales call, ever."

**Footer:** IRON FORGE · hours placeholder · address placeholder (Indian city, e.g. Koramangala,
Bengaluru) · social placeholders · Disclosure: "Iron Forge is a fictional gym, created as a design demo."

## 7. Vector / motion layer plan (hand-drawn SVG, reduced-motion safe)
- **Signature: the heat-line.** A thin vertical rule down the page edge that draws itself and glows from
  cold grey to ember as the visitor scrolls, like a bar coming up to temperature. Its absence would be felt.
- Ember particles drifting at whisper level (slow, sparse) over the darker/deeper sections and behind the hero fallback.
- Hand-drawn spark / anvil mark for the logo and the inline SVG favicon.
- Section dividers as thin forge-lines that draw themselves on entrance.
- Reduced motion: heat-line shown fully drawn at ember, particles stopped, all entrances in final state.

## 8. Engineering list (the full standard, do not half-remember)
Hero built as a `"use client"` React component to the scrub standard in `references/scrub-pipeline.md`:
Blob fetch (with the streamed loading ring if the encoded file is over ~8 MB), dt-normalized rAF lerp
loop that rests, gated seeks, delta-gated DOM writes, band pacing validated by the flick test, the
four-layer legibility system, the five live static-hero gates wired to change listeners, complete-without-video,
reduced-motion honored live in both directions, and the quality floor. Everything outside the hero built
with the ui-ux-pro-max skill, bound to these palette/type/motion tokens. Whole-site-animated standard applies.

## 9. Copy gate
Every viewer-facing line above ships verbatim. Before anyone sees the build, pass the Phase 9 grep gate
(zero em dashes; zero of leverage/seamless/empower/unlock/robust/actionable/data-driven/solutions) and the
body-copy AI-tell sweep. Deliberate brand devices (the "Everyone starts raw" premise line, the staccato
"One plan. Forty bucks. That's it.") are craft and stay.
