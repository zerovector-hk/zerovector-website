// Validate the actual Pages artifact, then derive its sitemap from canonical pages.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { parse } from 'parse5';

const origin = 'https://zerovector.hk';
const files = new Set(readdirSync('dist', { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => (entry.parentPath + '/' + entry.name).replaceAll('\\', '/').replace(/^dist\//, '')));
const pages = new Map();
const links = [];
const sitemap = [];
const languages = { 'zh-Hant': '/', 'zh-Hans': '/cn/', en: '/en/', 'x-default': '/' };

for (const file of [...files].sort()) {
  assert(!/^(site-v2\/|src\/|docs\/|node_modules\/|app\.js$|lang\.js$|styles\.css$)|\.(astro|map)$/.test(file), file);
  if (!file.endsWith('.html')) continue;
  const path = '/' + file.replace(/(^|\/)index\.html$/, '$1');
  const url = origin + path;
  const ids = new Set();
  const alternates = new Map();
  let canonical, noindex, h1 = 0;
  function walk(node) {
    const a = Object.fromEntries((node.attrs || []).map(x => [x.name, x.value]));
    if (a.id) {
      assert(!ids.has(a.id), url + ' duplicate id ' + a.id);
      ids.add(a.id);
    }
    if (node.tagName === 'h1') h1++;
    if (a.name === 'robots' && a.content.includes('noindex')) noindex = true;
    if (a.rel === 'canonical') canonical = a.href;
    if (a.hreflang) alternates.set(a.hreflang, a.href);
    if (a.type === 'application/ld+json') JSON.parse(node.childNodes[0].value);
    const target = a.href || a.src || (a.property === 'og:image' && a.content);
    if (target) links.push([url, new URL(target, url)]);
    for (const child of node.childNodes || []) walk(child);
  }
  const html = readFileSync('dist/' + file, 'utf8');
  for (const [, asset] of html.matchAll(/url\(["']?(\/_astro\/[^)"']+)/g)) {
    assert(files.has(asset.slice(1)), path + ' → ' + asset);
  }
  walk(parse(html));
  pages.set(path, ids);
  if (noindex) continue;
  assert.equal(h1, 1, path);
  assert.equal(canonical, url, path);
  const route = path.replace(/^\/(cn\/|en\/)?/, '');
  const tags = Object.entries(languages).map(([lang, prefix]) => {
    const href = origin + prefix + route;
    assert.equal(alternates.get(lang), href, path);
    return '    <xhtml:link rel="alternate" hreflang="' + lang + '" href="' + href + '"/>';
  });
  sitemap.push(['  <url>', '    <loc>' + url + '</loc>', ...tags, '  </url>'].join('\n'));
}
for (const [from, target] of links) {
  if (target.origin !== origin) continue;
  const { pathname, hash } = target;
  assert(pages.has(pathname) || files.has(pathname.slice(1)), from + ' → ' + target);
  if (hash) assert(pages.get(pathname)?.has(hash.slice(1)), from + ' → ' + target);
}
const fontBytes = [...files].filter(path => path.endsWith('.woff2'))
  .reduce((total, path) => total + readFileSync('dist/' + path).length, 0);
assert(fontBytes > 0 && fontBytes < 200_000, 'Check the WOFF2 font budget: ' + fontBytes);
assert(sitemap.length > 0 && sitemap.length % 3 === 0);
writeFileSync('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...sitemap, '</urlset>', '',
].join('\n'));
console.log('Verified', pages.size, 'HTML files and', sitemap.length, 'indexed routes.');
