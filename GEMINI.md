# GEMINI.md

@AGENTS.md

## Gemini CLI notes

- Keep shared project instructions in [AGENTS.md](AGENTS.md). Reserve this file for Gemini CLI.
- When updating examples, compare the three flavors of the same engine. For Headless, check imports against
  `packages/*-headless-table/src/lib/index.ts` and compare the live examples in
  `apps/*-headless-table-docs/src/examples/` with the snippets in each site's `src/content/docs/`.
- Use [the workspace tables](AGENTS.md#what-this-repo-is) to select the npm target. For shadcn Headless,
  run `npm run test -w shadcn-svelte-headless-table` for the library and
  `npm run check -w shadcn-svelte-headless-table-docs` for its site. Follow the
  [docs workflow](AGENTS.md#docs-workflow) for production builds and generated API pages.
- Review proposed changes with the user before applying them, and only commit when asked.
- Follow the [completion checklist](AGENTS.md#before-you-finish).
