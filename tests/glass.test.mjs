import test from 'node:test';
import { runInNewContext } from 'node:vm';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const site = new URL('../', import.meta.url);
const read = file => readFileSync(new URL(file, site), 'utf8');
const keys = ['sshift', 'phonespace', 'filed', 'dufaat', 'dabta', 'latansa'];
const experience = read('assets/glass/experience.js');
const shell = read('assets/glass/shell.html');

test('Glass has bilingual navigation and uses all six public product routes', () => {
  assert.deepEqual([...experience.matchAll(/\bkey: "([a-z]+)"/g)].map(m => m[1]), keys);
  for (const lang of ['ar', 'en']) {
    const view = shell.split('<template id="' + lang + '">')[1].split('</template>')[0];
    const ids = [...view.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length);
    for (const id of ['skipMain','language','shape','mode','pause','privacy','terms','updates','contact']) {
      assert.ok(ids.includes(id), lang + ' control ' + id);
    }
  }
});

test('The enhanced and static store links agree and local artwork exists', () => {
  const products = JSON.parse(read('releases.json')).apps;
  const links = [...experience.matchAll(/store: "(https:\/\/apps\.apple\.com\/[^"]+)"/g)];
  assert.equal(links.length, keys.length);
  keys.forEach((key, index) => {
    assert.ok(read(key + '/index.html').includes(links[index][1]));
    assert.ok(links[index][1].endsWith('id' + products[key].appStoreId));
  });
  const files = [...experience.matchAll(/"(\/[^"]+?\.(?:jpg|svg|webp|png))"/g)];
  assert.ok(files.length >= 35);
  for (const [, path] of files) assert.ok(existsSync(new URL('.' + path, site)), path);
});

test('All seven static routes retain both data loaders and Product Cinema fallback', () => {
  for (const path of ['', ...keys.map(k => k + '/')]) {
    const doc = read(path + 'index.html');
    const scripts = doc.split('<template id="cinema-scripts">')[1].split('</template>')[0];
    for (const file of ['product-cinema-core.js','app-data.js','releases-loader.js']) {
      assert.ok(scripts.includes(file), path + file);
    }
    assert.ok(doc.includes('/assets/glass/start.js'));
    assert.ok(doc.includes('data-field="version"'));
    if (path) assert.ok(doc.includes('data-releases="' + path.slice(0, -1) + '"'));
  }
});

test('In-page navigation restores each standalone description, including home', () => {
  const description = { content: '' };
  const location = { pathname: '/' };
  const document = {
    querySelector: selector => selector === 'meta[name="description"]' ? description : null,
    querySelectorAll: () => [],
    getElementById: () => ({}),
    createElement: () => ({}),
    head: { append() {} },
  };
  const routes = experience.slice(experience.indexOf('const shareCopy ='), experience.indexOf('function navigate('));
  const sync = runInNewContext(routes + '\nsyncRoute', {
    location, document, catalog: keys.map(key => ({ key })), updates: { children: [] },
  });
  for (const key of [...keys, '', ...keys.slice().reverse(), '']) {
    const path = key ? key + '/' : '';
    location.pathname = '/' + path;
    sync();
    const [, expected] = read(path + 'index.html').match(/<meta name="description" content="([^"]+)"/);
    assert.equal(description.content, expected.replaceAll('&amp;', '&'), location.pathname);
  }
});

