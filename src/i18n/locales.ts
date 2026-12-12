export const languages = {
  en: "English",
  "zh-cn": "简体中文",
  "zh-tw": "繁體中文",
  es: "Español",
  ar: "العربية",
  pt: "Português",
  id: "Bahasa Indonesia",
  ms: "Bahasa Melayu",
  fr: "Français",
  ru: "Русский",
  hi: "हिन्दी",
  ja: "日本語",
  de: "Deutsch",
  ko: "한국어",
  tr: "Türkçe",
  vi: "Tiếng Việt",
  th: "ไทย",
  it: "Italiano",
  fa: "فارسی",
  nl: "Nederlands",
  pl: "Polski",
  sv: "Svenska",
  uk: "Українська",
  ro: "Română"
};

export const defaultLang = 'en';

/** 返回符合 BCP-47 大小写规范的 <html lang> 属性值（如 zh-CN / zh-TW） */
export function toBcp47Lang(lang: string): string {
  if (lang === 'zh-cn') return 'zh-CN';
  if (lang === 'zh-tw') return 'zh-TW';
  return lang;
}

// 辅助函数：生成不带语言前缀的路径
export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split('/');
  if (lang in languages) return lang;
  return defaultLang;
}
