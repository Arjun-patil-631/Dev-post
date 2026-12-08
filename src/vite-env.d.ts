/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GRID_API_KEY?: string;
  readonly VITE_GRID_API_URL?: string;
  readonly VITE_LLM_API_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
