# Costs and the Deploy-Ready Handoff

This skill does not deploy. It builds, previews, and hands off a deploy-ready build; the user puts it online themselves. This file covers the honest-costs talk and the handoff notes so the user can deploy cleanly on their own.

## The honest-costs talk (Higgsfield path only; give it during setup, repeat before spending)

Money talk happens BEFORE money moves, every time. This whole section applies ONLY when the user chose to generate media with Higgsfield in Phase 1. On the bring-your-own-media path no credits move here at all, so skip it; the only "cost" is whatever the user's own tools cost them, which is theirs to manage.

- A hero image costs about 2 credits at the proven defaults.
- A hero video costs between roughly 10 and 55 credits depending on the video model chosen; preflight for exact numbers. The connector offers several video models, and both ends of that range are genuinely top tier as of this writing. The choice, and how to present it honestly, is in the cost preflighting section of `prompt-laws.md`.
- Every generation's exact price can be checked FREE before spending with `get_cost: true`. Preflight everything: single shots, supporting stills, and whole chains; the model comparison lives in the cost preflighting section of `prompt-laws.md`. Present the total in plain words before generating.
- Start on Higgsfield's free trial. It is enough to build a first single-journey website, retry included, and a real first build has shipped on trial credits alone. A cheaper video model stretches the trial further still, from one shot into several. Upgrade to a paid plan when building more sites or going bigger, and check current plans on higgsfield.ai instead of trusting a number written here. Say all of this plainly so the user can plan.
- Hosting is not part of this skill's costs at all, because this skill does not deploy. If the user asks, tell them plainly: hosting is theirs to choose and pay for, static hosts for a plain build are often free or a few dollars a month, and a Next.js app runs on any host that supports Next.js. Never quote a specific plan as if it were part of the flow.

## Leave the build deploy-ready (before handoff)

The build must be ready for the user to upload as-is. Two things to settle before you hand it off.

### The og tags need a URL the user does not have yet

`og:image` and `og:url` need absolute URLs, which do not exist until the user picks a host and address. Do NOT guess one. Leave the `<!-- DEPLOY STEP -->` comment (plain build) or the equivalent metadata note (Next.js) exactly where the build placed it, and tell the user in one plain line: when they know their live URL, those two tags get it filled in, and until then link previews will simply show no image. That is the only manual edit their deploy needs.

If the user later hands you the live URL and asks you to patch it, patch with the editor tool, never a shell one-liner. A scripted find-and-replace can read the UTF-8 file with the wrong default encoding and mangle every special character on the page. The recovery, if it happens anyway, is in `troubleshooting.md`.

### Keep stray files out of the deploy folder

Raw generations, review copies, and the review folder live OUTSIDE the deploy folder (see `ffmpeg-recipes.md`). Confirm the deploy folder holds only what should ship before you call it done, so whatever the user uploads is clean.

## The handoff, by framework

Tell the user exactly what they have and the plainest path to live. Where they deploy is entirely their call; never pick a host, set one up, or connect one.

**Plain build.** The folder holds `index.html` and an `assets/` folder. It is static files, so any static host works. The one rule that trips people up: upload the CONTENTS of the folder, so `index.html` sits at the top level of the site, not the project folder nested inside. Then fill the two og tags with the real URL once it exists. That is the whole deploy.

**Next.js build.** It is a standard Next.js app. Locally: `npm install`, then `npm run build`, then `npm start`. To go live, deploy it to any host that runs Next.js, following that host's Next.js instructions. Point out where the assets live (`public/`) and the one metadata spot for the live URL. Before handoff, run the production build yourself (`npm run build`) so any build error is caught here, not by the user after handoff.

If the user asks for a host suggestion, name a couple of common options in one neutral line (static hosts for the plain build; a Next.js-capable host for the app) and stop there. The decision is theirs.

## The speed argument (hand it to the user)

The user will want to know their site is fast, and the honest argument travels with the build even though you are not the one deploying it:

- A plain build is static files: no framework, no server code, so there is no backend to be slow. Total page weight excluding the video lands in the tens of KB, and it loads in well under a second on any decent static host.
- A Next.js build ships an optimized production bundle; the same hero-video streaming applies.
- Either way, the video streams in behind a poster and an honest progress ring, and small screens never download the heavy version at all.

If you want to give the user real numbers to quote, measure the local preview (or, once they deploy, the live URL) with curl timing: `curl -s -o /dev/null -w "TTFB %{time_starttransfer}s, total %{time_total}s, %{size_download} bytes\n" <url>` (on Windows call `curl.exe`), or read the browser's `performance.getEntriesByType('navigation')[0].loadEventEnd` and each resource's `transferSize`. Real measurements only; never present an estimate as a receipt.

## Iterating is cheap

Change the files, re-preview, done. On a plain build that is a hard-refresh; on Next.js, the dev server hot-reloads and a fresh `npm run build` reflects a production change. Do not fear polish rounds. When the user deploys a new version, they re-upload or redeploy on their own side; remind them to hard-refresh or check a changed string, since a stale cache can show the old version.
