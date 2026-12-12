import type { CollectionEntry } from 'astro:content';
import { contentRobots } from './contentQuality';
import type { PillarArticleCard } from '../components/Seedance25HomeSections.astro';

const PILLAR_SLUGS: Array<{ collection: 'guide' | 'blog'; slug: string }> = [
  { collection: 'blog', slug: 'seedance-2-5-vs-2-0-pricing-comparison-guide' },
  { collection: 'guide', slug: 'seedance-2-5-multimodal-reference-voice-troubleshooting' },
  { collection: 'guide', slug: 'seedance-2-0-prompt-manual' },
  { collection: 'guide', slug: 'seedance-2-0-usage-manual' },
  { collection: 'guide', slug: 'seedance2-multi-shot-voice-consistency' },
  { collection: 'blog', slug: 'seedance-2-5-launch-30s-50-assets-preview' },
];

export function getHomePillarArticles(
  lang: string,
  allGuides: CollectionEntry<'guide'>[],
  allBlogs: CollectionEntry<'blog'>[]
): PillarArticleCard[] {
  const prefix = lang === 'en' ? '' : `/${lang}`;
  const cards: PillarArticleCard[] = [];
  const used = new Set<string>();

  for (const target of PILLAR_SLUGS) {
    const pool = target.collection === 'guide' ? allGuides : allBlogs;
    const entry = pool.find((e) => {
      const idSlug = e.id.split('/').slice(1).join('/').replace(/\.mdx?$/, '');
      return e.id.startsWith(`${lang}/`) && idSlug === target.slug;
    });
    if (entry && contentRobots(target.collection, entry.id) === 'index, follow') {
      const href = `${prefix}/${target.collection}/${target.slug}/`;
      cards.push({
        collection: target.collection,
        href,
        title: entry.data.title,
        description: entry.data.description,
      });
      used.add(`${target.collection}/${target.slug}`);
    }
  }

  // Fallback fill up to 6 indexable articles if a locale lacks any preferred pillar
  if (cards.length < 6) {
    for (const entry of allGuides.filter((e) => e.id.startsWith(`${lang}/`))) {
      if (cards.length >= 6) break;
      const slug = entry.id.split('/').slice(1).join('/').replace(/\.mdx?$/, '');
      if (used.has(`guide/${slug}`)) continue;
      if (contentRobots('guide', entry.id) !== 'index, follow') continue;
      cards.push({
        collection: 'guide',
        href: `${prefix}/guide/${slug}/`,
        title: entry.data.title,
        description: entry.data.description,
      });
      used.add(`guide/${slug}`);
    }
  }

  return cards.slice(0, 6);
}
