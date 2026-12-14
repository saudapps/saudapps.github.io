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
