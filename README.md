# Svelte Tables

### _Data tables for Svelte 5 in nine flavors_

Nine table libraries live in this monorepo. They share a goal (a data table with a Svelte 5 API of runes and snippets)
and differ in two choices: where the table logic comes from, and which components draw it.

|                                                 | **TanStack Table V9** logic                        | **Svelte Headless Table** logic                         | **SvGrid** logic                                   |
| ----------------------------------------------- | -------------------------------------------------- | ------------------------------------------------------- | -------------------------------------------------- |
| **Material** ([Svelte Material UI](https://sveltematerialui.com)) | [`material-svelte-tanstack-table`](packages/material-tanstack-table) | [`material-svelte-headless-table`](packages/material-headless-table) | [`material-svelte-svgrid-table`](packages/material-svgrid-table) |
| **shadcn** ([shadcn-svelte](https://shadcn-svelte.com), bits-ui and Tailwind CSS 4) | [`shadcn-svelte-tanstack-table`](packages/shadcn-tanstack-table) | [`shadcn-svelte-headless-table`](packages/shadcn-headless-table) | [`shadcn-svelte-svgrid-table`](packages/shadcn-svgrid-table) |
| **Bootstrap** (Bootstrap 5, plain markup and classes) | [`bootstrap-svelte-tanstack-table`](packages/bootstrap-tanstack-table) | [`bootstrap-svelte-headless-table`](packages/bootstrap-headless-table) | [`bootstrap-svelte-svgrid-table`](packages/bootstrap-svgrid-table) |

The TanStack packages are Svelte 5 ports of [Material React Table](https://github.com/KevinVandy/material-react-table)
by Kevin Vandy, which they are based on (MIT licensed). The headless packages are smaller: they use only what
[`@humanspeak/svelte-headless-table`](https://table.svelte.page) offers as plugins, and render rows with
[`@humanspeak/svelte-virtual-list`](https://virtuallist.svelte.page) when virtualized. The SvGrid packages are thin themed
wrappers over [`@svgrid/grid`](https://svgrid.com): the grid engine is SvGrid's, and the package supplies the theme.

> **Status:** alpha. The TanStack packages match Material React Table v3 apart from the exceptions listed in
> [Migrating from React](apps/material-tanstack-table-docs/src/content/docs/getting-started/migrating-from-react.mdx).

## Packages and docs

Each library has a documentation site (Astro + Starlight, with live Svelte examples).

| Library | Docs site | Storybook |
| ------- | --------- | --------- |
| [`packages/material-tanstack-table`](packages/material-tanstack-table), with Storybook (400+ stories) and tests | [`apps/material-tanstack-table-docs`](apps/material-tanstack-table-docs) · [Live docs](https://material-tanstack-svelte-table.pages.dev/) | [Storybook](https://material-svelte-tanstack-storybook.pages.dev/) |
| [`packages/shadcn-tanstack-table`](packages/shadcn-tanstack-table), with Storybook and tests | [`apps/shadcn-tanstack-table-docs`](apps/shadcn-tanstack-table-docs) · [Live docs](https://shadcn-tanstack-table.pages.dev/) | [Storybook](https://shadcn-svelte-tanstack-storybook.pages.dev/) |
| [`packages/material-headless-table`](packages/material-headless-table), with Storybook and tests | [`apps/material-headless-table-docs`](apps/material-headless-table-docs) · [Live docs](https://material-headless-table-docs.pages.dev/) | [Storybook](https://material-svelte-headless-storybook.pages.dev/) |
| [`packages/shadcn-headless-table`](packages/shadcn-headless-table), with Storybook and tests | [`apps/shadcn-headless-table-docs`](apps/shadcn-headless-table-docs) · [Live docs](https://shadcn-headless-table.pages.dev/) | [Storybook](https://shadcn-svelte-headless-storybook.pages.dev/) |
| [`packages/bootstrap-tanstack-table`](packages/bootstrap-tanstack-table), with Storybook and tests | [`apps/bootstrap-tanstack-table-docs`](apps/bootstrap-tanstack-table-docs) · [Live docs](https://bootstrap-tanstack-table.pages.dev/) | [Storybook](https://bootstrap-svelte-tanstack-storybook.pages.dev/) |
| [`packages/bootstrap-headless-table`](packages/bootstrap-headless-table), with Storybook and tests | [`apps/bootstrap-headless-table-docs`](apps/bootstrap-headless-table-docs) · [Live docs](https://bootstrap-headless-table.pages.dev/) | [Storybook](https://bootstrap-svelte-headless-storybook.pages.dev/) |
| [`packages/material-svgrid-table`](packages/material-svgrid-table), a themed wrapper over [`@svgrid/grid`](https://svgrid.com), with Storybook and tests | [`apps/material-svgrid-table-docs`](apps/material-svgrid-table-docs) | `npm run storybook:material-svgrid` |
| [`packages/shadcn-svgrid-table`](packages/shadcn-svgrid-table), a themed wrapper over [`@svgrid/grid`](https://svgrid.com), with Storybook and tests | [`apps/shadcn-svgrid-table-docs`](apps/shadcn-svgrid-table-docs) | `npm run storybook:shadcn-svgrid` |
| [`packages/bootstrap-svgrid-table`](packages/bootstrap-svgrid-table), a themed wrapper over [`@svgrid/grid`](https://svgrid.com), with Storybook and tests | [`apps/bootstrap-svgrid-table-docs`](apps/bootstrap-svgrid-table-docs) | `npm run storybook:bootstrap-svgrid` |

## Which one?

- **Pick a TanStack package** for the full feature set and the TanStack table instance underneath.
- **Pick a headless package** for a smaller table whose features are all Svelte Headless Table plugins.
- **Pick an SvGrid package** for `@svgrid/grid`'s own engine and API, themed for your flavor.
- **Pick Material** if your app uses Svelte Material UI and `--mdc-theme-*` variables, **shadcn** if it uses
  shadcn-svelte and Tailwind, **Bootstrap** if it uses Bootstrap 5 (the table follows your `--bs-*` variables and
  `data-bs-theme`). The SvGrid packages are themed through SvGrid's own `--sg-*` tokens instead.

## Features

### TanStack packages

_All features can be enabled or disabled_

- [x] Aggregation and grouping (sum, average, count, ...)
- [x] Cell actions (right click context menu)
- [x] Click to copy cell values
- [x] Column action dropdown menu
- [x] Column hiding
- [x] Column ordering via drag and drop
- [x] Column pinning (frozen columns)
- [x] Column resizing
- [x] Customizable icons and component props
- [x] Data editing and creating (modal, row, cell and table edit modes)
- [x] Density toggle
- [x] Detail panels
- [x] Faceted values for filter options
- [x] Filtering (client-side and server-side), with text, select, range, slider, checkbox, autocomplete and date variants
- [x] Filter match highlighting
- [x] Full screen mode
- [x] Global filtering (search all columns, rank by best match)
- [x] Header groups and footers
- [x] Localization (i18n), with 39 built in locales
- [x] Manage your own state, or let the table manage it
- [x] Pagination (client-side and server-side)
- [x] Row actions
- [x] Row numbers
- [x] Row ordering via drag and drop
- [x] Row pinning
- [x] Row selection
- [x] Sorting (client-side and server-side)
- [x] Theming (Material `--mdc-theme-*` variables, shadcn tokens, or Bootstrap `--bs-*` variables), including dark mode
- [x] Toolbars with your own action buttons
- [x] Tree data and expanding sub rows
- [x] Row and column virtualization (`@tanstack/virtual-core`)
- [x] Fully typed with TypeScript generics

### Headless packages

Each one is a Svelte Headless Table plugin:

- [x] Sorting, with multi sort (`addSortBy`)
- [x] Column filters: text, select, range and checkbox (`addColumnFilters`)
- [x] Global search (`addTableFilter`)
- [x] Pagination (`addPagination`)
- [x] Row selection (`addSelectedRows`)
- [x] Column hiding (`addHiddenColumns`)
- [x] Column ordering via drag and drop (`addColumnOrder`)
- [x] Column resizing (`addResizedColumns`)
- [x] Grouping with aggregation, and expandable groups (`addGroupBy`, `addExpandedRows`)
- [x] Row virtualization (`@humanspeak/svelte-virtual-list`)
- [x] Density toggle, striped rows, loading bar, footers and 39 built in locales

Not included, because they are not plugins: column pinning, in-table editing, fuzzy search modes, facet counts and
detail panels.

### SvGrid packages

The features are those of [`@svgrid/grid`](https://svgrid.com); see its documentation. Each package re-exports everything
from `@svgrid/grid` and adds a themed component (`MaterialSvGrid`, `ShadcnSvGrid` or `BootstrapSvGrid`) that accepts the
same props as `<SvGrid>`.

## Getting started

All packages need **Svelte 5**. The shadcn packages also need **Tailwind CSS 4**, and the Bootstrap packages need
**Bootstrap 5**.

### TanStack, Material

```bash
npm install material-svelte-tanstack-table
```

Import the stylesheet once (SMUI only publishes Sass, so the library ships its styles pre-compiled):

```ts
import 'material-svelte-tanstack-table/styles.css';
```

```svelte
<script lang="ts">
  import { MaterialSvelteTable, type MRT_ColumnDef } from 'material-svelte-tanstack-table';

  type Person = { name: string; age: number };

  // define columns once, outside of any reactive code
  const columns: MRT_ColumnDef<Person>[] = [
    { accessorKey: 'name', header: 'Name' },
    { accessorFn: (row) => row.age, id: 'age', header: 'Age' },
  ];

  let data = $state<Person[]>([
    { name: 'John', age: 30 },
    { name: 'Sara', age: 25 },
  ]);
</script>

<MaterialSvelteTable
  options={{
    columns,
    // options that change over time are passed as getters
    get data() {
      return data;
    },
    enableColumnOrdering: true, // enable some features
    enableRowSelection: true,
    enablePagination: false, // disable a default one
  }}
/>
```

### TanStack, shadcn

```bash
npm install shadcn-svelte-tanstack-table
```

Import the stylesheet after Tailwind in your global CSS. It makes Tailwind scan the library and defines the
shadcn-svelte tokens:

```css
@import 'tailwindcss';
@import 'shadcn-svelte-tanstack-table/styles.css';
```

The component and the options are the same as above, with `ShadcnSvelteTable` and `createShadcnSvelteTable`.

### TanStack, Bootstrap

```bash
npm install bootstrap-svelte-tanstack-table
```

Import the stylesheet after Bootstrap in your global CSS. It bridges the library's tokens to Bootstrap's `--bs-*`
variables, so the table follows your theme and `data-bs-theme`:

```css
@import 'bootstrap/dist/css/bootstrap.css';
@import 'bootstrap-svelte-tanstack-table/styles.css';
```

The component and the options are the same as above, with `BootstrapSvelteTable` and `createBootstrapSvelteTable`.

### Headless

```bash
npm install material-svelte-headless-table   # or shadcn-svelte-headless-table, bootstrap-svelte-headless-table
```

Import the same stylesheet as above for the flavor you chose, then pass `columns` and `data`. Every feature is a prop:

```svelte
<script lang="ts">
  import { ShadcnHeadlessTable, type HeadlessColumnDef } from 'shadcn-svelte-headless-table';

  type Person = { name: string; age: number; city: string };

  const columns: HeadlessColumnDef<Person>[] = [
    { accessor: 'name', header: 'Name' },
    { accessor: 'age', header: 'Age', align: 'end', width: 100 },
    { accessor: 'city', header: 'City', filterVariant: 'select' },
  ];

  let data = $state<Person[]>([]);
</script>

<ShadcnHeadlessTable {columns} {data} enableRowSelection enableColumnFilters enableGrouping />
```

Use `MaterialHeadlessTable` from `material-svelte-headless-table` for the Material flavor, or `BootstrapHeadlessTable`
from `bootstrap-svelte-headless-table` for Bootstrap. Add
`enableVirtualization height={480}` to render only the rows in view.

Customization uses snippets where Material React Table used `renderX` options, for example `detailPanel`,
`rowActions` and `topToolbarCustomActions` in the TanStack packages, and `cell` on a column in all of them.

### SvGrid

```bash
npm install material-svelte-svgrid-table   # or shadcn-svelte-svgrid-table, bootstrap-svelte-svgrid-table
```

Importing the package pulls in its stylesheet, which sets SvGrid's `--sg-*` tokens for the flavor (`@svgrid/grid/themes/<flavor>.css`).
The shadcn package needs Tailwind CSS 4 and the Bootstrap package needs Bootstrap 5, as above. Use the themed component
in place of `<SvGrid>`:

```svelte
<script lang="ts">
  import { MaterialSvGrid } from 'material-svelte-svgrid-table';
</script>

<MaterialSvGrid {...props} />
```

Use `ShadcnSvGrid` from `shadcn-svelte-svgrid-table` or `BootstrapSvGrid` from `bootstrap-svelte-svgrid-table` for the other flavors.

## Run it locally

This repository uses npm workspaces and Vite+.

```bash
npm install
npm run docs:dev        # Material TanStack docs on :3000 (uses the library source directly)
npm run storybook       # Material TanStack Storybook on :6006
npm run storybook:shadcn-headless    # shadcn headless Storybook on :6006
npm run storybook:material-headless  # Material headless Storybook on :6006
npm run storybook:bootstrap-headless # Bootstrap headless Storybook on :6006
npm run storybook:material-svgrid    # also :shadcn-svgrid, :bootstrap-svgrid
npm run test            # unit and component tests
npm run check           # svelte-check and astro check
npm run lint            # oxlint
npm run format          # oxfmt (format:check to verify only)
npm run build           # build the library, then the docs
```

The root scripts target the Material TanStack package (apart from the `storybook:*` variants above). Run the others by
workspace name:

```bash
npm run build -w shadcn-svelte-headless-table        # build a library
npm run test  -w shadcn-svelte-headless-table        # test a library
npm run dev   -w shadcn-svelte-headless-table-docs   # a docs site on :3000
npm run build -w shadcn-svelte-headless-table-docs   # build a docs site (build the library first)
```

The workspace names are `material-svelte-tanstack-table`, `shadcn-svelte-tanstack-table`, `bootstrap-svelte-tanstack-table`,
`material-svelte-headless-table`, `shadcn-svelte-headless-table`, `bootstrap-svelte-headless-table`,
`material-svelte-svgrid-table`, `shadcn-svelte-svgrid-table` and `bootstrap-svelte-svgrid-table`, each with a `-docs` site
(for example `bootstrap-svelte-headless-table-docs`). They are the npm package names, not the folder names.

## Publish to npm

Set the versions first. `version:all` bumps (or sets) the version of every library, and updates `package-lock.json` to
match. It covers every non-private package under `packages/`, found from the workspaces globs, so a new library is
picked up without editing the script. Each library keeps its own number, so a bump keyword applies to each one separately:

```bash
npm run version:all -- patch                          # also minor, major
npm run version:all -- 1.0.0-alpha.1                  # set one version everywhere
npm run version:all -- patch shadcn-svelte-headless-table   # only some (package name or folder)
npm run version:all -- minor --dry-run                # show the changes without writing
```

One script logs in (runs `npm login` if you are not), builds, runs `svelte-check` and the tests, then publishes every
library. Versions that are already on npm are skipped.

```bash
npm run publish:all -- --dry-run          # everything except the upload (shortcut: npm run publish:dry)
npm run publish:all                       # publish every library
npm run publish:all -- shadcn-svelte-headless-table   # only some (package name or folder)
npm run publish:all -- --otp 123456       # one-time password, if you use 2FA
npm run publish:all -- --tag next         # publish under a dist-tag
npm run publish:all -- --skip-checks      # skip svelte-check and the tests
```

## Deploy the docs to GitHub Pages

`npm run build:pages` ([`scripts/build-pages.mjs`](scripts/build-pages.mjs)) builds all nine docs sites into `_site/`,
one folder per site, with a landing page that links to each. Publish that folder with any static host, such as GitHub
Pages:

```
https://<owner>.github.io/svelte-tables/                    landing page
https://<owner>.github.io/svelte-tables/material-tanstack/
https://<owner>.github.io/svelte-tables/shadcn-tanstack/
https://<owner>.github.io/svelte-tables/bootstrap-tanstack/
https://<owner>.github.io/svelte-tables/material-headless/
https://<owner>.github.io/svelte-tables/shadcn-headless/
https://<owner>.github.io/svelte-tables/bootstrap-headless/
https://<owner>.github.io/svelte-tables/material-svgrid/
https://<owner>.github.io/svelte-tables/shadcn-svgrid/
https://<owner>.github.io/svelte-tables/bootstrap-svgrid/
```

Each site is built with `BASE_PATH=/<repository>/<site>` (absolute links in the docs get that prefix). Set `PAGES_REPO`
if the repository is not called `svelte-tables`, and `SITE_URL` for a custom domain. There is no workflow file in the
repository yet; add one that runs `npm ci && npm run build:pages` and uploads `_site/` if you want deploys on push. To add a site, add it to the list in `scripts/build-pages.mjs`.

## Deploy the docs to Cloudflare Pages

Each docs site is a static Astro build, so it deploys to Cloudflare Pages as is. Create one Pages project per site
from this repository, with the repository root as the root directory:

| Site | Build command | Build output directory |
| ---- | ------------- | ---------------------- |
| Material TanStack | `npm ci && npm run build:cloudflare -w material-svelte-tanstack-table-docs` | `apps/material-tanstack-table-docs/dist` |
| shadcn TanStack | `npm ci && npm run build:cloudflare -w shadcn-svelte-tanstack-table-docs` | `apps/shadcn-tanstack-table-docs/dist` |
| Material headless | `npm ci && npm run build:cloudflare -w material-svelte-headless-table-docs` | `apps/material-headless-table-docs/dist` |
| shadcn headless | `npm ci && npm run build:cloudflare -w shadcn-svelte-headless-table-docs` | `apps/shadcn-headless-table-docs/dist` |
| Bootstrap TanStack | `npm ci && npm run build:cloudflare -w bootstrap-svelte-tanstack-table-docs` | `apps/bootstrap-tanstack-table-docs/dist` |
| Bootstrap headless | `npm ci && npm run build:cloudflare -w bootstrap-svelte-headless-table-docs` | `apps/bootstrap-headless-table-docs/dist` |
| Material SvGrid | `npm ci && npm run build:cloudflare -w material-svelte-svgrid-table-docs` | `apps/material-svgrid-table-docs/dist` |
| shadcn SvGrid | `npm ci && npm run build:cloudflare -w shadcn-svelte-svgrid-table-docs` | `apps/shadcn-svgrid-table-docs/dist` |
| Bootstrap SvGrid | `npm ci && npm run build:cloudflare -w bootstrap-svelte-svgrid-table-docs` | `apps/bootstrap-svgrid-table-docs/dist` |

- `build:cloudflare` builds the library first, then the site, because the site uses the built package.
- The repository has a `.node-version` file (Node 22), which Pages reads. Set `NODE_VERSION` in the project settings
  if you prefer.
- The site's URL for the sitemap and canonical links comes from `SITE_URL`, or from `CF_PAGES_URL` when that is not set.
  Set `SITE_URL` to the custom domain.
- Each site has a `wrangler.jsonc` and a `public/_headers` file (security headers, long caching for `/_astro/*`).

To deploy from your machine instead, run `npx wrangler login` once, then:

```bash
npm run deploy -w shadcn-svelte-headless-table-docs
npm run preview:cloudflare -w shadcn-svelte-headless-table-docs   # serve the build locally with wrangler
```

## Contributing

PRs are welcome. For large changes please open an issue first. See the [Contributing Guide](CONTRIBUTING.md) for how to
run the project.

### Working with AI coding agents

[`AGENTS.md`](AGENTS.md) describes the repository layout, commands, conventions and pre-finish checklist for AI coding
agents. [`CLAUDE.md`](CLAUDE.md) and [`GEMINI.md`](GEMINI.md) import it for Claude Code and Gemini CLI. Keep it in sync
with the scripts above when they change.

## License

MIT. The TanStack packages are based on [Material React Table](https://github.com/KevinVandy/material-react-table),
Copyright (c) 2022 Kevin Vandy.
