// Keep the public HTML and its native deep links available if enhancement fails.
(async () => {
  const path = document.currentScript.dataset.route;
  const root = document.documentElement;
  const query = new URLSearchParams(location.search);
  if (root.dataset.studio) return;
  function script(src) {
    return new Promise((resolve, reject) => {
      const tag = document.createElement('script');
      tag.async = false;
      tag.src = src;
      tag.onload = resolve;
      tag.onerror = reject;
      document.head.append(tag);
    });
  }
  const legacyLink = ['details', 'shot', 'feature', 'poster'].some(k => query.has(k)) ||
    (location.hash && !location.hash.startsWith('#/answer/') && location.hash !== '#main');
  if (legacyLink) return window.useClassic(true);
  if (!window.HTMLDialogElement || !window.ResizeObserver ||
      !window.IntersectionObserver || !window.CSS || !CSS.supports('width: 1cqw') || !CSS.supports('selector(:has(*))')) return window.useClassic();

  const oldStyles = document.querySelectorAll('style, link[rel=stylesheet]');
  const sheets = [];
  function style(name) {
    return new Promise((resolve, reject) => {
      const tag = document.createElement('link');
      tag.rel = 'stylesheet';
      tag.media = 'print';
      tag.href = '/assets/studio/' + name + '.css';
      tag.onload = resolve;
      tag.onerror = reject;
      sheets.push(tag);
      document.head.append(tag);
    });
  }
  try {
    await Promise.all([
      ...['styles','orbit','refined','collection','fallback','final','inside'].map(style),
      ...['landscapes','campaign','content','library','glyph','tools','app'].map(name => script('/assets/studio/' + name + '.js')),
      script('/assets/glass/sharing.js')
    ]);
    if (root.dataset.studio) return;
    if (!window.mountStudio || !window.SA?.tools || !window.SA.glyph || !window.SA.faq ||
        !window.SA.documents || !window.saudShare || typeof scene !== 'function' ||
        typeof tour !== 'function') return window.useClassic();
  } catch {
    return window.useClassic();
  }

  const choice = (key, allowed, fallback) => {
    let saved;
    try { saved = localStorage.getItem('saudapps-' + key); } catch {}
    return [query.get(key), saved].find(v => allowed.includes(v)) || fallback;
  };
  try {
    // Legal text always comes from this page, including when switching languages.
    if (window.SA.documents[path]) {
      const article = document.querySelector('main').cloneNode(true);
      for (const lead of article.querySelectorAll('.lead')) lead.className = 'doc-lead';
      const app = path.split('/')[0];
      for (const support of article.querySelectorAll('a[href="/' + app + '/#support"]')) {
        support.href = '/support/?app=' + app;
      }
      window.SA.documents[path] = window.SA.documents[path].replace('<!--document-body-->', () => article.innerHTML);
    }
    const body = document.createElement('body');
    body.dataset.tone = 'plain';
    body.innerHTML = `<a class="skip" href="#main"><span lang="en">Skip to content</span> <span lang="ar" dir="rtl">تخطَّ إلى المحتوى</span></a>

<header id="top" class="top" data-tone="plain"></header>

<main id="main" tabindex="-1"></main>

<footer id="foot" class="foot" data-tone="ink" data-band></footer>

<dialog id="menu" class="menu" data-tone="plain"></dialog>
<p id="live" class="vh" role="status" aria-live="polite"></p>`;
    clearTimeout(window.studioDeadline);
    document.body.replaceWith(body);
    oldStyles.forEach(tag => tag.remove());
    sheets.forEach(tag => tag.media = 'all');
    root.className = '';
    root.lang = choice('lang', ['ar','en'], /^ar/i.test(navigator.language) ? 'ar' : 'en');
    root.dir = root.lang === 'ar' ? 'rtl' : 'ltr';
    root.dataset.theme = choice('theme', ['dark','light'], matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    // Avoid interpolating from a different product's color on the first paint.
    root.classList.add('studio-mounting');
    window.mountStudio(path);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('studio-mounting')));
    root.dataset.studio = 'ready';
    if (document.querySelector('[data-field="version"]')) script('/app-data.js?v=20261230-studio').catch(() => {});
  } catch (error) {
    console.warn('Using the static route', error);
    const url = new URL(location.href);
    url.searchParams.set('details', '');
    location.replace(url);
  }
})();
