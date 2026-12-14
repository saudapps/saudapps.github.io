import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, root), "utf8");
const products = ["sshift", "phonespace", "filed", "dufaat", "dabta", "latansa"];
const docs = products.flatMap((key) =>
  (key === "sshift" ? ["privacy"] : ["privacy", "terms"]).map(
    (type) => key + "/" + type + (key === "phonespace" ? ".html" : "/index.html"),
  ),
);
const pages = ["about/index.html", "legal/index.html", "support/index.html", ...docs];

test("Glass keeps readable bilingual source documents and the legal directory links", () => {
  const index = read("legal/index.html");
  for (const path of docs) {
    const html = read(path);
    assert.ok(index.includes('href="/' + path.replace(/index\.html$/, "") + '"'), path);
    assert.match(html, /<main\b/);
    assert.match(html, /class="prose"/);
    assert.match(html, /<h2[ >]/);
    assert.match(html, /data-en\b/);
    assert.match(html, /data-ar\b/);
  }
  for (const path of pages) {
    const html = read(path);
    assert.match(html, /href="\/assets\/glass\/reading.css"/);
    assert.match(html, /src="\/assets\/glass\/reading.js"/);
    assert.ok(html.indexOf("product-cinema-core.js") < html.indexOf("/glass/reading.js"));
  }
});

test("Support topic pairs and links stay available for both embedded help sections", () => {
  for (const key of ["dabta", "latansa"]) {
    const source = read(key + "/index.html")
      .split('id="support"')[1]
      .split("</section>")[0];
    const groups = source.split("support__list").slice(1);
    assert.equal(groups.length, 2);
    const counts = groups.map((group) => group.match(/<h3>/g)?.length || 0);
    assert.ok(counts[0] > 0);
    assert.equal(counts[0], counts[1]);
    assert.ok(read("support/index.html").includes('href="/' + key + '/#support"'));
  }
});

test("Each active page declares matching standalone Open Graph and Twitter images", () => {
  const urls = new Set();
  const routes = ["index.html", ...products.map((key) => key + "/index.html"), ...pages];
  for (const path of routes) {
    const html = read(path);
    const [image] = [...html.matchAll(/property="og:image" content="([^"]+)"/g)];
    assert.ok(image && image[1].startsWith("https://saud.im/assets/glass/share/"), path);
    assert.ok(html.includes('name="twitter:image" content="' + image[1] + '"'));
    assert.ok(html.includes('name="twitter:card" content="summary_large_image"'));
    assert.ok(html.includes('href="/assets/glass/mark-glass.svg"'));
    assert.ok(html.includes('href="/assets/glass/touch-icon.png"'));
    const bytes = readFileSync(new URL("." + new URL(image[1]).pathname, root));
    assert.equal(bytes.readUInt16BE(0), 0xffd8);
    assert.equal(bytes.readUInt16BE(bytes.length - 2), 0xffd9);
    urls.add(image[1]);
  }
  assert.equal(urls.size, routes.length);
  const touch = readFileSync(new URL("assets/glass/touch-icon.png", root));
  assert.deepEqual([touch.readUInt32BE(16), touch.readUInt32BE(20)], [180, 180]);
});

test("Document titles and dated copy already occupy their banner before enhancement", () => {
  for (const key of ["dabta", "latansa"]) {
    for (const type of ["privacy", "terms"]) {
      const html = read(key + "/" + type + "/index.html");
      const banner = html.split('<section class="hero g-banner">')[1].split("</section>")[0];
      for (const lang of ["en", "ar"]) {
        assert.ok(banner.includes('<h1 class="section-title" data-' + lang + '>'));
        assert.ok(banner.includes('<p class="doc-meta" data-' + lang + '>'));
      }
      assert.ok(banner.includes('/assets/glass/' + type + '.svg" alt="" width="360" height="360"'));
      assert.equal(html.match(/<h1\b/g).length, 2);
    }
  }
});
