import {
  encodeSummarySlug,
  getSummaryPath,
} from '../../components/resources/summaryResolver.ts';
import type { Resource } from '../../types/resources.ts';
import type {
  ResolvedTrendEvidence,
  ResolvedTrendSet,
  TrendEvidence,
  TrendMonth,
  TrendSet,
} from '../../types/trends.ts';
import { isCalendarDate } from '../../utils/calendar-date.ts';
import type { SiteContextSlug } from '../site-contexts.ts';
import { codingTrends } from './coding.ts';

/** Add a context's trend set here to publish its trend pages. */
export const trendSets: readonly TrendSet[] = [codingTrends];

export const getTrendSet = (context: SiteContextSlug) =>
  trendSets.find((set) => set.context === context);

export const getTrendsPath = (context: SiteContextSlug) => `/${context}/trends`;

export const getTrendPatternPath = (context: SiteContextSlug, slug: string) =>
  `${getTrendsPath(context)}/${slug}`;

const isTrendMonth = (value: string) =>
  /^\d{4}-\d{2}$/.test(value) && isCalendarDate(`${value}-01`);

export const formatTrendMonth = (
  month: TrendMonth,
  style: 'long' | 'short' = 'long',
) =>
  new Intl.DateTimeFormat('en-US', {
    month: style,
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${month}-01T00:00:00Z`));

export type TrendSummarySource = {
  id: string;
  title: string;
  resourceId: number;
  addedDate?: string;
};

/**
 * Checks a trend set against the library and attaches a title and link to
 * every citation. Throws one error that lists every problem, so a monthly
 * update can fix them in one pass.
 */
export function resolveTrendSet(
  set: TrendSet,
  library: {
    summaries: readonly TrendSummarySource[];
    resources: readonly Resource[];
  },
): ResolvedTrendSet {
  const problems: string[] = [];
  const summariesById = new Map(
    library.summaries.map((summary) => [summary.id, summary]),
  );
  const resourcesById = new Map(
    library.resources.map((resource) => [resource.id, resource]),
  );

  const isAscending = (months: readonly TrendMonth[]) =>
    months.every((month, index) => index === 0 || months[index - 1] < month);

  const setMonths = set.months.map(({ month }) => month);
  if (!isCalendarDate(set.updated)) {
    problems.push(`updated "${set.updated}" is not a YYYY-MM-DD day`);
  }
  for (const month of setMonths) {
    if (!isTrendMonth(month)) problems.push(`month "${month}" is not YYYY-MM`);
  }
  if (!isAscending(setMonths)) {
    problems.push('months must be unique and listed oldest first');
  }

  const resolve = (
    evidence: TrendEvidence,
    where: string,
    month?: TrendMonth,
  ): ResolvedTrendEvidence[] => {
    const summary = summariesById.get(evidence.summary);
    if (!summary) {
      problems.push(`${where} cites unknown summary "${evidence.summary}"`);
      return [];
    }
    const resource = resourcesById.get(summary.resourceId);
    if (!resource) {
      problems.push(
        `${where} cites summary "${summary.id}" of unknown resource ${summary.resourceId}`,
      );
      return [];
    }
    // Collection and series children own their date; standalone summaries
    // inherit it from the resource record.
    const addedDate = summary.addedDate ?? resource.addedDate;
    if (month !== undefined && addedDate?.slice(0, 7) !== month) {
      problems.push(
        `${where} cites "${summary.id}", added ${addedDate ?? 'on an unknown day'}, under ${month}`,
      );
    }
    if (evidence.claim.trim().length === 0) {
      problems.push(`${where} has an empty claim for "${summary.id}"`);
    }
    return [
      {
        ...evidence,
        title: summary.title,
        href: getSummaryPath(encodeSummarySlug(summary.id)),
        resourceId: resource.id,
        source: resource.source,
        addedDate,
      },
    ];
  };

  const slugs = new Set<string>();
  const patterns = set.patterns.map((pattern) => {
    const where = `pattern "${pattern.slug}"`;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(pattern.slug)) {
      problems.push(`${where} needs a lowercase kebab-case slug`);
    }
    if (slugs.has(pattern.slug)) problems.push(`${where} is defined twice`);
    slugs.add(pattern.slug);

    const months = pattern.timeline.map(({ month }) => month);
    if (months.length === 0) problems.push(`${where} has no timeline`);
    if (!isAscending(months)) {
      problems.push(`${where} timeline must be unique months, oldest first`);
    }

    const timeline = pattern.timeline.map((entry) => {
      const entryWhere = `${where} ${entry.month}`;
      if (!setMonths.includes(entry.month)) {
        problems.push(`${entryWhere} is not one of the set's months`);
      }
      if (entry.evidence.length === 0) {
        problems.push(`${entryWhere} has no evidence`);
      }
      const cited = entry.evidence.map(({ summary }) => summary);
      if (new Set(cited).size !== cited.length) {
        problems.push(`${entryWhere} cites a summary twice`);
      }
      return {
        ...entry,
        evidence: entry.evidence.flatMap((evidence) =>
          resolve(evidence, entryWhere, entry.month),
        ),
      };
    });
    const counterSignals = pattern.counterSignals.flatMap((evidence) =>
      resolve(evidence, `${where} counter-signal`),
    );

    return {
      ...pattern,
      href: getTrendPatternPath(set.context, pattern.slug),
      timeline,
      counterSignals,
      sourceCount: new Set(
        [...timeline.flatMap((entry) => entry.evidence), ...counterSignals].map(
          ({ summary }) => summary,
        ),
      ).size,
    };
  });

  const watching = set.watching.map((item) => ({
    ...item,
    evidence: item.evidence.flatMap((evidence) =>
      resolve(evidence, `watch item "${item.title}"`),
    ),
  }));

  const direction = {
    ...set.direction,
    points: set.direction.points.map((point, index) => {
      const where = `direction point ${index + 1}`;
      if (point.patterns.length === 0) {
        problems.push(`${where} names no pattern`);
      }
      return {
        ...point,
        patterns: point.patterns.flatMap((slug) => {
          const pattern = patterns.find((item) => item.slug === slug);
          if (!pattern)
            problems.push(`${where} names unknown pattern "${slug}"`);
          return pattern ? [pattern] : [];
        }),
      };
    }),
  };

  if (problems.length > 0) {
    throw new Error(
      `Trend set "${set.context}" is invalid:\n- ${problems.join('\n- ')}`,
    );
  }

  return {
    ...set,
    href: getTrendsPath(set.context),
    direction,
    patterns,
    watching,
  };
}
