// One chronological view of the same public history as the product pages.
(() => {
  const $ = (selector) => document.querySelector(selector);
  const filters = $(".u-filters"), status = $(".u-status"), retry = $(".u-retry"), list = $("#timeline");
  const apps = [...filters.querySelectorAll("a")].map((link) => ({
    key: link.pathname.split("/")[1],
    name: (lang) => (link.querySelector("[data-" + lang + "]") || link).textContent,
  }));
  const language = () => document.documentElement.lang === "ar" ? "ar" : "en";
  const phrase = (en, ar) => language() === "ar" ? ar : en;
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    node.className = cls;
    if (text) node.textContent = text;
    return node;
  };
  function icon(key) {
    const img = el("img", "u-icon");
    img.src = key === "sshift" ? "/assets/studio/Day.svg" : "/assets/glass/icons/" + key + ".webp";
    img.alt = "";
    return img;
  }
  let entries;
  function installFilters() {
    filters.replaceChildren();
    for (const app of [null, ...apps]) {
      const button = el("button", "u-filter");
      button.dataset.key = app?.key || "";
      if (app) button.append(icon(app.key));
      button.append(el("span", "u-label"));
      button.onclick = () => {
        const path = "/updates/" + (app ? "?app=" + app.key : "");
        if (location.pathname + location.search !== path) history.pushState(null, "", path);
        render();
      };
      filters.append(button);
    }
  }
  function entry({ app, version, date, notes }, expanded) {
    const lang = language(), name = app.name(lang);
    const row = el("article", "u-row");
    const bar = el("div", "u-bar");
    const product = el("a", "u-product");
    product.href = "/" + app.key + "/";
    product.append(icon(app.key), el("bdi", "", name));
    const badge = el("bdi", "u-version", version);
    badge.dir = "ltr";
    const stamp = el("time", "", date.toLocaleDateString(lang, { day: "numeric", month: "long" }));
    stamp.dateTime = date.toISOString();
    bar.append(product, badge, stamp);
    if (window.saudShare) {
      const share = el("button", "u-share");
      share.setAttribute("aria-label", phrase("Share ", "مشاركة ") + name + " " + version);
      share.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3m-4 4 4-4 4 4M7 10H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-2"/></svg>';
      share.onclick = () => window.saudShare({
        title: name + " · " + version,
        path: "/updates/?" + new URLSearchParams({ app: app.key, version }),
        image: "/assets/glass/share/updates.jpg",
      });
      bar.append(share);
    }
    row.append(bar);
    const noteLang = notes[lang] ? lang : lang === "ar" ? "en" : "ar";
    const text = notes[noteLang];
    if (!text) {
      row.append(el("p", "u-empty", phrase("No release notes for this version.", "لا تتوفر ملاحظات لهذا الإصدار.")));
      return row;
    }
    if (noteLang !== lang) row.append(el("small", "u-language", phrase("In Arabic", "بالإنجليزية")));
    const note = el("p", "u-note", text);
    note.lang = noteLang;
    note.dir = noteLang === "ar" ? "rtl" : "ltr";
    if (text.length > 105 || text.includes("\n")) {
      const details = el("details", "u-details");
      const summary = el("summary", "");
      const preview = el("span", "u-preview", text);
      preview.lang = note.lang;
      preview.dir = note.dir;
      preview.setAttribute("aria-hidden", "true");
      summary.append(preview, el("span", "u-more", phrase("Read more", "اقرأ المزيد")),
        el("span", "u-less", phrase("Show less", "عرض أقل")));
      const label = () => summary.setAttribute("aria-label",
        (details.open ? phrase("Show less", "عرض أقل") : phrase("Read more", "اقرأ المزيد")) +
        " · " + name + " " + version);
      details.ontoggle = label;
      details.open = expanded;
      label();
      details.append(summary, note);
      row.append(details);
    } else row.append(note);
    return row;
  }

  function render() {
    if (!entries) return;
    document.querySelector(".saud-share[open]")?.close();
    const search = new URLSearchParams(location.search);
    const key = apps.find((a) => a.key === search.get("app"))?.key || "";
    const version = key && search.get("version");
    const filtered = entries.filter((r) => !key || key === r.app.key);
    const match = version && filtered.find((r) => r.version === version);
    const visible = match ? [match] : filtered;
    const lang = language();
    [...filters.children].forEach((button, i) => {
      button.setAttribute("aria-pressed", button.dataset.key === key && !match);
      button.querySelector("span").textContent = i ? apps[i - 1].name(lang) : phrase("All", "الكل");
    });
    const count = visible.length.toLocaleString(lang);
    status.textContent = version && !match
      ? phrase("Version unavailable. Showing this app’s history.", "لم نجد هذا الإصدار. نعرض سجل التطبيق.")
      : !visible.length ? phrase("No releases available.", "لا توجد إصدارات متاحة.")
      : phrase(visible.length === 1 ? "1 release" : count + " releases", "عدد الإصدارات " + count);
    const content = document.createDocumentFragment();
    let month;
    for (const record of visible) {
      const group = record.date.toLocaleDateString(lang, { year: "numeric", month: "long" });
      if (month !== group) {
        month = group;
        content.append(el("h2", "u-month", group));
      }
      content.append(entry(record, Boolean(match)));
    }
    list.replaceChildren(content);
  }

  async function load() {
    retry.hidden = true;
    status.textContent = phrase("Loading releases…", "جارٍ تحميل الإصدارات…");
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    try {
      const response = await fetch("/releases.json", { signal: controller.signal });
      if (!response.ok) throw Error();
      const feed = await response.json();
      if (!feed?.apps || typeof feed.apps !== "object") throw Error();
      entries = [];
      for (const app of apps) {
        const versions = feed.apps[app.key]?.versions;
        if (!Array.isArray(versions)) continue;
        for (const item of versions) {
          if (item?.state !== "READY_FOR_SALE" || typeof item.version !== "string" ||
              !item.version.trim() || typeof item.releasedAt !== "string") continue;
          const date = new Date(item.releasedAt);
          if (Number.isNaN(date.getTime())) continue;
          const notes = {};
          for (const lang of ["ar", "en"]) {
            const text = item.whatsNew?.[lang];
            if (typeof text === "string") notes[lang] = text.trim();
          }
          entries.push({ app, date, version: item.version, notes });
        }
      }
      entries.sort((a, b) => b.date - a.date);
      installFilters();
      render();
    } catch {
      status.textContent = phrase("Couldn’t load updates. Visit an app above or try again.",
        "تعذّر تحميل التحديثات. اختر تطبيقًا أعلاه أو أعد المحاولة.");
      retry.hidden = false;
    } finally {
      clearTimeout(timeout);
    }
  }
  retry.onclick = load;
  window.addEventListener("popstate", render);
  document.addEventListener("saudapps:langchange", () => {
    if (entries) render();
    else if (!retry.hidden) load();
    else status.textContent = phrase("Loading releases…", "جارٍ تحميل الإصدارات…");
  });
  load();
})();
