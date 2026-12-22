# AGENTS.md

Guidance for AI coding agents working in this repository. Humans should read [README.md](README.md) and
[CONTRIBUTING.md](CONTRIBUTING.md); this file is the short version with the things an agent gets wrong most often.

## What this repo is

This npm monorepo pairs nine Svelte 5 table libraries in `packages/` with nine Astro and Starlight sites in `apps/`.

| Library (`packages/`)      | Table logic                         | Components                         | Docs site (`apps/`)             |
| -------------------------- | ----------------------------------- | ---------------------------------- | ------------------------------- |
| `material-tanstack-table`  | TanStack Table V9                   | Svelte Material UI                 | `material-tanstack-table-docs`  |
| `shadcn-tanstack-table`    | TanStack Table V9                   | shadcn-svelte, bits-ui, Tailwind 4 | `shadcn-tanstack-table-docs`    |
| `bootstrap-tanstack-table` | TanStack Table V9                   | Bootstrap 5 (plain markup/classes) | `bootstrap-tanstack-table-docs` |
| `material-headless-table`  | `@humanspeak/svelte-headless-table` | Svelte Material UI                 | `material-headless-table-docs`  |
| `shadcn-headless-table`    | `@humanspeak/svelte-headless-table` | shadcn-svelte, bits-ui, Tailwind 4 | `shadcn-headless-table-docs`    |
| `bootstrap-headless-table` | `@humanspeak/svelte-headless-table` | Bootstrap 5 (plain markup/classes) | `bootstrap-headless-table-docs` |
| `material-svgrid-table`    | `@svgrid/grid`                      | SvGrid with the Material theme     | `material-svgrid-table-docs`    |
| `shadcn-svgrid-table`      | `@svgrid/grid`                      | SvGrid with the shadcn theme       | `shadcn-svgrid-table-docs`      |
| `bootstrap-svgrid-table`   | `@svgrid/grid`                      | SvGrid with the Bootstrap theme    | `bootstrap-svgrid-table-docs`   |

The TanStack packages are Svelte 5 ports of Material React Table v3 (MIT, Kevin Vandy). Keep API names close to it
unless the port needs a Svelte idiom (snippets instead of `renderX`, getters instead of changing option values).

For npm's `-w` flag, insert `svelte-` after the flavor in the folder name. Append `-docs` for the site.

| Folder                              | Workspace / npm name              | Component                | Creator                      |
| ----------------------------------- | --------------------------------- | ------------------------ | ---------------------------- |
| `packages/material-tanstack-table`  | `material-svelte-tanstack-table`  | `MaterialSvelteTable`    | `createMaterialSvelteTable`  |
| `packages/shadcn-tanstack-table`    | `shadcn-svelte-tanstack-table`    | `ShadcnSvelteTable`      | `createShadcnSvelteTable`    |
| `packages/bootstrap-tanstack-table` | `bootstrap-svelte-tanstack-table` | `BootstrapSvelteTable`   | `createBootstrapSvelteTable` |
| `packages/material-headless-table`  | `material-svelte-headless-table`  | `MaterialHeadlessTable`  | `createHeadlessTable`        |
| `packages/shadcn-headless-table`    | `shadcn-svelte-headless-table`    | `ShadcnHeadlessTable`    | `createHeadlessTable`        |
| `packages/bootstrap-headless-table` | `bootstrap-svelte-headless-table` | `BootstrapHeadlessTable` | `createHeadlessTable`        |
| `packages/material-svgrid-table`    | `material-svelte-svgrid-table`    | `MaterialSvGrid`         |                              |
| `packages/shadcn-svgrid-table`      | `shadcn-svelte-svgrid-table`      | `ShadcnSvGrid`           |                              |
| `packages/bootstrap-svgrid-table`   | `bootstrap-svelte-svgrid-table`   | `BootstrapSvGrid`        |                              |

For TanStack and Headless, check the library's `peerDependencies` when documenting setup. The shadcn packages
require Tailwind CSS 4 and the Bootstrap packages require Bootstrap 5.3. Import the library's `styles.css` after
the framework CSS.

The SvGrid packages only require Svelte 5 as a peer. They re-export `@svgrid/grid` and forward props to
`<SvGrid>` using `ComponentProps<typeof SvGrid<TFeatures, TData>>`. Each entry point imports `styles.css`,
which loads `@svgrid/grid/themes/<flavor>.css` for SvGrid's `--sg-*` tokens.

## Commands

Run from the repo root with Node 24 ([`.node-version`](.node-version)) and npm 12.2.3
([`packageManager` in package.json](package.json)). The root `engines.node` minimum is `22.23.4`.
The scripts use Vite+ (`vp`).

