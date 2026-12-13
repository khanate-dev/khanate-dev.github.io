# khanate.pk

The Khanate website: the home page, and the page and privacy policy for Tethered. Built with [Astro](https://astro.build) and deployed to GitHub Pages by [the deploy workflow](.github/workflows/deploy.yml) on every push to `main`.

## Working on it

Needs pnpm. The Node and pnpm versions are set only in `devEngines` in `package.json`; pnpm switches to that pnpm and downloads that Node by itself.

```sh
pnpm install
pnpm dev       # http://localhost:4321
pnpm build     # type-checks, then builds to dist/
pnpm preview   # serves dist/; the CSP only applies here, not in dev
```

## Where things are

- `src/pages/`: one file per page. The privacy policy is Markdown (`tethered/privacy.md`); its text is kept in sync with `docs/privacy.html` in the tethered repo.
- `src/layouts/`: `BaseLayout` (head, share card, font, CSP-friendly prefetch rules), `TetheredLayout` (header and footer), `PolicyLayout` (the privacy policy).
- `src/components/`: the draggable K, the theme switch, the screenshot gallery and viewer.
- `src/data/tethered.ts`: screenshots, worlds and features.
- `src/styles/global.css`: brand colours, the theme switch and shared pieces.
- `src/assets/`: images and fonts that Astro optimises. `src/assets/brand/` holds the logo exports from Figma.
- `public/`: files served as they are: `CNAME`, `app-ads.txt`, icons and share cards.
