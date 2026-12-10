import type { MetadataRoute } from "next";

const base =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://ai-video-clipper-dipeshkarki8292-3476s-projects.vercel.app";

/**
 * Sitemap (ClipForge Phase 24). /publish, /accounts and /analytics
 * are sign-in-gated and empty for guests, so they are not indexed.
 * lastModified is a fixed deploy date, not new Date(): the old code
 * claimed every page was freshly updated daily although nothing had
 * deployed since 8 Nov 2026. Update LAST_MODIFIED on each deploy
 * that changes public pages.
 */
const LAST_MODIFIED = new Date("2026-12-10");

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/create", "/generate", "/how-it-works", "/faq", "/pricing", "/privacy", "/terms", "/contact", "/copyright", "/cookies", "/acceptable-use", "/report"];
  return pages.map((p) => ({
    url: `${base}${p}`,
    lastModified: LAST_MODIFIED,
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.7,
  }));
}
