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

test('Apple campaign links cover every download button and stay out of search metadata', () => {
  const products = JSON.parse(read('releases.json')).apps;
  const expected = keys.map(key =>
    'https://apps.apple.com/app/apple-store/id' + products[key].appStoreId +
    '?pt=128075273&ct=saudim-' + key + '&mt=8');
  const buttons = doc => [...doc.matchAll(/href="(https:\/\/apps\.apple\.com\/[^"]+)"/g)]
    .map(match => match[1].replaceAll('&amp;', '&'));
  const home = buttons(read('index.html'));
  assert.deepEqual(home, [...expected, expected[0], expected[0]]);
  const campaigns = [...experience.matchAll(/campaignUrl: "([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(campaigns, expected);
  for (const id of ['download', 'getApp']) {
    assert.ok(experience.includes('$("#' + id + '").href = a.campaignUrl;'));
  }
  assert.ok(experience.includes('downloadUrl: app.store,'));
  keys.forEach((key, index) => {
    const doc = read(key + '/index.html');
    assert.doesNotMatch(doc.split('</head>')[0], /saudim-|[?&]pt=/);
    const count = ['dabta', 'latansa'].includes(key) ? 1 : 2;
    assert.deepEqual(buttons(doc), Array(count).fill(expected[index]), key);
  });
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
  const select = (pathname, featured) => runInNewContext(selection + '\nfeatured', {
    apps: keys.map(key => ({ key })), location: { pathname },
    document: { getElementById: () => featured == null ? null : { dataset: { featured } } },
    Math: { floor: Math.floor, random: () => 0.55 },
  });
  keys.forEach((key, i) => {
    assert.equal(select('/' + key + '/'), i);
    assert.equal(select('/' + key + '/index.html'), i);
  });
  assert.equal(select('/'), 3);
  assert.equal(select('/', '0'), 0);
  assert.equal(select('/', '5'), 5);
  assert.equal(select('/', '99'), 3);
  assert.equal(select('/dabta/', '0'), 4);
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

test('Legacy gallery requests preload only the selected localized hero', () => {
  const boot = read('index.html').split('<script id="glass-start">')[1].split('</script>')[0];
  const catalog = runInNewContext(experience.slice(experience.indexOf('const catalog ='), experience.indexOf('  if (!ar)\n    for (const app of catalog)')) + '\ncatalog');
  function start(i, search, hash = '', saved = null) {
    const links = [], dataset = {};
    runInNewContext(boot, {
      document: {
        currentScript: { dataset }, head: { appendChild: link => links.push(link) },
        documentElement: { classList: { add() {} } }, createElement: () => ({}),
      },
      setTimeout() {}, location: { search, hash }, URLSearchParams,
      localStorage: { getItem: () => saved }, navigator: { language: 'ar-AE' },
      Math: { floor: Math.floor, random: () => (i + 0.3) / keys.length },
    });
    return { links, picked: dataset.featured };
  }
  for (const [i, app] of catalog.entries()) {
    for (const lang of ['ar', 'en']) {
      const { links, picked } = start(i, '?shot=1&lang=' + lang, '', lang === 'ar' ? 'en' : 'ar');
      assert.equal(picked, i);
      const image = app.screens[0];
      const target = lang === 'ar' ? image : image?.replace('/campaign/ar/', '/campaign/').replace('/ar/', '/en/').replace('library-ar', 'library-dark');
      assert.deepEqual(links.filter(l => l.as === 'image').map(l => l.href), target ? [target] : []);
      if (target) assert.ok(existsSync(new URL('.' + target, site)));
    }
  }
  assert.deepEqual(start(0, '').links, []);
  assert.deepEqual(start(0, '?details').links, []);
  assert.deepEqual(start(0, '', '#apps').links, []);
  assert.ok(!read('dabta/index.html').includes('rel="preload" href="/dabta/assets/fonts/'));
});

test('Repeated frame pressure eases ambient work, ignores duplicate samples and recovers', () => {
  const budget = runInNewContext(experience.slice(experience.indexOf('function frameBudget()'),
    experience.indexOf('const budget = frameBudget()')) + '\nframeBudget()');
  for (const now of [0, 60, 60, 60, 60, 2000, 2060, 2120]) budget.sample(now);
  assert.equal(budget.limited, false);
  budget.sample(2180);
  assert.equal(budget.limited, true);
  for (let i = 1; i <= 39; i++) budget.sample(2180 + 16 * i);
  assert.equal(budget.limited, true);
  budget.sample(2820);
  assert.equal(budget.limited, false);
});

test('Filed keeps the three phone links and pairs the six store panels in both languages', () => {
  const source = experience.slice(experience.indexOf('const catalog ='), experience.indexOf('  const updates ='));
  const doc = read('filed/index.html');
  const panels = ['library', 'sign', 'scan', 'tags', 'reader', 'privacy'];
  for (const lang of ['ar', 'en']) {
    const apps = runInNewContext(source + '\ncatalog', { ar: lang === 'ar' });
    const app = apps.find(item => item.key === 'filed');
    const base = '/filed/assets/showcase/' + lang + '/';
    assert.deepEqual([...app.screens], ['folders', 'filters', 'signature'].map(name => base + name + '.webp'));
    assert.deepEqual(Array.from(app.posters, row => row[0]), panels);
    assert.equal(app.views.length, 3);
    assert.equal(app.labels.length, 3);
    let previous = -1;
    for (const [name, ar, en] of app.posters) {
      assert.ok(ar && en);
      const path = base + name;
      const at = doc.indexOf('data-' + lang + '-src="' + path + '.webp"');
      assert.ok(at > previous, path + ' in static order');
      previous = at;
      for (const suffix of ['.webp', '-sm.webp']) {
        const image = readFileSync(new URL('.' + path + suffix, site));
        assert.equal(image.toString('ascii', 8, 12), 'WEBP');
      }
    }
    for (const path of app.screens) assert.ok(existsSync(new URL('.' + path, site)));
  }
});
