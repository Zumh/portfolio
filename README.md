# Minimal engineering portfolio (Astro)

A responsive, dark navy portfolio starter inspired by the visual language and information hierarchy of Brittany Chiang's portfolio. This is an independent implementation, not a copy of her source code.

## Requirements
- Node.js 20.3.0 or newer
- npm

## Run with Docker (recommended for deployment)

Requirements: Docker Engine/Desktop with the Compose plugin.

```bash
docker compose up --build -d
```

Open **http://localhost:8080**. The container builds the Astro site and serves the static output with Nginx.

To stop it:

```bash
docker compose down
```

To rebuild after changing portfolio content or replacing the résumé PDF:

```bash
docker compose up --build -d
```

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Astro (normally http://localhost:4321).

## Build for production

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Personalize it

1. Edit `src/data/site.ts` — name, initials, role, location, contact links, about text, experience, projects, and writing.
2. Replace `public/resume.pdf` with your actual résumé PDF. Keep the filename `resume.pdf`, or change `resume` in `src/data/site.ts`.
3. Replace all sample GitHub/LinkedIn URLs and placeholder descriptions before publishing.
4. Update the page title and description if desired in `src/layouts/BaseLayout.astro`.

## Notes
- The résumé viewer uses the browser's native PDF viewer (`object` element). On browsers that do not display PDFs inline, the Open and Download links remain available.
- No analytics, tracking scripts, or external UI libraries are included.
- Google Fonts are loaded remotely; remove the font links in `BaseLayout.astro` to use system fonts only.
- Do not publish sensitive military, operational, customer, or security-research information. Describe work at a level cleared for public release.
