import gsap from 'gsap';
import { achievements, register } from './data.js';

const pad = (n) => String(n).padStart(2, '0');

export function initRecog({ RM, story }) {
  const sc = document.querySelector('#s-recog');
  const numWrap = sc.querySelector('.ach-num');
  const n = sc.querySelector('.ach-num .n'), suf = sc.querySelector('.ach-num .suf');
  const cap = sc.querySelector('.ach-cap'), sub = sc.querySelector('.ach-sub');
  const count = sc.querySelector('.ach-count'), bar = sc.querySelector('.ach-bar i');
  const list = sc.querySelector('.reg-list'), regCount = sc.querySelector('.reg-count');
  const A = achievements.length, R = register.length;

  list.innerHTML = register.map(([name, by], i) => `<li><span class="n">${pad(i + 1)}</span><span>${name}</span><span class="by">${by}</span></li>`).join('');
  const rows = [...list.children];

  const val = { v: 0 };
  let cur = -1;
  function showAch(i) {
    if (i === cur) return; cur = i;
    const a = achievements[i];
    count.textContent = `${pad(i + 1)} / ${pad(A)} · Achievements`;
    cap.textContent = a.cap; sub.textContent = a.sub; suf.textContent = a.suffix;
    gsap.fromTo(numWrap, { yPercent: 100 }, { yPercent: 0, duration: 0.7, ease: 'power3.out', overwrite: true });
    gsap.fromTo([cap, sub], { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, overwrite: true });
    val.v = 0;
    gsap.to(val, { v: a.n, duration: 0.9, ease: 'power2.out', overwrite: true, onUpdate: () => (n.textContent = Math.round(val.v)) });
  }
  let shown = -1;
  function showRows(k) {
    if (k === shown) return; shown = k;
    rows.forEach((r, i) => { r.classList.toggle('on', i < k); r.classList.toggle('new', i === k - 1); });
    regCount.textContent = `${k} / ${R}`;
  }

  if (RM) {
    sc.querySelector('.ach').innerHTML = `<p class="mono ach-count">${pad(A)} Achievements</p>` + achievements.map((a) => `<p class="serif" style="font-size:28px;margin-top:16px">${a.n}${a.suffix} · ${a.cap}</p><p class="mono dim">${a.sub}</p>`).join('');
    showRows(R);
    return;
  }

  story(sc, {
    scrub: true,
    onUpdate: (s) => {
      const p = s.progress;
      showAch(Math.min(A - 1, Math.floor(p * A)));
      showRows(Math.min(R, Math.ceil(p * R * 1.08)));
      gsap.set(bar, { width: `${((p * A) % 1 || (p >= 1 ? 1 : 0)) * 100}%` });
    },
  });
  showAch(0); showRows(0);
}
