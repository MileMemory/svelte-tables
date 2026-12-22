# GEMINI.md

@AGENTS.md

## Gemini CLI notes

- Keep shared project instructions in [AGENTS.md](AGENTS.md). Reserve this file for Gemini CLI.
- When gathering context, pair the library with its docs site and check the other two flavors of the same engine.
  For example, compare `packages/*-headless-table/src/lib/` and `apps/*-headless-table-docs/src/content/docs/`.
- Use [the workspace tables](AGENTS.md#what-this-repo-is) to select the npm target. For example,
  `npm run test -w shadcn-svelte-headless-table` tests the library and
  `npm run check -w shadcn-svelte-headless-table-docs` checks its site.
- Review proposed changes with the user before applying them, and only commit when asked.
- Follow the [completion checklist](AGENTS.md#before-you-finish).
