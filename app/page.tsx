import type { Metadata } from "next";
import HeroUploadBox from "@/components/HeroUploadBox";
import CropDiagram from "@/components/CropDiagram";
import FeatureIcon from "@/components/FeatureIcon";
import PlanCards from "@/components/PlanCards";
import { getPlans } from "@/lib/billing/plans";
import {
  FEATURES,
  HERO,
  HOME_FAQS,
  PLANS_NOTE,
  PLATFORM_STRIP,
  STEPS,
  VALUE_STRIP,
} from "@/lib/marketing";

/**
 * Marketing homepage (ClipForge Phase 7, revised Phase 10, Phase 24).
 *
 * Structure: hero (the real tool) → value strip → see-it-work (a
 * labelled diagram of the cut — NOT a second upload box) → feature
 * grid → 3 steps → plans comparison → FAQ. Phase 24 rebuilt the
 * layout language around the cutting desk: a timeline ruler, cut
 * marks between sections, monospace timecode, and one real upload
 * box only. The Phase 7 illustrated demo section was deleted in
 * Phase 10: no drawings pretending to be clips, no fake output.
 * The diagram below is labelled as a diagram in plain words.
 *
 * Honesty rules enforced here:
 * - no prices: plan prices are unset ("coming soon"), limits come from
 *   the billing config (placeholders until the owner confirms them)
 * - no competitor numbers: the comparison is across this site's own
 *   plans, because no competitor figure was firsthand-verified
 * - gated states are stated (publishing off until app approval)
 * - AI status: transcription, highlights, script and translation are
 *   connected (Groq, verified live 2026-11-18); voiceover, music
 *   detection and diarization are not.
 */

/** A "cut" mark between sections: a dashed rule with a timecode. */
function CutMark({ timecode }: { timecode: string }) {
  return (
    <div aria-hidden="true" className="flex items-center gap-3">
      <span className="h-px flex-1 border-t border-dashed border-border" />
      <span className="font-mono text-xs font-semibold tracking-widest text-muted-foreground">
        CUT {timecode}
      </span>
      <span className="h-px flex-1 border-t border-dashed border-border" />
    </div>
  );
}

export const metadata: Metadata = {
  title: "AI Video Clipper — turn your videos into vertical clips",
  description:
    "Turn videos you own into captioned vertical clips for TikTok, Reels, and Shorts — in your browser, with no account needed to try.",
  openGraph: {
    title: "AI Video Clipper — turn your videos into vertical clips",
    description:
      "Turn videos you own into captioned vertical clips for TikTok, Reels, and Shorts — in your browser, with no account needed to try.",
    type: "website",
  },
};

