import { defineConfig } from 'vite';

/**
 * BASE_PATH is injected by the GitHub Pages workflow (e.g. "/my-repo/").
 * Locally it falls back to "/" so `npm run dev` serves at http://localhost:5173/.
 */
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  base,
  server: {
    port: 5173,
    open: false,
  },
  preview: {
    port: 4173,
  },
  build: {
    target: 'es2020',
    cssCodeSplit: false,
    assetsInlineLimit: 4096,
  },
});
