# material-svelte-svgrid-table

A Material Design themed data grid for Svelte 5. A thin wrapper over [`@svgrid/grid`](https://svgrid.com) that loads its
`material` theme and exposes `MaterialSvGrid`. Every `<SvGrid>` prop is supported, and the `@svgrid/grid` exports are re-exported.

```svelte
<script lang="ts">
  import { MaterialSvGrid, type GridColumns } from 'material-svelte-svgrid-table';

  type Person = { name: string; age: number };
  const data: Person[] = [{ name: 'Ada', age: 36 }];
  const columns: GridColumns<Person> = [
    { field: 'name', header: 'Name' },
    { field: 'age', header: 'Age' },
  ];
</script>

<MaterialSvGrid {data} {columns} sortable filterable />
```