test('Discoverable Glass pages expose matching metadata and public sharing assets', () => {
  const sitemap = read('sitemap.xml');
  const feed = JSON.parse(read('releases.json')).apps;
  const schema = {};
  const paths = [...keys, 'updates'];
  for (const key of ['', ...paths]) {
    const path = key ? key + '/' : '';
    const url = 'https://saud.im/' + path;
    const doc = read(path + 'index.html');
    const image = 'assets/glass/share/' + (key || 'home') + '.jpg';
    assert.ok(existsSync(new URL(image, site)));
    assert.ok(sitemap.includes('<loc>' + url + '</loc>'));
    assert.ok(doc.includes('rel="canonical" href="' + url + '"'));
    assert.ok(doc.includes('property="og:url" content="' + url + '"'));
    for (const card of ['og:image', 'twitter:image']) {
      assert.ok(doc.includes(card + '" content="https://saud.im/' + image + '"'));
    }
    assert.doesNotMatch(doc, /name="robots"[^>]*noindex/i);
    const match = doc.match(/<script type="application\/ld\+json" id="page-schema">([\s\S]*?)<\/script>/);
    schema[key] = JSON.parse(match[1]);
    assert.equal(schema[key].url, url);
    if (keys.includes(key)) {
      assert.equal(schema[key].about['@type'], 'MobileApplication');
      assert.ok(schema[key].about.downloadUrl.endsWith('id' + feed[key].appStoreId));
      assert.equal(schema[key].breadcrumb.itemListElement[1].item, url);
      assert.ok(doc.includes('href="/updates/"'));
    }
  }
  assert.deepEqual(schema[''].hasPart.map(item => item.url), paths.map(key => schema[key].url));
  assert.doesNotMatch(sitemap, /promptbook/i);
  for (const path of ['promptbook', 'promptbook/terms', 'promptbook/privacy']) {
    assert.match(read(path + '/index.html'), /name="robots" content="noindex"/i);
  }
  const catalog = runInNewContext(experience.slice(experience.indexOf('const catalog ='), experience.indexOf('  if (!ar)\n    for (const app of catalog)')) + '\ncatalog');
  const script = experience.slice(experience.indexOf('const shareCopy ='), experience.indexOf('function navigate('));
  const tag = {};
  const location = {};
  const sync = runInNewContext(script + '\nsyncRoute', {
    catalog, location, updates: { children: [] },
    document: {
      querySelector: selector => selector === '#page-schema' ? tag : null,
      querySelectorAll: () => [], getElementById: () => ({}),
    },
  });
  for (const key of [...keys, '']) {
    location.pathname = key ? '/' + key + '/' : '/';
    sync();
    assert.deepEqual(JSON.parse(tag.textContent), schema[key], location.pathname);
  }
});

test('Dabta policy pages allow indexing and appear once at their canonical URLs', () => {
  const sitemap = read('sitemap.xml');
  for (const page of ['privacy', 'terms']) {
    const path = 'dabta/' + page + '/';
    const doc = read(path + 'index.html');
    const url = 'https://saud.im/' + path;
    assert.doesNotMatch(doc, /<meta\b[^>]*\bnoindex\b/i, path);
    assert.ok(doc.includes('rel="canonical" href="' + url + '"'), path);
    assert.equal(sitemap.split('<loc>' + url + '</loc>').length - 1, 1, path);
  }
});

test('Direct product URLs start with their own screen and home keeps random selection', () => {
  const selection = experience.slice(experience.indexOf('function routeIndex()'), experience.indexOf('const pane = $("#inner")'));
  const select = pathname => runInNewContext(selection + '\nfeatured', {
    apps: keys.map(key => ({ key })), location: { pathname },
    Math: { floor: Math.floor, random: () => 0.55 },
  });
  keys.forEach((key, i) => {
    assert.equal(select('/' + key + '/'), i);
    assert.equal(select('/' + key + '/index.html'), i);
  });
  assert.equal(select('/'), 3);
});

test('Story screenshots load on approach and are reused on subsequent scrolls', () => {
  const follow = experience.slice(experience.indexOf('function followStory()'), experience.indexOf('function queueStory()'));
  const calls = [];
  const ctx = {
    current: 0, opening: false, detail: { hidden: false }, pendingStory: { key: 'filed' },
    slips: [{}, { firstElementChild: {} }, {}], scrollY: 0,
    atStage: () => ({ top: 880, h: 800, d: 1600 }),
    screenOf: (app, j, priority) => calls.push([app.key, j, priority]),
    paintStory() {}, soft() {}, clamp: v => Math.min(1, Math.max(0, v)),
  };
  const update = runInNewContext(follow + '\nfollowStory', ctx);
  update();
  assert.deepEqual(calls, []);
  ctx.scrollY = 2480;
  update();
  update();
  assert.deepEqual(calls, [['filed', 0, 'auto'], ['filed', 2, 'high']]);
});
