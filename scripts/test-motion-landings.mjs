import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync('dist/' + path, 'utf8');
const sitemap = read('sitemap-0.xml');
for (const lang of ['es', 'ru', 'th', 'vi', 'id']) {
  const path = lang === 'es' ? 'es/guide/seedance-2-0-usage-manual/' : lang + '/';
  const url = 'https://seedance22.com/' + path;
  const html = read(path + 'index.html');
  assert(html.includes('rel="canonical" href="' + url + '"'), path);
  assert(html.includes('name="robots" content="index, follow"'), path);
  assert(sitemap.includes('<loc>' + url + '</loc>'), path);
  assert.equal(html.match(/id="motion-practice"/g)?.length, 1, path);
  assert.equal(html.match(/data-preset="/g)?.length, 3, path);
  assert(html.includes('https://app.seedance22.com/' + lang + '/generate/video-tools/seedance/'), path);
  assert(html.includes('href="/' + lang + '/tools/image-to-video/"'), path);
  if (lang !== 'es') assert(html.includes('href="#motion-practice"'), path);
  if (lang === 'id') {
    assert(html.includes('href="#rencana"') && html.includes('id="rencana"'));
    assert(html.includes('20–30 detik') && html.includes('data-cta-placement="storyboard"'));
  }
  if (lang === 'es') assert(html.includes('data-cta-placement="coffee_motion"'));
}
console.log('Five motion landing pages passed');
