import gsap from 'gsap';
import { journey } from './data.js';

/* Dial: year ring with quarter ticks; a hand turns to each milestone, the arc fills white. */
export function initJourney({ RM, story }) {
  const sc = document.querySelector('#s-journey');
  const { start, end, steps } = journey;
  const span = end - start;
  const ang = (yr) => ((yr - start) / span) * 360;
  const R = 200, C = 2 * Math.PI * R;
  const ticks = sc.querySelector('.dial-ticks');
  let svg = '';
  for (let q = 0; q < span * 4; q++) {
    const a = (q / (span * 4)) * Math.PI * 2 - Math.PI / 2, year = q % 4 === 0;
    const r1 = 214, r2 = year ? 236 : 224;
    svg += `<line x1="${Math.cos(a) * r1}" y1="${Math.sin(a) * r1}" x2="${Math.cos(a) * r2}" y2="${Math.sin(a) * r2}" stroke-width="${year ? 2 : 1}" opacity="${year ? 1 : 0.5}"/>`;
    if (year) svg += `<text x="${Math.cos(a) * 252}" y="${Math.sin(a) * 252}">${start + q / 4}</text>`;
  }
  ticks.innerHTML = svg;
  const fill = sc.querySelector('.dial-fill');
  fill.style.strokeDasharray = `0 ${C}`;
  const hand = sc.querySelector('.dial-hand');
  const year = sc.querySelector('.dial-year');
  const ms = sc.querySelector('.milestone');
  const [period, title, place, line] = ['.ms-period', '.ms-title', '.ms-place', '.ms-line'].map((s) => sc.querySelector(s));
  [period, title, place, line].forEach((e) => e.classList.add('swap'));
  const dots = sc.querySelector('.ms-dots');
  dots.innerHTML = steps.map(() => '<li></li>').join('');

  let cur = -1;
  function show(i) {
    if (i === cur) return;
    const first = cur < 0; cur = i;
    const s = steps[i];
    const apply = () => {
      period.textContent = s.period; title.textContent = s.title; place.textContent = s.place; line.textContent = s.line;
      year.textContent = s.year;
      [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
      ms.classList.remove('out');
    };
    if (first) return apply();
    ms.classList.add('out');
    clearTimeout(show.t); show.t = setTimeout(apply, 280);
  }

  const state = { a: 0 };
  const render = () => {
    gsap.set(hand, { rotation: state.a, svgOrigin: '0 0' });
    fill.style.strokeDasharray = `${(state.a / 360) * C} ${C}`;
  };

  if (RM) {
    state.a = ang(steps[steps.length - 1].at); render(); show(steps.length - 1);
    // list every milestone under the dial
    ms.insertAdjacentHTML('beforeend', `<ol style="margin-top:30px;list-style:none;display:grid;gap:14px">${steps.map((s) => `<li><span class="mono">${s.period}</span> — <b>${s.title}</b>, ${s.place}. ${s.line}</li>`).join('')}</ol>`);
    return;
  }

  const tl = story(sc, {
    scrub: 0.5,
    onUpdate: (st) => show(Math.min(steps.length - 1, Math.floor(st.progress * steps.length * 0.999 + 0.25))),
  });
  // hand turns, then holds, at each milestone
  steps.forEach((s, i) => {
    tl.to(state, { a: ang(s.at), duration: 0.6, ease: 'power2.inOut', onUpdate: render }, i)
      .to({}, { duration: 0.4 }, i + 0.6);
  });
  show(0); render();
}
