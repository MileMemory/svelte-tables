<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import { MaterialSvGrid, type GridColumns } from '../src/lib';
  import { type Person, makeData } from './data';

  const { Story } = defineMeta({ title: 'Grid/Basic' });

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

<Story name="Default">
  <MaterialSvGrid {data} {columns} height={420} />
</Story>

<Story name="Empty">
  <MaterialSvGrid data={[]} {columns} height={240} />
</Story>
