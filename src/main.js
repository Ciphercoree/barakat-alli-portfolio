import '@fontsource-variable/newsreader';
import '@fontsource-variable/newsreader/wght-italic.css';
import '@fontsource-variable/inter-tight';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import '@fontsource/mrs-saint-delafield';
import './style.css';

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initHero } from './hero.js';
import { initDoor } from './door.js';
import { initWork } from './work.js';
import { initCore } from './core.js';
import { initSkills } from './skills.js';
import { initJourney } from './journey.js';
import { initRecog } from './recog.js';
import { initContact } from './contact.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const RM = matchMedia('(prefers-reduced-motion: reduce)').matches || new URLSearchParams(location.search).has('rm');
export const MOBILE = matchMedia('(max-width: 900px)').matches;
document.documentElement.classList.toggle('rm', RM);

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- smooth scroll ---------- */
let lenis = null;
if (!RM) {
  lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 0.9, touchMultiplier: 1.4 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------- scene sizing: panel + story + overlap with the next scene ---------- */
const scenes = $$('.scene');
function sizeScenes() {
  if (RM) return;
  scenes.forEach((sc) => {
    const story = +sc.dataset.story || 0;
    const tail = sc.hasAttribute('data-last') ? 0 : 100;
    sc.style.height = `calc(${100 + story + tail} * 1lvh)`;
  });
}
sizeScenes();
const panelH = () => $('.panel').offsetHeight;
export const storyLen = (sc) => sc.offsetHeight - panelH() * (sc.hasAttribute('data-last') ? 1 : 2);
export const sceneTop = (sc) => sc.getBoundingClientRect().top + window.scrollY;

/** Scrubbed story timeline for a scene: plays while its panel is stuck. */
export function story(sc, opts = {}) {
  const tl = gsap.timeline({ defaults: { ease: 'none' } });
  ScrollTrigger.create({
    trigger: sc, start: 'top top', end: () => '+=' + Math.max(1, storyLen(sc)),
    scrub: opts.scrub ?? 0.6, animation: tl, onUpdate: opts.onUpdate, onToggle: opts.onToggle,
    invalidateOnRefresh: true,
  });
  return tl;
}

/* ---------- "page rises over page": sink the previous panel ---------- */
if (!RM) {
  scenes.forEach((sc, i) => {
    if (!i) return;
    const prev = $('.sinker', scenes[i - 1]);
    if (!prev) return;
    gsap.fromTo(prev, { scale: 1, '--dark': 0 }, {
      scale: 0.92, '--dark': 0.6, ease: 'none',
      scrollTrigger: { trigger: sc, start: 'top bottom', end: 'top top', scrub: true },
    });
  });
}

/* ---------- nav theme + active link ---------- */
const nav = $('.nav');
export const setTheme = (t) => { if (nav.dataset.theme !== t) nav.dataset.theme = t; };
const linkFor = { 's-hero': null, 's-door': 'about', 's-work': 'work', 's-core': 'projects', 's-skills': 'skills', 's-journey': 'journey', 's-recog': 'journey', 's-contact': 'contact' };
scenes.forEach((sc) => {
  const bg = $('.panel', sc).dataset.bg;
  ScrollTrigger.create({
    trigger: sc, start: 'top 40px', end: 'bottom 40px',
    onToggle: (self) => {
      if (!self.isActive) return;
      if (sc.id !== 's-door') setTheme(bg === 'dark' ? 'dark' : 'light');
      $$('.menu a').forEach((a) => a.classList.toggle('on', a.dataset.jump === linkFor[sc.id]));
    },
  });
});

/* ---------- menu jumps land inside pinned stories ---------- */
const jumpPoints = {
  top: () => 0,
  about: () => sceneTop($('#s-door')) + storyLen($("#s-door")) * 0.66,
  work: () => sceneTop($('#s-work')) + 2,
  projects: () => sceneTop($('#s-core')) + 2,
  skills: () => sceneTop($('#s-skills')) + 2,
  journey: () => sceneTop($('#s-journey')) + 2,
  contact: () => sceneTop($('#s-contact')) + 2,
};
export function jump(key) {
  const y = jumpPoints[key]?.() ?? 0;
  if (RM) { const el = { top: '#top', about: '#about' }[key]; (el ? $(el) : $(`#${key}`))?.scrollIntoView(); return; }
  lenis.scrollTo(y, { duration: Math.min(2.6, 0.8 + Math.abs(y - scrollY) / 9000), easing: (t) => 1 - Math.pow(1 - t, 4) });
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-jump]');
  if (!a) return;
  e.preventDefault();
  nav.classList.remove('open');
  $('.burger').setAttribute('aria-expanded', 'false');
  jump(a.dataset.jump);
});
$('.burger').addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  $('.burger').setAttribute('aria-expanded', String(open));
});

/* ---------- sections ---------- */
const ctx = { RM, MOBILE, story, storyLen, setTheme, jump, lenis };
initHero(ctx);
initDoor(ctx);
initWork(ctx);
initCore(ctx);
initSkills(ctx);
initJourney(ctx);
initRecog(ctx);
initContact(ctx);

/* ---------- load-in ---------- */
document.fonts.ready.then(() => {
  ScrollTrigger.refresh();
  if (RM) { $('.veil').remove(); return; }
  const tl = gsap.timeline();
  tl.to('.veil', { opacity: 0, duration: 0.9, ease: 'power2.out', onComplete: () => $('.veil').remove() })
    .from('.hero-title .line', { yPercent: 110, duration: 1.1, stagger: 0.12, ease: 'power4.out' }, 0.25)
    .from('.hello', { opacity: 0, y: 10, duration: 0.8 }, 0.3)
    .from('.portrait', { opacity: 0, y: 30, duration: 1.2, ease: 'power3.out' }, 0.2)
    .from(['.hero-pill', '.hero-quote'], { opacity: 0, y: 24, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, 0.75);
});
window.addEventListener('resize', () => { sizeScenes(); });

if (import.meta.env.DEV) {
  // dev helper: __go('#s-door', 0.5) jumps to a point inside a scene's story
  window.__go = (id, f = 0) => {
    const sc = $(id); const y = sceneTop(sc) + storyLen(sc) * f;
    lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y);
    ScrollTrigger.update();
  };
}
