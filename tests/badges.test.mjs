import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const loader = readFileSync(new URL('../app-data.js', import.meta.url), 'utf8');

async function fixture(values, lang = 'ar') {
  const fields = Object.fromEntries(['version', 'updated', 'rating'].map(field =>
    [field, { dataset: { field }, style: { display: 'none' }, textContent: '' }]));
  const listeners = {};
  const document = {
    documentElement: { lang },
    addEventListener(name, fn) { listeners[name] = fn; },
    querySelectorAll(selector) { return selector.includes('"filed"') ? Object.values(fields) : []; },
  };
  let reads = 0;
  runInNewContext(loader, {
    document,
    localStorage: {
      getItem() {
        reads++;
        return JSON.stringify({ t: Date.now(), d: { version: '1.0', ...values } });
      },
    },
  });
  await new Promise(resolve => setImmediate(resolve));
  return {
    fields,
    change(language) {
      const before = reads;
      document.documentElement.lang = language;
      listeners['saudapps:langchange']();
      assert.equal(reads, before);
    },
  };
}

test('Arabic badge text follows the detail language without fetching again', async () => {
  const { fields, change } = await fixture({
    averageUserRating: 4.8, userRatingCount: 1234,
    currentVersionReleaseDate: new Date(Date.now() - 2 * 86400000).toISOString(),
  });
  assert.match(fields.updated.textContent, /قبل يومين/);
  assert.match(fields.rating.textContent, /٤٫٨.*١٬٢٣٤ تقييمًا/);
  assert.equal(fields.version.textContent, 'iOS · v1.0');
  change('en');
  assert.equal(fields.updated.textContent, 'Updated 2d ago');
  assert.equal(fields.rating.textContent, '★ 4.8 (1234)');
  change('ar');
  assert.match(fields.updated.textContent, /قبل يومين/);
});

test('Update periods and Arabic counts handle singular, dual, few and many', async () => {
  for (const [days, unit, count, label, english] of [
    [0, 'اليوم', 1, 'تقييم واحد', 'today'],
    [1, 'أمس', 2, 'تقييمان', '1d ago'],
    [3, '٣ أيام', 3, '٣ تقييمات', '3d ago'],
    [14, 'أسبوعين', 11, '١١ تقييمًا', '2w ago'],
    [90, '٣ أشهر', 100, '١٠٠ تقييم', '3mo ago'],
    [730, 'سنتين', 5, '٥ تقييمات', '2y ago'],
  ]) {
    const { fields, change } = await fixture({
      averageUserRating: 4.5, userRatingCount: count,
      currentVersionReleaseDate: new Date(Date.now() - days * 86400000).toISOString(),
    });
    assert.ok(fields.updated.textContent.includes(unit), fields.updated.textContent);
    assert.ok(fields.rating.textContent.includes(label), fields.rating.textContent);
    change('en');
    assert.equal(fields.updated.textContent, 'Updated ' + english);
  }
});

test('Missing dates and zero ratings stay hidden in both languages', async () => {
  const { fields, change } = await fixture({ currentVersionReleaseDate: 'unknown', userRatingCount: 0 });
  for (const language of ['ar', 'en']) {
    change(language);
    assert.equal(fields.updated.style.display, 'none');
    assert.equal(fields.rating.style.display, 'none');
  }
});

test('A half-step score keeps its English rounding when the language changes', async () => {
  const { fields, change } = await fixture({ averageUserRating: 4.85, userRatingCount: 2 }, 'en');
  assert.equal(fields.rating.textContent, '★ 4.8 (2)');
  change('ar');
  assert.equal(fields.rating.textContent, '★ ٤٫٨ · تقييمان');
  change('en');
  assert.equal(fields.rating.textContent, '★ 4.8 (2)');
});
