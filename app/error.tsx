"use client";

/**
 * Route error boundary (ClipForge Phase 24). A branded fallback
 * instead of the stock Next.js error page; the visitor can retry or
 * go back to the clipper.
 */
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="space-y-6 py-8 text-center">
      <p className="font-mono text-sm font-semibold tracking-widest text-muted-foreground">
        CUT INTERRUPTED
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-foreground">
        Something went wrong on this reel
      </h1>
      <p className="mx-auto max-w-md text-muted-foreground">
        The page hit a problem while loading. Your video never left
        your browser — nothing was lost on our side.
        {error.digest ? ` (ref ${error.digest})` : ""}
      </p>
      <p className="flex flex-wrap justify-center gap-3">
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-primary px-6 py-3 font-semibold text-on-primary transition-colors duration-200 hover:opacity-90"
        >
          Try again
        </button>
        <a
          href="/create"
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-border bg-card px-6 py-3 font-semibold text-foreground transition-colors duration-200 hover:bg-muted"
        >
          Open the clipper
        </a>
      </p>
    </div>
  );
}
