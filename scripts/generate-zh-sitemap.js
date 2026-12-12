/**
 * 生成中文专项 sitemap，供百度/360/Bing 中文提交：
 * - sitemap-zh.xml：包含全部简繁中文可索引页面（/zh-cn/ 与 /zh-tw/）
 * - sitemap-zh-cn.xml：仅包含简体中文可索引页面（/zh-cn/），避免两份 sitemap 内容重复
 * 仅在有真实 frontmatter lastModified/pubDate/date 时写入 <lastmod>，不再伪造构建日期。
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const distDir = process.env.OUT_DIR || path.join(root, 'dist');
const contentRoot = path.join(root, 'src', 'content');
const qualityReportPath = path.join(root, 'src', 'generated', 'content-quality.json');
const qualityReport = fs.existsSync(qualityReportPath)
  ? JSON.parse(fs.readFileSync(qualityReportPath, 'utf8'))
  : { entries: {} };
const noindexPaths = new Set(
  Object.entries(qualityReport.entries)
    .filter(([, value]) => !value.indexable)
    .map(([key]) => {
      const [collection, lang, ...slugParts] = key.split('/');
      const prefix = lang === 'en' ? '' : `/${lang}`;
      return `${prefix}/${collection}/${slugParts.join('/')}/`;
    })
);

function extractLocUrls(xml) {
  const urls = [];
  const re = /<loc>([^<]+)<\/loc>/g;
  let m;
  while ((m = re.exec(xml)) !== null) urls.push(m[1].trim());
  return urls;
}

function loadRealLastmodMap() {
  const map = new Map();
  for (const collection of ['blog', 'guide']) {
    for (const lang of ['zh-cn', 'zh-tw']) {
      const dir = path.join(contentRoot, collection, lang);
      if (!fs.existsSync(dir)) continue;
      for (const file of fs.readdirSync(dir)) {
        if (!/\.mdx?$/.test(file)) continue;
        const src = fs.readFileSync(path.join(dir, file), 'utf8');
        const fm = src.match(/^---\s*\n([\s\S]*?)\n---/)?.[1] ?? '';
        const pickDate = (field) => {
          const m = fm.match(new RegExp(`^${field}:\\s*["']?(\\d{4}-\\d{2}-\\d{2})`, 'm'));
          return m?.[1] ?? null;
        };
        const realDate = pickDate('lastModified') || pickDate('pubDate') || pickDate('date');
        if (realDate) {
          const slug = file.replace(/\.mdx?$/, '');
          map.set(`/${lang}/${collection}/${slug}/`, realDate);
        }
      }
    }
  }
  return map;
}

function buildUrlset(urls, lastmodMap) {
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((u) => {
      const pathname = new URL(u).pathname;
      const lastmod = lastmodMap.get(pathname);
      return lastmod
        ? `  <url><loc>${u}</loc><lastmod>${lastmod}</lastmod></url>`
        : `  <url><loc>${u}</loc></url>`;
    }),
    '</urlset>',
  ].join('\n');
}

function main() {
  if (!fs.existsSync(distDir)) {
    console.warn('[generate-zh-sitemap] dist 不存在，跳过。请先执行 astro build。');
    process.exit(0);
  }

  const indexPath = path.join(distDir, 'sitemap-index.xml');
  let sitemapFiles = [];

  if (fs.existsSync(indexPath)) {
    const indexXml = fs.readFileSync(indexPath, 'utf8');
    const locs = extractLocUrls(indexXml);
    for (const loc of locs) {
      const name = path.basename(new URL(loc).pathname);
      if (name && name.startsWith('sitemap-') && name !== 'sitemap-zh.xml' && name !== 'sitemap-zh-cn.xml' && name.endsWith('.xml')) {
        sitemapFiles.push(path.join(distDir, name));
      }
    }
  }

  if (sitemapFiles.length === 0) {
    const fallback = path.join(distDir, 'sitemap-0.xml');
    if (fs.existsSync(fallback)) sitemapFiles = [fallback];
  }

  const allZhUrls = new Set();
  const zhCnUrls = new Set();
  for (const f of sitemapFiles) {
    if (!fs.existsSync(f)) continue;
    const xml = fs.readFileSync(f, 'utf8');
    const urls = extractLocUrls(xml);
    for (const u of urls) {
      const pathname = new URL(u).pathname;
      if (noindexPaths.has(pathname)) continue;
      if (pathname.startsWith('/zh-cn/')) {
        allZhUrls.add(u);
        zhCnUrls.add(u);
      } else if (pathname.startsWith('/zh-tw/')) {
        allZhUrls.add(u);
      }
    }
  }

  const lastmodMap = loadRealLastmodMap();
  const sortedAll = Array.from(allZhUrls).sort();
  const sortedCn = Array.from(zhCnUrls).sort();

  const outZh = path.join(distDir, 'sitemap-zh.xml');
  const outZhCn = path.join(distDir, 'sitemap-zh-cn.xml');
  fs.writeFileSync(outZh, `${buildUrlset(sortedAll, lastmodMap)}\n`, 'utf8');
  fs.writeFileSync(outZhCn, `${buildUrlset(sortedCn, lastmodMap)}\n`, 'utf8');
  console.log(
    `[generate-zh-sitemap] 已生成 sitemap-zh.xml (${sortedAll.length} zh-cn/zh-tw URL) 与 sitemap-zh-cn.xml (${sortedCn.length} zh-cn URL)`
  );
}

main();
