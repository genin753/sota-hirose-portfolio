import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';

const dist = path.resolve('dist');
const origin = 'https://sota-hirose-portfolio.vercel.app';
async function filesIn(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? filesIn(path.join(dir, entry.name)) : path.join(dir, entry.name)))).flat();
}
const files = await filesIn(dist);
const pages = new Map();
for (const file of files.filter(file => file.endsWith('.html'))) {
  const relative = path.relative(dist, file).split(path.sep).join('/');
  const route = `/${relative.replace(/index\.html$/, '')}`;
  const html = await readFile(file, 'utf8');
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, `Duplicate id: ${route}`);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1, `Exactly one h1: ${route}`);
  assert.match(html, /<html lang="(?:en|ja)"/, `Page language: ${route}`);
  assert.match(html, /<meta name="description" content="[^"]+"/, `Description: ${route}`);
  assert.match(html, /<title>[^<]+<\/title>/, `Title: ${route}`);
  assert.match(html, /<main id="main">/, `Main landmark: ${route}`);
  for (const image of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(image[0], /\balt="[^"]*"/, `Image alternative: ${route}`);
    assert.match(image[0], /\bwidth="\d+"/, `Image width: ${route}`);
    assert.match(image[0], /\bheight="\d+"/, `Image height: ${route}`);
  }
  assert.doesNotMatch(html, /(?:0[789]0-\d{4}-\d{4}|TODO|lorem ipsum)/i, `Private data or placeholder: ${route}`);
  pages.set(route, { html, ids: new Set(ids) });
}
const portfolioPaths = ['/', '/cv/', '/projects/learning-deck/', '/projects/tsuzutore/', '/projects/discussion-ai/', '/projects/allergy-ux/', '/projects/portfolio/'];
const expectedRoutes = portfolioPaths.flatMap(route => [route, `/en${route}`, `/ja${route}`]);
assert.deepEqual([...pages.keys()].sort(), [...expectedRoutes, '/404.html'].sort(), 'Expected localized portfolio pages plus a 404 page');
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/\b([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value.replaceAll('&amp;', '&')]));
}
for (const route of expectedRoutes) {
  const { html } = pages.get(route);
  const english = route.startsWith('/en/');
  const language = english ? 'en' : 'ja';
  const japanesePath = route.replace(/^\/(?:en|ja)(?=\/)/, '');
  const englishPath = `/en${japanesePath}`;
  const canonicalPath = english ? englishPath : japanesePath;
  const otherPath = english ? japanesePath : englishPath;
  assert.equal(attributes(html.match(/<html\b[^>]*>/)[0]).lang, language, `Expected ${language} page: ${route}`);
  const metadata = [...html.matchAll(/<meta\b[^>]*>/g)].map(match => attributes(match[0]));
  assert.equal(metadata.find(meta => meta.property === 'og:locale')?.content, english ? 'en_US' : 'ja_JP', `Open Graph language: ${route}`);
  assert.equal(metadata.find(meta => meta.property === 'og:url')?.content, origin + canonicalPath, `Open Graph canonical URL: ${route}`);
  const links = [...html.matchAll(/<link\b[^>]*>/g)].map(match => attributes(match[0]));
  assert.deepEqual(links.filter(link => link.rel === 'canonical').map(link => link.href), [origin + canonicalPath], `Canonical URL: ${route}`);
  assert.deepEqual(links.filter(link => link.rel === 'alternate').map(link => [link.hreflang, link.href]).sort(), [
    ['en', origin + englishPath], ['ja', origin + japanesePath], ['x-default', origin + japanesePath],
  ].sort(), `Language alternates: ${route}`);
  const anchors = [...html.matchAll(/<a\b[^>]*>/g)].map(match => attributes(match[0]));
  const switches = anchors.filter(anchor => anchor.class?.split(/\s+/).includes('language-switch'));
  assert.equal(switches.length, 1, `One language switch: ${route}`);
  assert.equal(new URL(switches[0].href, origin + route).pathname, otherPath, `Language switch preserves the current page: ${route}`);
  assert.equal(switches[0].hreflang, english ? 'ja' : 'en', `Language switch target language: ${route}`);
  assert(pages.has(otherPath), `Language counterpart exists: ${route}`);
  for (const anchor of anchors.filter(anchor => !switches.includes(anchor))) {
    if (!anchor.href || /^(?:mailto:|tel:|data:)/.test(anchor.href)) continue;
    const target = new URL(anchor.href, origin + route);
    if (target.origin !== origin || !pages.has(target.pathname)) continue;
    assert.equal(target.pathname.startsWith('/en/'), english, `Navigation preserves the language (${anchor.href}): ${route}`);
    if (!english && !anchor.href.startsWith('#')) assert(!target.pathname.startsWith('/ja/'), `Japanese navigation uses the default routes (${anchor.href}): ${route}`);
  }
}
assert.match(pages.get('/404.html').html, /<html lang="ja"/, 'Japanese default 404 page');
let checkedLinks = 0;
for (const [route, { html }] of pages) {
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const value = match[1].replaceAll('&amp;', '&');
    if (/^(?:mailto:|https?:\/\/|data:)/.test(value) && !value.startsWith(origin)) continue;
    assert.notEqual(value, '#', `Placeholder anchor: ${route}`);
    const target = new URL(value, origin + route);
    if (target.origin !== origin) continue;
    const pathname = decodeURIComponent(target.pathname);
    const page = pages.get(pathname);
    if (page) {
      if (target.hash) assert(page.ids.has(decodeURIComponent(target.hash.slice(1))), `Missing anchor ${value} on ${route}`);
    } else {
      const resolved = path.join(dist, pathname);
      try { await access(resolved); } catch { assert.fail(`Missing local asset ${value} on ${route}`); }
    }
    checkedLinks++;
  }
}
function luminance(hex) {
  const linear = hex.slice(1).match(/../g).map(v => parseInt(v, 16) / 255).map(v => v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4);
  return linear[0] * .2126 + linear[1] * .7152 + linear[2] * .0722;
}
const pairs = [
  ['Body on paper', '#262521', '#f7f7f3'],
  ['Secondary text on paper', '#62615a', '#f7f7f3'],
  ['Text link', '#0017c1', '#f7f7f3'],
  ['Visited link', '#884898', '#f7f7f3'],
  ['Body on white tiles', '#262521', '#ffffff'],
  ['Secondary text on white', '#62615a', '#ffffff'],
  ['Text on the sky-blue accent', '#111110', '#a0d8ef'],
  ['Primary button', '#f7f7f3', '#111110'],
  ['Secondary text on dark sections', '#b4b3ab', '#111110'],
  ['Accent labels on dark sections', '#ff5b24', '#111110'],
];
const ratios = pairs.map(([name, fg, bg]) => {
  const a = luminance(fg), b = luminance(bg);
  const ratio = (Math.max(a, b) + .05) / (Math.min(a, b) + .05);
  assert(ratio >= 4.5, `${name} contrast is below 4.5:1`);
  return `${name}: ${ratio.toFixed(2)}:1`;
});
console.log(`Verified ${pages.size} static pages and ${checkedLinks} local links/assets.`);
console.log('Checked: Japanese default, English routes, language switches/navigation, canonical/alternate metadata, landmarks, headings, image alternatives/dimensions, anchors, and private-data exclusions.');
console.log(ratios.join('\n'));
console.log('Browser rendering and interactive behavior require a separate browser review.');