export default function Home() {
  const plans = getPlans();
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero: copy left, the real tool panel right (desktop). The
          panel is the same upload box — on a phone it stacks below
          the copy, in the same order as before. A timeline ruler
          sits above the hero: the page is a cutting desk, not a
          dashboard. There is exactly ONE upload box on this page. */}
      <section aria-labelledby="hero-title" className="lg:grid lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-10">
        <div className="space-y-4">
          <div aria-hidden="true" className="border-b-2 border-primary pb-2">
            <div className="flex justify-between font-mono text-xs font-semibold text-muted-foreground">
              <span>00:00</span><span>00:15</span><span>00:30</span><span>00:45</span><span>01:00</span>
            </div>
            <div className="mt-1 flex justify-between">
              {Array.from({ length: 25 }).map((_, i) => (
                <span key={i} className={`w-px bg-border ${i % 5 === 0 ? "h-3 bg-primary" : "h-2"}`} />
              ))}
            </div>
          </div>
          <p className="text-sm font-semibold tracking-wide text-primary uppercase">
            {HERO.eyebrow}
          </p>
          <h1 id="hero-title" className="text-4xl font-bold tracking-tight text-foreground md:text-5xl md:leading-tight">
            {HERO.title}
          </h1>
          <p className="text-lg text-muted-foreground">{HERO.sub}</p>
          <p className="text-sm font-medium text-foreground">
            {PLATFORM_STRIP}
          </p>
          <p className="font-mono text-xs font-semibold tracking-widest text-muted-foreground">
            AI CONNECTED: TRANSCRIPTION · HIGHLIGHTS · SCRIPT · TRANSLATION
            — VOICEOVER / MUSIC / DIARIZATION NOT YET
          </p>
          <p className="text-sm text-muted-foreground">
            {HERO.reassurance}
          </p>
          <p className="text-sm font-medium text-foreground">
            {HERO.rightsNote}
          </p>
        </div>
        <div className="mt-6 lg:mt-0">
          <HeroUploadBox />
        </div>
      </section>

      <CutMark timecode="00:12:04" />

      {/* Value strip */}
      <section
        aria-labelledby="value-title"
        className="rounded-xl border border-border bg-primary p-6 text-on-primary shadow-sm"
      >
        <h2 id="value-title" className="text-2xl font-bold tracking-tight">
          {VALUE_STRIP.title}
        </h2>
        <p className="mt-1 text-on-primary/90">{VALUE_STRIP.body}</p>
      </section>

      <CutMark timecode="00:12:47" />

      {/* See it work: a labelled diagram of the cut (Phase 24). The
          second HeroUploadBox that used to sit here is gone — the
          same box twice read as a copy-paste error. There are no real
          owner-rendered demo frames yet, so this section shows the
          crop as a diagram and says so, instead of staging output. */}
      <section aria-labelledby="see-it-work-title" className="space-y-4">
        <h2 id="see-it-work-title" className="text-2xl font-bold tracking-tight text-foreground">
          See how the cut works
        </h2>
        <p className="text-muted-foreground">
          Your whole video stays on the timeline. The 9:16 window is
          centred on the speaker, the playhead marks the moment, and
          the clip is cut there — with captions burned in.
        </p>
        <CropDiagram />
      </section>

      <CutMark timecode="00:47:00" />

      {/* Feature grid: each feature gets its own drawn icon so the
          grid stops reading as ten identical text cards. The first
          feature spans the row on desktop — it is the core of the
          product. Copy is unchanged (pinned by marketing tests). */}
      <section aria-labelledby="features-title" className="space-y-4">
        <h2 id="features-title" className="text-2xl font-bold tracking-tight text-foreground">
          What the clipper does
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {FEATURES.map((feature, index) => (
            <article
              key={feature.title}
              className={`rounded-xl border bg-card p-6 shadow-sm transition-colors duration-200 hover:border-primary/40 ${
                index === 0
                  ? "border-primary/40 sm:col-span-2"
                  : "border-border"
              }`}
            >
              <span
                aria-hidden="true"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-lg ${
                  index === 0
                    ? "bg-accent text-on-accent"
                    : "bg-muted text-foreground"
                }`}
              >
                <FeatureIcon title={feature.title} className="h-6 w-6" />
              </span>
              <h3 className="mt-3 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                {feature.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* 3 steps: a numbered timeline, not three identical cards. */}
      <section aria-labelledby="steps-title" className="space-y-4">
        <h2 id="steps-title" className="text-2xl font-bold tracking-tight text-foreground">
          Three steps to a posted clip
        </h2>
        <ol className="space-y-6">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-xl border border-border bg-card p-6 shadow-sm"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-base font-bold text-on-accent"
              >
                {index + 1}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-foreground">
                  Step {index + 1}: {step.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {step.body}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">
                  {step.proof}
                </p>
              </div>
            </li>
          ))}
        </ol>
        <p className="text-sm">
          <a
            href="/create"
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-accent px-6 py-3 font-semibold text-on-accent transition-colors duration-200 hover:opacity-90 active:opacity-80"
          >
            Open the clipper
          </a>
        </p>
      </section>

      <CutMark timecode="01:03:31" />

      {/* Plans comparison (this site's own plans — no competitor numbers).
          Cards, not a six-column table: the table squeezed into a
          phone viewport and read as a placeholder grid. */}
      <section aria-labelledby="plans-title" className="space-y-4">
        <h2 id="plans-title" className="text-2xl font-bold tracking-tight text-foreground">
          Plans at a glance
        </h2>
        <PlanCards plans={plans} />
        <p className="text-sm text-muted-foreground">
          {PLANS_NOTE}{" "}
          <a href="/pricing" className="underline">
            Read the full pricing page
          </a>
          .
        </p>
      </section>

      <CutMark timecode="01:31:00" />

      {/* FAQ */}
      <section aria-labelledby="faq-title" className="space-y-4">
        <h2 id="faq-title" className="text-2xl font-bold tracking-tight text-foreground">
          Common questions
        </h2>
        {HOME_FAQS.map((faq) => (
          <article
            key={faq.q}
            className="rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <h3 className="text-lg font-semibold text-foreground">
              {faq.q}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {faq.a}
            </p>
          </article>
        ))}
        <p className="text-sm">
          <a href="/faq" className="underline">
            Read all frequently asked questions
          </a>
        </p>
        <p className="text-sm text-muted-foreground">
          Still have questions?{" "}
          <a href="/contact" className="underline">
            Contact the site owner
          </a>
          .
        </p>
      </section>

      {/* Final call to action */}
      <section
        aria-labelledby="cta-title"
        className="rounded-xl border border-border bg-card p-6 text-center shadow-sm"
      >
        <h2 id="cta-title" className="text-2xl font-bold tracking-tight text-foreground">
          Ready to cut your first clip?
        </h2>
        <p className="mt-3">
          <a
            href="/create"
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-accent px-6 py-3 font-semibold text-on-accent transition-colors duration-200 hover:opacity-90 active:opacity-80"
          >
            Open the clipper
          </a>
        </p>
        <p className="mt-3 text-sm">
          <a href="/generate" className="underline">
            Or generate a short from a topic — no video needed
          </a>
        </p>
      </section>
    </div>
  );
}
