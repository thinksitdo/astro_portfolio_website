import { getCollection, type CollectionEntry } from 'astro:content';

export type Case = CollectionEntry<'cases'>;

export const isTodo = (value: string | undefined) => !value || value.trim().toUpperCase() === 'TODO';

/** All case studies in Scott's chosen order */
export async function getCases(): Promise<Case[]> {
  const entries = await getCollection('cases');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export const caseUrl = (entry: Case) => `/cases/${entry.id}/`;

/** Reading time in minutes from the Markdown body, or null while the body is still a TODO */
export function readingMinutes(body: string | undefined): number | null {
  const text = (body ?? '').replace(/!\[[^\]]*\]\([^)]*\)/g, ' ').trim();
  if (isTodo(text) || /^TODO\b/.test(text)) return null;
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

export type Project = CollectionEntry<'academic-artistic'>;

/** All academic and artistic projects in Scott's chosen order */
export async function getProjects(): Promise<Project[]> {
  const entries = await getCollection('academic-artistic');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

/** Research projects (kind academic) live under Research, performance projects (kind artistic) under Performance */
export const projectUrl = (entry: Project) => `/${entry.data.kind === 'academic' ? 'research' : 'performance'}/${entry.id}/`;
export const kindLabel = (kind: 'academic' | 'artistic') => (kind === 'academic' ? 'Research' : 'Performance');

/** Fallback for list rows without an excerpt: the start of the text, at most 24 words, then an ellipsis */
export function excerpt(text: string, words = 24) {
  const parts = text.trim().split(/\s+/);
  return parts.length <= words ? text : `${parts.slice(0, words).join(' ')}…`;
}

import { resolveImageSrc, THUMB_WIDTH } from './images';

/** The text under a title in a list: the entry's own excerpt when it has one, otherwise the start of the fallback text */
const listSummary = (own: string | undefined, fallback: string) => (own && !isTodo(own) ? own.trim() : excerpt(fallback));

const thumbSrc = (entry: Case | Project | Publication) => resolveImageSrc(entry.filePath, entry.data.thumbnail, THUMB_WIDTH);

/** Category filters for a set of cases: All, then the categories in a set order. Any category
 *  not in the list follows, in order of first appearance */
const CATEGORY_ORDER = ['Strategy', 'UX & Product', 'Research', 'Brand'];
export const caseFilters = (cases: Case[]) => {
  const used = new Set(cases.flatMap((c) => c.data.categories));
  return ['All', ...CATEGORY_ORDER.filter((c) => used.has(c)), ...[...used].filter((c) => !CATEGORY_ORDER.includes(c))];
};

/** Rows for case lists. The homepage shows year and reading time; the Cases page shows client and year. */
export function caseRows(cases: Case[], fourth: 'year-read' | 'client-year') {
  return cases.map((c) => {
    const minutes = readingMinutes(c.body);
    return {
      href: caseUrl(c),
      title: c.data.title,
      summary: listSummary(c.data.outcome, c.data.intro),
      tags: c.data.categories,
      col3: c.data.categories.join(' · '),
      col4: fourth === 'year-read'
        ? [c.data.year, minutes === null ? 'TODO' : `${minutes} min`]
        : [c.data.client, c.data.year],
      thumbnail: thumbSrc(c),
    };
  });
}

export function projectRows(projects: Project[]) {
  return projects.map((p) => ({
    href: projectUrl(p),
    title: p.data.title,
    summary: listSummary(p.data.excerpt, p.data.summary),
    tags: [kindLabel(p.data.kind)],
    col3: '',   // each list holds one kind (Research or Performance), so the kind isn't repeated on every line
    col4: [p.data.details, p.data.year],
    thumbnail: thumbSrc(p),
  }));
}

export type Publication = CollectionEntry<'publications'>;

/** All publications in Scott's chosen order */
export async function getPublications(): Promise<Publication[]> {
  const entries = await getCollection('publications');
  return entries.sort((a, b) => a.data.order - b.data.order);
}

export const publicationUrl = (entry: Publication) => `/publications/${entry.id}/`;

/** Publication type filters: All, then each type in order of first appearance */
export const publicationFilters = (pubs: Publication[]) => ['All', ...new Set(pubs.map((p) => p.data.kind))];

export function publicationRows(pubs: Publication[]) {
  return pubs.map((p) => ({
    href: publicationUrl(p),
    title: p.data.title,
    summary: listSummary(p.data.excerpt, p.data.summary),
    tags: [p.data.kind],
    col3: p.data.kind,
    col4: [p.data.year],
    thumbnail: thumbSrc(p),
  }));
}
