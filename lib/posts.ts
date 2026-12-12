export type TocItem = {
  id: string;
  label: string;
  level?: 2 | 3;
};

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  date: string;
  readingMinutes: number;
  tags: string[];
  coverImage: string;
  coverAlt: string;
  coverWidth: number;
  coverHeight: number;
  toc: TocItem[];
};

/**
 * Newest first is applied in getAllPosts.
 * To publish another essay: add an entry here, then register its body
 * in components/blog/registry.ts.
 */
const posts: BlogPost[] = [
  {
    slug: 'jobs-to-be-done-a-unified-view-of-the-frameworks',
    title: 'Jobs-To-Be-Done: A Unified View of the Frameworks',
    description:
      'A modern guide for tech founders who are confused and overwhelmed by the abundance of frameworks and models.',
    date: '2026-02-24',
    readingMinutes: 8,
    tags: ['Jobs to be done', 'Product strategy', 'Go-to-market'],
    coverImage: '/blog/jtbd/unified-map.jpg',
    coverAlt:
      'Unified map of jobs-to-be-done frameworks, aligning Ulwick, Moesta, Strategyzer, Reforge, and Agile user stories.',
    coverWidth: 2200,
    coverHeight: 1276,
    toc: [
      { id: 'popular-jtbd-frameworks', label: 'Popular JTBD frameworks' },
      { id: 'jtbd-tony-ulwick', label: 'Tony Ulwick', level: 3 },
      { id: 'jtbd-bob-moesta', label: 'Bob Moesta', level: 3 },
      { id: 'value-proposition-canvas', label: 'Value Proposition Canvas', level: 3 },
      { id: 'reforge-use-cases', label: 'Reforge use cases', level: 3 },
      { id: 'agile-user-stories', label: 'Agile user stories', level: 3 },
      { id: 'what-jtbd-frameworks-are-for', label: 'What the frameworks are for' },
      { id: 'unified-view', label: 'The unified view' },
      { id: 'one-phenomenon', label: 'One phenomenon' },
      { id: 'the-actor', label: 'The actor', level: 3 },
      { id: 'the-context', label: 'The context', level: 3 },
      { id: 'the-job', label: 'The job', level: 3 },
      { id: 'the-result', label: 'The result', level: 3 },
      { id: 'the-product', label: 'The product', level: 3 },
      { id: 'the-alternatives', label: 'The alternatives', level: 3 },
      { id: 'the-actions', label: 'The actions', level: 3 },
      { id: 'the-path-forward', label: 'The path forward' },
    ],
  },
];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function formatPostDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(`${isoDate}T00:00:00Z`));
}

export { getSiteUrl } from '@/lib/site';
