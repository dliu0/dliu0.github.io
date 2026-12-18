# darren-website

Darren Liu's personal site, built with [Astro](https://astro.build).

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:4321
npm run build    # static site in dist/
```

## Where things live

- `src/data/content.ts`: all the text (about, experience, publications, projects, links)
- `src/components/Skyline.astro`: the city scene at the top (day/night; click the sun or moon to switch)
- `src/pages/index.astro`: page layout and styles
- `src/styles/global.css`: colors and fonts for light and dark mode
- `public/`: photo, logos, resume PDF

The page has `noindex` set while the site is private; remove it in `src/layouts/Base.astro` at launch.

## Deploying

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages on every push to `main`
(https://dliu0.github.io/; the repo must be named `dliu0.github.io`). It does nothing useful until Pages is turned on in the repo's
Settings → Pages (Source: GitHub Actions). Until then the deploy job fails; the build job still checks the site builds.
