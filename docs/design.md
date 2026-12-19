# Design spec — "Playful bold"

The single source of truth for how the site looks and behaves. Briefs in `briefs/` refer to sections of this file.

## 1. Principles

- **Bold, warm, a little cheeky.** Huge display type, colour-blocked cards, thick ink outlines, hard offset shadows, a few floating "stickers". Think neo-brutalist, but friendly.
- **Content first.** Everything renders from `src/data/profile.ts`. No copy is hard-coded in components except section headings and button labels.
- **Zero framework JS.** Astro components only. Interactivity uses small `<script>` blocks (Astro bundles them). No React, Vue or Tailwind.
- **Accessible and calm on request.** WCAG AA contrast, keyboard-operable everything, `prefers-reduced-motion` disables every animation.
- **Fast.** Static output, self-hosted variable fonts, no images required.

## 2. Tokens (`src/styles/global.css`)

Define on `:root`, override under `:root[data-theme="dark"]` and under `@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { … } }`.

| Token                              | Light     | Dark      |
| ---------------------------------- | --------- | --------- |
| `--bg`                             | `#FFF8EE` | `#15120F` |
| `--surface`                        | `#FFFFFF` | `#221E1A` |
| `--ink`                            | `#14110F` | `#FFF3E0` |
| `--muted`                          | `#5C554D` | `#B8AE9F` |
| `--line` (borders, shadows)        | `#14110F` | `#FFF3E0` |
| `--on-accent` (text on any accent) | `#14110F` | `#14110F` |

Accents (same in both themes): `--tomato #FF5A3C`, `--violet #8A6DFF`, `--lime #B8F03C`, `--sky #3CB4FF`, `--sun #FFC83C`, `--pink #FF7AC6`, `--mint #3CE0B0`, `--orange #FF9A3C`.

Each component that takes an `accent` prop sets `style={`--accent: var(--${accent})`}` and uses `var(--accent)` inside.

Shape and depth:

- `--radius: 18px`, `--radius-sm: 10px`, `--radius-pill: 999px`
- `--border: 2.5px solid var(--line)`
- `--shadow: 6px 6px 0 var(--line)`, `--shadow-hover: 9px 9px 0 var(--line)`
- Interactive cards: on hover/focus-visible `transform: translate(-3px, -3px)` and `box-shadow: var(--shadow-hover)`, `transition: 160ms ease`.

Spacing scale: `--space-1` … `--space-8` = 4, 8, 12, 16, 24, 32, 48, 80 px. Content max width `--content: 1160px`, side padding `clamp(16px, 4vw, 40px)`.

## 3. Typography

- Display: `Bricolage Grotesque Variable` (`@fontsource-variable/bricolage-grotesque`), weight 700–800, `letter-spacing: -0.035em`, `line-height: 0.95`.
- Body: `Inter Variable` (`@fontsource-variable/inter`), 17px base, `line-height: 1.6`.
- Mono (dates, chips, labels): `JetBrains Mono Variable` (`@fontsource-variable/jetbrains-mono`), 13–14px, uppercase labels with `letter-spacing: 0.06em`.
- Scale: hero `clamp(3.2rem, 10vw, 8.5rem)`, h2 `clamp(2.4rem, 6vw, 4.5rem)`, h3 `clamp(1.5rem, 3vw, 2.1rem)`.

Import the three fonts once in `src/layouts/Base.astro` frontmatter (`import '@fontsource-variable/inter';` etc.).

## 4. Page map

- `/` — Header, Hero, Stats, Timeline (`#work`), Apps (`#apps`), Skills (`#skills`), Contact (`#contact`), Footer.
- `/apps/[slug]/` — one page per entry in `apps`, generated with `getStaticPaths`.
- `/404` — playful "lost in the backstack" page with a button home.

## 5. Components

All in `src/components/`. Each receives typed props from `src/data/profile.ts` types.

### 5.1 Header + ThemeToggle

Sticky, `backdrop-filter: blur(10px)`, background `color-mix(in srgb, var(--bg) 80%, transparent)`, bottom border appears after scrolling 8px. Left: wordmark `tamas.` in display font with the dot in `--tomato`, linking to `/`. Right: nav links Work, Apps, Skills, Contact (on `/apps/*` they point to `/#work` etc.), and a theme toggle button (sun/moon inline SVG, `aria-label="Toggle dark mode"`). Below 720px the nav links collapse into a "Menu" button opening a full-width panel. A visually hidden "Skip to content" link comes first.

