import { getCollection } from 'astro:content';
import type { Locale } from './types';

/** Project cards, in order. */
export async function getCases(locale: Locale) {
  const all = await getCollection('caseStudies', ({ id }) => id.startsWith(`${locale}/`));
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Blog cards, in order. */
export async function getPosts() {
  const all = await getCollection('blog', ({ data }) => data.published);
  return all.sort((a, b) => a.data.order - b.data.order);
}
