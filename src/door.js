import gsap from 'gsap';
import { counters, facts } from './data.js';

/* Why me: blue panel → arch doorway → counters → doors swing open → About → doors close → fade. */
export function initDoor({ RM, MOBILE, story, setTheme }) {
  const sc = document.querySelector('#s-door');
  const blue = sc.querySelector('.door-blue');
  const about = sc.querySelector('.about');
  const aboutInner = sc.querySelector('.about-inner');
  const leaves = sc.querySelector('.leaves');
  const [leafL, leafR] = sc.querySelectorAll('.leaf');
  const content = sc.querySelector('.arch-content');
  const hint = sc.querySelector('.door-hint');
  const lines = sc.querySelector('.counter-lines');
  const wrap = sc.querySelector('.counters');

  // facts grid
  sc.querySelector('.facts').innerHTML = facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
  // counters
  const cEls = counters.map((c) => {
    const el = document.createElement('div');
    el.className = 'counter';
    el.innerHTML = `<div class="num"><span>0</span></div><span class="mono">${c.label}</span>`;
    wrap.append(el);
    return el;
  });

  if (RM) {
    const row = document.createElement('div');
    row.className = 'counters-static';
    counters.forEach((c, i) => { const el = cEls[i].cloneNode(true); el.querySelector('span').textContent = c.n; row.append(el); });
    blue.after(row);
    return;
  }

  // geometry of the arch, in px
  let A;
  function measure() {
    const W = innerWidth, H = innerHeight;
    const w = MOBILE ? Math.min(W * 0.66, 300) : Math.min(W * 0.32, 440);
    const h = MOBILE ? H * 0.5 : H * 0.72;
    const top = MOBILE ? H * 0.25 : (H - h) / 2 + H * 0.03;
    const left = (W - w) / 2;
    A = { W, H, w, h, top, left, right: W - left - w, bottom: H - top - h };
    gsap.set(leaves, { left, top, width: w, height: h });
    leafL.style.borderRadius = `${w / 2}px 0 0 0`;
    leafR.style.borderRadius = `0 ${w / 2}px 0 0`;
    gsap.set(content, { left: left + w / 2, top: top + h * 0.56, width: w * 0.84, xPercent: -50, yPercent: -50 });
    layoutCounters();
  }
  const archClip = () => `inset(${A.top}px ${A.right}px ${A.bottom}px ${A.left}px round ${A.w / 2}px ${A.w / 2}px 0px 0px)`;
  const fullClip = 'inset(0px 0px 0px 0px round 0px 0px 0px 0px)';

  function layoutCounters() {
    const { W, H, top, left, w, h } = A;
    const cw = MOBILE ? W * 0.4 : 220, gap = MOBILE ? 0 : 60;
    const pos = MOBILE
      ? [[W * 0.05, H * 0.1], [W * 0.55, H * 0.1], [W * 0.05, top + h + H * 0.04], [W * 0.55, top + h + H * 0.04]]
      : [[left - cw - gap - 40, top + h * 0.12], [left + w + gap + 40, top + h * 0.12], [left - cw - gap - 40, top + h * 0.66], [left + w + gap + 40, top + h * 0.66]];
    // anchor on the arch for each counter
    const anchors = MOBILE
      ? [[left + w * 0.2, top + w * 0.12], [left + w * 0.8, top + w * 0.12], [left + w * 0.2, top + h], [left + w * 0.8, top + h]]
      : [[left + 4, top + w / 2 + h * 0.05], [left + w - 4, top + w / 2 + h * 0.05], [left, top + h * 0.75], [left + w, top + h * 0.75]];
    lines.setAttribute('viewBox', `0 0 ${W} ${H}`);
    lines.innerHTML = '';
    cEls.forEach((el, i) => {
      const [x, y] = pos[i];
      Object.assign(el.style, { left: x + 'px', top: y + 'px', width: cw + 'px', textAlign: !MOBILE && i % 2 === 0 ? 'right' : 'left' });
      const sx = MOBILE ? x + cw * (i % 2 ? 0.2 : 0.8) : i % 2 ? x - 12 : x + cw + 12;
      const sy = MOBILE ? (i < 2 ? y + 92 : y - 10) : y + 44;
      const [ax, ay] = anchors[i];
      const p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      p.setAttribute('d', `M${sx} ${sy} C ${(sx + ax) / 2} ${sy}, ${(sx + ax) / 2} ${ay}, ${ax} ${ay}`);
      lines.append(p);
      const len = p.getTotalLength();
      p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
      el._line = p; el._len = len;
    });
  }
  measure();

  const nums = counters.map(() => ({ v: 0 }));
  const theme = (s) => {
    if (!s.isActive) return;
    const u = s.progress * 11;
    setTheme(u < 1.7 ? 'light' : u < 5.6 ? 'dark' : u < 8.6 ? 'light' : 'dark');
  };
  const tl = story(sc, { onUpdate: theme, onToggle: theme });

  tl.set(about, { clipPath: archClip })
    // 0–1: full blue with WHY
    .fromTo('.why-word', { scale: 1.12 }, { scale: 1, duration: 1.4 }, 0)
    // 1–2.2: shrink into the arch
    .fromTo(blue, { clipPath: fullClip }, { clipPath: archClip, duration: 1.2, ease: 'power2.inOut' }, 1)
    .to(['.why-word', '.grid4'], { opacity: 0, duration: 0.8 }, 1.2)
    .fromTo(content, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6 }, 2.0);
  // 2.4–3.6: counters + drawn lines
  cEls.forEach((el, i) => {
    const t = 2.4 + i * 0.25;
    tl.fromTo(el, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.4 }, t)
      .to(el._line, { strokeDashoffset: 0, duration: 0.6 }, t)
      .to(nums[i], { v: counters[i].n, duration: 0.8, ease: 'power1.out', onUpdate: () => (el.querySelector('span').textContent = Math.round(nums[i].v)) }, t);
  });
  tl.to(hint, { opacity: 1, duration: 0.3 }, 3.6)
    // 4–4.3: content leaves, door becomes two leaves
    .to([content, hint], { opacity: 0, duration: 0.3 }, 4.0)
    .set(leaves, { visibility: 'visible' }, 4.3)
    .set(blue, { visibility: 'hidden' }, 4.3)
    // 4.3–5.5: leaves swing open in 3D
    .to(leafL, { rotateY: -108, duration: 1.2, ease: 'power2.in' }, 4.3)
    .to(leafR, { rotateY: 108, duration: 1.2, ease: 'power2.in' }, 4.3)
    .to('.leaf .shade', { opacity: 0.75, duration: 1.2 }, 4.3)
    .to([wrap, lines], { opacity: 0.25, duration: 0.8 }, 4.5)
    // 5.3–6.5: walk through the doorway
    .to(about, { clipPath: fullClip, duration: 1.2, ease: 'power2.in' }, 5.3)
    .to(leaves, { scale: 2.8, duration: 1.2, ease: 'power2.in' }, 5.3)
    .to(leaves, { opacity: 0, duration: 0.55 }, 5.3)
    .to([wrap, lines], { scale: 1.8, opacity: 0, duration: 0.9, ease: 'power2.in' }, 5.3)
    .fromTo(aboutInner, { scale: 0.86, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out' }, 5.3)
    // 6.5–8: hold About
    .to({}, { duration: 1.5 }, 6.5)
    // 8–9: doorway narrows back to the arch
    .to(about, { clipPath: archClip, duration: 1, ease: 'power2.inOut' }, 8)
    .to(aboutInner, { scale: 0.86, opacity: 0.5, duration: 1 }, 8)
    .to(leaves, { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' }, 8)
    // 9–10: leaves swing closed
    .to([leafL, leafR], { rotateY: 0, duration: 1, ease: 'power2.out' }, 9)
    .to('.leaf .shade', { opacity: 0, duration: 1 }, 9)
    // 10–11: the closed door fades into the dark
    .to(leaves, { opacity: 0, scale: 0.9, duration: 1 }, 10)
    .set(about, { visibility: 'hidden' }, 10.4)
    .to({}, { duration: 0.01 }, 11);

  addEventListener('resize', () => { measure(); tl.invalidate(); });
}
