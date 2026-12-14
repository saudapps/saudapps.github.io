// Build links from selected public content only. Never forward arbitrary query strings.
(() => {
  window.saudShare = ({ path, title, image }) => {
    const ar = document.documentElement.lang === "ar";
    const url = new URL(path, location.origin);
    if (url.origin !== location.origin || document.querySelector(".saud-share")) return;
    const href = url.href;
    const dialog = document.createElement("dialog");
    if (!dialog.showModal) return window.prompt(title, href);
    if (!document.querySelector("link[data-share]")) {
      const css = document.createElement("link");
      css.rel = "stylesheet";
      css.href = "/assets/glass/sharing.css";
      css.dataset.share = "";
      document.head.append(css);
    }
    dialog.className = "saud-share";
    dialog.setAttribute("aria-labelledby", "share-title");
    dialog.innerHTML = `
      <img alt="">
      <button type="button" class="share-close" autofocus>×</button>
      <h2 id="share-title" dir="auto"></h2>
      <label><span></span><input readonly dir="ltr" type="url"></label>
      <div><button class="share-copy"></button><button class="share-native"></button></div>
      <p role="status"></p>`;
    const find = (s) => dialog.querySelector(s);
    const input = find("input"), status = find("p");
    find("img").src = image;
    find("h2").textContent = title;
    find("span").textContent = location.hostname === "saud.im"
      ? (ar ? "رابط المشاركة" : "Share link")
      : (ar ? "رابط المعاينة المحلية" : "Local preview link");
    input.value = href;
    input.onclick = () => input.select();
    find(".share-close").setAttribute("aria-label", ar ? "إغلاق" : "Close");
    find(".share-close").onclick = () => dialog.close();
    find(".share-copy").textContent = ar ? "نسخ الرابط" : "Copy link";
    find(".share-copy").onclick = async () => {
      try {
        await navigator.clipboard.writeText(href);
        status.textContent = ar ? "تم نسخ الرابط" : "Link copied";
      } catch {
        input.focus();
        input.select();
        status.textContent = ar ? "حدّدت لك الرابط، اختر نسخ." : "Link selected. Choose Copy.";
      }
    };
    const native = find(".share-native");
    if (navigator.share) {
      native.textContent = ar ? "مشاركة…" : "Share…";
      native.onclick = async () => {
        try {
          await navigator.share({ title, url: href });
          dialog.close();
        } catch (e) {
          if (e.name !== "AbortError") status.textContent = ar ? "جرّب نسخ الرابط" : "Try copying the link";
        }
      };
    } else native.remove();
    dialog.onclose = () => dialog.remove();
    dialog.onclick = (event) => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom)
        dialog.close();
    };
    document.body.append(dialog);
    dialog.showModal();
  };
})();
