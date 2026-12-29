/* The six instruments. Each one answers its app's question from sample data the visitor can change.
   State lives in SA.state, so it survives a language switch and is shared between the home page
   and the app's own page. */
(() => {
  'use strict';
  const SA = window.SA;

  /* ---------- helpers ---------- */
  const lang = () => (document.documentElement.lang === 'ar' ? 'ar' : 'en');
  const pick = o => (o[lang()] !== undefined ? o[lang()] : o.en);
  const two = (en, ar) => (lang() === 'ar' ? ar : en);
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const NB = '\u00a0';
  const nf = new Intl.NumberFormat('en-US');
  // The isolates keep a minus sign on the correct side of its number inside Arabic text.
  const num = n => (n < 0 ? `\u2066\u2212${nf.format(-n)}\u2069` : nf.format(n));
  const aed = n => two(`AED${NB}${num(n)}`, `${num(n)}${NB}د.إ`);
  const gb = n => `\u2066${n}${NB}GB\u2069`;

  const today = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 12); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, 12);
  const firstOf = n => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth() + n, 1, 12); };
  const fmt = (d, o) => new Intl.DateTimeFormat(two('en-GB', 'ar-AE-u-ca-gregory-nu-latn'), o).format(d);
  const longDay = d => fmt(d, { weekday: 'long', day: 'numeric', month: 'long' });

  const days = n => two(
    n === 1 ? '1 day' : `${n} days`,
    n === 1 ? 'يوم واحد' : n === 2 ? 'يومين' : n <= 10 ? `${n} أيام` : `${n} يوماً`
  );
  const payments = n => two(
    n === 1 ? '1 payment' : `${n} payments`,
    n === 1 ? 'دفعة واحدة' : n === 2 ? 'دفعتين' : n <= 10 ? `${n} دفعات` : `${n} دفعة`
  );
  const files = n => two(
    n === 1 ? '1 file' : `${n} files`,
    n === 1 ? 'ملف واحد' : n === 2 ? 'ملفان' : n <= 10 ? `${n} ملفات` : `${n} ملفاً`
  );

  const CHECK = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12.8l4.6 4.6L19 7.4"/></svg>';

  const range = (id, label, min, max, step, value) => `
    <div class="range">
      <div class="range__l"><label for="${id}">${label}</label><output for="${id}"></output></div>
      <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">
    </div>`;
  const fillRange = r => r.style.setProperty('--p', `${((r.value - r.min) / (r.max - r.min)) * 100}%`);

  /* ---------- state ---------- */
  const plan = () => ({
    slots: Array.from({ length: 12 }, (_, i) => ({ m: i - 4, paid: i < 5, def: false })),
    past: []
  });

  const S = SA.state = {
    hero: 'sshift', cycling: true, open: {}, faq: {}, filter: null,
    sshift: { p: 0, d: 10 },
    dabta: { pay: 15000, on: { rent: true, bills: true, family: true, inst: true, spend: true, save: true } },
    dufaat: plan(),
    latansa: 0,
    filed: { q: '', i: 0 },
    sign: { ink: 1, strokes: [], saved: null },
    phonespace: { pick: [], freed: [] }
  };

  const answers = {};
  const tools = {};

  /* ---------- SShift: when's my next day off ---------- */
  const ROTATIONS = [[14, 14], [7, 7], [4, 4], [5, 2]];

  function rotation() {
    const [on, off] = ROTATIONS[S.sshift.p];
    const len = on + off;
    const d = Math.min(S.sshift.d, len);
    const working = d <= on;
    return { on, off, len, d, working, next: working ? on - d + 1 : 0, left: working ? 0 : len - d };
  }

  answers.sshift = () => {
    const r = rotation();
    if (r.working) {
      const a = `${longDay(addDays(today(), r.next))}.`;
      return {
        a,
        s: r.next === 1
          ? two(`Tomorrow, then ${days(r.off)} off.`, `بكرة، ثم ${days(r.off)} راحة.`)
          : two(`In ${days(r.next)}, then ${days(r.off)} off.`, `بعد ${days(r.next)}، ثم ${days(r.off)} راحة.`)
      };
    }
    if (r.left === 0) return { a: two('Today.', 'اليوم.'), s: two('It’s the last one. Work starts tomorrow.', 'هذا آخر يوم راحة، والدوام بكرة.') };
    const back = longDay(addDays(today(), r.left + 1));
    return {
      a: two('Today.', 'اليوم.'),
      s: two(`${r.left} more after this one. Back to work on ${back}.`, `وباقي بعده ${days(r.left)}. الدوام يوم ${back}.`)
    };
  };

  tools.sshift = (el, done) => {
    const t0 = today();
    const wd = (t0.getDay() + 6) % 7;                 // Monday is 0
    const start = addDays(t0, -wd);
    const heads = two(['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'], ['اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت', 'أحد']);
    const cells = Array.from({ length: 35 }, (_, i) => {
      const d = addDays(start, i);
      return `<span class="day" style="--n:${i}"${i < wd ? ' data-past' : ''}${i === wd ? ' data-now' : ''}><b>${d.getDate()}</b><small></small></span>`;
    }).join('');
    const dayMonth = { day: 'numeric', month: 'long' };

    el.innerHTML = `
      <p class="cal__t">${fmt(start, dayMonth)} – ${fmt(addDays(start, 34), dayMonth)}</p>
      <div class="cal" role="img">${heads.map(h => `<span class="cal__h">${h}</span>`).join('')}${cells}</div>
      <div class="ctl">
        <fieldset class="chips"><legend>${two('Your rotation', 'نظام الدوام')}</legend>
          ${ROTATIONS.map(([on, off], i) => `<label class="chip"><input type="radio" name="t-rot" value="${i}"${i === S.sshift.p ? ' checked' : ''}><span>${two(`${on} on, ${off} off`, `${on} دوام، ${off} راحة`)}</span></label>`).join('')}
        </fieldset>
        ${range('t-day', two('Today is', 'اليوم هو'), 1, 28, 1, S.sshift.d)}
      </div>
      <p class="note">${two('A sample rotation. The dates are real, starting from today.', 'نظام للتجربة. والتواريخ حقيقية، تبدأ من اليوم.')}</p>`;

    const cal = $('.cal', el), slider = $('#t-day', el), out = $('output', el);
    const paint = () => {
      const r = rotation();
      $$('.day', el).forEach((c, i) => {
        const k = i - wd;
        const pos = (((r.d - 1 + k) % r.len) + r.len) % r.len;
        const w = pos < r.on;
        c.dataset.s = w ? 'w' : 'r';
        c.toggleAttribute('data-next', k === r.next);
        $('small', c).textContent = w ? two('W', 'د') : two('R', 'ر');
      });
      slider.max = r.len;
      slider.value = r.d;
      fillRange(slider);
      out.textContent = two(`day ${r.d} of ${r.len}`, `اليوم ${r.d} من ${r.len}`);
      cal.setAttribute('aria-label', two(
        `Five weeks from ${longDay(start)}. ${r.on} work days, then ${r.off} rest days. The next day off is ${r.next === 0 ? 'today' : longDay(addDays(t0, r.next))}.`,
        `خمسة أسابيع من ${longDay(start)}. ${days(r.on)} دوام ثم ${days(r.off)} راحة. الإجازة الجاية ${r.next === 0 ? 'اليوم' : longDay(addDays(t0, r.next))}.`
      ));
      done();
    };
    slider.addEventListener('input', () => { S.sshift.d = +slider.value; paint(); });
    $$('input[name="t-rot"]', el).forEach(i => i.addEventListener('change', () => {
      S.sshift.p = +i.value;
      S.sshift.d = Math.min(S.sshift.d, rotation().len);
      paint();
    }));
    paint();
  };

  /* ---------- Dabta: how much is left after the bills ---------- */
  const ITEMS = [
    { k: 'rent', v: 4500, g: 'res', en: 'Rent', ar: 'إيجار السكن' },
    { k: 'bills', v: 1202, g: 'res', en: 'Bills', ar: 'الفواتير' },
    { k: 'family', v: 1500, g: 'res', en: 'Family support', ar: 'دعم الأهل' },
    { k: 'inst', v: 1500, g: 'res', en: 'Instalments', ar: 'الأقساط' },
    { k: 'spend', v: 2000, g: 'spd', en: 'Spending', ar: 'مصاريف' },
    { k: 'save', v: 1000, g: 'sav', en: 'Saving', ar: 'ادخار' }
  ];
  const PARTS = [
    { k: 'res', en: 'Reserved', ar: 'محجوز' },
    { k: 'spd', en: 'Spending', ar: 'مصاريف' },
    { k: 'sav', en: 'Saving', ar: 'ادخار' },
    { k: 'left', en: 'Remaining', ar: 'باقي' }
  ];
  const BARS = 50, TO_PAYDAY = 12;

  function month() {
    const sum = { res: 0, spd: 0, sav: 0 };
    ITEMS.forEach(i => { if (S.dabta.on[i.k]) sum[i.g] += i.v; });
    const out = sum.res + sum.spd + sum.sav;
    const left = S.dabta.pay - out;
    const base = Math.max(S.dabta.pay, out);
    const raw = [sum.res, sum.spd, sum.sav, Math.max(left, 0)].map(v => (v / base) * BARS);
    const bars = raw.map(Math.floor);
    let spare = BARS - bars.reduce((a, b) => a + b, 0);
    raw.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (spare > 0) { bars[i] += 1; spare -= 1; } });
    return { sum: { ...sum, left }, left, bars, perDay: Math.floor(Math.max(left, 0) / TO_PAYDAY) };
  }

  answers.dabta = () => {
    const m = month();
    if (m.left > 0) {
      return {
        a: two(`${aed(m.left)}.`, aed(m.left)),
        s: two(`You can spend ${aed(m.perDay)} a day for the ${TO_PAYDAY} days to payday.`, `تقدر تصرف ${aed(m.perDay)} في اليوم، وباقي ${days(TO_PAYDAY)} على الراتب.`)
      };
    }
    if (m.left === 0) return { a: two('Nothing.', 'ولا شي.'), s: two('Every dirham already has a place.', 'كل درهم له مكانه.') };
    return { a: two(`Nothing. You’re ${aed(-m.left)} short.`, `ولا شي، وناقصك ${aed(-m.left)}`), s: two('Untick something, or raise the income.', 'شيل بنداً أو ارفع الدخل.') };
  };

  tools.dabta = (el, done) => {
    el.innerHTML = `
      <div class="bars" role="img">${Array.from({ length: BARS }, (_, i) => `<i style="--n:${i}"></i>`).join('')}</div>
      <ul class="key">${PARTS.map(p => `<li data-k="${p.k}"><i></i><span>${pick(p)}</span><b></b></li>`).join('')}</ul>
      <div class="ctl ctl--two">
        ${range('t-pay', two('Monthly income', 'الدخل الشهري'), 8000, 30000, 500, S.dabta.pay)}
        <fieldset class="ticks"><legend>${two('Each month', 'كل شهر')}</legend>
          ${ITEMS.map(i => `<label class="tick" data-g="${i.g}"><input type="checkbox" value="${i.k}"${S.dabta.on[i.k] ? ' checked' : ''}><i>${CHECK}</i><span>${pick(i)}</span><b>${num(i.v)}</b></label>`).join('')}
        </fieldset>
      </div>
      <p class="note">${two('A sample month in dirhams. Change any of it.', 'شهر للتجربة بالدرهم. غيّر أي شيء فيه.')}</p>`;

    const box = $('.bars', el), bars = $$('.bars i', el), slider = $('#t-pay', el), out = $('output', el);
    const paint = () => {
      const m = month();
      const kinds = m.bars.flatMap((n, i) => Array(n).fill(PARTS[i].k));
      bars.forEach((b, i) => { b.dataset.k = kinds[i] || 'res'; });
      $$('.key li', el).forEach(li => { $('b', li).textContent = num(m.sum[li.dataset.k]); });
      fillRange(slider);
      out.textContent = aed(S.dabta.pay);
      box.setAttribute('aria-label', PARTS.map(p => `${pick(p)}: ${aed(m.sum[p.k])}`).join(two(', ', '، ')));
      done();
    };
    slider.addEventListener('input', () => { S.dabta.pay = +slider.value; paint(); });
    $$('.tick input', el).forEach(i => i.addEventListener('change', () => { S.dabta.on[i.value] = i.checked; paint(); }));
    paint();
  };

  /* ---------- Dufaat: how much do I still owe ---------- */
  const EACH = 1500, MAX_DEFER = 3;
  const nextUnpaid = () => S.dufaat.slots.findIndex(s => !s.paid);
  const fullDate = m => fmt(firstOf(m), { day: 'numeric', month: 'long', year: 'numeric' });

  answers.dufaat = () => {
    const open = S.dufaat.slots.filter(s => !s.paid);
    if (!open.length) return { a: two('Nothing.', 'ولا شي.'), s: two('All 12 payments are settled.', 'الدفعات الـ12 كلها مسدّدة.') };
    const last = fullDate(open[open.length - 1].m);
    return {
      a: two(`${aed(open.length * EACH)}.`, aed(open.length * EACH)),
      s: open.length === 1
        ? two(`One payment left, on ${last}.`, `باقي دفعة واحدة، في ${last}.`)
        : two(`${payments(open.length)} left. The last one is on ${last}.`, `باقي ${payments(open.length)}، وآخرها في ${last}.`)
    };
  };

  tools.dufaat = (el, done) => {
    el.innerHTML = `
      <div class="plan">
        <p class="plan__h"><b>${two('Home furnishing', 'أثاث البيت')}</b><span>12 × ${aed(EACH)}</span></p>
        <ol class="coins">${S.dufaat.slots.map((_, i) => `<li style="--n:${i}"><button type="button" class="coin" data-i="${i}"><span class="coin__f"><b>${i + 1}</b>${CHECK}</span><span class="coin__d"></span><span class="coin__s"></span></button></li>`).join('')}</ol>
        <div class="acts">
          <button type="button" class="btn btn--line" data-do="defer">${two('Defer the next one', 'أجّل الدفعة التالية')}</button>
          <button type="button" class="btn btn--bare" data-do="undo">${two('Undo', 'تراجع')}</button>
        </div>
        <p class="hint" role="status"></p>
      </div>
      <p class="note">${two('A sample plan. Tick a payment once it’s paid.', 'خطة للتجربة. أشّر على الدفعة إذا سدّدتها.')}</p>`;

    const hint = $('.hint', el);
    const save = () => S.dufaat.past.push(JSON.stringify(S.dufaat.slots));
    const paint = msg => {
      const { slots, past } = S.dufaat;
      const nx = nextUnpaid();
      const lp = nx < 0 ? slots.length - 1 : nx - 1;
      $$('.coin', el).forEach((b, i) => {
        const s = slots[i];
        b.dataset.s = s.paid ? 'paid' : i === nx ? 'next' : 'open';
        b.toggleAttribute('data-def', s.def);
        b.toggleAttribute('data-live', i === nx || i === lp);
        b.setAttribute('aria-pressed', String(s.paid));
        const state = s.paid ? two('paid', 'مسدّدة') : i === nx ? two('next due', 'التالية') : two('pending', 'معلّقة');
        b.setAttribute('aria-label', `${two('Payment', 'الدفعة')} ${i + 1}${two(', ', '، ')}${fullDate(s.m)}${two(', ', '، ')}${aed(EACH)}${two(', ', '، ')}${state}${s.def ? two(', deferred', '، مؤجَّلة') : ''}`);
        $('.coin__d', b).textContent = fmt(firstOf(s.m), { month: 'short' });
        $('.coin__s', b).textContent = s.def ? two('Deferred', 'مؤجَّل') : i === nx ? two('Next', 'التالي') : '';
      });
      $('[data-do="defer"]', el).disabled = nx < 0 || slots.filter(s => s.def).length >= MAX_DEFER;
      $('[data-do="undo"]', el).disabled = !past.length;
      hint.textContent = msg || '';
      done();
    };

    $$('.coin', el).forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i, nx = nextUnpaid(), { slots } = S.dufaat;
      const lp = nx < 0 ? slots.length - 1 : nx - 1;
      if (i === nx) { save(); slots[i].paid = true; paint(); return; }
      if (i === lp) { save(); slots[i].paid = false; paint(); return; }
      paint(slots[i].paid
        ? two('Only the latest paid one can be un-ticked.', 'يمكن التراجع عن آخر دفعة مسدّدة فقط.')
        : two('Payments are settled in order. The next one is marked.', 'تُسدَّد الدفعات بالترتيب، والتالية عليها علامة.'));
      if (!calm()) b.animate([{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 240 });
    }));

    $('[data-do="defer"]', el).addEventListener('click', () => {
      const { slots } = S.dufaat, i = nextUnpaid();
      if (i < 0) return;
      save();
      const [s] = slots.splice(i, 1);
      const end = Math.max(s.m, ...slots.map(x => x.m)) + 1;
      slots.push({ m: end, paid: false, def: true });
      paint(two(`Moved to ${fullDate(end)}. The total stays the same.`, `انتقلت إلى ${fullDate(end)}. والإجمالي كما هو.`));
      const undo = $('[data-do="undo"]', el);
      if ($('[data-do="defer"]', el).disabled) undo.focus({ preventScroll: true });
    });

    $('[data-do="undo"]', el).addEventListener('click', () => {
      const last = S.dufaat.past.pop();
      if (last) S.dufaat.slots = JSON.parse(last);
      paint();
      if (!S.dufaat.past.length) { const d = $('[data-do="defer"]', el); if (!d.disabled) d.focus({ preventScroll: true }); }
    });
    paint();
  };

  /* ---------- La Tansa: did Dad take his medicine ---------- */
  const WHO = { dad: { en: 'Dad', ar: 'الوالد', c: '#2a8f86' }, mariam: { en: 'Mariam', ar: 'مريم', c: '#c2557a' } };
  const DOSES = [
    { w: 'dad', at: '14:00', took: '14:01', med: 'Amoxicillin', str: '500 mg', c: '#1f8a78', en: 'Throat medicine', ar: 'دواء الحلق', q: { en: 'One capsule', ar: 'كبسولة واحدة' } },
    { w: 'mariam', at: '14:00', took: '14:03', med: 'Ferrous sulfate', str: '200 mg', c: '#b4483c', en: 'Iron', ar: 'حديد', q: { en: 'One tablet', ar: 'حبة واحدة' } },
    { w: 'dad', at: '20:00', took: '20:02', med: 'Atorvastatin', str: '20 mg', c: '#3d66b5', en: 'Cholesterol medicine', ar: 'دواء الكوليسترول', q: { en: 'One tablet', ar: 'حبة واحدة' } }
  ];
  const clock = t => {
    const [h, m] = t.split(':').map(Number);
    return `${h % 12 || 12}:${String(m).padStart(2, '0')}${NB}${h < 12 ? two('AM', 'ص') : two('PM', 'م')}`;
  };

  answers.latansa = () => {
    const n = S.latansa;
    if (n === 0) return { a: two('Not yet.', 'للحين لا.'), s: two(`His throat medicine is due at ${clock('14:00')}.`, `دواء الحلق موعده ${clock('14:00')}.`) };
    if (n < 3) return { a: two(`Yes, at ${clock('14:01')}.`, `نعم، الساعة ${clock('14:01')}.`), s: two(`His next one is at ${clock('20:00')}.`, `والجاي الساعة ${clock('20:00')}.`) };
    return { a: two('Yes, both of them.', 'نعم، كلها.'), s: two(`The last one was at ${clock('20:02')}.`, `وآخرها كان الساعة ${clock('20:02')}.`) };
  };

  tools.latansa = (el, done) => {
    el.innerHTML = `
      <div class="med">
        <div class="ticket">
          <p class="ticket__w"><i></i><b></b><span></span></p>
          <div class="pack" aria-hidden="true" dir="ltr" lang="en"><b></b><span></span></div>
          <div class="ticket__b"><p class="ticket__n"></p><p class="ticket__m" lang="en" dir="ltr"></p><p class="ticket__q"></p></div>
          <div class="ticket__cut" aria-hidden="true"></div>
          <button type="button" class="take">${CHECK}<span></span></button>
        </div>
        <ol class="log">${DOSES.map(d => `<li><i>${CHECK}</i><span><b>${pick(WHO[d.w])}</b> ${pick(d)}</span><time></time></li>`).join('')}</ol>
      </div>
      <p class="note">${two('Sample for two people. Doses are marked on this iPhone. You can’t check another phone remotely.', 'مثال لشخصين. تسجّل الجرعات على نفس الآيفون، وما تقدر تتابعها من هاتف ثانٍ.')}</p>`;

    const ticket = $('.ticket', el), btn = $('.take', el);
    const fill = () => {
      const d = DOSES[S.latansa];
      ticket.toggleAttribute('data-done', !d);
      ticket.style.setProperty('--who', d ? WHO[d.w].c : 'transparent');
      ticket.style.setProperty('--pack', d ? d.c : 'transparent');
      $('.ticket__w b', el).textContent = d ? pick(WHO[d.w]) : '';
      $('.ticket__w span', el).textContent = d ? clock(d.at) : '';
      $('.pack b', el).textContent = d ? d.med : '';
      $('.pack span', el).textContent = d ? d.str : '';
      $('.ticket__n', el).textContent = d ? pick(d) : two('That’s everything for today.', 'خلصت أدوية اليوم.');
      $('.ticket__m', el).textContent = d ? `${d.med} ${d.str}` : '';
      $('.ticket__q', el).textContent = d ? pick(d.q) : '';
      $('.take span', el).textContent = d ? two('Taken', 'تم أخذ الدواء') : two('Start the day again', 'ابدأ اليوم من جديد');
    };
    const list = () => {
      $$('.log li', el).forEach((li, i) => {
        const took = i < S.latansa, d = DOSES[i], time = $('time', li);
        li.dataset.s = took ? 'took' : i === S.latansa ? 'now' : 'due';
        time.dateTime = took ? d.took : d.at;
        time.textContent = took ? two(`Taken ${clock(d.took)}`, `أُخذ ${clock(d.took)}`) : clock(d.at);
      });
      done();
    };
    let moving = false;
    btn.addEventListener('click', () => {
      if (moving) return;
      S.latansa = S.latansa < DOSES.length ? S.latansa + 1 : 0;
      list();
      if (calm()) { fill(); return; }
      moving = true;
      ticket.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-1.25rem) rotate(-2.5deg)', opacity: 0 }], { duration: 220, easing: 'ease-in' }).onfinish = () => {
        fill();
        moving = false;
        ticket.animate([{ transform: 'translateY(1.5rem)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' });
      };
    });
    fill();
    list();
  };

  /* ---------- Filed: where did I save that PDF ---------- */
  const FOLDERS = [
    { k: 'contracts', c: '#6aa5f8', en: 'Contracts', ar: 'العقود', f: [['Design agreement', 'اتفاقية التصميم'], ['Studio contract', 'عقد الاستوديو'], ['Services agreement', 'اتفاقية الخدمات'], ['Rental agreement', 'عقد الإيجار'], ['Image license', 'ترخيص الصور']] },
    { k: 'invoices', c: '#4ccb68', en: 'Invoices', ar: 'الفواتير', f: [['December invoice', 'فاتورة ديسمبر'], ['November invoice', 'فاتورة نوفمبر'], ['October invoice', 'فاتورة أكتوبر'], ['Internet bill', 'فاتورة الإنترنت'], ['Electricity bill', 'فاتورة الكهرباء'], ['Phone bill', 'فاتورة الهاتف'], ['Workshop bill', 'فاتورة الورشة'], ['School fees', 'رسوم المدرسة']] },
    { k: 'projects', c: '#f59d42', en: 'Projects', ar: 'المشاريع', f: [['Brand guidelines', 'دليل الهوية'], ['Website brief', 'موجز الموقع'], ['Majlis floor plan', 'مخطط المجلس']] },
    { k: 'travel', c: '#a08aff', en: 'Travel', ar: 'السفر', f: [['Passport copy', 'نسخة الجواز'], ['Visa', 'التأشيرة'], ['Hotel booking', 'حجز الفندق'], ['Travel insurance', 'تأمين السفر']] },
    { k: 'receipts', c: '#38c9c0', en: 'Receipts', ar: 'الإيصالات', f: [['Laptop receipt', 'إيصال اللابتوب'], ['Fridge warranty', 'ضمان الثلاجة'], ['Car service', 'صيانة السيارة'], ['Rent receipt', 'إيصال الإيجار'], ['Clinic receipt', 'إيصال العيادة'], ['Furniture receipt', 'إيصال الأثاث'], ['Tyre warranty', 'ضمان الإطارات']] },
    { k: 'certificates', c: '#ff7a78', en: 'Certificates', ar: 'الشهادات', f: [['Degree certificate', 'شهادة التخرج'], ['Training certificate', 'شهادة التدريب']] }
  ];
  const TRY = [{ en: 'rent', ar: 'إيجار' }, { en: 'invoice', ar: 'فاتورة' }, { en: 'passport', ar: 'جواز' }, { en: 'warranty', ar: 'ضمان' }];

  // NFKD splits a hamza from its carrier, so أ إ آ ؤ ئ all match their bare letters.
  const plain = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u0640\u064b-\u065f\u0670]/g, '').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim();
  const words = s => plain(s).split(/\s+/).filter(Boolean);
  const bare = w => (w.length > 3 ? w.replace(/^ال/, '') : w);

  // i is the suggestion in use, so it follows the language. Once something is typed, i is null and q holds it.
  const query = () => (S.filed.i === null ? S.filed.q : pick(TRY[S.filed.i]));

  function found() {
    const asked = words(query()).map(bare);
    if (!asked.length) return [];
    return FOLDERS.flatMap(folder => folder.f
      .filter(names => {
        const has = names.flatMap(words).flatMap(w => [w, bare(w)]);
        return asked.every(a => has.some(h => h.startsWith(a)));
      })
      .map(([en, ar]) => ({ folder, name: two(en, ar) })));
  }

  answers.filed = () => {
    const hits = found();
    if (!plain(query())) return { a: two('Give me one word from its name.', 'أعطني كلمة من اسمه.'), s: two('“Rent” will do.', '«إيجار» تكفي.') };
    if (!hits.length) return { a: two('Not in these folders.', 'ما لقيته في هالمجلدات.'), s: two('These are only sample files. Try “invoice” or “passport”.', 'هذي ملفات للتجربة فقط. جرّب «فاتورة» أو «جواز».') };
    const first = hits[0], rest = hits.slice(1);
    const where = [...new Set(rest.map(h => pick(h.folder)))].join(two(' and ', ' و'));
    let s = `${first.name}.`;
    if (rest.length === 1) s += two(` One more match, in ${where}.`, ` ونتيجة ثانية في ${where}.`);
    if (rest.length === 2) s += two(` 2 more matches, in ${where}.`, ` ونتيجتان في ${where}.`);
    if (rest.length > 2) s += two(` ${rest.length} more matches, in ${where}.`, ` و${rest.length} نتائج ثانية في ${where}.`);
    return { a: two(`In ${first.folder.en}.`, `في ${first.folder.ar}.`), s };
  };

  tools.filed = (el, done) => {
    el.innerHTML = `
      <div class="find">
        <div class="find__b">
          <label for="t-find">${two('Search by name', 'بحث بالاسم')}</label>
          <input type="search" id="t-find" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" value="${esc(query())}">
        </div>
        <div class="chips chips--row" role="group" aria-label="${two('Try a word', 'جرّب كلمة')}">
          ${TRY.map((t, i) => `<button type="button" class="chip" data-try="${i}"><span>${pick(t)}</span></button>`).join('')}
        </div>
      </div>
      <div class="cabinet">${FOLDERS.map(f => `
        <div class="folder" data-f="${f.k}" style="--c:${f.c}">
          <div class="folder__in" aria-hidden="true">${[0, 1, 2].map(i => `<div class="leaf" style="--at:${i}"><b></b><i></i><i></i><i></i></div>`).join('')}</div>
          <div class="folder__front"><b>${pick(f)}</b><span>${files(f.f.length)}</span></div>
        </div>`).join('')}
      </div>
      <p class="note">${two('Sample files. You can search in English or Arabic.', 'ملفات للتجربة. ابحث بالعربية أو الإنجليزية.')}</p>`;

    const input = $('#t-find', el);
    const paint = () => {
      const hits = found();
      $('.cabinet', el).toggleAttribute('data-any', hits.length > 0);
      $$('.folder', el).forEach(node => {
        const mine = hits.filter(h => h.folder.k === node.dataset.f);
        node.toggleAttribute('data-hit', mine.length > 0);
        $$('.leaf', node).forEach((p, i) => {
          p.toggleAttribute('data-up', !!mine[i]);
          if (mine[i]) $('b', p).textContent = mine[i].name;
        });
      });
      $$('[data-try]', el).forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.try === S.filed.i)));
      done();
    };
    input.addEventListener('input', () => { S.filed.q = input.value; S.filed.i = null; paint(); });
    $$('[data-try]', el).forEach(b => b.addEventListener('click', () => {
      S.filed.i = +b.dataset.try;
      input.value = query();
      paint();
    }));
    paint();
  };

  /* ---------- PhoneSpace: what's taking up all my space ---------- */
  const CATS = [
    { k: 'photos', n: 64, en: 'Photos', ar: 'الصور' },
    { k: 'videos', n: 48, en: 'Videos', ar: 'الفيديوهات' },
    { k: 'files', n: 12, en: 'Files', ar: 'الملفات' },
    { k: 'other', n: 13, en: 'Other', ar: 'أخرى' },
    { k: 'free', n: 119, en: 'Free', ar: 'متاح' }
  ];
  const GROUPS = [
    { k: 'big', n: 21, from: 91, en: 'Largest videos', ar: 'أكبر الفيديوهات' },
    { k: 'similar', n: 9, from: 55, en: 'Similar photos', ar: 'صور متشابهة' },
    { k: 'shots', n: 5, from: 50, en: 'Screenshots', ar: 'لقطات الشاشة' }
  ];
  const CELLS = CATS.flatMap(c => Array.from({ length: c.n }, () => ({ k: c.k, g: '' })));
  GROUPS.forEach(g => { for (let i = 0; i < g.n; i += 1) CELLS[g.from + i].g = g.k; });
  const sizeOf = list => GROUPS.filter(g => list.includes(g.k)).reduce((a, g) => a + g.n, 0);

  answers.phonespace = () => {
    const { pick: chosen, freed } = S.phonespace;
    const back = sizeOf(freed);
    if (chosen.length) return { a: two(`You’ve picked ${gb(sizeOf(chosen))}.`, `اخترت ${gb(sizeOf(chosen))}.`), s: two('Nothing changes until you confirm.', 'ما يتغيّر شي قبل ما تؤكّد.') };
    if (back) return { a: two(`${gb(119 + back)} free now.`, `صار المتاح ${gb(119 + back)}.`), s: two(`You got ${gb(back)} back.`, `رجع لك ${gb(back)}.`) };
    return { a: two(`Photos, ${gb(64)}.`, `الصور، ${gb(64)}.`), s: two(`Then videos, ${gb(48)}. There is ${gb(119)} free.`, `ثم الفيديوهات، ${gb(48)}. والمتاح ${gb(119)}.`) };
  };

  tools.phonespace = (el, done) => {
    el.innerHTML = `
      <div class="blocks" role="img">${CELLS.map((c, i) => `<i data-k="${c.k}"${c.g ? ` data-g="${c.g}"` : ''} style="--n:${i % 16}"></i>`).join('')}</div>
      <ul class="key">${CATS.map(c => `<li data-k="${c.k}"><i></i><span>${pick(c)}</span><b></b></li>`).join('')}</ul>
      <div class="ctl">
        <fieldset class="ticks ticks--two"><legend>${two('Choose what to review', 'اختر ما تراجعه')}</legend>
          ${GROUPS.map(g => `<label class="tick"><input type="checkbox" value="${g.k}"${S.phonespace.pick.includes(g.k) ? ' checked' : ''}><i>${CHECK}</i><span>${pick(g)}</span><b></b></label>`).join('')}
        </fieldset>
        <div class="acts">
          <button type="button" class="btn" data-do="ok">${two('Confirm', 'تأكيد')}</button>
          <button type="button" class="btn btn--bare" data-do="again">${two('Start again', 'من البداية')}</button>
        </div>
      </div>
      <p class="note">${two(`A sample 256 GB iPhone. Each block is ${gb(1)}. Files are for review only.`, `آيفون للتجربة بسعة ${gb(256)}. كل مربع ${gb(1)}. الملفات للمراجعة فقط.`)}</p>`;

    const box = $('.blocks', el), ok = $('[data-do="ok"]', el), again = $('[data-do="again"]', el);
    const paint = () => {
      const { pick: chosen, freed } = S.phonespace;
      $$('.blocks i', el).forEach(c => {
        c.toggleAttribute('data-pick', chosen.includes(c.dataset.g));
        c.toggleAttribute('data-free', freed.includes(c.dataset.g));
      });
      const left = {};
      CATS.forEach(c => { left[c.k] = c.n; });
      GROUPS.filter(g => freed.includes(g.k)).forEach(g => { left[CELLS[g.from].k] -= g.n; left.free += g.n; });
      $$('.key li', el).forEach(li => { $('b', li).textContent = gb(left[li.dataset.k]); });
      $$('.tick', el).forEach(t => {
        const i = $('input', t), g = GROUPS.find(x => x.k === i.value), gone = freed.includes(g.k);
        i.checked = chosen.includes(g.k);
        i.disabled = gone;
        $('b', t).textContent = gone ? two('cleared', 'تم') : gb(g.n);
      });
      ok.disabled = !chosen.length;
      again.disabled = !chosen.length && !freed.length;
      box.setAttribute('aria-label', CATS.map(c => `${pick(c)}: ${left[c.k]} GB`).join(two(', ', '، ')));
      done();
    };
    $$('.tick input', el).forEach(i => i.addEventListener('change', () => {
      const p = S.phonespace.pick;
      S.phonespace.pick = i.checked ? [...p, i.value] : p.filter(k => k !== i.value);
      paint();
    }));
    ok.addEventListener('click', () => {
      S.phonespace.freed = [...S.phonespace.freed, ...S.phonespace.pick];
      S.phonespace.pick = [];
      paint();
      again.focus({ preventScroll: true });
    });
    again.addEventListener('click', () => {
      S.phonespace = { pick: [], freed: [] };
      paint();
      $('.tick input', el).focus({ preventScroll: true });
    });
    paint();
  };

  /* ---------- Filed, on its own page: sign a copy ---------- */
  const INKS = [
    { c: '#16181d', en: 'Black', ar: 'أسود' },
    { c: '#1f4fd1', en: 'Blue', ar: 'أزرق' },
    { c: '#17714a', en: 'Green', ar: 'أخضر' },
    { c: '#b3261e', en: 'Red', ar: 'أحمر' },
    { c: '#6b3fc0', en: 'Purple', ar: 'بنفسجي' }
  ];

  function sampleSignature(ink) {
    const loops = Array.from({ length: 90 }, (_, i) => { const t = i / 89; return [0.12 + 0.6 * t + 0.045 * Math.sin(t * 27), 0.46 + 0.27 * Math.cos(t * 27) * (1 - 0.6 * t)]; });
    const under = Array.from({ length: 30 }, (_, i) => { const t = i / 29; return [0.2 + 0.68 * t, 0.84 - 0.11 * Math.sin(t * Math.PI * 0.9)]; });
    return [{ ink, p: loops }, { ink, p: under }];
  }

  SA.signPad = el => {
    const doc = two('Services agreement', 'اتفاقية الخدمات');
    el.innerHTML = `
      <div class="sign">
        <div class="sheet">
          <p class="sheet__t">${doc}</p>
          <i></i><i></i><i></i><i></i><i></i>
          <div class="sheet__s"><canvas role="img" aria-label="${two('Signature area. Draw with a finger, a pen or a mouse.', 'مساحة التوقيع. ارسم بإصبعك أو بالقلم أو بالماوس.')}"></canvas><span aria-hidden="true">${two('Sign here', 'وقّع هنا')}</span></div>
        </div>
        <div class="sign__c">
          <fieldset class="inks"><legend>${two('Ink', 'لون الحبر')}</legend>
            ${INKS.map((k, i) => `<label style="--c:${k.c}"><input type="radio" name="t-ink" value="${i}"${i === S.sign.ink ? ' checked' : ''}><i></i><span class="vh">${pick(k)}</span></label>`).join('')}
          </fieldset>
          <div class="acts">
            <button type="button" class="btn" data-do="save">${two('Save a signed copy', 'احفظ نسخة موقّعة')}</button>
            <button type="button" class="btn btn--line" data-do="clear">${two('Clear', 'مسح')}</button>
            <button type="button" class="btn btn--bare" data-do="sample">${two('Use a sample signature', 'استخدم توقيعاً للتجربة')}</button>
          </div>
          <ul class="docs" aria-live="polite">
            <li><b>${doc}</b><span>${two('The original, untouched', 'الأصل كما هو')}</span></li>
          </ul>
          <p class="note">${two('Drawn in this page only. It isn’t stored or sent.', 'يُرسم في هذه الصفحة فقط، ولا يُحفظ ولا يُرسل.')}</p>
        </div>
      </div>`;

    const cv = $('canvas', el), cx = cv.getContext('2d'), area = $('.sheet__s', el), list = $('.docs', el);
    const saveBtn = $('[data-do="save"]', el), clearBtn = $('[data-do="clear"]', el);

    const draw = () => {
      const w = cv.width, h = cv.height;
      cx.clearRect(0, 0, w, h);
      cx.lineCap = 'round';
      cx.lineJoin = 'round';
      cx.lineWidth = Math.max(2, h * 0.03);
      S.sign.strokes.forEach(({ ink, p }) => {
        cx.strokeStyle = INKS[ink].c;
        cx.beginPath();
        cx.moveTo(p[0][0] * w, p[0][1] * h);
        if (p.length === 1) cx.lineTo(p[0][0] * w + 0.1, p[0][1] * h);
        for (let i = 1; i < p.length - 1; i += 1) {
          cx.quadraticCurveTo(p[i][0] * w, p[i][1] * h, ((p[i][0] + p[i + 1][0]) / 2) * w, ((p[i][1] + p[i + 1][1]) / 2) * h);
        }
        if (p.length > 1) cx.lineTo(p[p.length - 1][0] * w, p[p.length - 1][1] * h);
        cx.stroke();
      });
    };
    const sync = () => {
      const has = S.sign.strokes.length > 0;
      area.toggleAttribute('data-on', has);
      saveBtn.disabled = !has;
      clearBtn.disabled = !has;
      const old = $('.docs__new', list);
      if (old) old.remove();
      if (S.sign.saved) {
        const li = document.createElement('li');
        li.className = 'docs__new';
        li.innerHTML = `<b>${doc}${two(', signed', '، موقّعة')}</b><span>${two('A new copy in the same folder', 'نسخة جديدة في المجلد نفسه')}</span><img alt="${two('Your signature', 'توقيعك')}">`;
        $('img', li).src = S.sign.saved;
        list.append(li);
      }
    };
    const fit = () => {
      const b = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 3);
      if (!b.width) return;
      cv.width = Math.round(b.width * dpr);
      cv.height = Math.round(b.height * dpr);
      draw();
    };

    let line = null;
    const point = e => { const b = cv.getBoundingClientRect(); return [(e.clientX - b.left) / b.width, (e.clientY - b.top) / b.height]; };
    cv.addEventListener('pointerdown', e => {
      if (e.button) return;
      e.preventDefault();
      cv.setPointerCapture(e.pointerId);
      line = { ink: S.sign.ink, p: [point(e)] };
      S.sign.strokes.push(line);
      draw();
      sync();
    });
    cv.addEventListener('pointermove', e => {
      if (!line) return;
      const all = e.getCoalescedEvents ? e.getCoalescedEvents() : [];
      (all.length ? all : [e]).forEach(x => line.p.push(point(x)));
      draw();
    });
    const lift = () => { line = null; };
    cv.addEventListener('pointerup', lift);
    cv.addEventListener('pointercancel', lift);

    $$('input[name="t-ink"]', el).forEach(i => i.addEventListener('change', () => {
      S.sign.ink = +i.value;
      S.sign.strokes.forEach(s => { s.ink = S.sign.ink; });
      draw();
    }));
    clearBtn.addEventListener('click', () => { S.sign.strokes = []; draw(); sync(); $('[data-do="sample"]', el).focus({ preventScroll: true }); });
    $('[data-do="sample"]', el).addEventListener('click', () => { S.sign.strokes = sampleSignature(S.sign.ink); draw(); sync(); });
    saveBtn.addEventListener('click', () => { S.sign.saved = cv.toDataURL('image/png'); sync(); });

    const ro = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(cv); else window.addEventListener('resize', fit);
    fit();
    sync();
    return () => { if (ro) ro.disconnect(); else window.removeEventListener('resize', fit); };
  };

  /* ---------- shared ---------- */
  SA.answer = app => answers[app]();
  SA.tools = tools;
  SA.lib = { lang, pick, two, $, $$, esc, calm, fmt, aed, num, CHECK };
})();
