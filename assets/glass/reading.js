// Enhance the existing public documents. Keep their original text, language
// hooks, hyperlinks and targets in the DOM, even when a section is filtered.
(() => {
  const root = document.documentElement,
    body = document.body,
    main = document.querySelector("main");
  const page = body.dataset.glassPage,
    product = body.dataset.glassProduct;
  if (!main || !page || !getComputedStyle(body).getPropertyValue("--measure")) return;
  const apps = [
    ["sshift", "SShift", "SShift"],
    ["phonespace", "PhoneSpace", "PhoneSpace"],
    ["filed", "Filed", "Filed"],
    ["dufaat", "Dufaat", "دُفعات"],
    ["dabta", "Dabta", "ضبطة"],
    ["latansa", "La Tansa", "لا تنسى"],
  ];
  const $ = (s, node = document) => node.querySelector(s);
  const all = (s, node = document) => [...node.querySelectorAll(s)];
  const el = (tag, cls, text) => {
    const o = document.createElement(tag);
    if (cls) o.className = cls;
    if (text) o.textContent = text;
    return o;
  };
  const pair = (en, ar) => {
    const span = el("span");
    for (const [key, text] of [
      ["en", en],
      ["ar", ar],
    ]) {
      const word = el("span", "", text);
      word.dataset[key] = "";
      span.append(word);
    }
    return span;
  };
  const ar = () => root.lang === "ar";
  const icon = (key) => {
    const img = el("img", "g-icon");
    img.alt = "";
    img.src = key === "sshift" ? "/assets/studio/Day.svg" : "/assets/glass/icons/" + key + ".webp";
    return img;
  };
  const name = (key) => {
    const [, en, arabic] = apps.find((a) => a[0] === key);
    return pair(en, arabic);
  };
  function link(path, cls, en, arabic) {
    const a = el("a", cls);
    a.href = path;
    if (en) a.append(pair(en, arabic));
    return a;
  }
  const brand = $(".pc-site-brand");
  if (brand) {
    const label = el("span", "g-word");
    label.append(el("b", "", "Saud"), el("span", "", "Apps"));
    brand.replaceChildren(el("span", "pc-site-brand__mark"), label);
    brand.dir = "ltr";
  }
  const nav = $(".pc-site-nav");
  if (nav) {
    nav.replaceChildren();
    for (const [key, en, arabic] of [
      ["", "Apps", "التطبيقات"],
      ["updates", "Updates", "التحديثات"],
      ["about", "About", "عن المطوّر"],
      ["support", "Support", "التواصل"],
      ["legal", "Legal", "الخصوصية والشروط"],
    ]) {
      const a = link(key ? "/" + key + "/" : "/", "", en, arabic);
      if (key === page || (key === "legal" && ["terms", "privacy"].includes(page)))
        a.setAttribute("aria-current", "page");
      nav.append(a);
    }
  }
  for (const menu of all(".pc-site-menu nav, .pc-site-footer nav")) {
    const updates = link("/updates/", "", "Updates", "التحديثات");
    if (page === "updates") updates.setAttribute("aria-current", "page");
    menu.insertBefore(updates, $('a[href="/about/"]', menu));
  }
  // Delegate to the site's existing language and theme handlers.
  const tools = $(".pc-site-tools");
  if (tools) {
    const lang = el("button", "g-toggle"),
      mode = el("button", "g-toggle");
    const update = () => {
      const dark = root.dataset.theme === "dark";
      lang.textContent = ar() ? "EN" : "ع";
      lang.lang = ar() ? "en" : "ar";
      lang.setAttribute("aria-label", ar() ? "English" : "العربية");
      mode.setAttribute(
        "aria-label",
        ar() ? (dark ? "الوضع الفاتح" : "الوضع الداكن") : dark ? "Light mode" : "Dark mode",
      );
      mode.innerHTML =
        '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.6">' +
        (dark
          ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2m-10-10h2m16 0h2M5 5l1.6 1.6m10.8 10.8L19 19M5 19l1.6-1.6M17.4 6.6L19 5"/>'
          : '<path d="M21 14a9 9 0 0 1-11-11 9 9 0 1 0 11 11Z"/>') +
        "</svg>";
      const meta = $('meta[name="theme-color"]');
      if (meta) meta.content = dark ? "#060c18" : "#eff4fb";
    };
    const toLang = (value) => $('[data-lang-btn="' + value + '"]', tools);
    const toMode = (value) => $('[data-pc-site-theme="' + value + '"],[data-pc-theme="' + value + '"]', tools);
    if (toLang("ar") && toMode("dark")) {
      lang.onclick = () => toLang(ar() ? "en" : "ar").click();
      mode.onclick = () => toMode(root.dataset.theme === "dark" ? "light" : "dark").click();
      tools.prepend(lang, mode);
      tools.classList.add("g-controls");
      update();
      new MutationObserver(update).observe(root, { attributes: true, attributeFilter: ["lang", "data-theme"] });
    }
    const menu = $(".pc-site-menu");
    if (menu) {
      document.addEventListener("click", (e) => {
        if (!menu.contains(e.target)) menu.open = false;
      });
      document.addEventListener("keydown", (e) => {
        if (menu.open && e.key === "Escape") {
          menu.open = false;
          $("summary", menu).focus();
        }
      });
    }
  }
  const scene = el("div", "g-scene");
  scene.setAttribute("aria-hidden", "true");
  body.prepend(scene);
  const mark = (kind) => {
    const art = el("img", "g-art");
    art.src = "/assets/glass/" + kind + ".svg";
    art.alt = "";
    return art;
  };
  const banner = el("section", "g-banner"),
    copy = el("div", "g-copy");
  banner.append(copy);
  const source = $(".hero");
  const doc = ["privacy", "terms"].includes(page);
  if (source) {
    const wrap = $(".wrap", source);
    if (wrap) {
      const crumb = $(".crumb", wrap);
      if (crumb) source.before(crumb);
      copy.append(...wrap.childNodes);
      source.replaceWith(banner);
    }
  } else if (doc) {
    const eyebrow = $(".eyebrow", main);
    if (eyebrow) {
      eyebrow.before(banner);
      copy.append(eyebrow);
    }
    for (const node of all(".blk > h1,.blk > .doc-meta", main)) {
      node.setAttribute(node.parentElement.hasAttribute("data-ar") ? "data-ar" : "data-en", "");
      copy.append(node);
    }
  }
  if (doc) {
    const eyebrow = $(".eyebrow", copy);
    if (eyebrow) eyebrow.prepend(icon(product));
    banner.append(mark(page));
    main.classList.add("g-document");
    const list = el("details", "g-index"),
      summary = el("summary"),
      toc = el("nav");
    const small = matchMedia("(max-width:830px)");
    summary.append(pair("On this page", "محتويات الصفحة"));
    list.append(summary, toc);
    list.open = !small.matches;
    small.addEventListener("change", () => {
      list.open = !small.matches;
    });
    const content = el("div", "g-content");
    const crumb = $(".crumb", main);
    if (crumb) main.before(crumb);
    if (main.contains(banner)) main.before(banner);
    content.append(...main.childNodes);
    const note = $("body > section.section--tight");
    if (note) content.prepend(note);
    main.append(list, content);
    const meter = el("div", "g-meter");
    meter.setAttribute("aria-hidden", "true");
    body.append(meter);
    const top = link("#", "g-top", "Back to top ↑", "أعلى الصفحة ↑");
    top.onclick = (e) => {
      e.preventDefault();
      history.replaceState(null, "", location.pathname + location.search);
      window.scrollTo(0, 0);
      brand?.focus({ preventScroll: true });
    };
    content.append(top);
    let links = [],
      headings = [],
      frame = 0;
    function follow() {
      frame = 0;
      const distance = document.documentElement.scrollHeight - innerHeight;
      meter.style.transform = "scaleX(" + Math.min(1, Math.max(0, scrollY / Math.max(1, distance))) + ")";
      let at = 0;
      for (let i = 0; i < headings.length; i++) {
        if (headings[i].getBoundingClientRect().top < innerHeight * 0.28) at = i;
      }
      if (scrollY >= distance - 3) at = links.length - 1;
      links.forEach((a, i) => {
        if (i === at) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    }
    function queue() {
      if (!frame) frame = requestAnimationFrame(follow);
    }
    function build() {
      toc.replaceChildren();
      headings = all(".prose h2", content).filter((h) => h.getClientRects().length);
      links = headings.map((h, i) => {
        if (!h.id) {
          h.id = "part-" + (i + 1);
          h.dataset.autoId = "true";
        }
        h.tabIndex = -1;
        const a = link("#" + h.id);
        a.textContent = h.innerText.trim();
        a.onclick = (e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
          e.preventDefault();
          if (small.matches) list.open = false;
          if (location.hash !== a.hash) history.pushState(null, "", a.hash);
          h.focus({ preventScroll: true });
          h.scrollIntoView();
        };
        toc.append(a);
        return a;
      });
      list.hidden = !links.length;
      queue();
    }
    document.addEventListener("saudapps:langchange", () => {
      all("[data-auto-id]", content).forEach((h) => h.removeAttribute("id"));
      build();
    });
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    build();
    if (/^#part-\d+$/.test(location.hash))
      requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  } else if (page === "legal") {
    banner.append(mark("privacy"));
    const grid = el("div", "g-directory");
    for (const [key] of apps) {
      const a = $('.list-row[href^="/' + key + '/"]', main);
      if (!a) continue;
      const card = a.closest(".list-card"),
        h = card.previousElementSibling;
      if (!h || h.tagName !== "H2") continue;
      const hint = h.previousElementSibling;
      const section = el("section", "g-entry");
      h.prepend(icon(key));
      if (hint?.classList.contains("eyebrow")) hint.hidden = true;
      section.append(h, card);
      grid.append(section);
    }
    main.append(grid);
  } else if (page === "support") {
    banner.append(mark("support"));
    const contact = $(".trust", main);
    if (contact) {
      contact.classList.add("g-contact");
      copy.append(contact);
      const response = $(".badge [data-ar]", contact);
      if (response?.textContent.includes("24–48")) {
        const [start, end] = response.textContent.split("24–48");
        const range = el("bdi", "", "24–48");
        range.dir = "ltr";
        response.replaceChildren(start, range, end);
      }
    }
    const sections = all('section[aria-label$="common topics"],section[data-aria-en$="common topics"]', main);
    const filter = el("nav", "g-choices"),
      search = el("input", "g-search"),
      bar = el("div", "g-filters");
    const empty = el("p", "g-empty");
    empty.setAttribute("role", "status");
    empty.hidden = true;
    empty.append(
      pair(
        "No match. Try another word or email me above.",
        "ما لقيت نتيجة. جرّب كلمة ثانية أو راسلني بالبريد.",
      ),
    );
    search.type = "search";
    const hint = () => {
      search.placeholder = ar() ? "ابحث في الأسئلة" : "Search FAQs";
      search.setAttribute("aria-label", search.placeholder);
    };
    hint();
    document.addEventListener("saudapps:langchange", hint);
    bar.append(filter, search);
    main.prepend(bar, empty);
    let selected = "";
    const topics = new Map();
    const normalize = (s) =>
      s
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u064b-\u065f\u0670]/g, "")
        .replace(/ى/g, "ي")
        .trim();
    function apply() {
      const query = normalize(search.value);
      let count = 0;
      for (const [key, section] of topics) {
        const rows = all("details,.section-sub", section);
        let found = 0;
        for (const row of rows) {
          const ok = !query || normalize(row.textContent).includes(query);
          row.hidden = !ok;
          if (ok) found++;
        }
        section.hidden = !!(selected && selected !== key) || !found;
        if (!section.hidden) count++;
      }
      empty.hidden = count > 0;
      for (const b of filter.children) b.setAttribute("aria-pressed", String(b.dataset.key === selected));
    }
    for (const [key, en] of [["", ""], ...apps]) {
      const b = el("button");
      b.dataset.key = key;
      b.type = "button";
      if (key) {
        const section = sections.find(
          (s) =>
            s.getAttribute("aria-label") === en + " common topics" ||
            s.dataset.ariaEn === en + " common topics",
        );
        if (!section) continue;
        topics.set(key, section);
        section.classList.add("g-topics");
        $("h2", section).prepend(icon(key));
        b.append(icon(key), name(key));
      } else b.append(pair("All apps", "الكل"));
      b.onclick = () => {
        selected = key;
        apply();
      };
      filter.append(b);
    }
    search.oninput = apply;
    apply();
    // These products keep their FAQs on their own page. Read only the two
    // public local sources, never inject the fetched document or its scripts.
    // The permanent section links stay available even if a request fails.
    async function loadTopics(key) {
      const section = topics.get(key);
      if (!section) return;
      const response = await fetch("/" + key + "/", { redirect: "error" });
      if (!response.ok) return;
      const source = el("template");
      source.innerHTML = await response.text();
      const questions = (lang) =>
        all('#support [class*="support__list"][data-' + lang + "] h3", source.content);
      const en = questions("en"),
        arabic = questions("ar");
      if (!en.length || en.length !== arabic.length) return;
      const answers = el("div", "g-extra");
      function copyText(node) {
        if (node.nodeType === Node.TEXT_NODE) return document.createTextNode(node.textContent);
        if (!["P", "UL", "LI", "BDI", "A"].includes(node.nodeName))
          return document.createTextNode(node.textContent);
        const child = el(node.localName);
        if (node.nodeName === "A") {
          const href = node.getAttribute("href");
          if (["mailto:support@saud.im", "/" + key + "/privacy/", "/" + key + "/terms/"].includes(href))
            child.href = href;
        }
        child.append(...[...node.childNodes].map(copyText));
        return child;
      }
      en.forEach((title, i) => {
        const item = el("details", "faq"),
          summary = el("summary"),
          answer = el("div", "faq-body");
        summary.append(pair(title.textContent, arabic[i].textContent));
        for (const [lang, h] of [
          ["en", title],
          ["ar", arabic[i]],
        ]) {
          const region = el("div", "blk");
          region.setAttribute("data-" + lang, "");
          for (const child of h.parentElement.children) if (child !== h) region.append(copyText(child));
          answer.append(region);
        }
        item.append(summary, answer);
        answers.append(item);
      });
      $(".section-sub", section).before(answers);
      apply();
    }
    for (const k of ["dabta", "latansa"])
      loadTopics(k).catch(() => {
        /* The document link is the fallback. */
      });
    const last = $('section[aria-label="Apps"]', main);
    if (last) last.classList.add("g-all");
  } else if (page === "about") {
    const orbit = el("div", "g-orbit");
    orbit.append(mark("mark-glass"));
    for (const [key] of apps) {
      const a = link("/" + key + "/");
      a.append(icon(key), name(key));
      orbit.append(a);
    }
    banner.append(orbit);
    const prose = $(".prose", main);
    if (prose) copy.append(prose);
    const actions = el("div", "g-actions");
    actions.append(
      link("/support/", "", "Get in touch", "تواصل معي"),
      link("/", "", "Explore my apps", "استكشف تطبيقاتي"),
    );
    copy.append(actions);
    const more = $('section[aria-label="More from Saud Apps"]', main);
    if (more) more.hidden = true;
    const mobile = matchMedia("(max-width:760px)");
    function place() {
      if (mobile.matches) $("h1", copy).after(orbit);
      else banner.append(orbit);
    }
    mobile.addEventListener("change", place);
    place();
  }
  body.classList.add("g-ready");
  try {
    if (localStorage.getItem("saudapps-motion") === "paused") body.classList.add("g-quiet");
  } catch {}
})();
