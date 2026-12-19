# Brief 05 — Mobile polish

Two visual fixes found in screenshot review. Change nothing else.

1. `src/components/Hero.astro`: below 720px the rotating role box text is much smaller than the h1 ("I'm a" line), which looks unbalanced. Make the role text at least 0.6em of the h1 size on narrow screens and let the box wrap onto its own line under "I'm a" at full available width, keeping a fixed height so cycling never shifts layout. The longest role ("Kotlin Multiplatform builder", "agentic-workflow tamer") must fit without overflow at 375px; allow the box text to wrap to two lines if needed, with the box height fixed to two lines on mobile.
2. `src/pages/apps/[slug].astro`: below 900px the large DeviceMockup in the hero is nearly full width and pushes the content far down. Cap it at 200px wide below 900px (160px below 480px), centred, with less rotation (2deg).

## Acceptance

- `pnpm check`, `pnpm build`, `pnpm format:check` pass.
- No horizontal scroll at 375px. Desktop (1280px) looks unchanged.
