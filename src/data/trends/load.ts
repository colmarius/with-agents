import { getCollection } from 'astro:content';
import { resources } from '../resources/catalogs';
import type { SiteContextSlug } from '../site-contexts';
import { getTrendSet, resolveTrendSet } from './index';

/** Resolves a context's trend set against the library; the build fails on a bad citation. */
export async function loadTrendSet(context: SiteContextSlug) {
  const set = getTrendSet(context);
  if (!set) return undefined;

  const summaries = await getCollection('summaries');
  return resolveTrendSet(set, {
    resources,
    summaries: summaries.map((summary) => ({
      id: summary.id,
      title: summary.data.title,
      resourceId: summary.data.resourceId,
      addedDate: summary.data.addedDate,
    })),
  });
}
