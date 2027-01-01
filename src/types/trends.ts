import type { SiteContextSlug } from '../data/site-contexts.ts';

/** A calendar month, `YYYY-MM`. */
export type TrendMonth = string;

/**
 * One claim and the summary that supports it. `summary` is a summaries
 * collection ID without `.md`, such as `coding-with-agents/how-ramp-builds-with-ai`.
 */
export type TrendEvidence = {
  claim: string;
  summary: string;
};

export type TrendTimelineEntry = {
  month: TrendMonth;
  headline: string;
  /** Summaries that joined the library in `month`, by `addedDate`. */
  evidence: readonly TrendEvidence[];
};

/** Editorial reading of the pattern after the latest month. */
export type TrendStatus = 'growing' | 'steady' | 'contested';

export type TrendPattern = {
  slug: string;
  title: string;
  status: TrendStatus;
  /** Where the pattern stands after the latest month. */
  summary: string;
  timeline: readonly TrendTimelineEntry[];
  counterSignals: readonly TrendEvidence[];
};

/** A possible pattern that has evidence in too few months to track yet. */
export type TrendWatchItem = {
  title: string;
  evidence: readonly TrendEvidence[];
};

/**
 * The editorial read of where the context is heading. It is synthesis, so
 * every point names the patterns whose evidence supports it.
 */
export type TrendDirection = {
  thesis: string;
  points: readonly { statement: string; patterns: readonly string[] }[];
  /** What a team should do about it. */
  advice: string;
};

export type TrendSet = {
  context: SiteContextSlug;
  title: string;
  description: string;
  /** Day of the last monthly update, `YYYY-MM-DD`. */
  updated: string;
  direction: TrendDirection;
  /** Every month reviewed so far, oldest first, with what its update changed. */
  months: readonly {
    month: TrendMonth;
    note?: string;
    changes?: readonly string[];
  }[];
  patterns: readonly TrendPattern[];
  watching: readonly TrendWatchItem[];
};

export type ResolvedTrendEvidence = TrendEvidence & {
  title: string;
  href: string;
  resourceId: number;
  source: string;
  addedDate?: string;
};

export type ResolvedTrendPattern = Omit<
  TrendPattern,
  'timeline' | 'counterSignals'
> & {
  href: string;
  timeline: (Omit<TrendTimelineEntry, 'evidence'> & {
    evidence: ResolvedTrendEvidence[];
  })[];
  counterSignals: ResolvedTrendEvidence[];
  sourceCount: number;
};

export type ResolvedTrendSet = Omit<
  TrendSet,
  'direction' | 'patterns' | 'watching'
> & {
  href: string;
  direction: Omit<TrendDirection, 'points'> & {
    points: { statement: string; patterns: ResolvedTrendPattern[] }[];
  };
  patterns: ResolvedTrendPattern[];
  watching: { title: string; evidence: ResolvedTrendEvidence[] }[];
};
