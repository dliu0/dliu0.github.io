import { defineConfig } from 'astro/config';

// Served by GitHub Pages at https://dliu0.github.io/darren-website/.
// If the site moves to a custom domain or a dliu0.github.io repo, set base to '/'.
// Inline CSS and scripts so the whole page is one self-contained HTML file.
export default defineConfig({
  site: 'https://dliu0.github.io',
  base: '/darren-website',
  build: { inlineStylesheets: 'always' },
  vite: { build: { assetsInlineLimit: 100000 } },
});
