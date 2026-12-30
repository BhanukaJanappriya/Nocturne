/* Nocturne. Copyright 2026 IdeaBloomLab. All rights reserved. */
(() => {
  const $ = (s) => document.querySelector(s);
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const ease = (a, b, v) => { const x = clamp((v - a) / (b - a)); return x * x * (3 - 2 * x); };
  const mix = (a, b, t) => a + (b - a) * t;
  const PI = Math.PI, calm = matchMedia('(prefers-reduced-motion: reduce)');
  let seed = 7; const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * seed / 2147483647; };
  const board = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const pin = $('.pin');

  /* ---------- Menu, Home and About us ---------- */
  const burger = $('.burger'), menu = $('#menu'), home = $('#home'), about = $('#about');
  let wake = () => {};
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  const siteTitle = document.title;
  const show = (isAbout) => {
    if (about.hidden !== isAbout) return;
    about.hidden = !isAbout; home.hidden = isAbout;
    document.title = isAbout ? 'About IdeaBloomLab' : siteTitle;
    scrollTo({ top: 0, behavior: 'instant' });
    if (isAbout) about.querySelector('h1').focus({ preventScroll: true }); else wake();
  };
  const inPin = { wings: .8 }; // sections that live inside the pinned scene, as a share of its scroll
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const id = a.hash.slice(1); setMenu(false); show(id === 'about');
    if (inPin[id] && !calm.matches) { e.preventDefault(); scrollTo({ top: pin.offsetTop + (pin.offsetHeight - innerHeight) * inPin[id], behavior: 'smooth' }); }
  });
  addEventListener('hashchange', () => show(location.hash === '#about'));
  if (location.hash === '#about') show(true);
  document.querySelectorAll('.person').forEach((el) => {
    el.addEventListener('pointermove', (e) => { const r = el.getBoundingClientRect(); el.style.setProperty('--tx', ((e.clientX - r.left) / r.width * 2 - 1).toFixed(3)); el.style.setProperty('--ty', ((e.clientY - r.top) / r.height * 2 - 1).toFixed(3)); });
    el.addEventListener('pointerleave', () => { el.style.removeProperty('--tx'); el.style.removeProperty('--ty'); });
  });

  /* ---------- Feathers ----------
     The owl is built from drawn feathers. Each sprite points down: base at the top, tip at the bottom. */
  const FL = 420, FW = 110;
  const feather = ({ base, bar, tip = base, bars = 7, slim = 1, soft = .2 }) => {
    const c = board(FW, FL), x = c.getContext('2d'), m = FW / 2, w = m * .92 * slim;
    x.beginPath(); x.moveTo(m, 2);
    x.bezierCurveTo(m - w * .5, 30, m - w, FL * .22, m - w * .97, FL * .62); x.bezierCurveTo(m - w * .9, FL * .88, m - w * .4, FL - 3, m, FL - 2);
    x.bezierCurveTo(m + w * .5, FL - 4, m + w * .95, FL * .86, m + w * .9, FL * .6); x.bezierCurveTo(m + w * .85, FL * .22, m + w * .4, 30, m, 2); x.closePath();
    const g = x.createLinearGradient(0, 0, 0, FL); g.addColorStop(0, base); g.addColorStop(1, tip); x.fillStyle = g; x.fill();
    x.globalCompositeOperation = 'source-atop'; x.fillStyle = bar;
    for (let i = 0; i < bars; i++) { // wavy cross bars
      const y = FL * (.96 - i / bars * .92) - rnd(0, 6), h = FL / bars * rnd(.32, .48);
      x.beginPath(); x.moveTo(0, y + 16); x.quadraticCurveTo(m * .5, y - 8, m, y + 4); x.quadraticCurveTo(m * 1.5, y - 8, FW, y + 16);
      x.lineTo(FW, y + 16 + h); x.quadraticCurveTo(m * 1.5, y + h - 8, m, y + h + 4); x.quadraticCurveTo(m * .5, y + h - 8, 0, y + h + 16); x.fill();
    }
    x.lineWidth = 1; // barbs
    for (let y = -40; y < FL; y += 5) { x.strokeStyle = y % 2 ? 'rgba(255,255,255,.12)' : 'rgba(5,8,25,.22)'; x.beginPath(); x.moveTo(m, y); x.lineTo(0, y + 46); x.moveTo(m, y); x.lineTo(FW, y + 46); x.stroke(); }
    const s = x.createLinearGradient(0, 0, FW, 0); s.addColorStop(0, `rgba(205,222,255,${soft + .1})`); s.addColorStop(.35, 'rgba(255,255,255,0)'); s.addColorStop(1, `rgba(6,10,34,${soft + .28})`);
    x.fillStyle = s; x.fillRect(0, 0, FW, FL);
    x.strokeStyle = 'rgba(240,228,205,.6)'; x.lineWidth = 2.6; x.beginPath(); x.moveTo(m, 0); x.lineTo(m, FL * .95); x.stroke();
    return c;
  };
  const set = (n, o) => Array.from({ length: n }, () => feather(o));
  const F = {
    flight: set(4, { base: '#8b6d52', tip: '#a58562', bar: '#2a2230', bars: 9 }),
    covert: set(4, { base: '#594536', tip: '#a98a64', bar: '#241d28', bars: 5 }),
    chest: set(5, { base: '#a88862', tip: '#e2cda6', bar: '#38292c', bars: 6, soft: .1 }),
    crown: set(5, { base: '#3a2d2c', tip: '#957553', bar: '#1c1720', bars: 4 }),
    disc: set(4, { base: '#8a4d22', tip: '#c98647', bar: '#a8652f', bars: 3, slim: .55, soft: .08 }),
    rim: set(3, { base: '#120e18', tip: '#1f1822', bar: '#0d0a12', bars: 2, slim: .7 }),
    white: set(4, { base: '#cfd0d2', tip: '#fbf8ee', bar: '#e9e6dc', bars: 2, slim: .6, soft: .05 }),
  };
  // Put one feather at x, y. Angle 0 points down; positive turns the tip to the left.
  const put = (c, sp, x, y, len, wid, a) => { c.save(); c.translate(x, y); c.rotate(a); c.drawImage(sp, -wid / 2, 0, wid, len); c.restore(); };
  const pick = (list) => list[Math.floor(rnd(0, list.length - .001))];

  // Drawn once at a fixed size: 1 unit = Q pixels, origin at the owl's shoulders.
  const Q = 330, layer = (w, h, ox, oy, paint) => { const c = board(w * Q, h * Q), x = c.getContext('2d'); x.scale(Q, Q); x.translate(ox, oy); paint(x); return { c, w, h, ox, oy }; };
  const light = (x, l, t, w, h) => { // moonlight from the upper left
    x.globalCompositeOperation = 'source-atop';
    const g = x.createLinearGradient(l, t, l + w, t + h * .6);
    g.addColorStop(0, 'rgba(150,185,255,.34)'); g.addColorStop(.4, 'rgba(60,85,170,.1)'); g.addColorStop(1, 'rgba(6,10,40,.66)');
    x.fillStyle = g; x.fillRect(l, t, w, h); x.globalCompositeOperation = 'source-over';
  };
  const bodyHalf = (y) => .98 * Math.sqrt(Math.max(0, 1 - Math.pow((y - .55) / 1.65, 2)));
  const body = layer(2.6, 4.2, 1.3, 1, (x) => {
    x.fillStyle = '#4a3a36'; x.beginPath(); x.ellipse(0, -.25, .66, .5, 0, 0, 7); x.fill();
    for (let i = -4; i <= 4; i++) put(x, pick(F.flight), i * .1, 1.5, 1.5 - Math.abs(i) * .05, .3, -i * .05);
    for (let y = 1.95; y > -.75; y -= .075) {
      const w = bodyHalf(y), n = Math.max(2, Math.round(w * 2 / .105));
      for (let i = 0; i <= n; i++) {
        const px = mix(-w, w, i / n) + rnd(-.025, .025), bib = y < .06 && Math.abs(px) < .42 - y * .1;
        put(x, bib ? pick(F.white) : pick(F.chest), px, y + rnd(-.03, .03), rnd(.27, .35), .17, -px * .22 + rnd(-.1, .1));
      }
    }
    light(x, -1.3, -1, 2.6, 4.2);
  });
  const HY = -.95; // head centre
  const crown = layer(3, 3, 1.5, 2.35, (x) => {
    x.fillStyle = '#33292c'; x.beginPath(); x.ellipse(0, HY, .9, .76, 0, 0, 7); x.fill();
    [-1, 1].forEach((s) => { for (let i = 0; i < 17; i++) { const k = i / 16; put(x, pick(k > .25 && k < .7 ? F.rim : F.crown), s * mix(.34, .74, k), HY - .4 + k * .12, mix(.5, 1.02, Math.pow(Math.sin(k * PI), 1.4)), .14, PI + s * mix(.5, .36, k)); } });
    for (let r = 1; r > .1; r -= .085) {
      const n = Math.round(r * 46);
      for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + r * 9, cx = Math.cos(a), sy = Math.sin(a); put(x, pick(F.crown), cx * r * .86, HY + sy * r * .7, .25, .15, a - PI / 2 + rnd(-.12, .12)); }
    }
    light(x, -1.5, -2.35, 3, 3);
  });
  const EX = .41, EY = HY + .02, ER = .235;
  const face = layer(2.4, 2.2, 1.2, 2, (x) => {
    [-1, 1].forEach((s) => {
      const ring = (r, n, list, len, wid) => { for (let i = 0; i < n; i++) { const a = i / n * 2 * PI + rnd(-.03, .03); if (Math.cos(a) * s < -.55 && list !== F.disc) continue; put(x, pick(list), s * EX + Math.cos(a) * r, EY + .02 + Math.sin(a) * r * 1.06, len, wid, a - PI / 2); } };
      ring(.37, 58, F.rim, .19, .1); ring(.3, 60, F.disc, .2, .1); ring(.23, 54, F.disc, .19, .09); ring(.17, 44, F.disc, .15, .08);
    });
    [-1, 1].forEach((s) => { // white brow, and whiskers beside the beak
      for (let i = 0; i < 26; i++) { const k = i / 25; put(x, pick(F.white), s * mix(.05, .46, k), EY - .16 - k * .2 - rnd(0, .03), mix(.3, .2, k), .085, PI + s * (.72 + k * .3 + rnd(-.1, .1))); }
      for (let i = 0; i < 20; i++) { const k = i / 19; put(x, pick(F.white), s * .05, EY - .02 + k * .16, .2 + k * .05, .06, -s * mix(1.15, .25, k)); }
    });
    x.globalAlpha = .8; light(x, -1.2, -2, 2.4, 2.2); x.globalAlpha = 1;
    const g = x.createLinearGradient(-.1, 0, .12, 0); g.addColorStop(0, '#8792b4'); g.addColorStop(.35, '#39405e'); g.addColorStop(1, '#0b0d1c');
    x.fillStyle = g; x.beginPath(); x.moveTo(0, EY - .02); x.bezierCurveTo(.13, EY + .02, .13, EY + .2, .015, EY + .4); x.bezierCurveTo(-.01, EY + .43, -.02, EY + .4, -.025, EY + .36); x.bezierCurveTo(-.13, EY + .2, -.13, EY + .02, 0, EY - .02); x.fill();
    x.strokeStyle = 'rgba(220,232,255,.55)'; x.lineWidth = .012; x.beginPath(); x.moveTo(-.03, EY + .04); x.quadraticCurveTo(-.05, EY + .18, -.02, EY + .3); x.stroke();
  });
  const blit = (c, l) => c.drawImage(l.c, -l.ox, -l.oy, l.w, l.h);

  // One amber eye. open: pupil size 0 to 1, lid: 0 open to 1 closed.
  const iris = (c, r, open, lid, gx, gy, detail) => {
    c.save(); c.beginPath(); c.arc(0, 0, r, 0, 2 * PI); c.fillStyle = '#05060f'; c.fill();
    c.beginPath(); c.arc(0, 0, r * .93, 0, 2 * PI); c.clip();
    const g = c.createRadialGradient(0, 0, r * .1, 0, 0, r * .95); g.addColorStop(0, '#ffe27a'); g.addColorStop(.55, '#fbb521'); g.addColorStop(.86, '#d87508'); g.addColorStop(1, '#6d2d03');
    c.fillStyle = g; c.fillRect(-r, -r, 2 * r, 2 * r);
    const pr = r * mix(.3, .8, open), n = detail ? 220 : 40;
    c.lineWidth = r * (detail ? .006 : .014);
    for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, k = Math.sin(i * 12.9898) * 43758.5; const j = k - Math.floor(k); c.strokeStyle = i % 2 ? `rgba(255,240,170,${.12 + j * .3})` : `rgba(130,50,0,${.1 + j * .3})`; c.beginPath(); c.moveTo(Math.cos(a) * pr * .98, Math.sin(a) * pr * .98); c.quadraticCurveTo(Math.cos(a + j * .05) * r * .7, Math.sin(a + j * .05) * r * .7, Math.cos(a + (j - .5) * .09) * r * mix(.78, .95, j), Math.sin(a + (j - .5) * .09) * r * mix(.78, .95, j)); c.stroke(); }
    c.fillStyle = '#03040b'; c.beginPath(); c.arc(0, 0, pr, 0, 2 * PI); c.fill();
    const sh = c.createLinearGradient(0, -r, 0, r * .2); sh.addColorStop(0, 'rgba(8,6,20,.82)'); sh.addColorStop(1, 'rgba(8,6,20,0)'); c.fillStyle = sh; c.fillRect(-r, -r, 2 * r, 2 * r);
    c.fillStyle = 'rgba(225,238,255,.95)'; c.beginPath(); c.ellipse(-r * .34 + gx * r * .1, -r * .36 + gy * r * .1, r * .15, r * .115, -.6, 0, 2 * PI); c.fill();
    c.fillStyle = 'rgba(170,200,255,.28)'; c.beginPath(); c.ellipse(r * .3 + gx * r * .06, r * .42, r * .26, r * .1, -.5, 0, 2 * PI); c.fill();
    if (lid > 0) { c.fillStyle = '#7a4a28'; c.fillRect(-r, -r, 2 * r, 2 * r * lid); c.fillStyle = '#2a1712'; c.fillRect(-r, -r + 2 * r * lid - r * .07, 2 * r, r * .07); }
    c.restore();
  };

  /* ---------- Optional photos ---------- */
  let owlPhoto = null, wingPhoto = null;
  const usePhoto = (sel, ok) => { const i = $(sel), go = () => { if (i.naturalWidth) ok(i); dirty(); }; i.complete ? go() : i.addEventListener('load', go); };
  let dirty = () => {};

  /* ---------- Scene ---------- */
  const cv = $('.scene'), ctx = cv.getContext('2d'), hero = $('.hero'), intro = $('.intro'), wingsCopy = $('.wings');
  let W = 1, H = 1, dpr = 1, vis = true, p = 0, gx = 0, gy = 0, mx = null, my = null, pupil = .2, nextBlink = 3000, back = null;
  const stars = Array.from({ length: 170 }, () => [rnd(), rnd(0, .8), rnd(.5, 1.7), rnd(0, 7)]);
  const pines = (c, y0, size, color, s0) => { // a line of fir trees
    seed = s0; c.fillStyle = color; c.beginPath(); c.moveTo(0, H);
    for (let x = -size; x < W + size; x += size * rnd(.35, .7)) {
      const h = size * rnd(.9, 2.3), w = h * .2, top = y0 - h + rnd(-.2, .3) * size;
      c.lineTo(x - w, y0 + size * .3);
      for (let k = 11; k > 0; k--) { const yy = mix(top, y0 + size * .3, k / 11); c.lineTo(x - w * k / 11, yy); c.lineTo(x - w * k / 11 * .52, yy - h * .02); }
      c.lineTo(x, top);
      for (let k = 1; k < 12; k++) { const yy = mix(top, y0 + size * .3, k / 11); c.lineTo(x + w * k / 11 * .52, yy - h * .02); c.lineTo(x + w * k / 11, yy); }
    }
    c.lineTo(W + size, H); c.lineTo(0, H); c.fill();
  };
  const size = () => {
    dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; if (!W) return;
    cv.width = W * dpr; cv.height = H * dpr;
    back = board(W * dpr, H * dpr); const b = back.getContext('2d'); b.scale(dpr, dpr);
    const g = b.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1330'); g.addColorStop(.6, '#1d3373'); g.addColorStop(1, '#3a5398'); b.fillStyle = g; b.fillRect(0, 0, W, H);
    const m = b.createRadialGradient(W * .5, H * .42, 0, W * .5, H * .42, Math.max(W, H) * .5); m.addColorStop(0, 'rgba(130,165,240,.5)'); m.addColorStop(1, 'rgba(130,165,240,0)'); b.fillStyle = m; b.fillRect(0, 0, W, H);
  };
  const word = (alpha, shift) => {
    if (alpha <= 0) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    const tall = W / H < 1;
    ctx.font = '100px "Dela Gothic One", "Arial Black", sans-serif';
    const t = ctx.measureText('OWL'), s = Math.min((W - (tall ? 24 : W * .07)) / t.width, H * .72 / 74), sy = tall ? Math.min(2.1, H * .24 / (74 * s)) : 1;
    ctx.translate(W / 2, H * (tall ? .345 : .1) + (tall ? 0 : 74 * s) + shift); ctx.scale(s, s * sy);
    const g = ctx.createLinearGradient(0, -80, 0, 0); g.addColorStop(0, '#eef3ff'); g.addColorStop(1, '#a9bdec'); ctx.fillStyle = g; ctx.fillText('OWL', 0, 0); ctx.restore();
  };

  // One wing. Shoulder, elbow and wrist unfold; every flight feather hangs from its place along that arm.
  const wing = (side, e, flap) => {
    ctx.save(); ctx.scale(side, 1);
    const a1 = mix(1.35, -.42, e) + flap, a2 = mix(1.62, .04, ease(.12, 1, e)) + flap * 1.7;
    const sx = .62, sy = -.18, ex = sx + Math.cos(a1) * mix(.45, .8, e), ey = sy + Math.sin(a1) * mix(.45, .8, e), wx = ex + Math.cos(a2) * mix(.4, 1.1, e), wy = ey + Math.sin(a2) * mix(.4, 1.1, e);
    const sprite = (list, i) => list === F.flight && wingPhoto ? wingPhoto : list[i % list.length];
    const hang = (list, x, y, len, wid, a, i) => put(ctx, sprite(list, i), x, y, len, wid, a - PI / 2);
    for (let i = 0; i < 10; i++) { // primaries, outermost first
      const k = 1 - i / 9, ang = mix(1.72 - k * .1, mix(1.2, -.04, k), ease(k * .18, .82 + k * .18, e)) + flap * (1.4 + k);
      hang(F.flight, wx + Math.cos(a2) * .04 * k, wy, mix(1.35, 2.05 - Math.abs(k - .72) * .35, e), .34, ang, i);
    }
    for (let i = 0; i < 13; i++) { const k = 1 - i / 12, x = mix(sx, k > .5 ? mix(ex, wx, k * 2 - 1) : mix(sx, ex, k * 2), 1), y = k > .5 ? mix(ey, wy, k * 2 - 1) : mix(sy, ey, k * 2); hang(F.flight, x, y, mix(1.2, 1.35, e), .34, mix(1.66, mix(1.62, 1.26, k), e) + flap, i + 2); }
    [[.92, .27, 17], [.6, .24, 19], [.34, .2, 21]].forEach(([len, wid, n], r) => {
      for (let i = 0; i < n; i++) { const k = 1 - i / (n - 1), x = k > .5 ? mix(ex, wx, k * 2 - 1) : mix(sx - .1, ex, k * 2), y = (k > .5 ? mix(ey, wy, k * 2 - 1) : mix(sy, ey, k * 2)) - .06; hang(F.covert, x, y, len * (1 + k * .22 * e), wid, mix(1.66, mix(1.62, .92 - (k > .9 ? .35 : 0), k * k), e) + flap, i + r); }
    });
    ctx.restore();
  };

  const draw = (t) => {
    const still = calm.matches, tall = W / H < 1;
    const target = still ? 0 : clamp(-pin.getBoundingClientRect().top / Math.max(1, pin.offsetHeight - innerHeight));
    p += (target - p) * .1; if (Math.abs(target - p) < .0003) p = target;
    const e = ease(.1, .62, p), u = mix(tall ? Math.min(W * .37, H * .2) : H * .275, tall ? W / 5.4 : Math.min(W / 8.9, H * .23), e);
    const cx = W / 2, cy = mix(H * (tall ? .7 : .64), H * (tall ? .42 : .475), e), hx = cx, hy = cy + HY * u;
    const lx = mx === null ? 0 : clamp((mx - hx) / (W * .5), -1, 1), ly = mx === null ? 0 : clamp((my - hy) / (H * .5), -1, 1);
    gx += (lx - gx) * .06; gy += (ly - gy) * .06;
    const near = mx === null ? .15 : 1 - clamp(Math.hypot(mx - hx, my - hy) / (Math.min(W, H) * .75));
    pupil += (mix(.02, 1, near) - pupil) * .07;

    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(back, 0, 0); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#fff'; stars.forEach(([x, y, r, f]) => { ctx.globalAlpha = (.35 + .35 * Math.sin(t * .001 + f)) * (still ? .8 : 1); ctx.fillRect(x * W, y * H - p * H * .06, r, r); }); ctx.globalAlpha = 1;
    pines(ctx, H * .98 - p * H * .05, H * .1, '#1b2e68', 11);
    word(1 - ease(.06, .3, p), -ease(0, .34, p) * H * .3);
    pines(ctx, H * 1.04 - p * H * .1, H * .15, '#101d47', 23);

    const beat = still ? 0 : Math.sin(t * .0019) * .055 * e, breathe = still ? 0 : Math.sin(t * .0013) * .008;
    ctx.save(); ctx.translate(cx, cy - beat * u * 1.2); ctx.scale(u, u);
    wing(1, e, beat); wing(-1, e, beat);
    const lid = still ? 0 : (() => { const d = t - nextBlink; if (d > 260) nextBlink = t + 2600 + Math.random() * 4800; return d > 0 && d < 260 ? Math.sin(d / 260 * PI) : 0; })();
    if (owlPhoto) {
      const [ax, ay, bx, by, r] = owlPhoto.eyes, iw = .82 / (bx - ax), ih = iw * owlPhoto.img.naturalHeight / owlPhoto.img.naturalWidth, x0 = -(ax + bx) / 2 * iw, y0 = EY - (ay + by) / 2 * ih;
      ctx.drawImage(owlPhoto.img, x0, y0, iw, ih);
      [[ax, ay], [bx, by]].forEach(([x, y]) => { ctx.save(); ctx.translate(x0 + x * iw, y0 + y * ih); iris(ctx, r * iw, pupil, lid, gx, gy); ctx.restore(); });
    } else {
      ctx.save(); ctx.scale(1 + breathe, 1); blit(ctx, body); ctx.restore();
      ctx.translate(0, HY); ctx.rotate(gx * .13); ctx.translate(gx * .05, -HY + gy * .03); blit(ctx, crown);
      ctx.translate(gx * .085, gy * .05); blit(ctx, face);
      [-1, 1].forEach((s) => { ctx.save(); ctx.translate(s * EX, EY); iris(ctx, ER, pupil, lid, gx, gy); ctx.restore(); });
    }
    ctx.restore();
    const fog = ctx.createLinearGradient(0, H * .62, 0, H); fog.addColorStop(0, 'rgba(10,19,48,0)'); fog.addColorStop(1, `rgba(10,19,48,${mix(.88, .97, e)})`); ctx.fillStyle = fog; ctx.fillRect(0, H * .62, W, H * .38);

    if (!still) {
      intro.style.opacity = 1 - ease(.02, .16, p);
      const c = ease(.52, .7, p); wingsCopy.style.opacity = c; wingsCopy.style.transform = `translateY(${((1 - c) * 40).toFixed(1)}px)`;
    } else { intro.style.opacity = wingsCopy.style.opacity = wingsCopy.style.transform = ''; }
  };
  hero.addEventListener('pointermove', (e) => { const r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
  hero.addEventListener('pointerleave', () => { mx = my = null; });

  /* ---------- Feather close-up ---------- */
  const fv = $('#featherView'), fx = fv.getContext('2d'), tabs = [...document.querySelectorAll('.tabs button')];
  let part = 0, zoom = 0, seenF = false; seed = 99;
  const big = (() => { const c = board(300, 1160), x = c.getContext('2d'); x.scale(300 / FW, 1160 / FL); x.drawImage(feather({ base: '#7d6048', tip: '#a88660', bar: '#2a2230', bars: 10 }), 0, 0); return c; })();
  tabs.forEach((b, i) => b.addEventListener('click', () => { part = i; zoom = 0; tabs.forEach((o, n) => o.setAttribute('aria-pressed', String(n === i))); fv.setAttribute('aria-label', `An owl flight feather with the ${['comb on its front edge', 'velvet surface', 'fringe on its back edge'][i]} highlighted`); if (calm.matches) { zoom = 1; closeUp(0); } }));
  const closeUp = (t) => {
    const k = Math.min(devicePixelRatio || 1, 2), w = fv.clientWidth, h = fv.clientHeight; if (!w) return;
    if (fv.width !== Math.round(w * k)) { fv.width = Math.round(w * k); fv.height = Math.round(h * k); }
    zoom += (1 - zoom) * .08; fx.setTransform(k, 0, 0, k, 0, 0); fx.clearRect(0, 0, w, h);
    const time = t * .001, L = h * 1.32, wid = L * .235, spots = [[-.4, .5], [.06, .46], [.42, .6]][part];
    fx.save(); fx.translate(w * .1, h * .82); fx.rotate(-PI / 2 - .42 + PI / 2 - PI / 2 + PI / 2); fx.rotate(-PI / 2 + .1); // lie along the diagonal
    fx.shadowColor = 'rgba(12,23,54,.35)'; fx.shadowBlur = 26; fx.shadowOffsetY = 20; if (!wingPhoto) { fx.strokeStyle = '#d9c7a4'; fx.lineWidth = L * .011; fx.lineCap = 'round'; fx.beginPath(); fx.moveTo(0, -L * .11); fx.lineTo(0, L * .05); fx.stroke(); } fx.drawImage(wingPhoto || big, -wid / 2, 0, wid, L); fx.shadowColor = 'transparent';
    const mt = fx.getTransform(), px = spots[0] * wid, py = spots[1] * L, sx = (mt.a * px + mt.c * py + mt.e) / k, sy = (mt.b * px + mt.d * py + mt.f) / k; fx.restore();
    const R = h * .29, lx = part === 2 ? w * .8 : w * .27, ly = part === 2 ? h * .7 : h * .31, r = R * mix(.2, 1, zoom), qx = mix(sx, lx, zoom), qy = mix(sy, ly, zoom);
    fx.strokeStyle = '#0a1026'; fx.lineWidth = 2; fx.beginPath(); fx.arc(sx, sy, 13, 0, 7); fx.stroke(); fx.beginPath(); fx.moveTo(sx, sy); fx.lineTo(qx, qy); fx.stroke();
    fx.save(); fx.beginPath(); fx.arc(qx, qy, r, 0, 7); fx.fillStyle = '#16265a'; fx.fill(); fx.clip(); fx.translate(qx, qy); fx.scale(r, r);
    const air = (y, amp) => { fx.beginPath(); for (let i = 0; i <= 40; i++) { const x = -1 + i / 20; const yy = y + amp(x) * Math.sin(x * 9 - time * 5 + y * 20) * .03; i ? fx.lineTo(x, yy) : fx.moveTo(x, yy); } fx.stroke(); };
    fx.lineCap = 'round';
    if (part === 0) {
      fx.strokeStyle = 'rgba(190,212,255,.6)'; fx.lineWidth = .014; for (let i = 0; i < 9; i++) air(-.9 + i * .1, (x) => .5 + x * .3);
      fx.fillStyle = '#6b5140'; fx.fillRect(-1, .28, 2, 1); fx.fillStyle = '#2a2230'; for (let i = 0; i < 5; i++) fx.fillRect(-1 + i * .45, .28, .2, 1);
      for (let i = 0; i < 26; i++) { const x = -1.02 + i * .08, s = Math.sin(time * 3 + i * .5) * .012; fx.strokeStyle = i % 2 ? '#e0c49a' : '#c9a878'; fx.lineWidth = .034; fx.beginPath(); fx.moveTo(x, .32); fx.bezierCurveTo(x, .05, x + .03 + s, -.1, x + .13 + s, -.17); fx.stroke(); }
    } else if (part === 1) {
      fx.fillStyle = '#4a372f'; fx.fillRect(-1, -1, 2, 2);
      for (let j = 0; j < 17; j++) for (let i = 0; i < 30; i++) { const x = -1.05 + i * .072 + (j % 2) * .036, y = -.95 + j * .13, s = Math.sin(time * 2 + x * 4 + y * 3) * .035; fx.strokeStyle = `rgba(${200 + (i * 7 + j * 5) % 40},${170 + (i * 5) % 30},${125 + j * 2},.85)`; fx.lineWidth = .02; fx.beginPath(); fx.moveTo(x, y + .12); fx.quadraticCurveTo(x + .01, y, x + .05 + s, y - .07); fx.stroke(); }
    } else {
      fx.fillStyle = '#6b5140'; fx.fillRect(-1, -1, .85, 2); fx.fillStyle = '#2a2230'; for (let i = 0; i < 4; i++) fx.fillRect(-1, -.85 + i * .5, .85, .22);
      for (let i = 0; i < 44; i++) { const y = -1 + i * .046, l = .34 + .2 * Math.abs(Math.sin(i * 5.1)), s = Math.sin(time * 2.4 + i * .3) * .05; fx.strokeStyle = i % 3 ? '#cfae80' : '#a88660'; fx.lineWidth = .02; fx.beginPath(); fx.moveTo(-.18, y); fx.bezierCurveTo(.05, y, .1 + l * .4, y + .03 + s, .02 + l, y + .07 + s); fx.stroke(); }
      fx.strokeStyle = 'rgba(190,212,255,.55)'; fx.lineWidth = .014; for (let i = 0; i < 12; i++) { fx.beginPath(); fx.moveTo(.5, -.8 + i * .14); fx.lineTo(1, -.8 + i * .14 + Math.sin(time * 2 + i) * .01); fx.stroke(); }
    }
    fx.restore(); fx.strokeStyle = '#0a1026'; fx.lineWidth = 2; fx.beginPath(); fx.arc(qx, qy, r, 0, 7); fx.stroke();
  };

  /* ---------- Sound ----------
     Filtered noise shaped like wingbeats: loud and sharp for the pigeon, slow and nearly nothing for the owl. */
  const birds = { pigeon: { beats: 9, gap: .2, loud: .5, cut: 2600, sharp: 7 }, owl: { beats: 4, gap: .48, loud: .022, cut: 420, sharp: 3 } };
  let audio = null;
  const level = (b, s) => { const n = Math.floor(s / b.gap), k = s / b.gap - n; return n < 0 || n >= b.beats ? 0 : Math.pow(Math.sin(PI * k), b.sharp) + .28 * Math.pow(Math.sin(PI * ((k + .5) % 1)), b.sharp * 2); };
  const lanes = [...document.querySelectorAll('.bird')].map((el) => {
    const b = birds[el.dataset.bird], c = el.querySelector('canvas'), x = c.getContext('2d'); let from = -1;
    const wave = (now) => {
      const k = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight, len = 2.05; if (!w) return;
      if (c.width !== Math.round(w * k)) { c.width = Math.round(w * k); c.height = Math.round(h * k); }
      const at = from < 0 ? -1 : (now - from) / 1000; if (at > len) { from = -1; el.classList.remove('on'); }
      x.setTransform(k, 0, 0, k, 0, 0); x.clearRect(0, 0, w, h);
      for (let i = 0; i < w; i += 5) { const s = i / w * len, j = Math.abs(Math.sin(i * 7.7) * Math.cos(i * 1.3)), a = Math.max(1.5, level(b, s) * (.45 + .55 * j) * h * .46 * (el.dataset.bird === 'owl' ? .07 : 1)); x.fillStyle = at >= 0 && s <= at ? '#f4a81d' : 'rgba(220,229,247,.6)'; x.fillRect(i, h / 2 - a, 2.6, a * 2); }
    };
    el.addEventListener('click', () => {
      from = performance.now(); lanes.forEach((l) => { if (l.el !== el) l.stop(); }); el.classList.add('on');
      try {
        audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume();
        const n = audio.sampleRate * 2.1, buf = audio.createBuffer(1, n, audio.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * level(b, i / audio.sampleRate);
        const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain(); s.buffer = buf; f.type = 'lowpass'; f.frequency.value = b.cut; g.gain.value = b.loud; s.connect(f).connect(g).connect(audio.destination); s.start();
      } catch (err) { /* no sound here: the drawing still plays */ }
      if (calm.matches) { const run = (t) => { wave(t); if (from >= 0) requestAnimationFrame(run); }; requestAnimationFrame(run); }
    });
    return { el, wave, stop: () => { from = -1; el.classList.remove('on'); } };
  });

  /* ---------- Giant eye ---------- */
  const ev = $('#eyeView'), ex = ev.getContext('2d'), dim = $('#light'); let open = .5, seenE = false, seenS = false;
  const names = () => { const v = +dim.value; return v < 20 ? 'noon' : v < 45 ? 'late afternoon' : v < 70 ? 'dusk' : v < 90 ? 'moonlight' : 'midnight'; };
  dim.addEventListener('input', () => { $('#lightOut').textContent = names(); dim.setAttribute('aria-valuetext', names()); if (calm.matches) { open = dim.value / 100; giant(0); } });
  dim.setAttribute('aria-valuetext', 'dusk');
  const giant = () => {
    const k = Math.min(devicePixelRatio || 1, 2), w = ev.clientWidth, h = ev.clientHeight; if (!w) return;
    if (ev.width !== Math.round(w * k) || ev.height !== Math.round(h * k)) { ev.width = Math.round(w * k); ev.height = Math.round(h * k); }
    open += (dim.value / 100 - open) * .09; const small = w <= 760, r = small ? w * .46 : Math.min(h * .56, w * .27), cx = small ? w * .5 : w * .79, cy = small ? w * .5 : h * .5;
    ex.setTransform(k, 0, 0, k, 0, 0);
    const g = ex.createRadialGradient(cx, cy, r * .8, cx, cy, Math.max(w, h)); g.addColorStop(0, '#d9820c'); g.addColorStop(.35, '#f4a81d'); g.addColorStop(1, '#f8bd45'); ex.fillStyle = g; ex.fillRect(0, 0, w, h);
    for (let ring = 0; ring < 3; ring++) for (let i = 0; i < 90; i++) { const a = i / 90 * 2 * PI + ring * .035; put(ex, F.rim[0], cx + Math.cos(a) * r * (1.0 - ring * .03), cy + Math.sin(a) * r * (1.0 - ring * .03), r * (.24 - ring * .05), r * .09, a - PI / 2); }
    ex.save(); ex.translate(cx, cy); iris(ex, r, open, 0, 0, 0, true); ex.restore();
  };

  /* ---------- Run ---------- */
  const watchView = (el, set) => new IntersectionObserver(([e]) => { set(e.isIntersecting); dirty(); }, { rootMargin: '60px' }).observe(el);
  watchView(cv, (v) => { vis = v; }); watchView(fv, (v) => { seenF = v; }); watchView(ev, (v) => { seenE = v; }); watchView($('.birds'), (v) => { seenS = v; });
  const all = (t) => { if (vis && back) draw(t); if (seenF) closeUp(t); if (seenS) lanes.forEach((l) => l.wave(t)); if (seenE) giant(t); };
  const loop = (t) => { if (!home.hidden && !document.hidden && !calm.matches) all(t); requestAnimationFrame(loop); };
  dirty = () => { if (calm.matches) requestAnimationFrame(() => { zoom = 1; all(0); }); };
  wake = () => { size(); dirty(); };
  addEventListener('resize', wake); calm.addEventListener('change', wake);
  const start = () => {
    size(); requestAnimationFrame(loop); dirty();
    usePhoto('#owl-photo', (img) => { owlPhoto = { img, eyes: img.dataset.eyes.split(' ').map(Number) }; });
    usePhoto('#feather-photo', (img) => { wingPhoto = img; });
  };
  document.fonts.load('100px "Dela Gothic One"', 'OWL').then(start, start);
})();
