import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import test from 'node:test';
import type { TrendSet } from '../../types/trends.ts';
import { resources } from '../resources/catalogs.ts';
import { resolveTrendSet, trendSets } from './index.ts';

const summaryRoot = 'src/content/summaries/';
const summaries = globSync(`${summaryRoot}**/*.md`).map((file) => {
  const frontmatter = readFileSync(file, 'utf8').split(/^---$/m)[1] ?? '';
  const field = (name: string) =>
    frontmatter
      .match(new RegExp(`^${name}:\\s*(.+)$`, 'm'))?.[1]
      .replace(/^(['"])(.*)\1$/, '$2');
  return {
    id: file.slice(summaryRoot.length, -'.md'.length),
    title: field('title') ?? '',
    resourceId: Number(field('resourceId')),
    addedDate: field('addedDate'),
  };
});
const library = { summaries, resources };

const withFirstEvidence = (
  set: TrendSet,
  change: { summary?: string; month?: string },
): TrendSet => {
  const [pattern, ...patterns] = set.patterns;
  const [entry, ...timeline] = pattern.timeline;
  const [evidence, ...rest] = entry.evidence;
  return {
    ...set,
    patterns: [
      {
        ...pattern,
        timeline: [
          {
            ...entry,
            month: change.month ?? entry.month,
            evidence: [
              { ...evidence, summary: change.summary ?? evidence.summary },
              ...rest,
            ],
          },
          ...timeline,
        ],
      },
      ...patterns,
    ],
  };
};

test('every published trend set cites existing summaries in the month they were added', () => {
  assert.ok(summaries.length > 0);
  const contexts = trendSets.map(({ context }) => context);
  assert.equal(new Set(contexts).size, contexts.length);

  for (const set of trendSets) {
    const resolved = resolveTrendSet(set, library);
    for (const pattern of resolved.patterns) {
      assert.ok(pattern.sourceCount > 0, pattern.slug);
      for (const { evidence } of pattern.timeline) {
        for (const item of evidence) {
          assert.match(item.href, /^\/summaries\/.+\/$/);
          assert.ok(item.title, item.summary);
        }
      }
    }
  }
});

test('a citation of a missing summary fails with its location', () => {
  const [set] = trendSets;
  assert.throws(
    () =>
      resolveTrendSet(
        withFirstEvidence(set, {
          summary: 'coding-with-agents/no-such-summary',
        }),
        library,
      ),
    new RegExp(
      `pattern "${set.patterns[0].slug}" ${set.patterns[0].timeline[0].month} cites unknown summary "coding-with-agents/no-such-summary"`,
    ),
  );
});

test('timeline evidence must have joined the library in its month', () => {
  const [set] = trendSets;
  const first = set.patterns[0].timeline[0];
  const earlier = '2026-08';
  assert.notEqual(first.month, earlier);
  assert.throws(
    () =>
      resolveTrendSet(
        {
          ...withFirstEvidence(set, { month: earlier }),
          months: [{ month: earlier }, ...set.months],
        },
        library,
      ),
    new RegExp(
      `cites "${first.evidence[0].summary}", added ${first.month}-\\d\\d, under ${earlier}`,
    ),
  );
});