```bash
npm install
npm run test                         # all nine libraries (Vitest, jsdom)
npm run check                        # builds Material TanStack and its docs, then checks all workspaces
npm run lint                         # oxlint via vp
npm run format                       # oxfmt via vp (format:check to verify only)
npm run build -w <workspace>         # build one library or docs site
npm run test  -w <workspace>         # test one library
npm run check -w <workspace>         # check one library or docs site
npm run dev   -w <docs-workspace>    # docs site on :3000
npm run storybook                    # Material TanStack Storybook on :6006
npm run storybook -w <workspace>     # any library's Storybook on :6006
npm run version:all -- patch --dry-run   # preview a version bump (maintainer only)
npm run publish:dry                  # check unpublished versions and preview packages (maintainer only)
npm run build:pages                  # build all nine docs sites into _site/ (GitHub Pages layout)
```

The root `build`, `dev`, `lib:*`, `docs:*`, `test:watch`, `storybook` and `storybook:build` scripts target
Material TanStack. Use `-w <workspace>` with the npm names above for the other eight.

## Docs workflow

All nine docs sites use the matching library's `src/lib` during `astro dev`. For Material TanStack and Material
Headless, run `npm run styles -w <library-workspace>` if the generated stylesheet is missing.
Production builds use the packaged library. Build the library first, then the site.

Each TanStack site regenerates its API pages from library types in `predev` and `prebuild`.
The `build:cloudflare` script builds the library and calls `astro build` directly, skipping the site's `prebuild`.
After a TanStack type change, run `npm run generate:api -w <docs-workspace>` before using that script.

For example, to check a shadcn TanStack change and rebuild its reference pages locally, run these commands.

```bash
npm run test -w shadcn-svelte-tanstack-table
npm run check -w shadcn-svelte-tanstack-table
npm run build -w shadcn-svelte-tanstack-table
npm run build -w shadcn-svelte-tanstack-table-docs
npm run check -w shadcn-svelte-tanstack-table-docs
```

## Layout

All libraries share these paths.

```
packages/<name>/
  src/lib/          # public source; index.ts is the entry point
    components/     # Svelte components
    styles.css      # shipped stylesheet
  stories/          # Storybook stories
```

TanStack and Headless packages also have `types/`, `types.ts` and 39 locales in `locales/`.
TanStack adds `create<Flavor>SvelteTable.svelte.ts`, `features.ts`, `tableOptions.ts`, `fns/` and `hooks/`.
Headless uses `createHeadlessTable.svelte.ts`.

`scripts/version.mjs` and `scripts/publish.mjs` discover libraries through `scripts/lib/libraries.mjs`.
`scripts/build-pages.mjs` maintains its own site list. Each site has `wrangler.jsonc` and `public/_headers`.
Issue templates live in `.github/ISSUE_TEMPLATE/`.

## Conventions

- **Svelte 5 only**: runes (`$state`, `$derived`, `$props`, `$effect`) and snippets. No stores, `export let`, `on:` events
  or slots in new code.
- Files using runes outside components need the `.svelte.ts` suffix (see `createHeadlessTable.svelte.ts`).
- TanStack options that change over time are passed as getters (`get data() { return data; }`); columns are defined once
  outside reactive code. Preserve that contract.
- TypeScript, fully typed with generics. No `any` in public types.
- Formatting (oxfmt): single quotes, semicolons, 2 space indent, LF, sorted imports. Run `npm run format` rather than
  styling by hand.
- Keep Material, shadcn and Bootstrap feature-equivalent within each engine. Check the other two flavors when
  changing a TanStack, Headless or SvGrid package.
- Feature set differs by engine on purpose. Headless packages do not have column pinning, in-table editing, fuzzy search,
  facet counts or detail panels, because they are not Svelte Headless Table plugins. Do not add them there.
- For TanStack and Headless, Material uses `--mdc-theme-*` variables, shadcn uses its tokens and Bootstrap bridges
  the internal tokens to `--bs-*` variables. Keep these separate from SvGrid themes.
- Bootstrap TanStack and Headless use plain Bootstrap 5 markup and classes without bits-ui or a component wrapper.
  Anchored menus and popovers use `getBoundingClientRect` in `floatingAnchor.ts`. Keep them free of Popper and Floating UI.
- Add or update a Storybook story and a test when you add or fix a feature. Keep docs pages in
  `apps/*/src/content/docs` in sync with API changes.
- Do not bump versions or publish. `npm run version:all` and `npm run publish:all` are for the maintainer.

## Before you finish

1. `npm run test` and `npm run check` pass (or the specific `-w` equivalents for the workspace you touched).
2. `npm run format:check` and `npm run lint` are clean.
3. If a public API changed, docs and the package README reflect it.
4. Do not commit unless the user asks.

## Pitfalls

- Windows is a first class dev platform here; scripts use `node` (`.mjs`), not shell-only syntax.
- Respect the seven-day `min-release-age` in [`.npmrc`](.npmrc) when updating dependencies. Do not regenerate
  `package-lock.json` unprompted.
- Do not edit `dist/`, `node_modules/`, or generated API docs.