Theme: an inline script in `<head>` (`is:inline`) reads `localStorage.theme` inside try/catch and sets `document.documentElement.dataset.theme` before paint. The toggle switches between light and dark and stores the choice.

### 5.2 Hero

- Mono eyebrow: `profile.location · profile.availability` in a pill sticker rotated -3deg with a pulsing green dot.
- `<h1>`: "Hi, I'm Tamas." on line one; line two: "I'm a" followed by a highlighted word box (accent background, ink border, slight rotation) that cycles through `profile.rotatingRoles` every 2.4s with a vertical slide; reduced motion shows the first role only. The box must not change layout height while cycling.
- `profile.intro` paragraph, max 60ch, `--muted`.
- Two buttons: primary "See my work ↓" (`#work`, ink background, bg-coloured text) and secondary "Say hello" (`mailto:`, surface background). Both use the card hover lift.
- Decorative stickers (`aria-hidden`), absolutely positioned on wide screens, hidden below 720px: a sun-coloured 8-point star, a pink circle with "14+ yrs" text, a sky squiggle line. Each floats gently (6s ease-in-out infinite, 8px).

### 5.3 Stats

A 4-column grid (2 columns below 900px, 1 below 480px) of tiles from `profile.stats`. Tile i uses accents `tomato, sun, sky, mint` in order. Big value in display font (clamp 2.6–4rem), label in body text. Tiles have the border + shadow and a small alternate rotation (-1.5deg, 1deg, -1deg, 1.5deg); on hover they straighten.

### 5.4 Timeline (`#work`)

- Heading "Where I've been" with a mono kicker "Experience · 2012 → 2026".
- Filter chips: All, Full-time, Contract, Earlier (`<button aria-pressed>`); filtering hides non-matching items with `hidden`. An "Expand all / Collapse all" text button sits at the right.
- Layout: a vertical 4px `--line` rail on the left; every item has a 22px node (accent fill, ink border) on the rail. A mono year label appears on the rail whenever the start year changes from the previous item.
- Item card: header band in the item's accent containing company (h3, display font), `companyNote`, a kind badge (pill), and the date range plus duration in mono (`Jun 2022 – Nov 2026 · 4 yrs 6 mos`). Body: `summary`. Then a full-width toggle button "Show details" / "Hide details" with a rotating `+` icon (`aria-expanded`, `aria-controls`).
- Expanded region animates open with `display:grid; grid-template-rows: 0fr → 1fr` (220ms). Contents: each role (title, team, dates) with its highlights as a list using accent square bullets; tech chips; if `apps` is non-empty, "Apps from this chapter" with mini app cards (accent swatch + name + tagline) linking to `/apps/<slug>/`.
- Each item has `id={experience.id}`. On load, if `location.hash` matches an item, expand it and scroll to it.
- Items fade and slide up 16px when they enter the viewport (IntersectionObserver, once). Without JS everything is visible and expanded regions are open (progressive enhancement: the script adds a `js` class to `<html>` and only then collapses).

### 5.5 Apps (`#apps`)

- Heading "Things I've built" with kicker "Apps · products · platforms".
- Featured apps (`featured: true`) first, in a 2-column grid (1 column below 900px). A featured card has the app accent as background, name in display font, tagline, platform chips, a "status" sticker if set, a `DeviceMockup` on the right that tilts 4deg on hover, and "Explore →".
- Remaining apps in a 3-column grid (2 below 900px, 1 below 560px) of smaller surface cards: accent monogram badge, name, tagline, client in mono, "Explore →".
- The whole card is one link to `/apps/<slug>/`.

### 5.6 DeviceMockup

Pure CSS phone: 9:19 aspect ratio, radius 34px, ink border 3px, a dynamic-island pill at the top. The screen is a diagonal gradient from the accent to a 30% darker mix (`color-mix(in srgb, var(--accent) 70%, black)`). Centred: `monogram` in display font (scales so 1–3 characters fit). Below it, three rounded white bars at 60%, 85% and 45% width with 35% opacity, as faux UI. Props: `accent`, `monogram`, `size: 'sm' | 'lg'` (width 140px or 260px). `aria-hidden="true"`.

### 5.7 App detail page (`/apps/[slug]/`)

- "← All apps" link to `/#apps`.
- Hero block: full-bleed accent background with a bottom ink border. Left: name (hero-size display type), tagline, a meta row in mono (role · period · client · status), platform chips. Right: large `DeviceMockup` rotated 4deg. Stacks below 900px.
- Sections on `--bg`, each with an h2:
  1. "The story": `summary` (lead size) and `context`.
  2. "What I built": `built` as an ordered list; each number is a big display-font numeral in the accent.
  3. "Highlights": `features` as cards (skip the section if empty).
  4. Stats tiles (skip if empty), styled like 5.3.
  5. "Stack": `tech` chips.
  6. Links as buttons (skip if empty); external links get `target="_blank" rel="noopener"` and an ↗ glyph.
  7. "Part of" card linking to `/#<experienceId>` with the company name and dates (skip if `experienceId` is null).
