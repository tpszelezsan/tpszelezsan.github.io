# Brief 02 — Hero, Stats, Skills, Contact

Read `AGENTS.md`, `docs/design.md` (sections 2, 3, 5.2, 5.3, 5.8, 5.9, 6) and `src/data/profile.ts` first. The foundation (tokens, `Base`, `Chip`, utilities in `src/styles/global.css`) already exists: reuse it, don't redefine tokens.

## Replace these stubs (only these files)

1. `src/components/Hero.astro` — design §5.2. Data: `profile.firstName`, `profile.rotatingRoles`, `profile.intro`, `profile.location`, `profile.availability`, `profile.email`. The rotating word is a `<span>` list; the script cycles an index every 2400ms, and only when `matchMedia('(prefers-reduced-motion: reduce)')` is false. Give the box a fixed height and a min-width matching the longest role (measure in the script, or use `ch`) so the layout never jumps. Add `aria-live="off"` and expose the full list to screen readers as visually hidden text ("Android engineer, Jetpack Compose nerd, …").
2. `src/components/Stats.astro` — design §5.3, from `profile.stats`.
3. `src/components/Skills.astro` — design §5.8, from `skills`.
4. `src/components/Contact.astro` — design §5.9, from `profile.email`, `profile.links` (LinkedIn and GitHub only; Email is the big button), `profile.education`, `profile.languages`. The copy button is a `<a href="mailto:…">` that a script upgrades: on click, if `navigator.clipboard` exists, prevent default, copy, and set the text to "Copied!" for 2s; on any error fall back to the link.

## Acceptance

- `pnpm check`, `pnpm build`, `pnpm format:check` pass.
- Matches design §5.2, 5.3, 5.8 and 5.9 in light and dark themes, at 375px, 768px and 1280px, with no horizontal scroll.
- With reduced motion: no cycling, no float, no marquee movement.
- Keyboard: every button and link is reachable and shows the focus ring.
