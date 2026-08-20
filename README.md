# Resume Portfolio

Personal resume and portfolio site built with Astro.

## Structure

```text
src/
  components/
    SiteHeader.astro
  data/
    profile.ts
  layouts/
    Layout.astro
  pages/
    index.astro
    projects/[slug].astro
public/
  projects/
    compounding-helper/
```

Most resume, project, and experience content lives in `src/data/profile.ts`.

## Commands

| Command | Action |
| :-- | :-- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the local development server |
| `npm run build` | Build the production site |
| `npm run preview` | Preview the built site |
