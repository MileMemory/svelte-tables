<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import { BootstrapSvGrid, type GridColumns } from '../src/lib';
  import { type Person, makeData } from './data';

  const { Story } = defineMeta({ title: 'Grid/Filtering' });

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

<Story name="Filterable">
  <BootstrapSvGrid {data} {columns} filterable height={420} />
</Story>

<Story name="Sortable and filterable">
  <BootstrapSvGrid {data} {columns} sortable filterable height={420} />
</Story>
