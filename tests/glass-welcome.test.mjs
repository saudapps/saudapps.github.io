import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");

test("First visit yields to the activating input, replay alone takes focus", () => {
  const code = read("assets/glass/experience.js").split("const intro16 =")[1];
  const events = new EventTarget();
  const node = () => ({
    style: { removeProperty(key) { delete this[key]; } },
    classList: { toggle() {}, add() {}, remove() {} },
    inert: false,
  });
  const ctx = {
    document: events, window: {}, zoom: {}, frame: node(), pane: node(), root: node(), home: node(),
    holder: node(), mark: node(), ctx: { clearRect() {} }, lens: {}, skip: {},
    still: false, opening: false, current: -1, cycle: 0, ar: false,
    getComputedStyle: () => ({ transform: "none" }),
    localStorage: new Map(), cancelAnimationFrame() {}, requestAnimationFrame() { return 1; },
    darken() {}, resetCycle() {}, chamber: { refresh() {} }, setup() {}, draw() {}, clearTimeout() {},
  };
  ctx.localStorage.getItem = ctx.localStorage.get;
  ctx.localStorage.setItem = ctx.localStorage.set;
  const lifecycle = code.slice(code.indexOf("function finish()"), code.indexOf("skip.onclick = finish;"));
  const { begin, finish } = runInNewContext(
    "const " + code.slice(code.indexOf("welcomeEvents ="), code.indexOf("let base =")) +
    "let base, manual, active, start, returnFocus, raf, W, H;" + lifecycle + "\n({begin, finish})", ctx);
  let clicks = 0;
  events.addEventListener("click", () => clicks++);
  begin();
  assert.equal(ctx.frame.inert, false);
  assert.equal(ctx.holder.hidden, false);
  events.dispatchEvent(new Event("click"));
  assert.equal(clicks, 1);
  assert.equal(ctx.holder.hidden, true);
  begin();
  assert.equal(ctx.holder.hidden, true);
  begin(true);
  assert.equal(ctx.frame.inert, true);
  events.dispatchEvent(new Event("pointerdown"));
  assert.equal(ctx.holder.hidden, false);
  finish();
  assert.equal(ctx.frame.inert, false);
  ctx.still = true;
  begin(true);
  assert.equal(ctx.holder.hidden, true);
  const css = read("assets/glass/site.css");
  assert.match(css, /#arrival\.welcome\s*\{[^}]*pointer-events:\s*none/);
});

test("Release fallback reserves six square icons and the all-apps slot", () => {
  const filters = read("updates/index.html").split('class="u-filters"')[1].split("</div>")[0];
  assert.match(filters, /<button[^>]+disabled/);
  const links = [...filters.matchAll(/<a href="\/(\w+)\/"><img class="u-icon" src="([^"]+)" width="28" height="28"/g)];
  assert.equal(links.length, 6);
  for (const [, key, src] of links) {
    if (key === "sshift") {
      assert.equal(src, "/assets/studio/Day.svg");
      assert.match(read(src.slice(1)), /<svg [^>]*width="1024" height="1024" viewBox="0 0 120 120"/);
      continue;
    }
    assert.equal(src, "/assets/glass/icons/" + key + ".webp");
    const bytes = readFileSync(new URL(".." + src, import.meta.url));
    assert.equal(bytes.toString("ascii", 8, 16), "WEBPVP8L");
    const size = bytes.readUInt32LE(21);
    assert.deepEqual([size & 0x3fff, (size >>> 14) & 0x3fff], [191, 191]);
    assert.ok(bytes.length < readFileSync(new URL("../assets/product-cinema-v2/icon-" + key + "-192.png", import.meta.url)).length);
  }
});
