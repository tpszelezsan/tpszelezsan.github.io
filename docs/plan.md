# Plan

## Decisions (18 Dec 2026)

| Topic                   | Decision                                                                                                                                                                                                                                             |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Hosting                 | GitHub Pages from the public repo `tpszelezsan/tpszelezsan.github.io`, deployed by a GitHub Actions workflow on every push to `main`. Root URL https://tpszelezsan.github.io. A custom domain can be added later (CNAME + DNS) with no code changes. |
| Alternatives considered | Cloudflare Pages (preview URLs for each PR, fastest CDN) and Netlify/Vercel (free tiers). Not needed for a static personal site; GitHub Pages keeps source and hosting in one place.                                                                 |
| Framework               | Astro 7 static output, zero framework JS, TypeScript 6 (for `astro check`).                                                                                                                                                                          |
| Content                 | `src/data/profile.ts`, merged from all seven CVs in `~/Downloads`. Conflicts are flagged with `review` fields.                                                                                                                                       |
| Showcase                | All employer apps + CASES.                                                                                                                                                                                                                           |
| Style                   | "Playful bold" (see `docs/design.md`).                                                                                                                                                                                                               |
| Privacy                 | The phone number is not published; contact is through email, LinkedIn and GitHub.                                                                                                                                                                    |
| Delivery                | Conductor (`mcp__conductor__*`) delegates each brief to an OpenCode worker (`opencode-go/deepseek-v4.1-flash`); the orchestrator reviews, lands and opens PRs.                                                                                       |

## Work breakdown

| #   | Brief                                                                                                             | Depends on | Files                                                                                                                                                                                   |
| --- | ----------------------------------------------------------------------------------------------------------------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | [Foundation](../briefs/01-foundation.md): tokens, fonts, layout, header, footer, theme, dates, page skeleton, 404 | —          | `src/styles/`, `src/layouts/`, `src/lib/`, `src/components/{Header,ThemeToggle,Footer,Chip}.astro`, section stubs, `src/pages/index.astro`, `src/pages/404.astro`, `public/favicon.svg` |
| 2   | [Hero, Stats, Skills, Contact](../briefs/02-hero-stats-skills-contact.md)                                         | 1          | `src/components/{Hero,Stats,Skills,Contact}.astro`                                                                                                                                      |
| 3   | [Timeline](../briefs/03-timeline.md)                                                                              | 1          | `src/components/Timeline*.astro`                                                                                                                                                        |
| 4   | [Apps + detail pages](../briefs/04-apps.md)                                                                       | 1          | `src/components/{Apps,AppCard,DeviceMockup}.astro`, `src/pages/apps/[slug].astro`                                                                                                       |
| 5   | Polish pass: visual review in a browser at 375 / 768 / 1280 px in both themes, then fix-up briefs                 | 2–4        | —                                                                                                                                                                                       |

Briefs 2–4 run in parallel after 1 lands, because each replaces only its own stub components.

## Orchestrator checklist per brief

1. `delegate` with the brief's text as the description, `files`, `acceptance`, and `done_when` = the repo checks (Conductor reads `.conductor.json`).
2. Read the report and the `diff`; check every `!` flag.
3. `revise` until it matches `docs/design.md`.
4. `land` on a `feat/<brief>` branch, `open_pr`, review in a browser, then merge. The merge deploys to Pages.

## Status (18 Dec 2026)

- Done by the orchestrator: scaffold, content (`src/data/profile.ts`), design spec, briefs, `.conductor.json`, Pages workflow. The repo is public at `tpszelezsan/tpszelezsan.github.io`, Pages builds from Actions, and the placeholder is live.
- Next: start Claude Code in this folder so `.mcp.json` loads Conductor, then delegate brief 01; after it lands, briefs 02–04 in parallel.
- CV conflicts resolved by Tamas (19 Dec): TensorPass dates are correct (ScreamingBox Mar 2021 – Dec 2022), Finshape stays, Supercharge and INFI both correct, show github.com/sztomek, CASES role and casesdental.com link approved.
