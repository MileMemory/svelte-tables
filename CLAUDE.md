# CLAUDE.md

@AGENTS.md

## Claude Code notes

- Keep shared project instructions in [AGENTS.md](AGENTS.md). Reserve this file for Claude Code.
- For installation changes, use `Glob` to find the three matching manifests, for example
  `packages/*-svgrid-table/package.json`. Use `Read` to compare `peerDependencies` and `src/lib/index.ts`
  with the corresponding `apps/*-svgrid-table-docs/src/content/docs/getting-started/install.mdx` pages.
- Use [the workspace tables](AGENTS.md#what-this-repo-is) to pair the library with its site. For example,
  run `npm run build -w bootstrap-svelte-svgrid-table` before `npm run build -w bootstrap-svelte-svgrid-table-docs`.
  See the [docs workflow](AGENTS.md#docs-workflow) for TanStack API generation.
- Review proposed changes with the user before applying them, and only commit when asked.
- Follow the [completion checklist](AGENTS.md#before-you-finish).
