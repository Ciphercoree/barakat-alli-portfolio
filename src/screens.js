// Animated product "films": each project is a looping dashboard drawn to a canvas.
// Palette only: blacks, whites, blazer blues.
const C = {
  bg: '#0a0b0f', panel: '#11141b', line: '#1c212c', text: '#f4f4f2', dim: '#9a9ca3',
  b: '#84afe5', bb: '#8fbaf0', bl: '#a3c4f1', bm: '#4f88d8', bd: '#2f66b8', w: '#ffffff',
};
const MONO = '"Space Mono", monospace';
const SANS = '"Inter Tight Variable", sans-serif';

const rnd = (s) => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
function rr(ctx, x, y, w, h, r, fill) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); }
function txt(ctx, s, x, y, size, color, font = SANS, weight = 500, align = 'left') {
  ctx.font = `${weight} ${size}px ${font}`; ctx.fillStyle = color; ctx.textAlign = align; ctx.fillText(s, x, y);
}
const sev = (v) => (v > 0.75 ? C.w : v > 0.5 ? C.bb : v > 0.25 ? C.bm : C.bd);

function chrome(ctx, w, h, title, t) {
  ctx.fillStyle = C.bg; ctx.fillRect(0, 0, w, h);
  rr(ctx, 0, 0, w, 34, 0, C.panel);
  ['#2a2f3a', '#2a2f3a', '#2a2f3a'].forEach((c, i) => rr(ctx, 14 + i * 14, 12, 9, 9, 5, c));
  txt(ctx, title.toUpperCase(), 70, 22, 10, C.dim, MONO, 400);
  const live = (Math.sin(t * 4) + 1) / 2;
  ctx.globalAlpha = 0.4 + live * 0.6; rr(ctx, w - 60, 13, 7, 7, 4, C.b); ctx.globalAlpha = 1;
  txt(ctx, 'LIVE', w - 48, 21, 9, C.b, MONO, 400);
}
function sidebar(ctx, h, items, active) {
  rr(ctx, 0, 34, 120, h - 34, 0, '#0d0f14');
  items.forEach((s, i) => {
    if (i === active) rr(ctx, 10, 52 + i * 28, 100, 22, 6, '#1a2333');
    txt(ctx, s, 22, 67 + i * 28, 11, i === active ? C.b : C.dim, SANS, 500);
  });
}

