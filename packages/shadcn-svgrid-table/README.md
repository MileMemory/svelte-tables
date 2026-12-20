# shadcn-svelte-svgrid-table

A shadcn/ui themed data grid for Svelte 5. A thin wrapper over [`@svgrid/grid`](https://svgrid.com) that loads its
`shadcn` theme and exposes `ShadcnSvGrid`. Every `<SvGrid>` prop is supported, and the `@svgrid/grid` exports are re-exported.

```svelte
<script lang="ts">
  import { ShadcnSvGrid, type GridColumns } from 'shadcn-svelte-svgrid-table';

  type Person = { name: string; age: number };
  const data: Person[] = [{ name: 'Ada', age: 36 }];
  const columns: GridColumns<Person> = [
    { field: 'name', header: 'Name' },
    { field: 'age', header: 'Age' },
  ];
</script>

<ShadcnSvGrid {data} {columns} sortable filterable />
```