- Bottom: previous / next app navigation (wraps around).
- `<title>`: `<name> — Tamas Szelezsan`; meta description = `summary`.

### 5.8 Skills (`#skills`)

- Heading "Toolbox".
- A marquee band: all skills from every group in one row, duplicated for a seamless loop, moving left over 40s, paused on hover. Reduced motion: no animation, wrapping row. `aria-hidden` on the duplicate.
- Below, a masonry-like grid (CSS columns: 3 / 2 / 1) of group cards: group name as a mono label, items as chips. Card accent cycles through the accent list.

### 5.9 Contact (`#contact`)

A big tomato block with border and shadow: "Let's build something great." (h2), a short line ("I'm open to remote roles and contracts."), a large email button that copies the address to the clipboard and shows "Copied!" for 2s (falls back to `mailto:` without JS or clipboard), and LinkedIn / GitHub buttons. Underneath, in small mono: education and languages.

### 5.10 Footer

One line: "© 2026 Tamas Szelezsan · Built with Astro · Hosted on GitHub Pages", plus a "Back to top ↑" link.

### 5.11 Chip

Mono, 13px, pill, `--border`, surface background, 4px 10px padding. Variant `accent` fills with `var(--accent)`.

## 6. Motion

Default durations: 160ms (hover), 220ms (expand), 600ms (reveal). Every animation and transition is disabled under `@media (prefers-reduced-motion: reduce)`.

## 7. Head and SEO

`Base.astro` props: `title`, `description`, optional `accent` (sets `<meta name="theme-color">`). Render a canonical URL from `Astro.site`, Open Graph and Twitter meta (no image yet), `lang="en"`, and the SVG favicon `public/favicon.svg` (a tomato rounded square with a cream `t.`).

## 8. Content rules

- Never render `review` fields.
- Dates come from `src/lib/dates.ts`: `formatMonth('2022-06') → 'Jun 2022'`, `formatRange(start, end)`, `formatDuration(start, end) → '4 yrs 6 mos'` (inclusive months; omit a zero part; singular "yr"/"mo").
- Kind labels: `full-time → Full-time`, `contract → Contract`, `earlier → Earlier`.

## 9. App visuals (added 19 Dec 2026)

Apps may carry `icon` (store icon, square webp), `screenshots` (`{ src, alt, device: 'phone' | 'tv' }[]`) and `availability` (text for apps without a public listing). Every visual degrades to the monogram design when absent.

- **AppIcon** (`src/components/AppIcon.astro`): props `app`, `size` (px). Renders the icon in a rounded square (radius 22% of size, `--border`, small hard shadow); without an icon it renders the existing accent monogram badge. Used in compact app cards, timeline mini cards and the detail hero.
- **DeviceMockup**: new optional `screenshot` prop (`Screenshot`). When given, the phone screen shows the image (`object-fit: cover; object-position: top`) instead of the gradient + monogram + faux bars; keep the dynamic island on top. A `device: 'tv'` screenshot is never passed to the phone.
- **Featured app card**: its DeviceMockup uses the app's first phone screenshot.
- **Detail hero**: the AppIcon (72px) sits above the name; the DeviceMockup uses the first phone screenshot. When `availability` is set, show it as a pill in the meta row.
- **Screens section** on the detail page (after "The story"; skipped when there are no screenshots): h2 "Screens". Phone screenshots in a horizontal scroll-snap strip (each 220px wide, 9:19.5, radius 22px, `--border`, hard shadow, `loading="lazy"`), with visible scrollbar hidden and keyboard-scrollable (`tabindex="0"`, `aria-label`). TV screenshots below under an h3 "On the big screen": 16:9 frames, 2 columns (1 on mobile). Clicking any screenshot opens a `<dialog>` lightbox with the full image, its alt text as caption, prev/next buttons, arrow keys, Esc and backdrop click to close; without JS the images are plain links to the file.
- Images always have `alt`, `width`/`height` or `aspect-ratio` set to avoid layout shift, and `decoding="async"`.

## 10. Timeline years (amended)

The rail year label shows the item's **end** year (items are sorted newest end date first), printed whenever it differs from the previous visible item's end year. The kicker stays "Experience · 2012 → 2026".
