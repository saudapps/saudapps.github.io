import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { Script, runInNewContext } from 'node:vm';

const site = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, site), 'utf8');
const routes = [...read('sitemap.xml').matchAll(/<loc>https:\/\/saud\.im\/([^<]*)<\/loc>/g)].map(m => m[1]);
const context = {};
context.window = context;
for (const file of ['content', 'library']) runInNewContext(read('assets/studio/' + file + '.js'), context);
const { SA } = context;

test('Studio routes keep canonical addresses, static HTML and valid inline boot scripts', () => {
  assert.equal(routes.length, 22);
  for (const route of [...routes, '404.html']) {
    const html = read(!route || route.endsWith('/') ? route + 'index.html' : route);
    const key = route.replace(/\/$|\.html$/, '');
    assert.ok(html.includes('src="/assets/studio/start.js" data-route="' + key + '"'), route);
    assert.ok(html.includes('<template id="classic-scripts">'));
    assert.match(html, /<main\b/);
    assert.doesNotMatch(html, /href="\/promptbook\//);
    if (key !== '404') assert.ok(html.includes('rel="canonical" href="https://saud.im/' + route + '"'));
    for (const [, script] of html.matchAll(/<script(?: id="[^"]+")?>([\s\S]*?)<\/script>/g)) new Script(script);
  }
});

test('Studio uses the campaign destinations and independent public release sources', () => {
  const feed = JSON.parse(read('releases.json')).apps;
  for (const key of SA.order) {
    const page = read(key + '/index.html');
    const url = new URL(SA.apps[key].store);
    assert.equal(url.origin, 'https://apps.apple.com');
    assert.equal(url.pathname, '/app/apple-store/id' + feed[key].appStoreId);
    assert.equal(url.searchParams.get('ct'), 'saudim-' + key);
    assert.ok(page.includes(SA.apps[key].store.replaceAll('&', '&amp;')));
    assert.ok(page.includes('data-releases="' + key + '"'));
    assert.ok(routes.includes(key + '/'));
  }
  assert.ok(read('assets/studio/start.js').includes("script('/app-data.js')"));
  assert.ok(read('assets/studio/app.js').includes("fetch('/releases.json'"));
});

test('The reader takes legal bodies from each static document and keeps PhoneSpace file URLs', () => {
  assert.equal(Object.keys(SA.documents).length, 11);
  for (const { app, docs } of SA.legal) {
    for (const kind of docs) {
      const key = app + '/' + kind;
      assert.ok(routes.includes(key + (app === 'phonespace' ? '.html' : '/')));
      assert.ok(SA.documents[key].includes('<!--document-body-->'));
    }
  }
  assert.equal(Object.values(SA.faq).flat().length, 45);
});

test('Localized screenshots, app icons and gallery panels exist', () => {
  function visit(value) {
    if (value && typeof value === 'object') Object.values(value).forEach(visit);
    if (typeof value !== 'string' || !/\.(jpg|png|webp|svg)$/.test(value)) return;
    assert.ok(value.startsWith('/') && existsSync(new URL('.' + value, site)), value);
  }
  visit(SA.apps);
  const panels = read('assets/studio/campaign.js').match(/\d\d-[a-z]+/g);
  assert.equal(panels.length, 8);
  for (const lang of ['', 'ar/']) for (const panel of panels) {
    assert.ok(existsSync(new URL('assets/studio/campaign/' + lang + panel + '.jpg', site)));
  }
});
