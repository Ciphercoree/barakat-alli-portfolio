import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { films as data } from './data.js';
import { Film } from './screens.js';

const pad = (n) => String(n).padStart(2, '0');

/* Work studio: films travel along a curved reel with floor reflections. */
export function initWork({ RM, MOBILE, story }) {
  const sc = document.querySelector('#s-work');
  const reel = sc.querySelector('.reel');
  const cur = sc.querySelector('.work-count .cur');
  const kind = sc.querySelector('.work-kind'), title = sc.querySelector('.work-title'), line = sc.querySelector('.work-line');
  const N = data.length;
  sc.querySelector('.work-count .dim').textContent = '/ ' + pad(N);

  const items = data.map((d) => {
    const el = document.createElement('div');
    el.className = 'film';
    const film = new Film(d.id, MOBILE ? 480 : 640, MOBILE ? 285 : 380);
    film.canvas.setAttribute('aria-label', `${d.title}: ${d.line}`);
    film.canvas.setAttribute('role', 'img');
    const refl = document.createElement('canvas');
    refl.className = 'refl'; refl.width = film.canvas.width; refl.height = film.canvas.height;
    el.append(film.canvas, refl);
    reel.append(el);
    const rctx = refl.getContext('2d');
    return { el, film, refl, rctx, d: 0 };
  });
  const mirror = (it) => { it.rctx.clearRect(0, 0, it.refl.width, it.refl.height); it.rctx.drawImage(it.film.canvas, 0, 0); };
  items.forEach(mirror);

  let idx = -1;
  function setMeta(i) {
    if (i === idx) return; idx = i;
    const d = data[i];
    cur.textContent = pad(i + 1);
    gsap.fromTo([kind, title, line], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, overwrite: true });
    kind.textContent = d.kind; title.textContent = d.title; line.textContent = d.line;
  }
  setMeta(0);

  // lightbox
  const lb = document.querySelector('.lightbox');
  let lbFilm = null, lbRaf = 0;
  sc.querySelector('.work-full').addEventListener('click', () => {
    const d = data[idx];
    lbFilm = new Film(d.id, 1280, 760);
    lb.querySelector('.lb-stage').replaceChildren(lbFilm.canvas);
    lb.querySelector('.lb-title').textContent = d.title;
    lb.hidden = false;
    gsap.fromTo(lb, { opacity: 0 }, { opacity: 1, duration: 0.35 });
    let last = performance.now();
    const loop = (now) => { lbRaf = requestAnimationFrame(loop); lbFilm.tick((now - last) / 1000); last = now; };
    if (!RM) lbRaf = requestAnimationFrame(loop);
    lb.querySelector('.lb-close').focus();
  });
  const close = () => { cancelAnimationFrame(lbRaf); lb.hidden = true; };
  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.addEventListener('click', (e) => e.target === lb && close());
  addEventListener('keydown', (e) => e.key === 'Escape' && !lb.hidden && close());

  if (RM) return;

  let p = 0;
  function layout() {
    const fw = items[0].el.offsetWidth;
    const spacing = fw * (MOBILE ? 0.92 : 0.74);
    items.forEach((it, i) => {
      const d = i - p, ad = Math.abs(d);
      it.d = d;
      const x = Math.sign(d) * spacing * Math.pow(ad, 0.82);
      const z = -Math.pow(ad, 1.25) * (MOBILE ? 160 : 260);
      const ry = gsap.utils.clamp(-72, 72, d * 34);
      gsap.set(it.el, {
        x: x - fw / 2, z, rotateY: ry,
        opacity: ad > 3 ? 0 : 1 - Math.max(0, ad - 1.4) * 0.6,
        zIndex: 100 - Math.round(ad * 10), filter: `brightness(${1 - Math.min(ad, 2) * 0.25})`,
      });
    });
  }

  story(sc, {
    scrub: 0.4,
    onUpdate: (s) => {
      const raw = s.progress * (N - 0.0001);
      const i = Math.floor(raw), f = raw - i;
      const t = gsap.utils.clamp(0, 1, (f - 0.5) / 0.5);
      p = Math.min(N - 1, i + (i < N - 1 ? gsap.parseEase('power2.inOut')(t) : 0));
      layout();
      setMeta(Math.round(p));
    },
  });
  layout();
  addEventListener('resize', layout);

  // play the films near the centre while the studio is on screen
  let active = false, acc = 0;
  ScrollTrigger.create({ trigger: sc, start: 'top 80%', end: 'bottom top', onToggle: (s) => (active = s.isActive) });
  gsap.ticker.add((_, dt) => {
    if (!active) return;
    acc += dt / 1000;
    if (acc < 1 / 30) return;
    items.forEach((it) => { if (Math.abs(it.d) < 2.2) { it.film.tick(acc); mirror(it); } });
    acc = 0;
  });
}
