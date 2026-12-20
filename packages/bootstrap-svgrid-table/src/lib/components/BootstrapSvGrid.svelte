<script lang="ts" generics="TFeatures extends TableFeatures, TData extends RowData">
  import type { ComponentProps } from 'svelte';
  import { SvGrid, type RowData, type TableFeatures } from '@svgrid/grid';

  let props: ComponentProps<typeof SvGrid<TFeatures, TData>> = $props();
</script>

<SvGrid {...props} />
