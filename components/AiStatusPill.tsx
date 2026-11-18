"use client";

import { useEffect, useState } from "react";

type AiStatus = {
  transcription: boolean;
  highlights: boolean;
  script: boolean;
  translation: boolean;
  voiceover: boolean;
  musicDetection: boolean;
  diarization: boolean;
};

/**
 * AI-status pill (ClipForge Phase 24). Probes GET /api/ai/status and
 * states, up front, which AI capabilities are connected and which are
 * not — so nobody discovers voiceover/music/diarization are missing
 * only after clicking and getting a 503. Never claims "all green":
 * the not-connected list is shown in the same pill.
 */
export default function AiStatusPill() {
  const [status, setStatus] = useState<AiStatus | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/ai/status")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("status failed"))))
      .then((data: AiStatus) => {
        if (!cancelled) setStatus(data);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (failed) {
    return (
      <p className="rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">
        AI status could not be checked just now. Transcription,
        highlights, script and translation are connected on the server;
        voiceover, music detection and diarization are not — try the
        button and the tool will say so honestly if it fails.
      </p>
    );
  }
  if (!status) {
    return (
      <p className="rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">
        Checking which AI features are connected…
      </p>
    );
  }

  const on: string[] = [];
  if (status.transcription) on.push("transcription");
  if (status.highlights) on.push("highlights");
  if (status.script) on.push("script");
  if (status.translation) on.push("translation");
  const off: string[] = [];
  if (!status.voiceover) off.push("voiceover");
  if (!status.musicDetection) off.push("music detection");
  if (!status.diarization) off.push("diarization");

  return (
    <p className="rounded-lg border border-border bg-card p-4 text-sm text-foreground">
      <span aria-hidden="true" className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-accent" />
      <strong>AI connected:</strong>{" "}
      {on.length > 0 ? on.join(", ") : "nothing yet"}
      {off.length > 0 && (
        <>
          {" · "}
          <span className="text-muted-foreground">
            Not connected yet: {off.join(", ")}.
          </span>
        </>
      )}
    </p>
  );
}
