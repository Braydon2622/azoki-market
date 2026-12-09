/* Azoki Market: the figure's 360° turntable, the poster loupe and the trailer reel. */
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const N = 36;

  /* ---------- 360° turntable: 36 real renders of the figure, drag or use the arrow keys ---------- */
  function spin(el) {
    if (!el || el.dataset.ready) return; el.dataset.ready = '1';
    const base = el.dataset.spin;
    el.setAttribute('role', 'slider'); el.tabIndex = 0;
    el.setAttribute('aria-label', 'Turn the figure. Drag, or use the left and right arrow keys.');
    el.setAttribute('aria-valuemin', '0'); el.setAttribute('aria-valuemax', '359');
    el.innerHTML = '<img alt="The vinyl figure, turning" draggable="false"><span class="spin-deg" aria-hidden="true">000°</span><span class="spin-hint" aria-hidden="true">drag to turn</span>';
    const img = $('img', el), deg = $('.spin-deg', el);
    const frames = [];
    for (let i = 0; i < N; i++) { const im = new Image(); im.decoding = 'async'; im.src = base + 's' + String(i).padStart(2, '0') + '.webp'; frames.push(im); }
    let a = 0, shown = -1, auto = !calm, drag = null, vel = 0, last = 0;
    function show() {
      const i = ((Math.round(a / (360 / N)) % N) + N) % N;
      if (i !== shown) { img.src = frames[i].src; shown = i; }
      const d = ((Math.round(a) % 360) + 360) % 360;
      deg.textContent = String(d).padStart(3, '0') + '°'; el.setAttribute('aria-valuenow', d);
    }
    function tick(t) {
      const dt = Math.min(64, t - (last || t)); last = t;
      if (!drag) {
        if (Math.abs(vel) > .02) { a += vel * dt; vel *= Math.pow(.94, dt / 16); }
        else if (auto && el.classList.contains('in-view')) a += dt * .018;
      }
      show(); requestAnimationFrame(tick);
    }
    el.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, a, t: e.timeStamp }; vel = 0; auto = false; el.classList.add('held'); el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', (e) => {
      if (!drag) return;
      const na = drag.a - (e.clientX - drag.x) * .55, dt = Math.max(1, e.timeStamp - drag.t);
      vel = (na - a) / dt * .9; a = na; drag.t = e.timeStamp;
    });
    const up = () => { drag = null; el.classList.remove('held'); };
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); auto = false; vel = 0; a += (e.key === 'ArrowLeft' ? 10 : -10); }
    });
    new IntersectionObserver((es) => es.forEach((x) => el.classList.toggle('in-view', x.isIntersecting)), { threshold: .2 }).observe(el);
    show(); requestAnimationFrame(tick);
  }
  window.__spin = spin;
  $$('[data-spin]').forEach(spin);

  /* ---------- poster loupe: hover a poster and the close-up shows the letters it is made of ---------- */
  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const pic = e.target.closest && e.target.closest('[data-zoom]');
    $$('.card-pic.looking').forEach((x) => { if (x !== pic) x.classList.remove('looking'); });
    if (!pic) return;
    const r = pic.getBoundingClientRect(), lp = $('.loupe', pic);
    const fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
    if (!lp.style.backgroundImage) lp.style.backgroundImage = 'url(' + pic.dataset.zoom + ')';
    lp.style.left = (fx * 100) + '%'; lp.style.top = (fy * 100) + '%';
    lp.style.backgroundPosition = (fx * 100) + '% ' + (fy * 100) + '%';
    pic.classList.add('looking');
  }, { passive: true });

  /* ---------- the trailer, with sound ---------- */
  const reel = $('#reel');
  if (reel) {
    const v = $('video', reel);
    $$('[data-reel]').forEach((b) => b.addEventListener('click', () => { reel.showModal(); v.currentTime = 0; v.muted = false; v.play().catch(() => {}); }));
    reel.addEventListener('close', () => v.pause());
    reel.addEventListener('click', (e) => { if (e.target === reel) reel.close(); });
    $('.reel-x', reel).addEventListener('click', () => reel.close());
  }

  /* ---------- phones: a buy pill once the hero has scrolled away ---------- */
  const pill = $('#pill'), hero = $('#figure');
  if (pill && hero) new IntersectionObserver((es) => es.forEach((x) => pill.classList.toggle('on', !x.isIntersecting)), { threshold: 0 }).observe(hero);
})();

/* ---------- the grove hero: the right loop for the screen, the height under the header, and the score ---------- */
(() => {
  const world = document.getElementById('figure');
  if (!world || !world.classList.contains('world')) return;
  const v = world.querySelector('.world-video');
  const fit = () => {
    const nav = document.getElementById('nav'), bar = document.querySelector('.bar');
    const top = (bar ? bar.offsetHeight : 0) + (nav ? nav.offsetHeight : 0);
    document.documentElement.style.setProperty('--top', top + 'px');
  };
  fit(); addEventListener('resize', fit);
  const tall = matchMedia('(max-width: 900px), (max-aspect-ratio: 4/5)');
  const pick = () => {
    const src = tall.matches ? v.dataset.tall : v.dataset.wide;
    if (tall.matches && v.dataset.tallPoster) v.poster = v.dataset.tallPoster;
    if (v.getAttribute('src') !== src) { v.src = src; v.load(); }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) v.play().catch(() => {});
  };
  pick(); tall.addEventListener('change', pick);
  v.addEventListener('error', () => { if (v.dataset.tall && v.getAttribute('src') !== v.dataset.tall) { v.src = v.dataset.tall; v.play().catch(() => {}); } });
  const a = document.getElementById('worldAudio'), b = document.getElementById('worldSound');
  if (a && b) {
    a.volume = 0.6;
    b.addEventListener('click', () => {
      const on = b.getAttribute('aria-pressed') !== 'true';
      b.setAttribute('aria-pressed', String(on));
      b.querySelector('.lbl').textContent = on ? 'Sound on' : 'Sound off';
      if (on) a.play().catch(() => {}); else a.pause();
    });
    document.querySelectorAll('[data-reel]').forEach((x) => x.addEventListener('click', () => {
      if (!a.paused) { a.pause(); b.setAttribute('aria-pressed', 'false'); b.querySelector('.lbl').textContent = 'Sound off'; }
    }));
  }
})();
