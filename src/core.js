import gsap from 'gsap';
import { core, me } from './data.js';

const pad = (n) => String(n).padStart(2, '0');
const sevC = ['#2f66b8', '#4f88d8', '#84afe5', '#0a0b0f'];

/* Live product mocks: three layers per project, one per story beat. */
const mocks = {
  risk: [
    `<div class="m-h">Collecting evidence <span class="mono">scan 3 sources</span></div>
     ${['Asset inventory.xlsx', 'Access review.pdf', 'Incident log.csv', 'Vendor list.docx'].map((n, i) => `
     <div class="m-doc"><span class="ic"></span><div style="flex:1"><div style="font-size:13px;margin-bottom:6px">${n}</div><div class="bar"><i style="animation-delay:${i * 0.25}s"></i></div></div><span class="mono">${['42 assets', '18 users', '96 events', '12 vendors'][i]}</span></div>`).join('')}`,
    `<div class="m-h">Risk register <span class="mono">likelihood × impact</span></div>
     ${[['Phishing exposure', 0.9], ['Unpatched servers', 0.75], ['Weak passwords', 0.62], ['Shadow IT', 0.45], ['Backup failure', 0.3], ['Data leakage', 0.55]].map(([n, v], i) => `
     <div class="m-row" style="animation-delay:${i * 0.08}s"><span>${n}</span><span class="sev" style="background:${sevC[Math.min(3, Math.floor(v * 4))]};width:${v * 100}%"></span><span class="mono">${Math.round(v * 25)}</span></div>`).join('')}`,
    `<div class="m-ring"><svg viewBox="0 0 170 170"><circle class="t" cx="85" cy="85" r="70"/><circle class="v" cx="85" cy="85" r="70"/></svg>
     <div><p class="mono" style="font-size:9px;color:#6b6e76">Overall risk score</p><p class="m-score">72</p>
     <p style="margin:8px 0 10px;font-size:13px;color:#50535b">6 risks scored, 4 with mitigation owners.</p>
     <span class="m-chip dark">Report ready</span><span class="m-chip">Mitigation tracked</span></div></div>`,
  ],
  logs: [
    `<div class="m-h">auth.log <span class="mono">tail -f</span></div><div class="m-log">
     ${Array.from({ length: 11 }, (_, i) => { const bad = [2, 3, 4, 6, 7, 9].includes(i); return `<div class="${bad ? 'bad' : ''}">${pad(9 + (i >> 2))}:${pad(i * 5)} ${bad ? 'Failed password for admin from 10.0.4.17' : 'Accepted password for b.alli from 10.0.1.' + (20 + i)}</div>`; }).join('')}</div>`,
    `<div class="m-h">Failed logins by hour <span class="mono">7 days</span></div>
     <div class="m-heat">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, r) => `<span>${d}</span>${Array.from({ length: 12 }, (_, c) => `<i data-v="${(((r * 7 + c * 13) % 10) / 10 + (r === 5 && c > 7 ? 0.9 : 0)).toFixed(2)}"></i>`).join('')}`).join('')}</div>`,
    `<div class="m-h">Failed logins by hour <span class="mono">7 days</span></div>
     <div class="m-heat">${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, r) => `<span>${d}</span>${Array.from({ length: 12 }, (_, c) => `<i style="background:${r === 5 && c > 7 ? '#0a0b0f' : ['#eef0f3', '#d6e3f6', '#a3c4f1', '#84afe5'][((r * 7 + c * 13) % 10) >> 2]}"></i>`).join('')}`).join('')}</div>
     <div class="m-callout"><p class="mono">High risk · brute-force</p><p>214 failed attempts on <b>admin</b> from 10.0.4.17 in 9 minutes. Account flagged for review.</p></div>`,
  ],
  grc: [
    `<div class="m-h">Ask compliance <span class="mono">assistant</span></div>
     <div class="m-chat"><div class="m-bub q">Are we meeting our access control requirements this quarter?</div>
     <div class="m-bub a">Checking 6 controls against the policy register…</div></div>`,
    `<div class="m-h">Control checks <span class="mono">access control</span></div>
     ${['User access reviews completed', 'MFA enforced for admins', 'Leavers removed within 24h', 'Privileged accounts logged', 'Password policy applied', 'Exceptions documented'].map((n, i) => `
     <div class="m-ctrl"><span class="box" style="animation-delay:${i * 0.15}s"></span>${n}<span class="mono">${i === 2 ? 'partial' : 'met'}</span></div>`).join('')}`,
    `<div class="m-chat"><div class="m-bub q">Are we meeting our access control requirements this quarter?</div></div>
     <div class="m-cards">${[['5/6', 'Controls met'], ['1', 'Open finding'], ['92%', 'Evidence filed']].map(([b, l], i) => `
     <div class="m-card" style="animation-delay:${i * 0.12}s"><span class="mono">${l}</span><p class="big">${b}</p></div>`).join('')}</div>
     <p style="margin-top:14px;font-size:13px;color:#50535b">Finding: leavers are removed in 2–3 days. Owner assigned, due in 14 days.</p>`,
  ],
};

