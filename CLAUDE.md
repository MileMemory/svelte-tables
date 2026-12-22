# CLAUDE.md

@AGENTS.md

## Claude Code notes

- Keep shared project instructions in [AGENTS.md](AGENTS.md). Reserve this file for Claude Code.
- Use `Glob` to find all three flavors of an engine. For example, `packages/*-svgrid-table/src/lib/index.ts`
  finds the SvGrid entry points. Use `Grep` and `Read` to compare them and their matching docs in
  `apps/*-svgrid-table-docs/src/content/docs/`.
- Look up npm workspace names in [the workspace tables](AGENTS.md#what-this-repo-is). For example,
  `npm run check -w bootstrap-svelte-svgrid-table-docs` checks the Bootstrap SvGrid site.
- Review proposed changes with the user before applying them, and only commit when asked.
- Follow the [completion checklist](AGENTS.md#before-you-finish).
