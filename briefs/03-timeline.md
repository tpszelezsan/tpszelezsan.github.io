# Brief 03 — Timeline

Read `AGENTS.md`, `docs/design.md` (sections 2, 3, 5.4, 5.11, 6, 8) and `src/data/profile.ts` first. Tokens, `Base`, `Chip` and `src/lib/dates.ts` already exist: reuse them.

## Replace / create (only these files)

1. `src/components/Timeline.astro` — the `#work` section: heading, kicker, filter chips, the Expand all button, the rail and the list of items (design §5.4). Items are rendered in the order of `experiences` (newest first). Show a year label on the rail when an item's start year differs from the previous item's.
2. `src/components/TimelineItem.astro` — one experience card with its expandable details. Props: `experience: Experience`, `apps: App[]` (the apps whose slugs are in `experience.apps`, resolved in `Timeline.astro`), `showYear: boolean`.

## Behaviour (one `<script>` in Timeline.astro)

- On start, add class `js` to `document.documentElement`. CSS collapses details only under `.js`, so without JS everything is open and the toggle buttons are hidden.
- Toggle button: flips `aria-expanded` and a `data-open` attribute on the item; CSS animates `grid-template-rows` from `0fr` to `1fr`. The inner wrapper has `overflow: hidden; min-height: 0`.
- Filter chips: exactly one has `aria-pressed="true"`; items whose `data-kind` does not match get `hidden` (All shows every item). Year labels stay attached to their items.
- Expand all / Collapse all: applies to visible items and flips its own label.
- Deep link: if `location.hash` equals an item id on load or on `hashchange`, open that item and `scrollIntoView({ block: 'start' })` (instant when reduced motion is on). Reserve space for the sticky header with `scroll-margin-top: 96px` on items.
- Reveal: IntersectionObserver adds `is-visible` once (fade + 16px rise, 600ms). Skip it under reduced motion.

## Acceptance

- `pnpm check`, `pnpm build`, `pnpm format:check` pass.
- Durations and ranges come from `src/lib/dates.ts` (e.g. Automattic shows `Jun 2022 – Nov 2026 · 4 yrs 6 mos`).
- Works with keyboard only; buttons have accessible names; the details region has `role="region"` and `aria-labelledby` pointing to the company heading.
- App mini cards link to `/apps/<slug>/`.
- Looks right in both themes at 375px, 768px and 1280px with no horizontal scroll.