export function initCore({ RM, story, jump, lenis }) {
  const sc = document.querySelector('#s-core');
  const textWrap = sc.querySelector('.core-text');
  const body = sc.querySelector('.win-body');
  const win = sc.querySelector('.win');
  const url = sc.querySelector('.win-url');
  const count = sc.querySelector('.core-count .cur');
  const tabs = sc.querySelector('.core-tabs');

  const projEls = core.map((p, i) => {
    const el = document.createElement('article');
    el.className = 'proj';
    el.innerHTML = `
      <p class="mono kind">${p.kind}</p>
      <h3 class="serif proj-name">${p.name}</h3>
      <p class="proj-hook">${p.hook}</p>
      <div class="beats">${p.beats.map(([h, t]) => `<div class="beat"><p class="mono">${h}</p><p>${t}</p></div>`).join('')}</div>
      <div class="bdots"><i></i><i></i><i></i></div>
      <p class="mono stack">${p.stack}</p>
      <a class="pill pill-white pill-blue-ico" href="${me.github}" target="_blank" rel="noopener">
        <span class="pill-ico"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></span><span class="serif">View on GitHub</span></a>`;
    textWrap.append(el);
    const b = document.createElement('button');
    b.innerHTML = `<b>${pad(i + 1)}</b>${p.name}`;
    b.addEventListener('click', () => goto(i));
    tabs.append(b);
    return el;
  });

  if (RM) {
    // static: every project in full, each window showing its final state
    const stage = sc.querySelector('.core-stage');
    stage.replaceChildren();
    core.forEach((p, i) => {
      const w = sc.querySelector('.core-window') || null;
      const box = document.createElement('div');
      box.innerHTML = `<div class="core-window"><div class="win"><div class="win-bar"><i></i><i></i><i></i><span class="win-url mono">${p.url}</span></div><div class="win-body"><div class="m-layer on">${mocks[p.id][2]}</div></div></div></div>`;
      projEls[i].querySelectorAll('.beat').forEach((b) => b.classList.add('on'));
      stage.append(projEls[i], box);
    });
    return;
  }

  let cp = -1, cb = -1;
  function setBeat(pi, bi) {
    if (pi !== cp) {
      const prev = projEls[cp], next = projEls[pi], dir = pi > cp ? 1 : -1;
      if (prev) gsap.to(prev, { yPercent: -18 * dir, opacity: 0, duration: 0.6, ease: 'power2.in', overwrite: true });
      gsap.fromTo(next, { yPercent: 22 * dir, opacity: 0, rotateX: 14 * dir }, { yPercent: 0, opacity: 1, rotateX: 0, duration: 0.85, ease: 'power3.out', delay: prev ? 0.2 : 0, overwrite: true });
      gsap.fromTo(win, { rotateX: 10, y: 40, opacity: 0.2 }, { rotateX: 0, y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' });
      projEls.forEach((e, k) => e.style.pointerEvents = k === pi ? 'auto' : 'none');
      [...tabs.children].forEach((t, k) => t.classList.toggle('on', k === pi));
      count.textContent = pad(pi + 1);
      url.textContent = core[pi].url;
      body.innerHTML = mocks[core[pi].id].map((h) => `<div class="m-layer">${h}</div>`).join('');
      cp = pi; cb = -1;
    }
    if (bi === cb) return;
    cb = bi;
    const el = projEls[pi];
    el.querySelectorAll('.beat').forEach((b, k) => b.classList.toggle('on', k === bi));
    el.querySelectorAll('.bdots i').forEach((d, k) => d.classList.toggle('on', k <= bi));
    body.querySelectorAll('.m-layer').forEach((l, k) => l.classList.toggle('on', k === bi));
    if (core[pi].id === 'logs' && bi === 1) {
      body.querySelectorAll('.m-layer.on .m-heat i').forEach((c, k) => {
        const v = +c.dataset.v;
        setTimeout(() => (c.style.background = v > 0.95 ? '#0a0b0f' : ['#eef0f3', '#d6e3f6', '#a3c4f1', '#84afe5'][Math.min(3, Math.floor(v * 4))]), 25 * k);
      });
    }
  }
  projEls.forEach((e) => gsap.set(e, { opacity: 0 }));

  let st;
  story(sc, {
    scrub: true,
    onUpdate: (s) => {
      st = s;
      const q = Math.min(2.9999, s.progress * 3);
      const pi = Math.floor(q), bi = Math.min(2, Math.floor((q - pi) * 3.2));
      setBeat(pi, bi);
    },
  });
  setBeat(0, 0);

  function goto(i) {
    const top = sc.getBoundingClientRect().top + scrollY;
    const len = sc.offsetHeight - innerHeight * 2;
    lenis.scrollTo(top + len * ((i + 0.05) / 3), { duration: 1.2 });
  }
}
