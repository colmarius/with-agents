#!/usr/bin/env node
// Lists what joined the library in one month, by addedDate.
// Usage: node .agents/skills/tracking-agentic-trends/scripts/list-additions.mjs 2026-12
import { globSync, readFileSync } from 'node:fs';
import {
  resourceCatalogs,
  resources,
} from '../../../../src/data/resources/catalogs.ts';

const month = process.argv[2];
if (!/^\d{4}-\d{2}$/.test(month ?? '')) {
  console.error('Usage: list-additions.mjs YYYY-MM');
  process.exit(2);
}

const root = 'src/content/summaries/';
const summaries = globSync(`${root}**/*.md`).map((file) => {
  const frontmatter = readFileSync(file, 'utf8').split(/^---$/m)[1] ?? '';
  const field = (name) =>
    frontmatter
      .match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1]
      .replace(/^(['"])(.*)\1$/, '$2');
  return {
    id: file.slice(root.length, -'.md'.length),
    title: field('title'),
    resourceId: Number(field('resourceId')),
    addedDate: field('addedDate'),
  };
});
const catalogsOf = (resourceId) =>
  resourceCatalogs
    .filter((catalog) => catalog.resourceIds.includes(resourceId))
    .map((catalog) => catalog.slug)
    .join(',');

const rows = [
  // Collection and series children carry their own addedDate.
  ...summaries
    .filter((summary) => summary.addedDate?.startsWith(month))
    .map((summary) => [
      summary.addedDate,
      catalogsOf(summary.resourceId),
      summary.id,
      summary.title,
    ]),
  // Standalone resources carry it on the manifest record.
  ...resources
    .filter((resource) => resource.addedDate?.startsWith(month))
    .map((resource) => [
      resource.addedDate,
      catalogsOf(resource.id),
      summaries.find(
        (summary) => summary.resourceId === resource.id && !summary.addedDate,
      )?.id ?? `(no summary) resource ${resource.id}`,
      resource.title,
    ]),
].sort((a, b) => a.join('\t').localeCompare(b.join('\t')));

for (const row of rows) console.log(row.join('\t'));
console.error(`${rows.length} additions in ${month}`);
