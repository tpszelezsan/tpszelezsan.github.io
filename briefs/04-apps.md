# Brief 04 — Apps grid and app detail pages

Read `AGENTS.md`, `docs/design.md` (sections 2, 3, 5.5, 5.6, 5.7, 5.11, 6, 7, 8) and `src/data/profile.ts` first. Tokens, `Base`, `Chip` and `src/lib/dates.ts` already exist: reuse them.

## Replace / create (only these files)

1. `src/components/DeviceMockup.astro` — design §5.6. Props `accent: Accent`, `monogram: string`, `size?: 'sm' | 'lg'`. Monogram font size: 1 character → 46% of the phone width, 2 → 34%, 3+ → 24% (use a container query unit `cqi` on the phone, with the phone as `container-type: inline-size`).
2. `src/components/AppCard.astro` — props `app: App`, `variant: 'featured' | 'compact'`; the whole card is one `<a>` (design §5.5).
3. `src/components/Apps.astro` — the `#apps` section (design §5.5): featured apps first, then the rest, in `apps` array order.
4. `src/lib/accents.ts` (see below) and `src/pages/apps/[slug].astro` — design §5.7. `getStaticPaths` returns one path for each app with `props: { app, prev, next, experience }`, where prev/next wrap around the `apps` array and `experience` is the matching `experiences` entry or `null`. Use `Base` with `title` = `${app.name} — Tamas Szelezsan`, `description` = `app.summary`, `accent` = the app accent's hex value (add an exported `accentHex: Record<Accent, string>` map to `src/lib/accents.ts` with the hex values from design §2).

## Acceptance

- `pnpm check`, `pnpm build`, `pnpm format:check` pass; the build emits `/apps/<slug>/index.html` for every entry in `apps` (13 today).
- Empty `features`, `stats`, `links` or a null `experienceId` hide their sections (no empty headings).
- The "Part of" card links to `/#<experienceId>`, which opens that timeline item.
- External links open in a new tab with `rel="noopener"`.
- Text on accent backgrounds uses `--on-accent`; contrast passes AA in both themes.
- Looks right in both themes at 375px, 768px and 1280px with no horizontal scroll.
