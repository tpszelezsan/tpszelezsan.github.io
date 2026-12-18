# Agent rules

A static personal portfolio built with Astro 7, deployed to GitHub Pages at https://tpszelezsan.github.io.

## Sources of truth

- Content: `src/data/profile.ts`. Never hard-code CV content in components; read it from there. Never render `review` fields.
- Design: `docs/design.md`. Follow it exactly; if something is unclear, choose the simplest option that matches it.

## Stack rules

- Astro components (`.astro`) and plain TypeScript only. No React, Vue, Svelte, Tailwind or new dependencies.
- Styles: global tokens in `src/styles/global.css`; component styles in scoped `<style>` blocks.
- Interactivity: small `<script>` blocks inside components. Everything must work without JavaScript (progressive enhancement).
- Respect `prefers-reduced-motion` and keep WCAG AA contrast.

## Checks (all must pass)

```sh
pnpm check         # astro check (types)
pnpm build         # static build
pnpm format:check  # prettier
```

Run `pnpm exec prettier --write <file>` on the files you change.

## Working rules for workers

- Edit files only with the edit/write tools. Never use `sed`, `rm` or `mv`.
- Run one simple shell command per call: no `;`, `&&`, `|`, redirects or `2>/dev/null`.
- Use the built-in search tool, never `grep`/`rg` in the shell. One fixed term per search, no `|` in patterns.
- No absolute paths. Never install packages, commit or push.

## Dev server

`pnpm dev` (or `astro dev --background`; manage it with `astro dev stop` / `status` / `logs`). Docs: https://docs.astro.build
