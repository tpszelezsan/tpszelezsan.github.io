# Brief 06 — App visuals and timeline years

Read `AGENTS.md`, `docs/design.md` (sections 5.4, 5.5, 5.6, 5.7, 9 and 10) and `src/data/profile.ts` (types `App`, `Screenshot`; fields `icon`, `screenshots`, `availability`) first. Assets already exist under `public/apps/<slug>/`.

## Change (only these files)

1. Create `src/components/AppIcon.astro` (design §9).
2. `src/components/DeviceMockup.astro`: add the optional `screenshot` prop (§9).
3. `src/components/AppCard.astro`: compact cards use AppIcon instead of the monogram badge; featured cards pass the first phone screenshot to DeviceMockup.
4. `src/components/TimelineItem.astro`: mini app cards use AppIcon (32px) instead of the accent swatch.
5. `src/components/Timeline.astro`: year labels use the end year (§10).
6. `src/pages/apps/[slug].astro`: hero AppIcon + screenshot mockup + availability pill, and the new Screens section with the dialog lightbox (§9). Put the lightbox script in this page.

## Acceptance

- `pnpm check`, `pnpm build`, `pnpm format:check` pass.
- Apps without icon/screenshots (e.g. `rubin`, `kodak-editor`) look exactly as before, apart from the availability pill.
- The timeline rail reads 2026, 2025, 2024, 2023, 2022, 2019, 2017, 2016, 2014 from top to bottom.
- No horizontal page scroll at 375px (the screenshot strip scrolls inside itself).
- Lightbox: keyboard operable (focus moves into the dialog, Esc closes, arrows switch, focus returns to the clicked image).
