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
  assert.ok(read('assets/studio/start.js').includes("script('/app-data.js?v=20261230-studio')"));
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

test('Reader titles, dates and summaries match the eleven public documents in both languages', () => {
  const plain = value => value.replace(/<[^>]+>|\s+/g, '');
  for (const [key, banner] of Object.entries(SA.documents)) {
    const html = read(key + (key.startsWith('phonespace/') ? '.html' : '/index.html'));
    assert.ok(plain(banner).length > 60 && plain(html).includes(plain(banner)), key);
  }
});

test('Every entry has a failure handler and a single bounded handoff', () => {
  for (const route of [...routes, '404.html']) {
    const html = read(!route || route.endsWith('/') ? route + 'index.html' : route);
    assert.match(html, /<script async src="\/assets\/studio\/start\.js" [^>]*onerror="window.useClassic\(\)"/);
    const head = html.match(/<script>\s*\/\/ Even a truncated[^]*?<\/script>/)[0].slice(8,-9);
    const boot = html.match(/<script>\s*\/\/ This deadline[^]*?<\/script>/)[0].slice(8,-9);
    for (const cut of [true, false]) {
      const root = {dataset:{}, classList:{add() {}, remove() {}}};
      const added = [];
      let timer;
      const window = {};
      const env = {window, document:{documentElement:root,createElement:()=>({}),
        getElementById:id=>added.find(n=>n.id===id),head:{append:n=>added.push(n)}},
        clearTimeout(){},setTimeout(fn,ms){assert.equal(ms,1500);timer=fn;}};
      runInNewContext(head, env);
      if (cut) timer();
      else runInNewContext(boot, env);
      if (!cut) timer();
      assert.equal(root.dataset.studio, 'fallback');
      if (cut) runInNewContext(boot, env);
      window.useClassic(true);
      assert.equal(root.dataset.studio,'fallback');
      assert.deepEqual(added.map(n=>n.src),['/assets/route-recovery.js']);
    }
  }
});

test('Recovery activates ordered scripts and retains cinema when the legacy gallery fails', () => {
  for (const studio of ['fallback','legacy']) {
    const added = [];
    const gallery = '/assets/glass/start.js';
    const cinema = ['/assets/product-cinema.js', '/app-data.js'];
    const document = {
      documentElement:{dataset:{studio}}, createElement:()=>({}),
      getElementById:id=>({content:{querySelectorAll:()=> (id==='classic-scripts' ? [gallery] : cinema).map(src=>({src}))}}),
      head:{append(node){added.push(node.src);assert.ok(node.async);if(node.src===gallery)node.onerror();else node.onload();}}
    };
    runInNewContext(read('assets/route-recovery.js'), {document, URL, location:{href:'https://saud.im/sshift/'}});
    assert.deepEqual(added, studio==='legacy' ? [gallery,...cinema] : cinema);
  }
});

test('An invalid history does not hide other products or accept malformed entries', async () => {
  const source = read('assets/studio/app.js');
  const script = source.slice(source.indexOf('  const R ='), source.indexOf('  const latest ='));
  const apps = JSON.parse(read('releases.json')).apps;
  apps.sshift = {versions:[{version:'6.0',releasedAt:'2026-02-30'}]};
  apps.filed = {versions:[null]};
  delete apps.latansa;
  const result = await runInNewContext(script + '\nloadReleases().then(()=>R)', {
    SA, AbortController, setTimeout, clearTimeout, fetch:async()=>({ok:true,json:()=>({apps})}),fillReleases(){}
  });
  assert.equal(result.state,'ok');
  assert.deepEqual(Object.keys(result.apps).sort(),['dabta','dufaat','phonespace']);
});

test('Bilingual support distinguishes scanning a document from erasing data', () => {
  const source = read('assets/studio/app.js');
  const words = runInNewContext(source.slice(source.indexOf('  const related='), source.indexOf('  let helpQuery=')) + '\nwords');
  const topic = item => words([item.q.en, item.q.ar, item.answer.en, item.answer.ar].join(' ').replace(/<[^>]+>/g,' '));
  const scan = topic(SA.faq.filed[1]);
  const erase = topic(SA.faq.latansa.find(item => item.q.ar.includes('أمسح')));
  for (const term of ['حذف', 'delete', 'erase', 'مسح', 'أمسح']) {
    assert.ok(erase.includes(words(term)), term);
    assert.ok(!scan.includes(words(term)), term);
  }
  for (const term of ['المسح الضوئي', 'مسح ضوئي', 'scan']) assert.ok(scan.includes(words(term)), term);
});
