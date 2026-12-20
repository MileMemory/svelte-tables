#!/usr/bin/env node
// Sets or bumps the version of the nine libraries (the docs sites are private and keep their own version).
//
//   npm run version:all -- patch                   0.7.0 -> 0.7.1 in every library
//   npm run version:all -- minor | major           bump every library separately
//   npm run version:all -- 1.0.0                   set the same version in every library
//   npm run version:all -- patch shadcn-svelte-headless-table   only some (package name or folder)
//   npm run version:all -- minor --dry-run         show the changes without writing
//
// Libraries have different versions, so a bump keyword applies to each one separately. A pre-release version
// (1.0.0-alpha.1) can be set explicitly but not bumped. Only the "version" lines are edited, so formatting is kept,
// and the matching entries in package-lock.json are updated so `npm install` does not touch the lockfile.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));

const LIBRARIES = [
  'material-tanstack-table',
  'shadcn-tanstack-table',
  'bootstrap-tanstack-table',
  'material-headless-table',
  'shadcn-headless-table',
  'bootstrap-headless-table',
  'material-svgrid-table',
  'shadcn-svgrid-table',
  'bootstrap-svgrid-table',
];

const SEMVER = /^\d+\.\d+\.\d+(-[0-9A-Za-z.-]+)?(\+[0-9A-Za-z.-]+)?$/;

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const [target, ...rest] = args.filter((arg) => !arg.startsWith('--'));
const wanted = rest;

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

if (!target) {
  fail(
    'Usage: npm run version:all -- <patch|minor|major|x.y.z> [library ...] [--dry-run]',
  );
}
if (!['patch', 'minor', 'major'].includes(target) && !SEMVER.test(target)) {
  fail(`"${target}" is not patch, minor, major or a version like 1.2.3.`);
}

const bump = (version, kind) => {
  const match = /^(\d+)\.(\d+)\.(\d+)$/.exec(version);
  if (!match) {
    fail(
      `Cannot ${kind} the pre-release version ${version}; set it explicitly instead.`,
    );
  }
  let [major, minor, patch] = match.slice(1).map(Number);
  if (kind === 'major') [major, minor, patch] = [major + 1, 0, 0];
  else if (kind === 'minor') [minor, patch] = [minor + 1, 0];
  else patch += 1;
  return `${major}.${minor}.${patch}`;
};

const libraries = LIBRARIES.map((folder) => {
  const file = join(root, 'packages', folder, 'package.json');
  const text = readFileSync(file, 'utf8');
  const pkg = JSON.parse(text);
  return { folder, file, text, name: pkg.name, current: pkg.version };
}).filter(
  (library) =>
    wanted.length === 0 ||
    wanted.includes(library.name) ||
    wanted.includes(library.folder),
);

if (libraries.length === 0) {
  fail(`No library matches ${wanted.join(', ')}. Choose from: ${LIBRARIES.join(', ')}`);
}

const lockFile = join(root, 'package-lock.json');
const lock = JSON.parse(readFileSync(lockFile, 'utf8'));

for (const library of libraries) {
  library.next = SEMVER.test(target) ? target : bump(library.current, target);
  const versionLine = /^(\s*"version":\s*")[^"]*(")/m;
  if (!versionLine.test(library.text)) fail(`No "version" in ${library.file}.`);
  library.text = library.text.replace(versionLine, `$1${library.next}$2`);
  const entry = lock.packages?.[`packages/${library.folder}`];
  if (entry) entry.version = library.next;
  else console.warn(`package-lock.json has no entry for packages/${library.folder}.`);
}

const width = Math.max(...libraries.map((library) => library.name.length));
for (const library of libraries) {
  console.log(`${library.name.padEnd(width)}  ${library.current} -> ${library.next}`);
}

if (dryRun) {
  console.log('\nDry run: nothing written.');
} else {
  for (const library of libraries) writeFileSync(library.file, library.text);
  writeFileSync(lockFile, `${JSON.stringify(lock, null, 2)}\n`);
  console.log('\nUpdated package.json files and package-lock.json.');
}
