<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import { BootstrapSvGrid, type GridColumns } from '../src/lib';
  import { type Person, makeData } from './data';

  const { Story } = defineMeta({ title: 'Grid/Selection' });

  const columns: GridColumns<Person> = [
    { field: 'firstName', header: 'First name' },
    { field: 'lastName', header: 'Last name' },
    { field: 'email', header: 'Email' },
    { field: 'state', header: 'State' },
    { field: 'age', header: 'Age' },
    { field: 'salary', header: 'Salary' },
  ];

  const data = makeData(200);
</script>

<Story name="Cells and rows">
  <div style="height: 420px">
    <BootstrapSvGrid {data} {columns} selectionMode="both" />
  </div>
</Story>

<Story name="Rows only">
  <div style="height: 420px">
    <BootstrapSvGrid {data} {columns} selectionMode="row" />
  </div>
</Story>
