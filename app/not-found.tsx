import Link from "next/link";

/**
 * Branded 404 (ClipForge Phase 24). The stock Next.js "404: This page
 * could not be found" told a visitor nothing about the product; this
 * one keeps the cutting-desk language and points at the real tool.
 */
export default function NotFound() {
  return (
    <div className="space-y-6 py-8 text-center">
      <p className="font-mono text-sm font-semibold tracking-widest text-muted-foreground">
        CUT 00:00:00 — NOTHING ON THIS REEL
      </p>
      <h1 className="text-4xl font-bold tracking-tight text-foreground">
        That frame isn&apos;t on the desk
      </h1>
      <p className="mx-auto max-w-md text-muted-foreground">
        The page you asked for doesn&apos;t exist here. The clipper
        itself is one click away — your video, your cut, no account
        needed to try.
      </p>
      <p className="flex flex-wrap justify-center gap-3">
        <Link
          href="/create"
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-primary px-6 py-3 font-semibold text-on-primary transition-colors duration-200 hover:opacity-90"
        >
          Open the clipper
        </Link>
        <Link
          href="/"
          className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-border bg-card px-6 py-3 font-semibold text-foreground transition-colors duration-200 hover:bg-muted"
        >
          Back to the homepage
        </Link>
      </p>
    </div>
  );
}
