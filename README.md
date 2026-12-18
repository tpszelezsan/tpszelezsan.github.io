# tpszelezsan.github.io

Personal portfolio of Tamas Szelezsan, Senior Android / Mobile Engineer. Live at **https://tpszelezsan.github.io**.

- Content: [`src/data/profile.ts`](src/data/profile.ts) (merged from my CVs; `review` fields mark facts to double-check)
- Design: [`docs/design.md`](docs/design.md)
- Work plan: [`docs/plan.md`](docs/plan.md) and [`briefs/`](briefs)

## Develop

```sh
pnpm install
pnpm dev            # http://localhost:4321
pnpm check && pnpm build && pnpm format:check
```

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`.
