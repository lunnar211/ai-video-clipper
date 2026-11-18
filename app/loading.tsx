/**
 * Route loading state (ClipForge Phase 24). A plain "Loading…" line in
 * the cutting-desk voice, instead of a blank page while a route loads.
 */
export default function Loading() {
  return (
    <div className="space-y-4 py-8" aria-busy="true" aria-label="Loading page">
      <p className="font-mono text-sm font-semibold tracking-widest text-muted-foreground">
        <span aria-hidden="true" className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-accent" />
        REC 00:00:00 — THREADING THE REEL…
      </p>
      <div className="h-8 w-2/3 animate-pulse rounded-lg bg-muted" />
      <div className="h-40 animate-pulse rounded-xl border border-border bg-card" />
    </div>
  );
}
