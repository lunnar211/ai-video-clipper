# Phase 24 — Cutting-desk redesign + honesty fixes (2026-11-18)

Implements the 2026-11-18 audit's quick wins, in the owner's
cutting-desk direction (no AI look). Deploys via
`~/workspace/deploy_clipper.py` only.

## Premise correction (verified live 18 Nov 2026)
Groq IS live — transcribe/highlights/script/translate return 200 with
provider groq. Voiceover (no ElevenLabs key), music detection (no AudD
key) and diarization (no provider/key) still honestly 503. All stale
"no AI key" copy was updated; nothing here touches env vars.

## What changed
1. **Brand assets** — `public/favicon.svg` (ink square + red record
   dot), `public/og.png` (1200×630, drawn with PIL: 16:9 frame, 9:16
   crop window, playhead, timeline ruler — no stock), `public/apple-touch-icon.png`,
   `public/manifest.json`. `app/layout.tsx` now sets `metadataBase`,
   canonical, `twitter: summary_large_image`, OG image, icons,
   manifest and `themeColor`.
2. **Branded 404 / loading / error** — `app/not-found.tsx`,
   `app/loading.tsx`, `app/error.tsx`.
3. **AI status** — `GET /api/ai/status` (key-presence booleans only,
   never values) + `components/AiStatusPill.tsx` on `/create` and
   `/generate`: "AI connected: transcription, highlights, script,
   translation · Not connected yet: voiceover, music detection,
   diarization." Homepage hero carries the same line in mono.
4. **Second HeroUploadBox deleted** — the homepage "See it work"
   section is now `components/CropDiagram.tsx`: a labelled DIAGRAM of
   the 16:9 → 9:16 cut (sprocket edge, crop window, playhead,
   timecode, clip blocks). No real owner-rendered demo frames exist
   yet (`public/demo` is intentionally empty), so nothing here
   pretends to be output. One upload box remains on the homepage.
5. **Cutting-desk layout language** — timeline ruler above the hero,
   `CUT 00:12:04`-style dashed dividers between sections, monospace
   timecode as a secondary typeface, `RecTimecode` ("REC ● 00:00:00",
   ticks once a second) in the HeroUploadBox header and in the
   ClipperTool header. Ink + Record tokens kept; no gradients, no
   bento, no generic 3-card hero.
6. **Quota inside the tool** — ClipperTool header shows "FREE TIER: n
   OF 3 RENDERS LEFT TODAY" and a quota line sits under the upload
   dropzone (it used to appear only on /pricing and deep in the
   render section).
7. **Sitemap** — `/publish`, `/accounts`, `/analytics` pruned;
   `lastModified` is a fixed date (2026-11-18), not `new Date()`.
   Update it on deploys that change public pages.
8. **Token drift** — status hues now go through tokens
   (`--color-status-{warning,error,success,info}-*` in
   `app/globals.css`); raw `amber/red/green/sky/emerald-*` classes
   removed from admin, contact, share, billing, signin, ClipperTool,
   GenerateTool, MetadataCard, CcPasteImport, YoutubeJourneySteps,
   YoutubeOwnedImport (ClipEditor's red playhead line is now
   `bg-accent`). Card padding normalised to `p-6` in ClipperTool
   and HeroUploadBox.
9. **Accessibility** — error banner `role="alert"`, notice banner
   `role="status"` in ClipperTool; HeroUploadBox tabs now have
   `aria-controls`, `tabpanel` panels, `tabIndex` roving and
   arrow-key navigation.
10. **Highlight scores** — copy softened: highlights are "chosen for
    hook, pacing, and engagement" with title + hashtags; no
    per-moment score is claimed (`lib/marketing.ts`, homepage
    feature 1 + step 2 proof). The live highlights response returns
    only `{start, end, title, hashtags}`.
11. **Progressive disclosure (small honest step)** — ClipperTool now
    opens with a 4-step stepper preview (Upload → Transcribe &
    highlights → Cut & caption → Render & share) with `aria-current`
    on the current step, visible before any file loads. A full
    refactor of the 1,697-line ClipperTool into staged sections
    remains open.

## Deferred (not attempted)
- YouTube connect / publishing / scheduling (gated on OAuth app +
  app review — owner's taps).
- Voiceover / music detection / diarization (need keys — owner's taps).
- Sample-output gallery beyond the hero diagram (needs the owner to
  send a video; `public/demo` stays empty until then).
- Full ClipperTool staged refactor (see 11 above).

## Verification
- `npm run build` to a file, exit 0; `npm run lint`; `npm test`
  (vitest) — see deploy log. Live curl checks after deploy:
  favicon/OG/manifest 200, `/api/ai/status` JSON, pill text on
  /create + /generate, diagram markers + single upload box on `/`,
  branded 404 on `/clipper`, sitemap without gated routes.
