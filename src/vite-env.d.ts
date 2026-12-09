/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public origin of the SketchFlow-AI showcase. Optional: the Work card links to GitHub without it. */
  readonly VITE_SKETCHFLOW_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
