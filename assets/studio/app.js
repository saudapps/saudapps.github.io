/* Pages, routing, language, theme and the hero. */
window.mountStudio = (path) => {
  'use strict';
  const SA = window.SA;
  const { lang, pick, two, $, $$, esc, calm, fmt, aed, CHECK } = SA.lib;
  const S = SA.state;
  const doc = document;
  const root = doc.documentElement;
  const head = $('#top'), main = $('#main'), foot = $('#foot'), menu = $('#menu'), live = $('#live');

  const T = () => SA.ui[lang()];
  const nm = k => pick(SA.apps[k].name);
  const keep = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* storage may be off */ } };
  const smooth = () => (calm() ? 'auto' : 'smooth');

  /* ---------- drawing ---------- */
  const svg = (d, c = '') => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${d}</svg>`;
  const I = {
    out: svg('<path d="M7 17L17 7M9 7h8v8"/>', 'ic--dir'),
    next: svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 'ic--dir'),
    down: svg('<path d="M12 5v14M6 13l6 6 6-6"/>'),
    theme: svg('<circle cx="12" cy="12" r="8.2"/><path class="ic__f" d="M12 3.8a8.2 8.2 0 0 1 0 16.4z"/>'),
    pause: svg('<path d="M9 6v12M15 6v12"/>'),
    play: svg('<path class="ic__f" d="M8.5 6l9.5 6-9.5 6z"/>'),
    menu: svg('<path d="M4 8.5h16M4 15.5h16"/>'),
    close: svg('<path d="M6 6l12 12M18 6L6 18"/>'),
    share: svg('<path d="M12 15V3m-4 4 4-4 4 4M7 10H5a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-2"/>'),
    plus: svg('<path d="M12 5v14M5 12h14"/>')
  };
  const LOGO = '<svg class="logo" viewBox="-110 -126 220 252" aria-hidden="true" focusable="false"><path class="logo__h" d="M0 -122L106 -61V61L0 122L-106 61V-61Z"/><path class="logo__s" d="M-106 6L-78 -10V36L-48 53L-22 38V-5L5 -21V0L16 6L28 -1V-33L54 -48V-15L66 -8L78 -15V-45L106 -61V1L66 24L48 14L16 34L5 29V54L-48 85L-106 52Z"/></svg>';
  const HOOK = '<svg class="hook" viewBox="0 -2 100 106" aria-hidden="true" focusable="false"><path d="M14 43A36 36 0 1 1 63.49 76.38A21.57 21.57 0 0 0 50 96.38V104"/></svg>';

  // A question mark whose dot is the app's icon. The real character stays for assistive tech.
  const mark = k => `<span class="qm" aria-hidden="true">${HOOK}${k ? `<img src="${SA.apps[k].small}" alt="" width="192" height="192">` : '<i></i>'}</span><span class="vh">${T().q}</span>`;
  // Keeps the mark on the same line as the last word.
  const ask = (text, k) => {
    const cut = text.lastIndexOf(' ') + 1;
    return `${esc(text.slice(0, cut))}<span class="nb">${esc(text.slice(cut))}${mark(k)}</span>`;
  };
  const icon = (k, cls = 'app') => `<img class="${cls}" src="${SA.apps[k].small}" alt="" width="192" height="192" loading="lazy">`;
  const storeBtn = (k, cls = 'btn') => `<a class="${cls}" data-store href="${SA.apps[k].store}" target="_blank" rel="noopener noreferrer" aria-label="${esc(T().storeOn(nm(k)))}">${T().store}${I.out}</a>`;

  /* Dabta has no supplied screenshots, so its phone shows drawings of the sample on its public page. */
  const row = (a, b, cls = '') => `<li class="${cls}"><span>${a}</span><b>${b}</b></li>`;
  const tick = (a, on = true) => `<li${on ? ' class="is-on"' : ''}><i>${CHECK}</i><span>${a}</span></li>`;
  const DRAWN = {
    month: () => `
      <p class="ds__h"><b>${two('April', 'أبريل')}</b><span>${two('28 Mar – 27 Apr', '28 مارس – 27 أبريل')}</span></p>
      <p class="ds__big"><span>${two('Remaining', 'باقي لك')}</span><b>${aed(3777)}</b><span>${two('20% of your income', '20% من دخلك')}</span></p>
      <div class="ds__bar"><i data-k="res" style="flex-grow:52"></i><i data-k="spd" style="flex-grow:17"></i><i data-k="sav" style="flex-grow:11"></i><i data-k="left" style="flex-grow:20"></i></div>
      <ul class="ds__l">
        ${row(two('Carried over', 'مرحّل'), '\u2066+640\u2069')}
        ${row(two('Available now', 'المتاح الآن'), aed(4417), 'is-strong')}
      </ul>
      <p class="ds__say">${two(`You can spend ${aed(368)} a day. 12 days to payday.`, `تقدر تصرف ${aed(368)} في اليوم. باقي 12 يوماً على الراتب.`)}</p>
      <ul class="ds__l ds__l--box">
        ${row(two('Bills', 'الفواتير'), aed(1202), 'is-strong')}
        ${row(two('Electricity & water', 'كهرباء وماء').replace('&', '&amp;'), '568')}
        ${row(two('Home internet', 'إنترنت البيت'), '389')}
        ${row(two('Mobile', 'جوال'), '150')}
        ${row(two('Subscriptions', 'اشتراكات'), '95')}
      </ul>`,
    payday: () => `
      <p class="ds__t">${two('When does your salary arrive?', 'متى ينزل راتبك؟')}</p>
      <ul class="ds__o">
        ${tick(two('Specific day', 'يوم محدد'))}${tick(two('Last day of the month', 'آخر يوم بالشهر'), false)}${tick(two('Last working day', 'آخر يوم عمل'), false)}${tick(two('No fixed salary', 'ما عندي راتب ثابت'), false)}${tick(two('Custom, changes every month', 'مخصص، يتغير كل شهر'), false)}
      </ul>
      <p class="ds__say">${two('If a month is shorter, payday is its last day.', 'إذا كان الشهر أقصر، يكون الراتب في آخر يوم منه.')}</p>`,
    setup: () => `
      <p class="ds__t">${two('Which of these do you have each month?', 'شو عندك كل شهر؟')}</p>
      <ul class="ds__o ds__o--box">
        ${tick(two('Salary', 'راتب'))}${tick(two('Rent', 'إيجار السكن'))}${tick(two('Family support', 'دعم الأهل والتحويلات'))}${tick(two('Electricity &amp; water', 'كهرباء وماء'))}${tick(two('Mobile', 'جوال'))}${tick(two('School fees', 'رسوم المدارس'), false)}${tick(two('Monthly saving', 'ادخار شهري'))}
      </ul>
      <p class="ds__say">${two('Tick what you have; amounts come next.', 'أشّر على اللي عندك، والمبالغ في الخطوة الجاية.')}</p>`,
    carry: () => `
      <p class="ds__t">${two('A new month', 'شهر جديد')}</p>
      <p class="ds__btn">${two('Confirm all (6)', 'تأكيد الكل (6)')}</p>
      <ul class="ds__l ds__l--box">
        ${row(two('Needs amount', 'تحتاج مبلغ'), '1', 'is-strong')}
        ${row(two('Electricity &amp; water', 'كهرباء وماء'), '?')}
        ${row(two('Last month', 'الشهر الماضي'), aed(568))}
        ${row(two('Average of the last 3', 'متوسط آخر 3'), aed(541))}
      </ul>
      <p class="ds__say">${two('Same as last month', 'مثل الشهر الماضي')}</p>`
  };

  function explainShift(type) {
    const sync=type==='sync';
    const symbol=sync?'<path d="M28 82H23a20 20 0 0 1 0-40 32 32 0 0 1 62 5 18 18 0 0 1 0 35H72"/><path d="M50 95V48m-15 15 15-15 15 15"/>':'<path d="M23 40a27 27 0 1 1 54 0c0 22 11 23 11 31H12c0-8 11-9 11-31ZM39 81a11 11 0 0 0 22 0M49 7h2M11 16 4 32m85-16 7 16"/>';
    return `<figure class="shift-example" aria-hidden="true"><div>
      <svg viewBox="-5 0 110 105" fill="none" stroke="currentColor" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">${symbol}</svg>
      <strong>${sync?'iCloud':two('Shift reminder','تذكير بالمناوبة')}</strong>
      <span>${sync?two('Backup & restore','النسخ والاستعادة'):two('Your shift starts in an hour.','تبدأ مناوبتك بعد ساعة.')}</span>
      </div><figcaption>${two('Illustration','رسم توضيحي')}</figcaption></figure>`;
  }
  function phone(k, key, eager) {
    const a = SA.apps[k], s = a.shots[key];
    if (s.diagram) return explainShift(s.diagram);
    if(k==='sshift'&&(key==='calendar'||key==='appearance')){
      const [light,dark]=s[lang()];
      return `<figure class="shot shift-window"><div class="screen6"><img width="1206" height="2622" src="${root.dataset.theme==='dark'?dark:light}" data-light="${light}" data-dark="${dark}" alt="${pick(s.alt)}" loading="${eager?'eager':'lazy'}"></div></figure>`;
    }
    if (s.draw) return `<figure class="shot"><figcaption>${pick(a.drawn)}</figcaption><div class="phone phone--drawn" role="img" aria-label="${esc(pick(s.alt))}"><div class="ds">${DRAWN[s.draw]()}</div></div></figure>`;
    const caption=!s[lang()]&&lang()==='ar'?s.alt.ar+' · الواجهة بالإنجليزية':'';
    const pair=s[lang()]||s.en;
    const light = pair[0] || pair[1], dark = pair[1] || pair[0];
    return `<figure class="shot">${caption?`<figcaption>${esc(caption)}</figcaption>`:""}<div class="phone"><img src="${root.dataset.theme === 'dark' ? dark : light}" data-light="${light}" data-dark="${dark}" alt="${esc(pick(s.alt))}" width="820" height="1781" loading="${eager ? 'eager' : 'lazy'}" decoding="async"></div></figure>`;
  }

  /* ---------- release data ---------- */
  const R = { state: 'loading', apps: null };
  function validVersion(v) {
    if (!v || typeof v.version !== 'string' || !/^[0-9]+(\.[0-9]+)*$/.test(v.version) ||
        typeof v.releasedAt !== 'string' || !/^\d{4}-\d\d-\d\d(?:T|$)/.test(v.releasedAt) ||
        !Number.isFinite(Date.parse(v.releasedAt))) return false;
    const date = v.releasedAt.slice(0, 10);
    if (new Date(date).toISOString().slice(0, 10) !== date) return false;
    const notes = v.whatsNew;
    return notes == null || (typeof notes === 'object' && !Array.isArray(notes) &&
      ['ar','en'].every(l => notes[l] == null || typeof notes[l] === 'string'));
  }
  function loadReleases() {
    R.state = 'loading';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    return fetch('/releases.json', {cache:'no-cache', signal:controller.signal})
      .then(r => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then(j => {
        const apps = {};
        for (const key of SA.order) {
          const versions = j?.apps?.[key]?.versions;
          if (Array.isArray(versions) && versions.length && versions.every(validVersion)) apps[key] = j.apps[key];
        }
        R.apps = apps;
        R.state = Object.keys(apps).length ? 'ok' : 'failed';
      })
      .catch(() => { R.state = 'failed'; })
      .finally(() => clearTimeout(timeout))
      .then(fillReleases);
  }
  const latest = k => R.apps[k].versions[0];
  // Uses the date as published, so it reads the same in every time zone.
  const dayOf = s => { const [y, m, d] = s.slice(0, 10).split('-').map(Number); return new Date(y, m - 1, d, 12); };
  const when = (s, o = { day: 'numeric', month: 'long', year: 'numeric' }) => fmt(dayOf(s), o);

  function notesIn(v) {
    const own = lang(), alt = own === 'ar' ? 'en' : 'ar', w = v.whatsNew || {};
    if ((w[own] || '').trim()) return { text: w[own].trim(), in: own, foreign: false };
    if ((w[alt] || '').trim()) return { text: w[alt].trim(), in: alt, foreign: true };
    return null;
  }
  function rich(text) {
    let out = '', list = false;
    text.split(/\n+/).map(s => s.trim()).filter(Boolean).forEach(s => {
      const item = s.match(/^[•\-–]\s*(.+)$/);
      if (item && !list) { out += '<ul>'; list = true; }
      if (!item && list) { out += '</ul>'; list = false; }
      out += item ? `<li>${esc(item[1])}</li>` : `<p>${esc(s)}</p>`;
    });
    return out + (list ? '</ul>' : '');
  }
  function notes(v) {
    const n = notesIn(v), t = T();
    if (!n) return `<p class="mute">${v.version === '1.0' ? t.first : t.noNotes}</p>`;
    return `${n.foreign ? `<p class="mute">${t.onlyOther}</p>` : ''}<div class="notes" lang="${n.in}" dir="${n.in === 'ar' ? 'rtl' : 'ltr'}">${rich(n.text)}</div>`;
  }
  function gist(k) {
    const n = notesIn(latest(k));
    const line = n && n.text.split('\n').map(s => s.trim().replace(/^[•\-–]\s*/, '')).find(s => s && !/^(version|الإصدار)\s*[\d.]+$/i.test(s));
    return line || pick(SA.apps[k].kind);
  }

  function releaseNotice(partial = false) {
    const t = T();
    if (R.state === 'loading') return `<p class="mute">${t.loading}</p>`;
    const message = partial ? two('Some app histories are unavailable.', 'تعذّر تحميل سجل بعض التطبيقات.') : t.failed;
    return `<p>${message}</p><p class="acts"><button type="button" class="btn" data-act="retry">${t.retry}</button></p>`;
  }

  function fillReleases() {
    const news = $('[data-news]', main);
    if (news && R.state !== 'ok') news.innerHTML = `<li>${releaseNotice()}</li>`;
    if (news && R.state === 'ok') {
      const available = SA.order.filter(k => R.apps[k]);
      news.innerHTML = available.sort((a, b) => new Date(latest(b).releasedAt) - new Date(latest(a).releasedAt)).slice(0, 3).map(k => `
        <li><a class="row row--news" href="/updates/?app=${k}">${icon(k)}<span><b>${nm(k)} ${latest(k).version}</b><time datetime="${latest(k).releasedAt.slice(0, 10)}">${when(latest(k).releasedAt)}</time></span><span class="row__t" dir="auto">${esc(gist(k))}</span></a></li>`).join('');
      if (available.length !== SA.order.length) news.insertAdjacentHTML('beforeend', `<li>${releaseNotice(true)}</li>`);
    }
    const one = $('[data-new]', main);
    if (one && R.state === 'ok' && R.apps[one.dataset.new]) {
      const v = latest(one.dataset.new);
      one.innerHTML = `<p class="rel__v"><b>${v.version}</b> <time datetime="${v.releasedAt.slice(0, 10)}">${when(v.releasedAt)}</time></p>${notes(v)}`;
    } else if (one) one.innerHTML = releaseNotice();
    const log = $('[data-log]', main);
    if (log) fillLog(log);
  }

  function fillLog(box) {
    const t = T();
    if (R.state !== 'ok' || (S.filter && !R.apps[S.filter])) {
      box.innerHTML = releaseNotice();
      return;
    }
    const partial = !S.filter && SA.order.some(k => !R.apps[k]);
    let all = SA.order.filter(k => R.apps[k] && (!S.filter || k === S.filter))
      .flatMap(k => R.apps[k].versions.map(v => ({ k, v })))
      .sort((a, b) => new Date(b.v.releasedAt) - new Date(a.v.releasedAt));
    const version = S.filter && new URLSearchParams(location.search).get('version');
    const match = version && all.find(entry => entry.v.version === version);
    if (match) all = [match];
    const status=$('[data-announcement]',main);
    if(status)status.textContent=(S.filter?nm(S.filter):t.all)+' · '+two('Updates','التحديثات')+' '+all.length;
    const back = version ? `<p class="acts"><a class="btn btn--line" href="/updates/?app=${S.filter}">${t.allOf(nm(S.filter))}</a></p>` : '';
    const unavailable = version && !match ? `<p>${two('Version unavailable. Showing this app’s history.', 'لم نجد هذا الإصدار. نعرض سجل التطبيق.')}</p>` : '';
    const months = [];
    all.forEach(x => {
      const id = x.v.releasedAt.slice(0, 7);
      if (!months.length || months[months.length - 1].id !== id) months.push({ id, list: [] });
      months[months.length - 1].list.push(x);
    });
    box.innerHTML = (partial ? releaseNotice(true) : '') + unavailable + back + months.map(m => `
      <section class="mon"><h2 class="mon__h">${when(`${m.id}-01`, { month: 'long', year: 'numeric' })}</h2>
        <div>${m.list.map(({ k, v }) => `
          <article class="rel" data-tone="${k}" data-soft="pale">
            <div class="rel__h"><a href="/${k}/">${icon(k)}<b>${nm(k)}</b></a><p class="rel__v"><b>${v.version}</b> <time datetime="${v.releasedAt.slice(0, 10)}">${when(v.releasedAt, { day: 'numeric', month: 'long' })}</time></p></div>
            <div class="rel__b">${notes(v)}</div>
            <button type="button" class="btn btn--line share-link" data-release="${k}" data-version="${v.version}" aria-label="${two('Share','مشاركة')} ${nm(k)} ${v.version}">${I.share}</button>
          </article>`).join('')}</div>
      </section>`).join('');
  }

  /* ---------- shared pieces ---------- */
  const answer = k => { const r = SA.answer(k); return `<p class="answer" data-answer="${k}"><strong>${esc(r.a)}</strong> <span>${esc(r.s)}</span></p>`; };
  const LAY = { sshift: 'side', dabta: 'wide', dufaat: 'side band--flip', latansa: 'side', filed: 'wide', phonespace: 'side band--flip' };
  const qa = (id, q, inner, open, attr = '') => `
    <div class="qa"${open ? ' data-open' : ''} ${attr}>
      <h3><button type="button" aria-expanded="${open}" aria-controls="${id}" data-qa="${id}" data-keep="${id}"><span>${esc(q)}${['Contact us','تواصل معنا'].includes(q)?'':T().q}</span>${I.plus}</button></h3>
      <div class="qa__a" id="${id}"><div>${inner}</div></div>
    </div>`;

  /* ---------- home ---------- */

  const clockKeys = ['sshift','latansa','filed','dufaat','dabta','phonespace'];
  const skyIndex=[0,5,2,3,4,1];
  S.cycling=false;
  function hero() {
    const t=T(), k=S.hero, r=SA.answer(k);
    return `<section class="hero horizon" data-tone="${k}" data-soft="sky" data-band data-at="hero" aria-labelledby="h1">
    <div class="skyfield" aria-hidden="true"></div>
    <div class="orbital wrap">
    <div class="words">
    <h1 id="h1"><span></span>${two("Six iPhone apps for everyday questions","ستة تطبيقات آيفون لأسئلتك اليومية")}</h1>
    <h2 class="main-question">${esc(pick(SA.apps[k].q))}${t.q}</h2>
    <div class="reply${r.a.length>23?" long":""}">
    <div class="reply__w"><b>${nm(k)}</b><span>${pick(SA.apps[k].kind)}</span><small>${two('Example','مثال')}</small></div>
    <p class="reply__a">${esc(r.a)}</p><p class="reply__s">${esc(r.s)}</p>
    <p class="acts"><a class="btn" data-see href="#/answer/${k}">${two('Try it','جرّب بنفسك')}${I.down}</a><a class="btn btn--line" data-detail href="/${k}/">${two('Explore','اكتشف')} <bdi>${nm(k)}</bdi>${I.next}</a>${storeBtn(k,'shop')}</p>
    </div></div>
    <div class="instrument">
     <div class="lens">
      <div class="satellite" aria-hidden="true"></div>
      <div class="orb">
       <div class="plate"><div class="panorama"></div><div class="glyph" aria-hidden="true">${SA.glyph.html(k)}</div><div class="reflection"></div></div>
      </div>
     </div>
     <button type="button" class="step prev" data-step="-1" aria-label="${two('Previous app','التطبيق السابق')}">${I.next}</button>
     <button type="button" class="step next" data-step="1" aria-label="${two('Next app','التطبيق التالي')}">${I.next}</button>
    </div>
    </div>
    <div class="dock wrap">
     <div class="roster" role="group" aria-label="${t.apps}">${clockKeys.map(x=>`<button type="button" data-pick title="${esc(pick(SA.apps[x].q))}${t.q}" data-k="${x}" aria-pressed="${x===k}"><img src="${SA.apps[x].icon}" alt=""><bdi>${nm(x)}</bdi></button>`).join('')}</div>
     <button type="button" class="round" data-act="cycle" data-keep="cycle"></button>
    </div>
    </section>`;
  }
  function scenery(k) {
    const i=clockKeys.indexOf(k), el=$('.panorama');
    if(!el)return;
    el.innerHTML=scene(skyIndex[i],root.dataset.theme==='dark');
    const h=$('.horizon');
    h.style.setProperty('--angle', i*60+'deg');
    h.style.setProperty('--ion',['#7ad7ff','#ffc078','#bcaaff','#66f6d3','#ff99a4','#a5edbb'][i]);
    h.style.setProperty('--deep',['#005884','#8f4115','#4034a1','#036353','#95264a','#215b49'][i]);
    $('[data-detail]',h).href='/'+k+'/';
    $('[data-detail] bdi',h).textContent=nm(k)
    $('.main-question',h).textContent=pick(SA.apps[k].q)+T().q;
  }

  function band(k) {
    const a = SA.apps[k], t = T();
    return `
    <section class="band band--${LAY[k]}" data-tone="${k}" data-band data-at="${k}" aria-labelledby="h-${k}">
      <div class="wrap band__in">
        <div class="band__q"><h2 class="ask" id="h-${k}" tabindex="-1">${ask(pick(a.q), k)}</h2>${answer(k)}${caution(k)}</div>
        <div class="tool" data-tool="${k}"></div>
        <div class="band__m">
          <p class="band__n"><b>${nm(k)}</b> <span>${pick(a.kind)}</span></p>
          <p class="band__d">${pick(a.desc)}</p>
          <p class="acts">${storeBtn(k)}<a class="btn btn--line" href="/${k}/">${t.moreAbout(nm(k))}</a></p>
        </div>
      </div>
    </section>`;
  }

  function homePage() {
    const t = T();
    return `${hero()}${SA.order.map(band).join('')}
    <section class="duo" data-tone="plain" data-band data-at="data" aria-labelledby="h-data">
      <div class="wrap duo__in">
        <div class="duo__q"><h2 class="ask ask--m" id="h-data">${ask(t.dataQ)}</h2><p class="answer"><strong>${t.dataA}</strong> <span>${t.dataS}</span></p></div>
        <ul class="rows">${SA.order.map(k => `<li><a class="row" href="${legalPath(k, 'privacy')}">${icon(k)}<b>${nm(k)}</b><span>${pick(SA.apps[k].keeps)}</span></a></li>`).join('')}</ul>
      </div>
    </section>
    <section class="duo" data-tone="plain" data-band data-at="new" aria-labelledby="h-new">
      <div class="wrap duo__in">
        <div class="duo__q"><h2 class="ask ask--m" id="h-new">${ask(t.newQ)}</h2><p class="acts"><a class="btn btn--line" href="/updates/">${t.newAll}</a></p></div>
        <ul class="rows" data-news></ul>
      </div>
    </section>
    <section class="duo" data-tone="plain" data-band data-at="who" aria-labelledby="h-who">
      <div class="wrap duo__in">
        <div class="duo__q"><h2 class="ask ask--m" id="h-who">${ask(t.whoQ)}</h2><p class="answer"><strong>${t.whoA}</strong></p></div>
        <div class="say"><p class="say__l">${t.aboutLead}</p><p>${t.aboutBody[0]}</p><p class="acts"><a class="btn btn--line" href="/about/">${t.whoMore}</a></p></div>
      </div>
    </section>`;
  }

  /* ---------- one app ---------- */
  function appScene(k){
    return '<div class="sky-disc">'+scene(skyIndex[clockKeys.indexOf(k)],root.dataset.theme==='dark')+'</div>';
  }
  function appPage({ app: k }) {
    const a = SA.apps[k], t = T();
    const nx = SA.order[(SA.order.indexOf(k) + 1) % SA.order.length];
    const open = S.open[k] === undefined ? 0 : S.open[k];
    const shown = a.more[Math.max(open, 0)].shot;
    const shots = [...new Set(a.more.map(m => m.shot))];
    return `
    <section class="lead" data-tone="${k}" data-band data-at="lead" aria-labelledby="h1">
      <div class="wrap lead__in">
        <div class="lead__t">
          <p class="lead__n"><img src="${a.icon}" alt="" width="256" height="256"><span><b>${nm(k)}</b><span>${pick(a.kind)}</span></span></p>
          <h1 class="ask" id="h1">${ask(pick(a.q), k)}</h1>
          <p class="lead__d">${pick(a.desc)}</p>
          <p class="acts">${storeBtn(k)}<a class="btn btn--line" href="/${k}/" data-go="ask">${t.ask}${I.down}</a><button type="button" class="btn btn--line share-link" data-act="share" aria-label="${two('Share','مشاركة')}">${I.share}</button></p>
          ${k==="sshift"?`<a class="launch-note" href="/sshift/" data-go="preview">${two("SShift 6.0 gallery","صور SShift 6.0")}${I.down}</a>`:''}
          <dl class="facts">
            <div><dt>${pick(SA.factKeys.version)}</dt><dd data-app="${k}" data-field="version">iOS · v${a.version}</dd></div>
            ${a.facts.map(([f, v]) => `<div><dt>${pick(SA.factKeys[f])}</dt><dd>${pick(v)}</dd></div>`).join('')}
          </dl>
          ${notice(k)}

        </div>
        <div class="lead__p"><div class="vista" aria-hidden="true" data-vista="${k}">${appScene(k)}</div>${phone(k, a.lead, true)}</div>
      </div>
    </section>
    <section class="band band--${LAY[k]}" data-tone="${k}" data-soft="pale" data-band data-at="ask" aria-labelledby="h-ask">
      <div class="wrap band__in">
        <div class="band__q"><h2 class="ask ask--m" id="h-ask" tabindex="-1">${esc(t.ask)}</h2>${answer(k)}${caution(k)}</div>
        <div class="tool" data-tool="${k}"></div>
      </div>
    </section>
    ${k==='sshift'?tour():''}
    <section class="more" data-tone="plain" data-band data-at="more" aria-labelledby="h-more">
      <div class="wrap more__in">
        <div class="more__l" data-group="${k}">
          <h2 class="ask ask--m" id="h-more">${t.moreQ}</h2>
          ${a.more.map((m, i) => qa(`qa-${i}`, pick(m.q), `<p>${pick(m.a)}</p><div class="qa__f">${phone(k, m.shot)}</div>`, i === open, `data-i="${i}" data-shot="${m.shot}"`)).join('')}
        </div>
        <div class="more__p" data-stage>${shots.map(s => `<div class="more__s${s === shown ? ' is-on' : ''}" data-s="${s}">${phone(k, s)}</div>`).join('')}</div>
      </div>
    </section>
    ${k === 'filed' ? `
    <section class="pen" data-tone="filed" data-soft data-band data-at="sign" aria-labelledby="h-sign">
      <div class="wrap">
        <h2 class="ask ask--m" id="h-sign">${ask(two('Can I sign it here', 'أقدر أوقّعه هنا'), 'filed')}</h2>
        <p class="answer"><strong>${two('Yes, by hand.', 'نعم، بخط يدك.')}</strong> <span>${two('Draw it, pick an ink, save. The original stays as it was.', 'ارسمه واختر الحبر واحفظ، والأصل يبقى كما كان.')}</span></p>
        <div data-sign></div>
      </div>
    </section>` : ''}
    <section class="duo related" data-tone="${k}" data-soft="pale" data-band data-at="new" aria-labelledby="h-new">
      <div class="wrap duo__in">
        <div class="duo__q"><h2 class="ask ask--m" id="h-new">${t.newIn}</h2><p class="acts"><a class="btn btn--line" href="/updates/?app=${k}">${t.allOf(nm(k))}</a></p></div>
        <div data-new="${k}"></div>
      </div>
    </section>
    <section class="duo related" data-tone="${k}" data-soft="pale" data-band data-at="stuck" aria-labelledby="h-stuck">
      <div class="wrap duo__in">
        <div class="duo__q"><h2 class="ask ask--m" id="h-stuck">${ask(t.stuckQ)}</h2></div>
        <div class="say"><p class="say__l">${t.stuckA}</p><p class="acts"><a class="btn" href="mailto:${SA.mail}"><bdi dir="ltr">${SA.mail}</bdi></a>${SA.faq[k] ? `<a class="btn btn--line" href="/support/?app=${k}">${t.stuckHelp}</a>` : ''}<a class="btn btn--line" href="${legalPath(k, 'privacy')}">${t.privacy}</a>${k!=="sshift"?`<a class="btn btn--line" href="${legalPath(k, 'terms')}">${t.terms}</a>`:""}<a class="btn btn--bare" href="/legal/">${t.docs}</a></p></div>
      </div>
    </section>
    <a class="after" data-tone="${nx}" data-band href="/${nx}/"><span class="wrap after__in"><span class="after__l">${t.next}${I.next}</span><span class="ask">${ask(pick(SA.apps[nx].q), nx)}</span><span class="after__n"><b>${nm(nx)}</b> ${pick(SA.apps[nx].kind)}</span></span></a>`;
  }

  /* ---------- the other pages ---------- */
  // Keep the same landscape from the product chapter all the way through its documents.
  function illustration(k,kind){
    if(k)return `<div class="roundscape" aria-hidden="true"><div data-vista="${k}">${appScene(k)}</div></div>`;
    const glyph={
      legal:'<path d="M50 13c11 8 21 10 31 12v23c0 19-12 31-31 40-19-9-31-21-31-40V25c10-2 20-4 31-12Z"/><path d="m36 49 10 10 19-21"/>',
      updates:'<circle cx="50" cy="50" r="35"/><path d="M50 28v23l15 8M70 12l9 6M30 12l-9 6"/>',
      support:'<path d="M26 70C2 44 20 16 50 16s48 28 24 54c-10 9-21 10-34 8L22 87Z"/><path d="M39 39a11 11 0 1 1 18 8q-7 5-7 10M50 65v1"/>',
      missing:'<circle cx="50" cy="50" r="36"/><path d="m68 32-10 26-26 10 10-26Z"/>'
    }[kind];
    return `<div class="orbit-sign" aria-hidden="true"><svg viewBox="0 0 100 100">${glyph}</svg>${clockKeys.map((key,i)=>`<span style="--turn:${i*60+15}deg">${icon(key)}</span>`).join('')}</div>`;
  }
  function identity(k){
    return k?`<a href="/${k}/" class="owner">${icon(k)}<bdi>${nm(k)}</bdi>${I.next}</a>`:'';
  }
  function mast(k,kind,copy){
    return `<div class="in-head"><div class="in-copy"><div data-owner>${identity(k)}</div>${copy}</div><div data-art>${illustration(k,kind)}</div></div>`;
  }
  function supportLine(k){
    return k?two(`Search questions about ${nm(k)}.`,`ابحث في أسئلة ${nm(k)}.`):two('Find an answer across all six apps.','ابحث في أسئلة التطبيقات الستة.');
  }
  function refreshInterior(k,kind){
    const section=$('.inside',main);
    if(!section)return;
    section.dataset.tone=k||'plain';
    if(kind==='support')$('.page__s',section).textContent=supportLine(k);
    $('[data-art]',section).innerHTML=illustration(k,kind);
    $('[data-owner]',section).innerHTML=identity(k);
    tone();
  }

  function updatesPage({ app }) {
    const t = T();
    S.filter = app || null;
    return `
    <section class="page inside news" data-tone="${app||'plain'}" data-soft="pale" data-band data-at="updates" aria-labelledby="h1">
      <div class="wrap">
        ${mast(app,'updates',`<h1 class="ask" id="h1">${ask(t.updTitle)}</h1><p class="page__s">${t.updSub}</p>`)}
        <fieldset class="chips"><legend class="vh">${t.filter}</legend>
          <label class="chip"><input type="radio" name="f-app" value=""${S.filter ? '' : ' checked'}><span>${t.all}</span></label>
          ${SA.order.map(k => `<label class="chip"><input type="radio" name="f-app" value="${k}"${S.filter === k ? ' checked' : ''}><span>${icon(k, 'chip__i')}${nm(k)}</span></label>`).join('')}
        </fieldset>
        <p class="vh" role="status" data-announcement></p><div class="months" data-log></div>
      </div>
    </section>`;
  }

  function aboutPage() {
    const t = T();
    return `
    <section class="page about inside" data-tone="plain" data-band data-at="about" aria-labelledby="h1">
      <div class="wrap about__in">
        <div>
          <p class="about__n">${t.aboutName}</p>
          <h1 class="ask ask--m" id="h1">${t.aboutLead}</h1>
          ${t.aboutBody.map(p => `<p class="about__p">${p}</p>`).join('')}
          <p class="acts"><a class="btn" href="mailto:${SA.mail}"><bdi dir="ltr">${SA.mail}</bdi></a><a class="btn btn--line" href="/updates/">${t.updates}</a></p>
        </div>
        <div class="pair maker-orbit" aria-hidden="true"><span class="is-back">${HOOK}<i></i></span><span>${HOOK}<i></i></span></div>
      </div>
    </section>
    <section class="duo" data-tone="plain" data-band data-at="six" aria-labelledby="h-six">
      <div class="wrap duo__in">
        <div class="duo__q"><h2 class="ask ask--m" id="h-six">${t.aboutApps}</h2></div>
        <ul class="rows">${SA.order.map(k => `<li><a class="row" href="/${k}/">${icon(k)}<b>${nm(k)}</b><span>${esc(pick(SA.apps[k].q))}${t.q}</span></a></li>`).join('')}</ul>
      </div>
    </section>`;
  }

  const related=[
    /^(تنبيه|تنبيهات|اشعار|اشعارات|تذكير|تذكيرات|reminders?|notifications?|alerts?)$/,
    /^(احتياطي|احتياطيه|احتياطيا|backups?)$/,
    /^(اسعار|سعر|تكلفه|ثمن|prices?|pricing|costs?)$/,
    /^(مسح|حذف|امسح|احذف|delete|erase)$/,
    /^(مزامنه|مزامنته|تزامن|sync|syncing|synchroni[sz](?:e|ation))$/
  ];
  const token = (w, i, tokens) => {
    const t=w.replace(/^ال(?=.{3,})/,'');
    // NFKD folds ئ to ي. In المسح الضوئي, مسح means scan, not erase.
    if (t === 'مسح' && /^((ال)?ضويي|لالتقاط)$/.test(tokens[i+1])) return 'scan';
    const link=related.findIndex(rx=>rx.test(t));
    return link<0?t:['تنبيه','احتياطي','سعر','حذف','مزامنه'][link];
  };
  const words = text => text.normalize('NFKD').toLowerCase().replace(/[\u0640\u064b-\u065f\u0670]/g,'').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim().split(/ +/).map(token).join(' ');
  let helpQuery='';
  const indexedHelp = {};
  const helpTags = {
    sshift0:'تصدير أصدّر export', sshift2:'sync', filed0:'price', latansa7:'price',
    phonespace3:'price', phonespace4:'price', dufaat6:'price', dufaat3:'price'
  };
  for(const k of SA.order) SA.faq[k].forEach((item,i)=>{
    const holder=doc.createElement('template');
    holder.innerHTML=item.answer.en+' '+item.answer.ar;
    indexedHelp[k+i]=words([helpTags[k+i]||"",SA.apps[k].name.en,SA.apps[k].name.ar,item.q.en,item.q.ar,holder.content.textContent].join(' '));
  });
  function helpFilter(){
    let count=0, tips=0;
    const terms=words(helpQuery).replace(/(?:نسخه|نسخ) احتياطي/g,'احتياطي').split(' ');
    $$('.help-section',main).forEach(section=>{
      const key=section.dataset.key;
      let found=0;
      $$('.qa',section).forEach((q,i)=>{
        const show=(!cur.app||cur.app===key)&&terms.every(x=>indexedHelp[key+i].includes(x));
        q.hidden=!show;
        if(show)found++;
      });
      const extra=$('.context-note',section);
      const pricing=key!=='sshift' && terms.includes('سعر');
      const memo=extra && (pricing || (key==='sshift' && terms.includes('مزامنه'))) && (!cur.app||cur.app===key)
        && (found || terms.every(t=>words([SA.apps[key].name.en,SA.apps[key].name.ar,extra.textContent,pricing?'price':'sync'].join(' ')).includes(t)));
      if(extra)extra.hidden=!memo;
      if(memo&&!found)tips++;
      section.hidden=!found&&!memo;
      count+=found;
      $('.help-number',section).textContent=found||'';
    });
    $('[data-hits]',main).textContent=tips ? two((count+tips)+' results',(count+tips)+' نتائج') : count ? two(count+' of 45 topics',count+' من 45 موضوعًا') : two('No matches. Try another word.','ما لقينا نتيجة. جرّب كلمة ثانية.');
    $('[data-reset-help]',main).hidden=!helpQuery&&!cur.app;
    $$('.help-choice',main).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.select===(cur.app||''))));
  }
  function helpInit(){
    const input=$('#help-query',main);
    input.value=helpQuery;
    input.oninput=()=>{helpQuery=input.value;helpFilter()};
    const choose=k=>{
      cur.app=k||null;
      filterUrl(k);
      last=location.hash;
      refreshInterior(k,'support');
      helpFilter();
    };
    $$('.help-choice',main).forEach(b=>b.onclick=()=>choose(b.dataset.select));
    $('[data-reset-help]',main).onclick=()=>{input.value=helpQuery='';choose('');input.focus()};
    helpFilter();
  }
  function supportPage(){
    const t=T();
    return `<section class="page assistance inside" data-tone="${cur.app||'plain'}" data-soft="pale" data-band data-at="support" aria-labelledby="h1">
      <div class="wrap">
       ${mast(cur.app,'support',`<h1 class="ask" id="h1">${ask(t.supTitle)}</h1>
       <p class="page__s">${esc(supportLine(cur.app))}</p>
       <a class="contact-link" href="mailto:${SA.mail}"><bdi>${SA.mail}</bdi>${I.out}</a>`)}
       <label class="search-box"><svg width="23" height="23" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="7.3"/><path d="m16 16 6 6"/></svg>
        <input type="search" dir="auto" id="help-query" lang="${lang()}" aria-label="${two('Search help','بحث في الدعم')}" placeholder="${two('Try “backup” or “reminders”','جرّب «نسخة احتياطية» أو «تذكير»')}"></label>
       <div class="chips help-choices" role="group" aria-label="${t.apps}">${['',...SA.order].map(k=>`<button class="chip help-choice" data-select="${k}"><span>${k?icon(k,'chip__i')+nm(k):t.all}</span></button>`).join('')}</div>
       <div class="help-result"><span role="status" data-hits></span><button data-reset-help hidden>${two('Clear filters','عرض الكل')}</button></div>
       ${SA.order.map(k=>`<section class="faq help-section" data-tone="${k}" data-soft="pale" data-key="${k}" data-at="${k}">
        <h2 class="faq__h">${icon(k)}<a href="/${k}/">${nm(k)}</a><small class="help-number"></small></h2>
        <div>${k==='filed'?'':notice(k)}${SA.faq[k].map((f,i)=>qa('faq-'+k+'-'+i,pick(f.q),pick(f.answer),!!S.faq['faq-'+k+'-'+i])).join('')}</div></section>`).join('')}
       <p class="page__s">${t.supLead} ${t.supTime}</p>
      </div></section>`;
  }

  function documentPage({app:k,kind}){
    const t=T(), src=SA.documents[k+'/'+kind];
    const holder=doc.createElement('div');
    holder.innerHTML=src;
    holder.querySelectorAll(lang()==='en'?'[data-ar]':'[data-en]').forEach(n=>n.remove());
    const headings=Array.from(holder.querySelectorAll('h2'));
    const nav=headings.map((h,i)=>{
      h.tabIndex=-1;
      h.dataset.at='subject-'+i;
      return `<button data-subject="${i}">${esc(h.textContent.trim())}</button>`;
    }).join('');
    const banner=holder.querySelector('.doc-head');
    banner.querySelector('h1').id='h1';
    banner.remove();
    const peer=kind==='privacy'?'terms':'privacy';
    return `<section class="page reader inside" data-tone="${k}" data-soft="pale" data-band data-at="doc" aria-labelledby="h1">
      <div class="wrap">
        ${mast(k,'legal',banner.outerHTML)}
        <div class="reading-grid">
          <aside><details class="toc"><summary>${two('On this page','في هذه الصفحة')}${I.down}</summary>${nav}</details></aside>
          <div class="reading-column"><article class="document">${holder.innerHTML}</article>
          <nav class="doc-links" aria-label="${t.legTitle}">
            ${SA.documents[k+'/'+peer]?`<a class="btn" href="${legalPath(k, peer)}">${t[peer]}${I.next}</a>`:''}
            <a class="btn btn--line" href="/legal/">${t.legTitle}</a>
          </nav></div>
        </div>
      </div></section>`;
  }
  function missingPage(){
    return `<section class="page inside missing" data-tone="plain" data-band><div class="wrap">${mast(null,'missing',`<small>404</small><h1 class="ask" id="h1">${two('Page not found','الصفحة غير موجودة')}</h1><p class="acts"><a class="btn" href="/">${T().brand}</a><a class="btn btn--line" href="/support/">${T().support}</a></p>`)}</div></section>`;
  }
  function notice(k){
    const note={
     sshift:two('Stored on your iPhone. iCloud sync and backups are optional. Before a restore, a safety copy goes to iCloud if available, even with sync and weekly backups off.','جدولك على الآيفون، والمزامنة والنسخ الاحتياطي عبر iCloud اختياريان. قبل الاستعادة تُحفظ نسخة أمان في iCloud إن توفّر، حتى مع إيقاف المزامنة والنسخ الأسبوعي.'),
     dabta:two('The monthly PDF report is part of Dabta Plus, an optional one-time purchase.','تقرير الشهر بصيغة PDF ضمن ضبطة Plus، بشراء اختياري لمرة واحدة.'),
     dufaat:two('PDF Studio, smart reminders and the financial outlook are included with Dufaat Plus, a one-time purchase.','استوديو PDF والتنبيهات الذكية والنظرة المالية ضمن دُفعات Plus بشراء لمرة واحدة.'),
     latansa:two('The free plan covers one person, three active medications and one upcoming appointment. More people and the monthly PDF record require a plan.','تشمل النسخة المجانية شخصًا واحدًا وثلاثة أدوية مستمرة وموعدًا قادمًا واحدًا. إضافة أشخاص آخرين والسجل الشهري بصيغة PDF يتطلبان خطة.'),
     filed:two('Your signature is a visual mark on a separate copy. It has no digital certification.','توقيعك علامة مرئية على نسخة منفصلة، من دون شهادة توقيع رقمية.'),
     phonespace:two('Some free tools have daily limits. Premium removes those limits. The Files section lets you review files without deleting them.','لبعض الأدوات المجانية حدود يومية تزيلها خطة Premium. قسم الملفات يتيح مراجعتها دون حذفها.')
    }[k];
    return `<p class="context-note">${note}</p>`;
  }
  function caution(k){return k==='latansa'?`<p class="context-note">${two('A reminder only, not a replacement for your doctor’s instructions.','للتذكير فقط، ولا يُغني عن تعليمات طبيبك.')}</p>`:''}

  function legalPage() {
    const t = T();
    const link=(what,who,key,kind)=>`<a href="${legalPath(key, kind)}" aria-label="${esc(who+' · '+what)}">${what}${I.next}</a>`;
    return `
    <section class="page inside directory" data-tone="plain" data-band data-at="legal" aria-labelledby="h1">
      <div class="wrap">
        ${mast(null,'legal',`<h1 class="ask ask--m" id="h1">${t.legTitle}</h1>
        <p class="page__s">${t.legLead}</p>`)}
        <ul class="rows rows--legal">${SA.legal.map(d => {
          const who = d.app ? nm(d.app) : d.name;
          return `<li class="row row--legal" data-tone="${d.app}" data-soft="pale">${d.app ? icon(d.app) : `<img class="app" src="${d.icon}" alt="" width="192" height="192" loading="lazy">`}<span><b>${who}</b><small>${pick(d.app ? SA.apps[d.app].kind : d.kind)}</small></span><span class="row__d">${d.docs.map(x => link(t[x], who, d.app, x)).join('')}</span></li>`;
        }).join('')}</ul>
      </div>
    </section>`;
  }

  const PAGES = { document:documentPage, missing:missingPage, home: homePage, app: appPage, updates: updatesPage, about: aboutPage, support: supportPage, legal: legalPage };

  /* ---------- header, menu, footer ---------- */
  const PAGE_LINKS = ['updates', 'about', 'support'];
  function paintFrame() {
    const t = T();
    head.innerHTML = `
      <div class="wrap top__in">
        <a class="brand" href="/" aria-label="${t.homeLabel}">${LOGO}<span>${t.brand}</span></a>
        <nav class="top__apps" aria-label="${t.apps}">${SA.order.map(k => `<a href="/${k}/" data-nav="${k}" data-keep="nav-${k}" title="${nm(k)}"><img src="${SA.apps[k].small}" alt="${nm(k)}" width="192" height="192"></a>`).join('')}</nav>
        <nav class="top__pages" aria-label="${two('Site', 'الموقع')}"><button class="apps-access" data-act="menu" aria-haspopup="dialog">${t.apps}</button>${PAGE_LINKS.map(p => `<a href="/${p}/" data-nav="${p}" data-keep="nav-${p}">${t[p]}</a>`).join('')}</nav>
        <div class="top__set">
          <button type="button" class="round" data-act="lang" data-keep="lang" lang="${t.other}" aria-label="${t.langLong}">${t.langShort}</button>
          <button type="button" class="round" data-act="theme" data-keep="theme" aria-label="${t.dark}" aria-pressed="${root.dataset.theme === 'dark'}">${I.theme}</button>
          <button type="button" class="round top__menu" data-act="menu" data-keep="menu" aria-haspopup="dialog" aria-label="${t.menu}">${I.menu}</button>
        </div>
      </div>`;
    menu.setAttribute('aria-label', t.menu);
    menu.innerHTML = `
      <div class="wrap">
        <div class="menu__h"><a class="brand" href="/" aria-label="${t.homeLabel}">${LOGO}<span>${t.brand}</span></a><button type="button" class="round" data-act="close" aria-label="${t.close}">${I.close}</button></div>
        <ul class="menu__q">${SA.order.map(k => `<li><a href="/${k}/"><img class="app" src="${SA.apps[k].small}" alt="" width="192" height="192"><span><b>${esc(pick(SA.apps[k].q))}${t.q}</b><small>${nm(k)}</small></span></a></li>`).join('')}</ul>
        <ul class="menu__p">${[...PAGE_LINKS, 'legal'].map(p => `<li><a href="/${p}/">${t[p]}</a></li>`).join('')}</ul>
      </div>`;
    foot.innerHTML = `
      <div class="wrap">
        <div class="foot__q"><h2 class="ask ask--m">${ask(t.footQ)}</h2><p class="foot__m"><span>${t.footA}</span> <a href="mailto:${SA.mail}" dir="ltr">${SA.mail}</a></p></div>
        <nav class="foot__n" aria-label="${two('Footer', 'روابط أسفل الصفحة')}">
          <ul>${SA.order.map(k => `<li><a href="/${k}/">${icon(k, 'foot__i')}${nm(k)}</a></li>`).join('')}</ul>
          <ul>${[...PAGE_LINKS, 'legal'].map(p => `<li><a href="/${p}/">${t[p]}</a></li>`).join('')}</ul>
        </nav>
        <p class="foot__c">${LOGO}<span>${t.copy}</span></p>
      </div>`;
  }

  /* ---------- live behaviour ---------- */
  let ready = false, sayTimer = 0, toneTimer = 0, turnTimer = 0;
  let bands = [];
  const cleanups = [];

  // One polite announcement once the visitor stops moving a control.
  function say(text) {
    clearTimeout(sayTimer);
    sayTimer = setTimeout(() => { live.textContent = text; }, 650);
  }

  function refresh(k) {
    const r = SA.answer(k);
    $$(`[data-answer="${k}"]`, main).forEach(n => { $('strong', n).textContent = r.a; $('span', n).textContent = r.s; });
    if (S.hero === k) heroReply(false);
    if (ready) say(`${r.a} ${r.s}`);
  }

  function heroReply(moving) {
    const el = $('.hero', main);
    if (!el) return;
    const k = S.hero, r = SA.answer(k), box = $('.reply', el), store = $('[data-store]', box);
    $('.reply__a', box).textContent = r.a;
    box.classList.toggle('long',r.a.length>23);
    $('.reply__s', box).textContent = r.s;
    $('.reply__w b', box).textContent = nm(k);
    $('.reply__w span', box).textContent = pick(SA.apps[k].kind);
    $('[data-see]', box).setAttribute('href', `#/answer/${k}`);
    store.setAttribute('href', SA.apps[k].store);
    store.setAttribute('aria-label', T().storeOn(nm(k)));
    if (moving && !calm()) box.animate([{ opacity: 0, transform: 'translateY(.6rem)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' });
  }

  function setHero(k) {
    const el = $('.hero', main);
    if (!el || S.hero === k) return;
    S.hero = k;
    el.dataset.tone = k;

    $$('[data-pick]', el).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.k === k)));
    SA.glyph.set($('.glyph', el), k);
    heroReply(true);scenery(k);
    tone();
  }

  function paintCycle() {
    const b = $('[data-act="cycle"]', main);
    if (!b) return;
    b.innerHTML = S.cycling ? I.pause : I.play;
    b.title=S.cycling?T().pause:T().play;
    b.setAttribute('aria-label', S.cycling ? T().pause : T().play);
  }
  const setCycle = on => { S.cycling = on; paintCycle(); };

  function heroLife(el) {
    scenery(S.hero);
    const select=(k,pause=true)=>{
      if(pause)setCycle(false)
      setHero(k)
      if(!pause)return
      const r=SA.answer(k)
      say(pick(SA.apps[k].q)+T().q+' '+r.a+' '+r.s)
    }
    const advance=step=>select(clockKeys[(clockKeys.indexOf(S.hero)+6+step)%6])
    el.addEventListener('click',e=>{
      const b=e.target.closest('button[data-k],button[data-step]')
      if(!b)return
      if(b.dataset.k)select(b.dataset.k)
      else advance(+b.dataset.step)
    })
    const ball=$('.lens',el)
    let down
    ball.addEventListener('pointerdown',e=>{
      if(!e.isPrimary || e.button!==0)return
      down={x:e.clientX,y:e.clientY,id:e.pointerId}
      ball.setPointerCapture(e.pointerId)
    })
    ball.addEventListener('pointerup',e=>{
      if(!down||e.pointerId!==down.id)return
      const dx=e.clientX-down.x,dy=e.clientY-down.y
      down=null
      if(Math.abs(dx)>32 && Math.abs(dx)>Math.abs(dy))advance((dx>0?1:-1)*(lang()==='ar'?1:-1))
    })
    ball.addEventListener('pointercancel',()=>{down=null})
    const timer=setInterval(()=>{
      if(S.cycling&&!doc.hidden&&!menu.open&&el.getBoundingClientRect().bottom>innerHeight*.45){
       const k=clockKeys[(clockKeys.indexOf(S.hero)+1)%6]
       select(k,false)
      }
    },5800)
    paintCycle()
    return ()=>clearInterval(timer)
  }

  function toggleQa(btn) {
    const box = btn.closest('.qa'), open = !box.hasAttribute('data-open');
    const set = (q, on) => { q.toggleAttribute('data-open', on); $('button', q).setAttribute('aria-expanded', String(on)); };
    const group = btn.closest('[data-group]');
    if (!group) { S.faq[btn.dataset.qa] = open; set(box, open); return; }
    // Beside the phone one answer is open at a time. On small screens each answer carries its own phone,
    // so closing the others would pull the page out from under the reader.
    const stage = $('[data-stage]', main);
    if (getComputedStyle(stage).display !== 'none') $$('.qa[data-open]', group).forEach(q => { if (q !== box) set(q, false); });
    set(box, open);
    S.open[group.dataset.group] = open ? +box.dataset.i : -1;
    if (open) $$('.more__s', stage).forEach(s => s.classList.toggle('is-on', s.dataset.s === box.dataset.shot));
  }

  // The header borrows the colours of whichever band is under it.
  function tone() {
    const y = head.offsetHeight / 2;
    let b = bands[0];
    bands.forEach(s => { if (s.getBoundingClientRect().top <= y) b = s; });
    if (!b) return;
    head.classList.toggle("cinema",b.matches(".horizon,.inside,.lead") && window.scrollY<15);
    const soft = b.getAttribute('data-soft');
    if (head.dataset.tone === b.dataset.tone && head.getAttribute('data-soft') === soft) return;
    head.dataset.tone = b.dataset.tone;
    if (soft === null) head.removeAttribute('data-soft'); else head.setAttribute('data-soft', soft);
    chrome(b);
  }
  function chrome(b) {
    clearTimeout(toneTimer);
    toneTimer = setTimeout(() => { $('meta[name="theme-color"]').setAttribute('content', getComputedStyle(b).backgroundColor); }, 950);
  }

  function toBand(id, now) {
    const s = $(`[data-at="${id}"]`, main);
    if (!s) return;
    // A band runs up behind the header, which then takes its colours. Anything else stops just below it.
    const clear = s.hasAttribute('data-band') ? 0 : head.offsetHeight + 16;
    window.scrollTo({ top: Math.round(s.getBoundingClientRect().top + window.scrollY - clear), behavior: now ? 'auto' : smooth() });
    const h = $('h2', s);
    if (h && !now) h.focus({ preventScroll: true });
  }

  /* ---------- routing ---------- */
  const legalPath = (key, kind) => '/' + key + '/' + kind + (key === 'phonespace' ? '.html' : '/');
  function filterUrl(key) {
    const url = new URL(location.href);
    if (key) url.searchParams.set('app', key);
    else url.searchParams.delete('app');
    url.searchParams.delete('version');
    history.replaceState(null, '', url);
  }
  function parse() {
    let [a, b] = path.split('/');
    const app = new URLSearchParams(location.search).get('app');
    if (a === 'support' || a === 'updates') b = SA.order.includes(app) ? app : null;
    if (SA.order.includes(a) && b && SA.documents[a+'/'+b]) return {page:'document', app:a, kind:b};
    if (!a) {
      const key = location.hash.split('/')[2];
      return {page:'home', at: SA.order.includes(key) ? key : null};
    }
    if (a === '404') return {page:'missing'};
    if (a && SA.apps[a]) return { page: 'app', app: a };
    if (a === 'updates') return { page: 'updates', app: SA.apps[b] ? b : null };
    if (a === 'support') return { page: 'support', app: b||null };
    if (a === 'about' || a === 'legal') return { page: a };
    return { page: 'home' };
  }

  function paint() {
    ready = false;
    cleanups.splice(0).forEach(f => f());
    main.innerHTML = PAGES[cur.page](cur);
    $$('[data-tool]', main).forEach(el => { const k = el.dataset.tool; SA.tools[k](el, () => refresh(k)); });
    if(cur.page==='support')helpInit();
    if(cur.page==='document'){
      const subjects=$$('[data-subject]',main);
      const titles=$$('.document h2',main);
      const contents=$('.toc',main);
      const wide=matchMedia('(min-width:850px)');
      const resize=()=>{contents.open=wide.matches};
      wide.addEventListener('change',resize);
      let frame;
      const update=()=>{
        frame=0;
        const line=head.offsetHeight+55;
        let current=-1;
        titles.forEach((t,i)=>{if(t.getBoundingClientRect().top<=line)current=i});
        if(titles.length && window.innerHeight+scrollY>=document.documentElement.scrollHeight-2)current=titles.length-1;
        subjects.forEach((s,i)=>{
          if(i===current)s.setAttribute('aria-current','location');
          else s.removeAttribute('aria-current');
        });
      };
      const track=()=>{if(!frame)frame=requestAnimationFrame(update)};
      addEventListener('scroll',track,{passive:true});track();
      cleanups.push(()=>{removeEventListener('scroll',track);wide.removeEventListener('change',resize);cancelAnimationFrame(frame)});
      $$('[data-subject]',main).forEach(button=>button.onclick=()=>{
        const title=$('[data-at="subject-'+button.dataset.subject+'"]',main);
        if(matchMedia('(max-width:849px)').matches)button.closest('details').open=false;
        title.focus({preventScroll:true}); title.scrollIntoView({behavior:smooth()});
      });
      resize();
    }
    const h = $('.hero', main), pad = $('[data-sign]', main);
    if (h) cleanups.push(heroLife(h));
    if (pad) cleanups.push(SA.signPad(pad));
    fillReleases();
    const t = T();
    const name = cur.page==='document'?nm(cur.app)+' · '+t[cur.kind]:cur.page==='missing'?'404':cur.page === 'home' ? t.h1.replace(/\.$/, '') : cur.page === 'app' ? `${nm(cur.app)}: ${pick(SA.apps[cur.app].kind)}` : t[cur.page];
    doc.title = `${name} · ${t.brand}`;
    const here = cur.page === 'app' ? cur.app : cur.page;
    $$('[data-nav]', head).forEach(a => { if (a.dataset.nav === here) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $$('a',menu).forEach(a=>{
      const href=a.getAttribute('href');
      const on=href===(cur.page==='home'?'/':'/'+(cur.page==='app'?cur.app:cur.page==='document'?'legal':cur.page)+'/');
      if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
    });
    const appsButton=$('.apps-access',head);
    appsButton.textContent=T().apps;
    appsButton.setAttribute('aria-label',cur.page==='app'?T().apps+' · '+nm(cur.app):T().apps);
    bands = $$('[data-band]');
    tone();
    ready = true;
  }

  let cur = parse(), last = location.hash, clicked = false;
  const spots = {};

  function route() {
    spots[last] = window.scrollY;
    const was = cur, returning = !clicked;
    clicked = false;
    last = location.hash;
    cur = parse();
    helpQuery="";
    if (menu.open) menu.close();
    if (was.page === 'home' && cur.page === 'home') {
      if (cur.at) toBand(cur.at);
      else window.scrollTo({ top: returning ? spots[last] || 0 : 0, behavior: smooth() });
      return;
    }
    paint();
    main.focus({ preventScroll: true });
    if (returning && spots[last] !== undefined) window.scrollTo({ top: spots[last], behavior: 'auto' });
    else if (cur.at) toBand(cur.at, true);
    else window.scrollTo({ top: 0, behavior: 'auto' });
    tone();
  }

  /* ---------- language and theme ---------- */
  // ?lang= and ?theme= open a view directly. Once the visitor changes either one, the view is kept and the address tidied.
  function dropQuery() {
    if (!location.search) return;
    const q = new URLSearchParams(location.search);
    if (q.has('lang')) keep('saudapps-lang', lang());
    if (q.has('theme')) keep('saudapps-theme', root.dataset.theme);
    q.delete('lang'); q.delete('theme');
    const rest = q.toString();
    history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
  }

  // Repaints in the new language without losing the reader's place.
  function hold(repaint) {
    const y = head.offsetHeight + 32;
    // Retain the relative position within the entire section, even for a multiline heading.
    function anchors(){
      return $$('[data-at]',main).filter(el=>el.getClientRects().length && el.getBoundingClientRect().height>0);
    }
    function sectionHeight(el,items){
      const box=el.getBoundingClientRect();
      if(!el.matches('.document h2'))return box.height;
      const next=items[items.indexOf(el)+1];
      return Math.max(box.height,(next||el.closest('.document')).getBoundingClientRect()[next?'top':'bottom']-box.top);
    }
    const items=anchors();
    let here = null;
    items.forEach(s => { if (s.getBoundingClientRect().top <= y) here = s; });
    const box = here && here.getBoundingClientRect();
    const id = here && here.dataset.at, part = box ? Math.min(1,(y - box.top) / sectionHeight(here,items)) : 0;
    const atTop = window.scrollY < 4;
    repaint();
    const again = id && $(`[data-at="${id}"]`, main);
    if (atTop || !again || !again.getClientRects().length) { window.scrollTo({ top: atTop ? 0 : window.scrollY, behavior: 'auto' }); return; }
    const b = again.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + b.top + part * sectionHeight(again,anchors()) - y, behavior: 'auto' });
  }

  function setLang(l) {
    const had = doc.activeElement && doc.activeElement.dataset ? doc.activeElement.dataset.keep : '';
    dropQuery();
    keep('saudapps-lang', l);
    hold(() => {
      root.lang = l;
      root.dir = l === 'ar' ? 'rtl' : 'ltr';
      paintFrame();
      paint();
      doc.dispatchEvent(new Event('saudapps:langchange'));
    });
    if (had) { const el = $(`[data-keep="${had}"]`); if (el) el.focus({ preventScroll: true }); }
    root.classList.add('is-turning');
    clearTimeout(turnTimer);
    turnTimer = setTimeout(() => root.classList.remove('is-turning'), 1000);
    tone();
  }

  function setTheme(mode) {
    dropQuery();
    keep('saudapps-theme', mode);
    root.dataset.theme = mode;scenery(S.hero);
    $$('[data-vista]',main).forEach(n=>n.innerHTML=appScene(n.dataset.vista));
    $('[data-act="theme"]', head).setAttribute('aria-pressed', String(mode === 'dark'));
    $$('img[data-light]', main).forEach(i => { const to = mode === 'dark' ? i.dataset.dark : i.dataset.light; if (i.getAttribute('src') !== to) i.setAttribute('src', to); });
    const b = bands.find(s => s.dataset.tone === head.dataset.tone && s.getAttribute('data-soft') === head.getAttribute('data-soft')) || bands[0];
    if (b) chrome(b);
  }

  /* ---------- events ---------- */
  const ACTS = {
    share: () => window.saudShare({
      path: '/' + cur.app + '/?lang=' + lang(), title: doc.title,
      image: new URL(doc.querySelector('meta[property="og:image"]').content).pathname
    }),
    lang: () => setLang(lang() === 'ar' ? 'en' : 'ar'),
    theme: () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'),
    menu: () => menu.showModal(),
    close: () => menu.close(),
    cycle: () => setCycle(!S.cycling),
    retry: () => { loadReleases(); fillReleases(); }
  };

  doc.addEventListener('click', e => {
    if (e.target.closest('.skip')) { e.preventDefault(); main.focus({ preventScroll: true }); window.scrollTo({ top: 0, behavior: 'auto' }); return; }
    const release = e.target.closest('[data-release]');
    if (release) {
      const {release: app, version} = release.dataset;
      window.saudShare({title: nm(app) + ' · ' + version, image: '/assets/glass/share/updates.jpg',
        path: '/updates/?' + new URLSearchParams({app, version, lang:lang()})});
      return;
    }
    const act = e.target.closest('[data-act]');
    if (act) { ACTS[act.dataset.act](); return; }
    const q = e.target.closest('[data-qa]');
    if (q) { toggleQa(q); return; }
    if (e.target === menu) { menu.close(); return; }

    const anchor = e.target.closest('a[href^="/"]');
    if (anchor && anchor.origin === location.origin && location.search && !anchor.dataset.go) {
      const url = new URL(anchor.href);
      const params = new URLSearchParams(location.search);
      if (params.has('lang')) url.searchParams.set('lang', lang());
      if (params.has('theme')) url.searchParams.set('theme', root.dataset.theme);
      anchor.href = url.href;
    }
    const link = e.target.closest('a[data-go],a[data-see]');
    if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.dataset.go) { e.preventDefault(); toBand(link.dataset.go); return; }
    const to = link.getAttribute('href');
    if (to === (location.hash || '#/')) {          // already here: no hashchange will fire
      e.preventDefault();
      if (menu.open) menu.close();
      if (cur.at) toBand(cur.at); else window.scrollTo({ top: 0, behavior: smooth() });
      return;
    }
    clicked = true;
  });

  main.addEventListener('change', e => {
    if (e.target.name !== 'f-app') return;
    S.filter = e.target.value || null;
    cur = { page: 'updates', app: S.filter };
    filterUrl(S.filter);
    last = location.hash;
    refreshInterior(S.filter,'updates');
    fillLog($('[data-log]', main));
  });

  let queued = false;
  const onMove = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; tone(); }); };
  window.addEventListener('scroll', onMove, { passive: true });
  window.addEventListener('resize', onMove);
  window.addEventListener('hashchange', route);

  // Follow the system theme until the visitor picks one.
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
    let chosen = null;
    try { chosen = localStorage.getItem('saudapps-theme'); } catch (err) { /* storage may be off */ }
    if (chosen || new URLSearchParams(location.search).get('theme')) return;
    setTheme(e.matches ? 'dark' : 'light');
    try { localStorage.removeItem('saudapps-theme'); } catch (err) { /* storage may be off */ }
  });


  paintFrame();
  paint();
  tone();
  if (cur.at) requestAnimationFrame(() => {
    toBand(cur.at, true);
    const put = window.scrollY;
    // The Arabic font can arrive after the first paint and change the heights above. Settle again unless the reader has moved.
    if (doc.fonts) doc.fonts.ready.then(() => { if (cur.at && Math.abs(window.scrollY - put) < 2) toBand(cur.at, true); });
  });
  chrome(bands[0]);
  if (main.querySelector('[data-log], [data-news], [data-new]')) loadReleases();
};
