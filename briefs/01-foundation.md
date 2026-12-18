# Brief 01 — Foundation

Read `AGENTS.md`, `docs/design.md` (sections 2, 3, 4, 5.1, 5.10, 5.11, 6, 7, 8) and `src/data/profile.ts` first.

## Goal

Lay the foundation that every later brief builds on: design tokens, fonts, the base layout, header with theme toggle, footer, the Chip component, date helpers, the home page skeleton with stub sections, and the 404 page.

## Create or replace

1. `src/styles/global.css`
   - All tokens from design §2 (light, `[data-theme="dark"]`, and the `prefers-color-scheme` block guarded by `:root:not([data-theme="light"])`).
   - Modern reset (box-sizing, margin 0, `img` block, smooth scrolling only when motion is allowed).
   - `body`: `background: var(--bg); color: var(--ink);` Inter, 17px, line-height 1.6.
   - Typography classes or element styles for h1/h2/h3 per design §3.
   - Utilities: `.container` (max width `--content`, side padding), `.section` (vertical padding `--space-8`), `.kicker` (mono uppercase label), `.visually-hidden`, `.btn` + `.btn--primary` + `.btn--secondary` with the card hover lift, `.card` (surface, border, radius, shadow).
   - `:focus-visible` outline: 3px solid `var(--tomato)`, offset 3px.
   - The global reduced-motion block from design §6.
2. `src/lib/dates.ts`: `formatMonth`, `formatRange`, `formatDuration` and `kindLabel` exactly as design §8 describes. Pure functions, exported, typed.
3. `src/layouts/Base.astro`: props `title`, `description`, optional `accent`. Imports the three fontsource packages and `../styles/global.css`. Renders head per design §7 including the inline theme script (`is:inline`, try/catch around localStorage). Body: skip link, `<Header />`, `<main id="main"><slot /></main>`, `<Footer />`.
4. `src/components/Header.astro` and `src/components/ThemeToggle.astro` per design §5.1 (mobile menu with `aria-expanded`; Escape closes it; nav links use `/#work` style hrefs so they also work from `/apps/*`).
5. `src/components/Footer.astro` per §5.10.
6. `src/components/Chip.astro` per §5.11: props `label`, optional `accent` (an `Accent` from `profile.ts`).
7. Stub components that later briefs will replace. Each renders `<section id="…" class="section"><div class="container"><h2>…</h2></div></section>`:
   - `Hero.astro` (no id, h1 "Hi, I'm Tamas." instead of h2), `Stats.astro` (no heading, renders nothing visible but a placeholder comment), `Timeline.astro` (`id="work"`, "Where I've been"), `Apps.astro` (`id="apps"`, "Things I've built"), `Skills.astro` (`id="skills"`, "Toolbox"), `Contact.astro` (`id="contact"`, "Let's build something great.").
8. `src/pages/index.astro`: uses `Base` (title "Tamas Szelezsan — Senior Android / Mobile Engineer", description = `profile.intro`) and renders Hero, Stats, Timeline, Apps, Skills, Contact in that order.
9. `src/pages/404.astro`: per design §4, using `Base`.
10. `public/favicon.svg`: per design §7. Delete nothing else in `public/`; if `public/favicon.ico` exists, leave it.

## Acceptance

- `pnpm check`, `pnpm build`, `pnpm format:check` pass.
- The home page shows the header, all stub sections and the footer; the theme toggle switches and persists themes; the mobile menu works at 375px.
- No horizontal scroll at 375px.
- No CV content is hard-coded; anything from the CV is read from `src/data/profile.ts`.
