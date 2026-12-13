export type AppPageType =
  | 'home'
  | 'guide_index'
  | 'guide_detail'
  | 'blog_index'
  | 'blog_detail'
  | 'legal'
  | `tool_${string}`;

export interface AppUrlOptions {
  pageType?: AppPageType;
  placement?: string;
  model?: string;
}

/**
 * 构建指向 Seedance 2.5 应用工作台的本地化引流链接（含渠道 UTM 参数）。
 * 基础格式：https://app.seedance22.com/{lang}/generate/video-tools/seedance/?model=seedance-2.5
 */
export function buildAppUrl(lang: string, options: AppUrlOptions = {}): string {
  const safeLang = (lang || 'en').toLowerCase();
  const model = options.model || 'seedance-2.5';
  const pageType = options.pageType || 'home';
  const placement = options.placement || 'cta';

  const params = new URLSearchParams({
    model,
    utm_source: 'seedance22',
    utm_medium: 'seo',
    utm_campaign: `${safeLang}_${pageType}`,
    utm_content: placement,
  });

  return `https://app.seedance22.com/${safeLang}/generate/video-tools/seedance/?${params.toString()}`;
}
