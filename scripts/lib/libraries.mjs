// Finds the publishable libraries from the root package.json "workspaces" globs, so the scripts need no hardcoded list.
// A library is a non-private workspace package; the private docs sites are left out.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export function findLibraries(root) {
  const { workspaces = [] } = JSON.parse(
    readFileSync(join(root, 'package.json'), 'utf8'),
  );
  const libraries = [];
  for (const pattern of workspaces) {
    // Only the "<folder>/*" form is used here; a plain path is a single workspace.
    const dirs = pattern.endsWith('/*')
      ? readdirSync(join(root, pattern.slice(0, -2)), { withFileTypes: true })
          .filter((entry) => entry.isDirectory())
          .map((entry) => `${pattern.slice(0, -2)}/${entry.name}`)
      : [pattern];
    for (const dir of dirs) {
      const file = join(root, dir, 'package.json');
      if (!existsSync(file)) continue;
      const pkg = JSON.parse(readFileSync(file, 'utf8'));
      if (pkg.private || !pkg.name || !pkg.version) continue;
      libraries.push({
        folder: dir.split('/').pop(),
        dir,
        file,
        name: pkg.name,
        version: pkg.version,
      });
    }
  }
  return libraries.sort((a, b) => a.folder.localeCompare(b.folder));
}
