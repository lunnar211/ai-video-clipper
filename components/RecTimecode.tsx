"use client";

import { useEffect, useState } from "react";

/**
 * Live "REC ● 00:00:00" timecode motif (ClipForge Phase 24). The record
 * dot stops being a static bullet: it ticks once a second from the
 * moment the panel mounts, in monospace timecode. It is a motif, not
 * a recording indicator — nothing is being recorded.
 */
export default function RecTimecode({ label = "REC" }: { label?: string }) {
  const [seconds, setSeconds] = useState(0);
  useEffect(() => {
    const timer = window.setInterval(
      () => setSeconds((s) => s + 1),
      1000,
    );
    return () => window.clearInterval(timer);
  }, []);
  const hh = String(Math.floor(seconds / 3600)).padStart(2, "0");
  const mm = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  return (
    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-widest text-foreground">
      <span aria-hidden="true" className="inline-block h-2.5 w-2.5 animate-pulse rounded-full bg-accent" />
      {label} {hh}:{mm}:{ss}
    </span>
  );
}
