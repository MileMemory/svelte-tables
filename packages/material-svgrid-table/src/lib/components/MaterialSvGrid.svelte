<script lang="ts" generics="TFeatures extends TableFeatures, TData extends RowData">
  import { SvGrid, type RowData, type SvGridProps, type TableFeatures } from '@svgrid/grid';

  let props: SvGridProps<TFeatures, TData> = $props();
</script>

<SvGrid {...props} />
