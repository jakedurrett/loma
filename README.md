# Loma Academy

The site for Loma Academy, built on [EmDash](https://docs.emdashcms.com/) (Astro on Cloudflare Workers, D1 and R2).

## How the content works

Every word, image and link a visitor sees comes from the CMS at `/_emdash/admin`.

- **Pages.** One collection. Each page is a stack of section blocks (Page header, Section, Card grid, Schedule, Questions, Form and so on), so every page has its own structure. The page with the slug `home` is served at `/`.
- **Menus.** `primary` (main nav), `action` (Enroll button), `secondary` (extra links in the mobile menu), `contact` and `legal` (footer).
- **Widget areas.** `announcement` (the bar above the header), `footer-brand` and `footer-info`.
- **Site settings.** Title, tagline, logo and favicon.

The only text in code is interface chrome for screen readers and controls, in `src/ui.ts`.

## Code map

- `src/blocks/` has one component per block type, registered in `src/blocks/index.ts`.
- `src/components/` holds the header with the mobile menu, the footer and small shared pieces.
- `src/styles/global.css` holds the design tokens from the Figma file (color, type, spacing) and the shared layout rules.
- `seed/seed.json` defines the block types, the Pages collection, menus, widgets and the launch content.

## Local development

```bash
pnpm install
pnpm dev
```

Put the launch photos, logos and PDFs in `seed/media/` (kept out of git) before the first run. Then open `http://localhost:4321/_emdash/api/setup/dev-bypass?redirect=/_emdash/admin`, which applies the seed with its content and signs you in. Seeds can't set the logo, the favicon or the footer logo, so upload those once in the admin under Settings and Widgets.

## Deploying

Workers Builds deploys from git: the `site-build` branch goes to the staging preview, and `main` goes to production. Never run `pnpm deploy` or the Deploy to Cloudflare button for this site. Content moves between environments with `emdash site export` and `emdash site import`.
