// Keep the original content, scripts and deep links if enhancement is unavailable.
(async function () {
  const legacy = document.getElementById("cinema-scripts").content;
  function loadScripts(all) {
    document.documentElement.classList.remove("glass-loading");
    for (const tag of legacy.querySelectorAll("script[src]")) {
      if (!all && !["/app-data.js", "/releases-loader.js"].includes(new URL(tag.src, location.href).pathname))
        continue;
      const script = document.createElement("script");
      script.async = false;
      script.src = tag.src;
      document.head.append(script);
    }
  }
  if (
    !window.mountGlass ||
    location.hash ||
    new URLSearchParams(location.search).has("details") ||
    !window.HTMLDialogElement ||
    !window.Path2D ||
    !window.ResizeObserver ||
    !window.IntersectionObserver ||
    !window.Element.prototype.animate ||
    !CSS.supports("width: 1cqw") ||
    !CSS.supports("selector(:has(*))") ||
    !document.createElement("canvas").getContext("2d")
  ) {
    loadScripts(true);
    return;
  }
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  let assets;
  try {
    assets = await Promise.all(
      ["site.css", "circle.css", "shell.html"].map(async (name) => {
        const response = await fetch("/assets/glass/" + name, { signal: controller.signal });
        if (!response.ok) throw Error(name);
        return response.text();
      }),
    );
  } catch {
    loadScripts(true);
    return;
  } finally {
    clearTimeout(timer);
  }
  if (location.hash || document.activeElement !== document.body || window.scrollY > 10) {
    loadScripts(true);
    return;
  }
  try {
    window.mountGlass(...assets);
    loadScripts(false);
  } catch (error) {
    console.error(error);
    const url = new URL(location.href);
    url.searchParams.set("details", "");
    location.replace(url.href);
  }
})();
