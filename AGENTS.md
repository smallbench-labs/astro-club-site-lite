# AGENTS.md — Astro Club Site Lite

Guidance for AI coding agents working in this repo.

- Astro 7 (static), Tailwind CSS 4, TypeScript strict, Node 22 (`.nvmrc`). One page (`/`) + 404. No client JavaScript.
- Data: `src/club.config.ts` (club, team, colours, ground, training, about, join, `asOf`, `tableAsOf`), `src/content/fixtures.yaml`, `src/content/table.yaml` (manual snapshot). Schemas in `src/content.config.ts`.
- Design as in the paid Club Site (“fixture card & honours board”): Sofia Sans Extra Condensed (display, numbers via `.num`), Atkinson Hyperlegible Next (text); tokens `paper`, `paper-2`, `ink`, `ink-2`, `line`, `club-1`, `club-2`, `club-text`; shield crest only. Radius 0, no shadows, no gradients, no photos, no AI or stock imagery.
- Results are never shown by colour alone (W/D/L letters, “Postponed”). Tables use caption and `scope`.
- Demo content is fictional and was checked against real clubs and places (2026-11-26); contact stays `@example.org`. Theme author: Formchime / Smallbench Labs — no personal names or personal email addresses.
- Paid-only features (many teams, CSV, validation, computed tables, .ics, print cards, club pages) stay out of Lite.
- Before finishing: `npm test`, `npx astro check` (0/0/0), `npm run build`, Lighthouse ≥ 95 ×4.
