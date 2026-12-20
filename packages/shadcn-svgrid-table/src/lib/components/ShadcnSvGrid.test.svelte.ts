import { render } from 'svelte/server';
import { describe, expect, it } from 'vitest';
import ShadcnSvGrid from './ShadcnSvGrid.svelte';

describe('ShadcnSvGrid', () => {
  it('renders a grid', () => {
    const { body } = render(ShadcnSvGrid, {
      props: { data: [{ name: 'Ada' }], columns: [{ field: 'name', header: 'Name' }] },
    });
    expect(body).toContain('Name');
  });
});
