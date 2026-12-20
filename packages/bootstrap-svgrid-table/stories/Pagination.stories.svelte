<script module lang="ts">
  import { defineMeta } from '@storybook/addon-svelte-csf';
  import { BootstrapSvGrid, type GridColumns } from '../src/lib';
  import { type Person, makeData } from './data';

  const { Story } = defineMeta({ title: 'Grid/Pagination' });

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

<Story name="Paged">
  <div style="height: 520px">
    <BootstrapSvGrid {data} {columns} pageable pageSize={20} />
  </div>
</Story>
