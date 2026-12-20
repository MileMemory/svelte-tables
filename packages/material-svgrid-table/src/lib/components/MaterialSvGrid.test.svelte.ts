import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import MaterialSvGrid from './MaterialSvGrid.svelte';

describe('MaterialSvGrid', () => {
  it('renders a grid', () => {
    const { body } = render(MaterialSvGrid, {
      props: { data: [{ name: 'Ada' }], columns: [{ field: 'name', header: 'Name' }] },
    });
    expect(body).toContain('Name');
  });
});
