import zaGovorScreenshot from "@/assets/projects/za-govor.webp";
import worldHistorianScreenshot from "@/assets/projects/world-historian.webp";
import sketchflowScreenshot from "@/assets/projects/sketchflow-ai.webp";
import type { SupportedLanguages } from "@/i18n";

/** Keys under `work.projects.*` in the locale files. */
export type ProjectId = "zaGovor" | "worldHistorian" | "sketchflow";

/** Keys under `work.status.*` in the locale files. */
export type ProjectStatus = "inDevelopment" | "sideProject";

export interface Project {
  id: ProjectId;
  status: ProjectStatus;
  /** 16:10 screenshot (1200×750 WebP) of the project's landing view. */
  screenshot: string;
  /**
   * Public deployment. Omit when there is none — the screenshot then links to
   * `repoUrl` instead, so the image area is always clickable.
   */
  liveUrl?: string;
  repoUrl: string;
  /**
   * Append the site's `theme` and `locale` as query params to `liveUrl`, so the
   * target opens in the same appearance (SketchFlow showcase reads both).
   */
  forwardsAppearance?: boolean;
  /**
   * Query param the target reads its UI language from, and the site locales it
   * understands. The visitor's locale is added only when it is in `locales`;
   * otherwise the target falls back to its own detection.
   */
  languageParam?: { name: string; locales: readonly SupportedLanguages[] };
  /** Tech names — not translated. */
  stack: readonly string[];
}

/**
 * SketchFlow's public origin lives in the Vercel env (see `.env.example`), not
 * in source. Missing or malformed → no live link; the card falls back to GitHub.
 */
const sketchflowLiveUrl = ((): string | undefined => {
  const raw = import.meta.env.VITE_SKETCHFLOW_URL?.trim();
  if (!raw) return undefined;
  try {
    return new URL(raw).toString();
  } catch {
    return undefined;
  }
})();

/** Work page cards, in display order. */
export const projects: readonly Project[] = [
  {
    id: "zaGovor",
    status: "inDevelopment",
    screenshot: zaGovorScreenshot,
    liveUrl: "https://dkirbi.github.io/za-govor/",
    repoUrl: "https://github.com/DKirbi/za-govor",
    stack: ["JavaScript", "CSS", "Capacitor"],
  },
  {
    id: "worldHistorian",
    status: "sideProject",
    screenshot: worldHistorianScreenshot,
    liveUrl: "https://dkirbi.github.io/world-historian/",
    repoUrl: "https://github.com/DKirbi/world-historian",
    // The timeline is written in English and Slovenian (`?lang=en|sl`).
    languageParam: { name: "lang", locales: ["en", "sl"] },
    stack: ["React", "TypeScript", "D3", "Zustand"],
  },
  {
    id: "sketchflow",
    status: "sideProject",
    screenshot: sketchflowScreenshot,
    liveUrl: sketchflowLiveUrl,
    repoUrl: "https://github.com/DKirbi/SketchFlow-AI",
    forwardsAppearance: true,
    stack: ["React", "TypeScript", "Storybook", "Radix UI"],
  },
];
