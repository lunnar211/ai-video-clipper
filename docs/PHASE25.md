# Phase 25 — Stale-deploy fix + 90s clip target (2026-12-10)

Daily website check (10 Dec 2026) deep dive: AI Video Clipper.
Deploys via `~/workspace/deploy_clipper.py` only.

## The find: live was running a pre–Phase 24 build

Health check 10 Dec: all 9 product sites return HTTP 200, but the
clipper's live build was stale — it predates Phase 24 (18 Nov 2026),
even though Phase 24's doc records a live verification that day:

- `GET /api/ai/status` → HTTP 404 (route exists in the repo since
  Phase 24; the live deployment does not have it). The AiStatusPill
  on /create and /generate therefore cannot load, so visitors see no
  AI-status line at all.
- `public/favicon.svg`, `og.png`, `apple-touch-icon.png`,
  `manifest.json` → all HTTP 404 live, although all four are tracked
  in the repo. No favicon, no social preview image, no manifest.
- Homepage HTML has no Phase 24 markers at all (no CropDiagram text
  such as "16:9 SOURCE" / "crop window", no REC timecode, no CUT
  dividers, no quota line) and still shows the second HeroUploadBox
  ("See it work" section with `id="see-it-work-upload"`) that Phase
  24 removed.
- The last deploy log on disk (`~/workspace/deploy_clipper.log`,
  2 Nov 2026) ends in a failed `create_deployment` (HTTP 400), and
  no later deploy log exists. The most likely cause: no deploy ran
  after Phase 24 was committed, so production kept serving the older
  build. (GitHub `origin/main` does hold Phase 24 — the code was
  pushed; it was never deployed.)

This phase re-deploys the current HEAD, which puts all of Phase 24
live for real: brand assets, `/api/ai/status` + pill, CropDiagram,
quota surfaced in the tool, stepper preview, token/status fixes.

## What changed (beyond the redeploy)

1. **90s clip-length target** — competitor check (OpusClip, Vizard,
   Quso, Kapwing, CapCut) shows rivals surfacing platform lengths;
   Reels allows 90-second clips and our selector stopped at 60s.
   Added `<option value="90">90s</option>` to the "Clip length
   target" select in `components/ClipperTool.tsx`. No backend change
   needed: `app/api/clips/highlights/route.ts` already validates
   `targetSeconds` 15–180, and `lib/ai/highlights.ts` already builds
   the window from any target (`[max(10, target−15), target]`).
   Clips stay capped at 3 minutes.
2. **Sitemap date** — `LAST_MODIFIED` in `app/sitemap.ts` moved
   2026-11-18 → 2026-12-10, per the Phase 24 rule (update on each
   deploy that changes public pages).

## Competitors compared (ideas only, nothing copied)

- **OpusClip** (opus.pro) — free 60 credits/mo, 1080p, watermark,
  3-day export window; ClipAnything model for any genre, brand
  templates, team workspaces, API, virality scoring.
- **Vizard** (vizard.ai) — no-signup first try, 60 credits/mo,
  720p, editor included; edit-by-text, caption translation to 100+
  languages, one-click ratio change, brand templates, link share.
- **Quso** (ex-vidyo.ai) — 75 credits/mo free, 720p + watermark,
  TikTok publishing.
- **Kapwing** — prompt-described clips, free with watermark, 720p,
  4-minute exports; Pro $16/mo annual.
- **CapCut** — free clip generator inside a full editor; Pro
  $19.99/mo. No watermark claimed on the clip maker, free uses
  limited (count unstated).

Gaps vs the top 5, ranked: (a) live build stale — fixed by this
redeploy; (b) no 90s target — fixed here; (c) no virality score per
clip — deliberately NOT added (Phase 24 softened highlight scores
on purpose; we do not invent scores); (d) one-click ratio change
(9:16 / 1:1 / 16:9) — renderer is 9:16-only, a bigger build, left
open; (e) YouTube connect / publishing / voiceover / music
detection / diarization — still gated on the owner's keys and
OAuth app, unchanged.

## Verification

- `npm test` (vitest): 53 files, 499 tests, all passed (after the
  change).
- `npm run build` to a file, exit 0 — `/api/ai/status` is in the
  route table as a dynamic route; `npm run lint` exit 0 (0 errors,
  1 pre-existing warning in an untouched file).
- Commit 23bc6a8 pushed to `origin/main` 10 Dec 2026.

## Deploy BLOCKED (10 Dec 2026) — not live yet

- `deploy_clipper.py` uploaded all 428 files, then
  `create_deployment` failed: HTTP 403, team
  `dipeshkarki8292-3476s-projects` (`team_w8PMizCdAwFigWNKDOGi3dip`),
  remediation `authorize_team_access`. The same step failed on
  2 Nov 2026 (HTTP 400 then) — this is why production is stale.
- GitHub auto-deploy is NOT connected for this project: the
  Phase 24 push (18 Nov) and this push both produced no new
  deployment (re-checked live 3+ min after push: `/api/ai/status`
  and favicon still 404, no Phase 24 markers).
- `authorize_team_access` / `authorize_team_sso` return "no
  reviewed permission binding" — the agent cannot generate the
  approval link. ONLY the owner can approve: in Vercel, grant the
  Muse integration access to team `dipeshkarki8292-3476s-projects`
  (or re-authorize the Vercel connection with that team included),
  then re-run `python3 ~/workspace/deploy_clipper.py`.
- Until that tap, live stays on the old build and NONE of Phase 24
  or Phase 25 is live. Do not claim otherwise.

## Deferred (not attempted)

- YouTube connect / publishing / scheduling (owner's OAuth app +
  app review).
- Voiceover / music detection / diarization (owner's keys).
- One-click ratio change (9:16 / 1:1 / 16:9 output).
- Sample-output gallery (needs the owner to send a video).
- Full ClipperTool staged refactor (Phase 24 item 11).
