import type { CollectionEntry } from 'astro:content';
import { contentRobots } from '../utils/contentQuality';

type BlogOrGuide = CollectionEntry<'blog'> | CollectionEntry<'guide'>;

/** 与给定 slug 对应的已发布且可索引的内容语种（用于 hreflang，避免指向未构建或 noindex 的 URL） */
export function localesForContentSlug(entries: BlogOrGuide[], slug: string): string[] {
  const set = new Set<string>();
  for (const e of entries) {
    const [loc, ...rest] = e.id.split('/');
    const s = rest.join('/').replace(/\.md$/, '');
    if (s === slug && contentRobots(e.collection, e.id) === 'index, follow') {
      set.add(loc);
    }
  }
  return [...set].sort();
}
