import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { skills } from './data.js';

/* Skills as glossy balls: a tiny physics solver (gravity, walls, circle collisions). */
export function initSkills({ RM, MOBILE }) {
  const sc = document.querySelector('#s-skills');
  const cv = sc.querySelector('.balls');
  const ctx = cv.getContext('2d');
  sc.querySelector('.skills-list').innerHTML = skills.map(([s]) => `<li>${s}</li>`).join('');

  const DT = 1 / 60, G = 2400, REST = 0.42, FRICTION = 0.995, ITER = 6;
  let W = 0, H = 0, dpr = 1, balls = [], floorY = 0, dropped = false;
  const ptr = { x: -1e4, y: -1e4, px: 0, py: 0, vx: 0, vy: 0, down: false, held: null };

  const tones = [
    { fill: ['#3a3f4b', '#0a0b0f'], text: '#ffffff', edge: null },
    { fill: ['#c4dcfa', '#4f88d8'], text: '#0a0b0f', edge: null },
    { fill: ['#ffffff', '#e4e6ea'], text: '#0a0b0f', edge: '#c3c6cc' },
  ];

  function build() {
    dpr = Math.min(devicePixelRatio, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    floorY = H - (MOBILE ? 14 : 24);
    // size so the balls cover about half of the play area below the heading
    const area = W * H * (MOBILE ? 0.42 : 0.44);
    const weights = skills.map(([s]) => 0.8 + Math.min(s.length, 22) / 22 * 0.55);
    const sumW2 = weights.reduce((a, w) => a + w * w, 0);
    const base = Math.sqrt(area / (Math.PI * sumW2));
    const old = balls;
    balls = skills.map(([label, tone], i) => {
      const r = base * weights[i];
      const prev = old[i];
      return {
        label, tone, r, m: r * r,
        x: prev ? Math.min(Math.max(prev.x, r), W - r) : r + Math.random() * (W - 2 * r),
        y: prev ? Math.min(prev.y, floorY - r) : -r - Math.random() * H * 1.4 - i * 8,
        vx: prev ? prev.vx : (Math.random() - 0.5) * 120, vy: prev ? prev.vy : 0,
      };
    });
    balls.forEach((b) => (b.font = fitFont(b)));
  }
  function fitFont(b) {
    const words = b.label.split(/\s+/);
    let size = b.r * 0.42;
    for (; size > 7; size -= 0.5) {
      ctx.font = `500 ${size}px "Inter Tight Variable", sans-serif`;
      const lines = words.length > 1 && ctx.measureText(b.label).width > b.r * 1.55 ? splitTwo(words) : [b.label];
      if (Math.max(...lines.map((l) => ctx.measureText(l).width)) < b.r * 1.6) { b.lines = lines; return size; }
    }
    b.lines = [b.label]; return size;
  }
  const splitTwo = (w) => { const h = Math.ceil(w.length / 2); return [w.slice(0, h).join(' '), w.slice(h).join(' ')]; };

  function step() {
    for (const b of balls) {
      if (b === ptr.held) {
        b.vx = (ptr.x - b.x) / DT * 0.5; b.vy = (ptr.y - b.y) / DT * 0.5;
        b.x += (ptr.x - b.x) * 0.5; b.y += (ptr.y - b.y) * 0.5;
        continue;
      }
      b.vy += G * DT;
      b.vx *= FRICTION; b.vy *= FRICTION;
      b.x += b.vx * DT; b.y += b.vy * DT;
      // cursor pushes balls aside
      if (!ptr.held) {
        const dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy), reach = b.r + 26;
        if (d < reach && d > 0.01) {
          const push = (reach - d) / reach;
          b.vx += (dx / d) * push * 900 + ptr.vx * 0.06 * push;
          b.vy += (dy / d) * push * 900 + ptr.vy * 0.06 * push;
        }
      }
    }
    for (let it = 0; it < ITER; it++) {
      for (let i = 0; i < balls.length; i++) {
        const a = balls[i];
        for (let j = i + 1; j < balls.length; j++) {
          const b = balls[j];
          const dx = b.x - a.x, dy = b.y - a.y, min = a.r + b.r, d2 = dx * dx + dy * dy;
          if (d2 >= min * min || d2 === 0) continue;
          const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, over = min - d;
          const ia = a === ptr.held ? 0 : 1 / a.m, ib = b === ptr.held ? 0 : 1 / b.m, sum = ia + ib || 1;
          a.x -= nx * over * (ia / sum); a.y -= ny * over * (ia / sum);
          b.x += nx * over * (ib / sum); b.y += ny * over * (ib / sum);
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rv < 0) {
            const j2 = (-(1 + REST) * rv) / sum;
            a.vx -= j2 * nx * ia; a.vy -= j2 * ny * ia;
            b.vx += j2 * nx * ib; b.vy += j2 * ny * ib;
          }
        }
      }
      for (const b of balls) {
        if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx) * REST; }
        if (b.x > W - b.r) { b.x = W - b.r; b.vx = -Math.abs(b.vx) * REST; }
        if (b.y > floorY - b.r) { b.y = floorY - b.r; b.vy = -Math.abs(b.vy) * REST; b.vx *= 0.96; }
        if (b === ptr.held) continue;
      }
    }
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (const b of balls) {
      const t = tones[b.tone];
      ctx.save();
      ctx.shadowColor = 'rgba(10,11,15,.18)'; ctx.shadowBlur = b.r * 0.35; ctx.shadowOffsetY = b.r * 0.12;
      const g = ctx.createRadialGradient(b.x - b.r * 0.35, b.y - b.r * 0.45, b.r * 0.1, b.x, b.y, b.r);
      g.addColorStop(0, t.fill[0]); g.addColorStop(1, t.fill[1]);
      ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
      ctx.restore();
      if (t.edge) { ctx.lineWidth = 1; ctx.strokeStyle = t.edge; ctx.stroke(); }
      // gloss highlight
      const hl = ctx.createRadialGradient(b.x - b.r * 0.38, b.y - b.r * 0.5, 0, b.x - b.r * 0.38, b.y - b.r * 0.5, b.r * 0.55);
      hl.addColorStop(0, 'rgba(255,255,255,.55)'); hl.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = hl; ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = t.text; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `500 ${b.font}px "Inter Tight Variable", sans-serif`;
      const lh = b.font * 1.1, y0 = b.y - ((b.lines.length - 1) * lh) / 2;
      b.lines.forEach((l, k) => ctx.fillText(l, b.x, y0 + k * lh));
    }
  }

  // pointer: push, drag and throw
  const local = (e) => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  cv.addEventListener('pointermove', (e) => {
    const [x, y] = local(e);
    ptr.vx = (x - ptr.x) / DT * 0.2; ptr.vy = (y - ptr.y) / DT * 0.2;
    ptr.x = x; ptr.y = y;
  });
  cv.addEventListener('pointerleave', () => { if (!ptr.held) { ptr.x = ptr.y = -1e4; } });
  cv.addEventListener('pointerdown', (e) => {
    const [x, y] = local(e); ptr.x = x; ptr.y = y;
    const hit = balls.find((b) => Math.hypot(b.x - x, b.y - y) < b.r);
    if (!hit) return;
    ptr.held = hit; cv.classList.add('grab'); cv.setPointerCapture(e.pointerId);
    cv.style.touchAction = 'none';
  });
  const release = () => {
    if (ptr.held) { ptr.held.vx = Math.max(-3000, Math.min(3000, ptr.held.vx)); ptr.held.vy = Math.max(-3000, Math.min(3000, ptr.held.vy)); }
    ptr.held = null; cv.classList.remove('grab'); cv.style.touchAction = '';
    if (matchMedia('(pointer: coarse)').matches) ptr.x = ptr.y = -1e4;
  };
  cv.addEventListener('pointerup', release);
  cv.addEventListener('pointercancel', release);

  build();
  if (RM) {
    // settle offscreen, then draw one static frame
    balls.forEach((b, i) => { b.y = floorY - b.r - (i % 5) * b.r; });
    for (let i = 0; i < 900; i++) step();
    document.fonts.ready.then(() => { balls.forEach((b) => (b.font = fitFont(b))); draw(); });
    return;
  }

  let running = false, raf = 0, last = 0, acc = 0;
  function loop(now) {
    raf = requestAnimationFrame(loop);
    acc += Math.min(0.1, (now - last) / 1000); last = now;
    while (acc >= DT) { step(); acc -= DT; }   // fixed 60 Hz steps
    draw();
  }
  ScrollTrigger.create({
    trigger: sc, start: 'top 35%', end: 'bottom top',
    onToggle: (s) => {
      if (s.isActive && !running) {
        if (!dropped) { dropped = true; balls.forEach((b, i) => { b.y = -b.r - Math.random() * H * 0.9 - i * 6; b.vy = 0; }); }
        running = true; last = performance.now(); raf = requestAnimationFrame(loop);
      } else if (!s.isActive) { running = false; cancelAnimationFrame(raf); }
    },
  });
  document.fonts.ready.then(() => balls.forEach((b) => (b.font = fitFont(b))));
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { build(); if (!running) draw(); }, 150); });
}
