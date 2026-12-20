import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import BootstrapSvGrid from './BootstrapSvGrid.svelte';

describe('BootstrapSvGrid', () => {
  it('renders a grid', () => {
    const { body } = render(BootstrapSvGrid, {
      props: { data: [{ name: 'Ada' }], columns: [{ field: 'name', header: 'Name' }] },
    });
    expect(body).toContain('Name');
  });
});
