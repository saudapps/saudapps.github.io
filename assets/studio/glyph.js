/* The question mark.
   28 pieces sit along one hook; each app re-cuts the same pieces into its own material.
   The pearl stays in place when the hook turns for Arabic.
   Units: the drawing is 100 wide and 135 tall, and one unit is 1cqw of .glyph. */
(() => {
  'use strict';
  const SA = window.SA;

  const N = 28;
  const RAD = Math.PI / 180;
  const R1 = 36;            // the big arc, centred on 50,43, from 180° round to 428°
  const R2 = 21.57;         // the small counter-arc into the stem, centred on 71.57,96.38
  const L1 = R1 * 248 * RAD;
  const L2 = R2 * 68 * RAD;
  const L3 = 5.6;
  const STEP = (L1 + L2 + L3) / (N - 1);

  // Position and angle of a point s units along the hook. Local +x always faces outward.
  function at(s) {
    if (s <= L1) {
      const a = 180 + s / R1 / RAD;
      return { x: 50 + R1 * Math.cos(a * RAD), y: 43 + R1 * Math.sin(a * RAD), a };
    }
    s -= L1;
    if (s <= L2) {
      const h = 158 - s / R2 / RAD;
      return { x: 71.57 - R2 * Math.sin(h * RAD), y: 96.38 + R2 * Math.cos(h * RAD), a: h + 270 };
    }
    return { x: 50, y: 96.38 + (s - L2), a: 360 };
  }

  const JITTER = [10, 17, 12, 20, 9, 15, 11, 18, 13, 9.5, 16, 12, 19, 10.5];

  /* w across the stroke, h along it, r corner, o outward shift, c colour,
     d second colour covering the share t of the outer end, rw/rc a ring. */
  const CUT = {
    // Fourteen days on, fourteen off, and today.
    sshift: i => (i === 9
      ? { w: 17.5, h: 6, r: 1.6, o: 1.9, c: 'ss-now' }
      : { w: 13.4, h: 5.7, r: 1.5, c: i < 14 ? 'ss-on' : 'ss-off' }),
    // The month as thin bars. What is left stands taller.
    dabta: i => (i > 20
      ? { w: 18.5, h: 3.1, r: 0.6, o: 3.9, c: 'da-left' }
      : { w: 10.7, h: 3.1, r: 0.6, c: i < 12 ? 'da-1' : i < 17 ? 'da-2' : 'da-3' }),
    // Payments, settled in order.
    dufaat: i => ({ w: 12.6, h: 12.6, r: 6.3, c: i < 17 ? 'du-paid' : 'du-open', rw: 0.8, rc: 'var(--g)' }),
    // Capsules.
    latansa: i => ({ w: 15.6, h: 5.3, r: 2.65, c: 'lt-shell', d: i % 4 === 3 ? 'lt-dark' : 'lt-warm', t: 0.5 }),
    // Pages with coloured tabs.
    filed: i => ({ w: 15.4, h: 9.4, r: 0.8, tilt: ((i % 3) - 1) * 3.2, c: 'fi-page', d: `fi-${1 + Math.floor((i / N) * 6)}`, t: 0.2, rw: 0.24, rc: 'var(--fi-edge)' }),
    // Uneven blocks of storage.
    phonespace: i => ({ w: JITTER[i % 14], h: 5.8, r: 0.9, o: (((i * 7) % 5) - 2) * 0.8, c: i < 10 ? 'ps-photos' : i < 17 ? 'ps-videos' : i < 20 ? 'ps-files' : i < 23 ? 'ps-other' : 'ps-free' })
  };

  function style(app, i) {
    const p = at(i * STEP);
    const m = CUT[app](i);
    const o = m.o || 0;
    const x = p.x + o * Math.cos(p.a * RAD);
    const y = p.y + o * Math.sin(p.a * RAD);
    return [
      `--n:${i}`, `--x:${x.toFixed(2)}`, `--y:${y.toFixed(2)}`, `--a:${(p.a + (m.tilt || 0)).toFixed(1)}`,
      `--w:${m.w}`, `--h:${m.h}`, `--r:${m.r}`,
      `--c:var(--${m.c})`, `--d:var(--${m.d || m.c})`, `--t:${m.t || 0}`,
      `--rw:${m.rw || 0}`, `--rc:${m.rc || 'transparent'}`
    ].join(';');
  }

  SA.glyph = {
    html(app) {
      const units = Array.from({ length: N }, (_, i) => `<i class="u" style="${style(app, i)}"></i>`).join('');
      return `<div class="glyph__hook">${units}</div><div class="glyph__dot"></div>`;
    },
    set(el, app) {
      el.querySelectorAll('.u').forEach((u, i) => { u.style.cssText = style(app, i); });
      el.querySelectorAll('.glyph__dot img').forEach(im => im.classList.toggle('is-on', im.dataset.k === app));
    }
  };
})();
