/**
 * Crop diagram (ClipForge Phase 24). Replaces the second, identical
 * HeroUploadBox in the homepage "See it work" section.
 *
 * This is a DIAGRAM of the cut — a 16:9 source frame with the 9:16
 * crop window, playhead and timecode drawn on it — not a rendered
 * clip and not stock imagery. The site has no real owner-rendered
 * demo frames yet (public/demo is intentionally empty until the
 * owner sends a video), so the diagram is labelled as a diagram in
 * plain words and never pretends to be output.
 */
export default function CropDiagram() {
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-xl border border-border bg-primary shadow-sm">
        {/* Film-strip edge: sprocket holes above the frame. */}
        <div aria-hidden="true" className="flex gap-4 px-4 pt-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="h-2.5 w-4 shrink-0 rounded-sm bg-on-primary/25" />
          ))}
        </div>
        {/* The 16:9 source frame, with the 9:16 window drawn over it. */}
        <div className="relative mx-4 mt-3 aspect-video rounded-lg border border-on-primary/20 bg-background">
          <span className="absolute left-3 top-3 font-mono text-xs font-semibold tracking-widest text-muted-foreground">
            16:9 SOURCE — YOUR VIDEO
          </span>
          <span className="absolute bottom-3 left-3 font-mono text-sm font-semibold text-foreground">
            00:12:04
          </span>
          {/* Playhead. */}
          <span aria-hidden="true" className="absolute inset-y-0 left-[58%] w-0.5 bg-accent" />
          <span aria-hidden="true" className="absolute left-[58%] top-0 -translate-x-1/2 border-x-8 border-t-8 border-x-transparent border-t-accent" />
          {/* 9:16 crop window, face-centred. */}
          <span aria-hidden="true" className="absolute inset-y-3 left-1/2 w-[28%] -translate-x-1/2 rounded-sm border-2 border-dashed border-accent" />
          <span className="absolute left-1/2 top-1 -translate-x-1/2 rounded bg-accent px-2 py-0.5 font-mono text-xs font-bold text-on-accent">
            9:16
          </span>
          <span className="absolute bottom-3 right-3 rounded bg-primary px-2 py-1 font-mono text-xs text-on-primary">
            FACE-CENTRED
          </span>
        </div>
        {/* Timeline ruler with clip blocks. */}
        <div className="px-4 pb-3 pt-4">
          <div aria-hidden="true" className="flex justify-between font-mono text-xs text-on-primary/60">
            <span>00:00</span><span>00:15</span><span>00:30</span><span>00:45</span><span>01:00</span>
          </div>
          <div aria-hidden="true" className="mt-1 flex gap-1">
            <span className="h-6 w-[38%] rounded-sm bg-on-primary" />
            <span className="h-6 w-[24%] rounded-sm border-2 border-accent bg-transparent" />
            <span className="h-6 flex-1 rounded-sm bg-on-primary/30" />
          </div>
          <p className="mt-2 font-mono text-xs text-on-primary/70">
            CLIP 01&nbsp;&nbsp;00:12 – 00:47&nbsp;&nbsp;·&nbsp;&nbsp;CLIP 02&nbsp;&nbsp;01:03 – 01:31
          </p>
        </div>
      </div>
      <p className="text-sm text-muted-foreground">
        Diagram of the cut, not a rendered clip: your 16:9 source stays
        whole, the 9:16 window is centred on the speaker, and the clip
        is cut at the moment the AI picked — or the moment you pick.
        No staged output exists on this site yet; the first real frame
        is your own video, in the clipper above.
      </p>
    </div>
  );
}
