# bootstrap-svelte-svgrid-table

A Bootstrap 5 themed data grid for Svelte 5. A thin wrapper over [`@svgrid/grid`](https://svgrid.com) that loads its
`bootstrap` theme and exposes `BootstrapSvGrid`. Every `<SvGrid>` prop is supported, and the `@svgrid/grid` exports are re-exported.

```svelte
<script lang="ts">
  import { BootstrapSvGrid, type GridColumns } from 'bootstrap-svelte-svgrid-table';

  type Person = { name: string; age: number };
  const data: Person[] = [{ name: 'Ada', age: 36 }];
  const columns: GridColumns<Person> = [
    { field: 'name', header: 'Name' },
    { field: 'age', header: 'Age' },
  ];
</script>

<BootstrapSvGrid {data} {columns} sortable filterable />
```
