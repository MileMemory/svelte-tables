<script lang="ts">
  import { ShadcnSvGrid, type GridColumns } from 'shadcn-svelte-svgrid-table';
  import { type Person, makeData } from '../data/makeData';

  const columns: GridColumns<Person> = [
    { field: 'firstName', header: 'First name' },
    { field: 'lastName', header: 'Last name' },
    { field: 'email', header: 'Email' },
    { field: 'state', header: 'State' },
    { field: 'age', header: 'Age' },
    { field: 'salary', header: 'Salary' },
  ];

  const data = makeData(60);
</script>

<div style="height: 520px">

  <ShadcnSvGrid {data} {columns} groupable groupBy={['state']} />

</div>