const scenes = {
  risk(ctx, w, h, t) {
    chrome(ctx, w, h, 'cyberrisk manager · register', t);
    sidebar(ctx, h, ['Overview', 'Register', 'Mitigation', 'Reports'], 1);
    const names = ['Phishing exposure', 'Weak passwords', 'Unpatched servers', 'Shadow IT', 'Data leakage', 'Insider misuse', 'Backup failure'];
    const n = Math.min(names.length, Math.floor((t % 9) * 1.4) + 1);
    txt(ctx, 'Risk register', 140, 64, 16, C.text, SANS, 600);
    for (let i = 0; i < n; i++) {
      const y = 80 + i * 30, v = rnd(i + 3);
      rr(ctx, 140, y, w - 300, 24, 6, C.panel);
      txt(ctx, names[i], 152, y + 16, 11, C.text);
      rr(ctx, w - 260, y + 8, 90, 8, 4, C.line);
      rr(ctx, w - 260, y + 8, 90 * v, 8, 4, sev(v));
    }
    const cx = w - 80, cy = 120, p = Math.min(1, (t % 9) / 6);
    ctx.lineWidth = 10; ctx.strokeStyle = C.line; ctx.beginPath(); ctx.arc(cx, cy, 42, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = C.b; ctx.beginPath(); ctx.arc(cx, cy, 42, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * 0.72 * p); ctx.stroke();
    txt(ctx, String(Math.round(72 * p)), cx, cy + 8, 22, C.text, SANS, 600, 'center');
    txt(ctx, 'RISK SCORE', cx, cy + 64, 9, C.dim, MONO, 400, 'center');
  },
  logs(ctx, w, h, t) {
    chrome(ctx, w, h, 'login log analyser · auth.log', t);
    const lines = 13, off = Math.floor(t * 5);
    for (let i = 0; i < lines; i++) {
      const k = off + i, bad = rnd(k) > 0.62, y = 56 + i * 19;
      if (bad) rr(ctx, 10, y - 13, w * 0.6, 17, 3, '#162238');
      const ip = `10.0.${Math.floor(rnd(k + 1) * 9)}.${Math.floor(rnd(k + 2) * 250)}`;
      txt(ctx, `${String(8 + (k % 12)).padStart(2, '0')}:${String(k % 60).padStart(2, '0')}  ${bad ? 'FAILED' : 'ACCEPT'}  ${ip}  user=${bad ? 'admin' : 'b.alli'}`, 18, y, 10, bad ? C.bb : C.dim, MONO, 400);
    }
    const x0 = w * 0.64;
    txt(ctx, 'Attempts / IP', x0, 60, 13, C.text, SANS, 600);
    for (let i = 0; i < 6; i++) {
      const v = (Math.sin(t * 0.9 + i) + 1.2) / 2.4 * (i === 2 ? 1 : 0.55);
      rr(ctx, x0, 78 + i * 26, (w - x0 - 20) * v, 16, 4, i === 2 ? C.w : C.bm);
    }
    if (Math.sin(t * 1.3) > 0) { rr(ctx, x0, h - 70, w - x0 - 20, 44, 8, C.b); txt(ctx, 'BRUTE-FORCE · 10.0.4.17', x0 + 12, h - 44, 10, C.bg, MONO, 700); }
  },
  grc(ctx, w, h, t) {
    chrome(ctx, w, h, 'grc compliance · controls', t);
    sidebar(ctx, h, ['Policies', 'Controls', 'Audits', 'Evidence'], 1);
    const ctrls = ['Access control', 'Asset inventory', 'Incident response', 'Vendor review', 'Backup policy', 'Awareness training'];
    ctrls.forEach((s, i) => {
      const y = 62 + i * 36, p = Math.min(1, Math.max(0, (t % 8) * 0.5 - i * 0.25));
      txt(ctx, s, 140, y + 12, 11, C.text);
      rr(ctx, 290, y + 4, w - 380, 10, 5, C.line);
      rr(ctx, 290, y + 4, (w - 380) * p * (0.55 + rnd(i) * 0.45), 10, 5, i % 3 === 0 ? C.w : C.b);
      txt(ctx, p > 0.98 ? 'MET' : 'REVIEW', w - 70, y + 13, 9, p > 0.98 ? C.b : C.dim, MONO, 400);
    });
  },
  vendor(ctx, w, h, t) {
    chrome(ctx, w, h, 'vendor risk · third parties', t);
    const vs = ['Cloud host', 'Payroll SaaS', 'Print vendor', 'CRM provider', 'Email relay', 'IT support'];
    vs.forEach((s, i) => {
      const col = i % 3, row = Math.floor(i / 3);
      const cw = (w - 50) / 3, x = 14 + col * (cw + 10), y = 50 + row * ((h - 70) / 2 + 6), ch = (h - 70) / 2 - 6;
      const v = (rnd(i + 9) * 0.7 + 0.3) * (0.85 + Math.sin(t + i) * 0.15);
      rr(ctx, x, y, cw, ch, 10, C.panel);
      txt(ctx, s, x + 14, y + 26, 12, C.text, SANS, 600);
      txt(ctx, `TIER ${v > 0.7 ? 1 : v > 0.45 ? 2 : 3}`, x + 14, y + 44, 9, C.dim, MONO, 400);
      ctx.lineWidth = 7; ctx.strokeStyle = C.line; ctx.beginPath(); ctx.arc(x + cw / 2, y + ch - 22, 34, Math.PI, 0); ctx.stroke();
      ctx.strokeStyle = sev(v); ctx.beginPath(); ctx.arc(x + cw / 2, y + ch - 22, 34, Math.PI, Math.PI + Math.PI * v); ctx.stroke();
    });
  },
  incident(ctx, w, h, t) {
    chrome(ctx, w, h, 'incident manager · board', t);
    const cols = ['Reported', 'Triage', 'Contained', 'Resolved'], cw = (w - 50) / 4;
    cols.forEach((c, i) => { rr(ctx, 14 + i * (cw + 7), 46, cw, h - 60, 8, '#0e1117'); txt(ctx, c.toUpperCase(), 24 + i * (cw + 7), 66, 9, C.dim, MONO, 400); });
    for (let k = 0; k < 5; k++) {
      const ph = (t * 0.35 + k * 0.8) % 4, col = Math.floor(ph), f = ph - col;
      const ease = f < 0.8 ? 0 : (f - 0.8) / 0.2;
      const x = 20 + (col + ease) * (cw + 7), y = 80 + k * 38;
      rr(ctx, x, y, cw - 12, 30, 6, col === 3 ? '#1a2333' : C.panel);
      rr(ctx, x + 8, y + 11, 8, 8, 4, ['#ffffff', C.b, C.bm, C.bd, C.bl][k]);
      txt(ctx, `INC-${204 + k}`, x + 22, y + 19, 10, C.text, MONO, 400);
    }
  },
  hash(ctx, w, h, t) {
    chrome(ctx, w, h, 'hash integrity · sha-256', t);
    const files = ['evidence_01.img', 'access_log.csv', 'contract.pdf', 'capture.pcap', 'memo.docx'];
    const hex = '0123456789abcdef';
    files.forEach((f, i) => {
      const y = 56 + i * 44, done = (t * 0.8) % 6 > i;
      rr(ctx, 14, y, w - 28, 36, 8, C.panel);
      txt(ctx, f, 28, y + 22, 12, C.text, SANS, 600);
      let s = ''; for (let j = 0; j < 28; j++) s += hex[Math.floor(rnd(i * 50 + j + (done ? 0 : Math.floor(t * 20))) * 16)];
      txt(ctx, s, 170, y + 22, 10, done ? C.dim : C.bm, MONO, 400);
      const tampered = i === 3;
      if (done) { rr(ctx, w - 110, y + 9, 84, 18, 9, tampered ? C.w : C.bd); txt(ctx, tampered ? 'MODIFIED' : 'MATCH', w - 68, y + 22, 9, tampered ? C.bg : C.text, MONO, 700, 'center'); }
    });
  },
  gap(ctx, w, h, t) {
    chrome(ctx, w, h, 'gap assessment · report.pdf', t);
    rr(ctx, 30, 46, w * 0.42, h - 56, 4, '#f4f4f2');
    txt(ctx, 'Information Security', 48, 78, 13, C.bg, SANS, 700);
    txt(ctx, 'Gap Assessment', 48, 96, 13, C.bg, SANS, 700);
    for (let i = 0; i < 9; i++) rr(ctx, 48, 116 + i * 14, (w * 0.42 - 40) * (0.5 + rnd(i) * 0.5), 5, 2, '#c9ccd2');
    const scan = 46 + ((t * 60) % (h - 56));
    ctx.globalAlpha = 0.5; rr(ctx, 30, scan, w * 0.42, 2, 1, C.b); ctx.globalAlpha = 1;
    const gx = w * 0.5, gs = Math.min((w - gx - 20) / 6, (h - 80) / 5);
    txt(ctx, 'CONTROL HEATMAP', gx, 62, 9, C.dim, MONO, 400);
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
      const on = (t * 4) % 34 > r * 6 + c;
      rr(ctx, gx + c * gs, 74 + r * gs, gs - 4, gs - 4, 4, on ? sev(rnd(r * 6 + c)) : C.panel);
    }
  },
  pcap(ctx, w, h, t) {
    chrome(ctx, w, h, 'wireshark · phishing.pcapng', t);
    rr(ctx, 0, 34, w, 20, 0, '#141824');
    ['No.', 'Time', 'Source', 'Destination', 'Proto', 'Info'].forEach((s, i) => txt(ctx, s, 10 + [0, 40, 100, 200, 300, 350][i] * (w / 560), 48, 9, C.dim, MONO, 700));
    const off = Math.floor(t * 4);
    for (let i = 0; i < 8; i++) {
      const k = off + i, smtp = k % 5 === 2, y = 70 + i * 17;
      if (smtp) rr(ctx, 0, y - 12, w, 16, 0, '#1a2a44');
      const sx = (v) => 10 + v * (w / 560);
      txt(ctx, String(k), sx(0), y, 9, C.dim, MONO, 400);
      txt(ctx, (k * 0.137).toFixed(3), sx(40), y, 9, C.dim, MONO, 400);
      txt(ctx, `192.168.1.${10 + (k % 30)}`, sx(100), y, 9, C.text, MONO, 400);
      txt(ctx, smtp ? '203.0.113.66' : '10.0.0.1', sx(200), y, 9, C.text, MONO, 400);
      txt(ctx, smtp ? 'SMTP' : 'TCP', sx(300), y, 9, smtp ? C.b : C.dim, MONO, 700);
      txt(ctx, smtp ? 'MAIL FROM:<it-support@secure-1ogin.co>' : '443 → 51022 [ACK]', sx(350), y, 9, smtp ? C.bl : C.dim, MONO, 400);
    }
    const hy = 70 + 8 * 17 + 4;
    rr(ctx, 0, hy, w, h - hy, 0, '#0d0f14');
    for (let r = 0; r < Math.floor((h - hy - 10) / 14); r++) {
      let s = (r * 16).toString(16).padStart(4, '0') + '  ';
      for (let j = 0; j < 16; j++) s += Math.floor(rnd(r * 16 + j + off) * 256).toString(16).padStart(2, '0') + ' ';
      txt(ctx, s, 10, hy + 16 + r * 14, 9, r === 1 ? C.b : C.dim, MONO, 400);
    }
  },
};

/** A self-driving canvas "film" for one project. */
export class Film {
  constructor(id, w = 640, h = 380) {
    this.id = id; this.canvas = document.createElement('canvas');
    this.canvas.width = w; this.canvas.height = h; this.ctx = this.canvas.getContext('2d');
    this.t = rnd(id.length) * 5; this.speed = 1.35; this.draw();
  }
  draw() { scenes[this.id](this.ctx, this.canvas.width, this.canvas.height, this.t); }
  tick(dt) { this.t += dt * this.speed; this.draw(); }
}
export const filmIds = Object.keys(scenes);
