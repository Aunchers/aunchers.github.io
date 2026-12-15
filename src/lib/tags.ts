import type { CollectionEntry } from 'astro:content';

// "web dev" -> "web-dev"
export const tagSlug = (tag: string) =>
  tag.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export const tagHref = (tag: string) => `/blog/tags/${tagSlug(tag)}`;

// every tag used by a listed post, most used first, then a-z
export function postTags(posts: CollectionEntry<'posts'>[]) {
  const counts = new Map<string, number>();
  for (const post of posts) {
    for (const tag of post.data.categories) {
      counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
  }
  return [...counts]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([tag, count]) => ({ tag, count, slug: tagSlug(tag) }));
}
