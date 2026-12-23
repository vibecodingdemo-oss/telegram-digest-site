import { getCollection, type CollectionEntry } from 'astro:content';

export type BlogEntry = CollectionEntry<'blog'>;

export function postPath(id: string): string {
  return `/blog/${id}/`;
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return [...posts].sort(
    (a, b) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime()
  );
}

// «Читать дальше»: сначала статьи из related, потом самые свежие другие — всего до limit.
export function getRelated<T extends { id: string; data: { related: string[] } }>(
  current: T,
  posts: T[],
  limit = 3
): T[] {
  const others = posts.filter((post) => post.id !== current.id);
  const byId = new Map(others.map((post) => [post.id, post]));
  const picked: T[] = [];

  for (const id of current.data.related) {
    const found = byId.get(id);
    if (found && !picked.includes(found)) picked.push(found);
  }

  for (const post of others) {
    if (picked.length >= limit) break;
    if (!picked.includes(post)) picked.push(post);
  }

  return picked.slice(0, limit);
}
