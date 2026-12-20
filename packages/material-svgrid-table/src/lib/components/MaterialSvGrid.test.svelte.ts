import { mount, unmount } from 'svelte';
import { describe, expect, it } from 'vitest';
import MaterialSvGrid from './MaterialSvGrid.svelte';

describe('MaterialSvGrid', () => {
  it('renders a grid', () => {
    const target = document.createElement('div');
    document.body.appendChild(target);
    const app = mount(MaterialSvGrid, {
      target,
      props: {
        data: [{ name: 'Ada' }],
        columns: [{ field: 'name', header: 'Name' }],
      },
    });
    expect(target.textContent).toContain('Name');
    unmount(app);
    target.remove();
  });
});
