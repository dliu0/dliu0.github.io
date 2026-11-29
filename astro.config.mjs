import { defineConfig } from 'astro/config';

// Inline CSS and scripts so the whole page is one self-contained HTML file.
export default defineConfig({
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 100000 } },
});
