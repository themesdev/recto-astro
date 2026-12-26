// The demo content `pnpm seed` imports.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const documents = JSON.parse(readFileSync(new URL('../seed/documents.json', import.meta.url), 'utf8')) as { _id: string }[];

test('no id has a dot: Sanity shows a document with a dot in its id only to someone signed in', () => {
  assert.deepEqual(documents.map((d) => d._id).filter((id) => id.includes('.')), []);
});
