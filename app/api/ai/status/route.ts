import { NextResponse } from "next/server";
import { getKey } from "@/lib/ai/providers";

/**
 * GET /api/ai/status — honest AI availability, key presence only.
 *
 * Returns booleans, never key values. "connected" means the server
 * holds a key for that capability, so the matching route can answer
 * instead of 503 — it does not promise a provider will succeed on a
 * given call. Verified live 2026-11-18: Groq is live (transcription,
 * highlights, script, translation return 200); voiceover, music
 * detection and diarization have no key and honestly 503.
 */
export function GET() {
  const llm = Boolean(
    getKey("GROQ_API_KEY") ||
      getKey("GEMINI_API_KEY") ||
      getKey("OPENROUTER_API_KEY"),
  );
  return NextResponse.json({
    transcription: Boolean(getKey("GROQ_API_KEY")),
    highlights: llm,
    script: llm,
    translation: llm,
    voiceover: Boolean(getKey("ELEVENLABS_API_KEY")),
    musicDetection: Boolean(getKey("AUDD_API_TOKEN")),
    diarization: Boolean(
      getKey("DIARIZATION_PROVIDER") && getKey("DIARIZATION_API_KEY"),
    ),
  });
}
