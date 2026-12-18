import { defineConfig } from 'astro/config';

// Served by GitHub Pages at https://dliu0.github.io/ (repo must be named dliu0.github.io).
// Inline CSS and scripts so the whole page is one self-contained HTML file.
export default defineConfig({
  site: 'https://dliu0.github.io',
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 100000 } },
});
