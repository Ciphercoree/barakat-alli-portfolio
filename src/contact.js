import { me } from './data.js';

export function initContact() {
  const toast = document.querySelector('.toast');
  let tt;
  const say = (msg) => { toast.textContent = msg; toast.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('on'), 2200); };
  document.querySelector('.email-pill').addEventListener('click', async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(me.email); ok = true; } catch {}
    if (!ok) {
      const ta = Object.assign(document.createElement('textarea'), { value: me.email });
      ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select();
      try { ok = document.execCommand('copy'); } catch {}
      ta.remove();
    }
    say(ok ? 'Email copied to clipboard' : me.email);
  });
  document.querySelector('.yr').textContent = new Date().getFullYear();
  const clock = document.querySelector('.clock');
  const fmt = new Intl.DateTimeFormat('en-GB', { timeZone: me.tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const tick = () => (clock.textContent = fmt.format(new Date()));
  tick(); setInterval(tick, 1000);
}
