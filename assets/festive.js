/* Christmas & New Year 2027: snowfall, golden stars, header lights, offer banner.
   Loaded only while <html> has the "festive" class, which the dates in index.html <head> control.
   After 6 January 2027 this file is never loaded, so the standard design returns automatically. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch (e) { return null; } };

  /* offer banner: dismiss for this session */
  const banner = document.getElementById('fxb');
  try { if (sessionStorage.getItem('aw-fx-closed')) banner.hidden = true; } catch (e) {}
  document.getElementById('fxx')?.addEventListener('click', () => { banner.hidden = true; try { sessionStorage.setItem('aw-fx-closed', '1'); } catch (e) {} });

  /* glowing string of lights along the header */
  const header = document.querySelector('header');
  if (header) {
    const cols = ['#ffd75e', '#ff4d5e', '#4ce08a', '#5ec8ff', '#ffffff'];
    const w = 1200, n = 30;
    let bulbs = '';
    for (let i = 0; i < n; i++) {
      const x = (i + .5) * w / n, y = 6 + Math.sin((i + .5) / n * Math.PI * 6) * 4 + 4, c = cols[i % cols.length];
      bulbs += `<g class="bulb" style="--dl:${(-(i * 0.37) % 2.4).toFixed(2)}s"><circle cx="${x}" cy="${y + 5}" r="6" fill="${c}" opacity=".35" filter="url(#fxblur)"/><ellipse cx="${x}" cy="${y + 5}" rx="2.6" ry="3.6" fill="${c}"/></g>`;
    }
    const path = Array.from({ length: 121 }, (_, i) => `${i ? 'L' : 'M'}${i * 10} ${(6 + Math.sin(i / 120 * Math.PI * 6) * 4 + 2).toFixed(1)}`).join(' ');
    header.insertAdjacentHTML('beforeend', `<svg class="fx-lights" viewBox="0 0 ${w} 22" preserveAspectRatio="none" aria-hidden="true"><defs><filter id="fxblur"><feGaussianBlur stdDeviation="2.5"/></filter></defs><path d="${path}" stroke="#1c2a1c" stroke-width="1.2" fill="none"/>${bulbs}</svg>`);
  }

  /* golden stars twinkling in the hero */
  const hero = document.getElementById('hero');
  if (hero) {
    const spots = [[6, 12, 18], [16, 70, 12], [31, 8, 10], [47, 88, 14], [58, 6, 16], [72, 14, 11], [88, 8, 20], [94, 60, 12], [40, 40, 9], [80, 82, 10]];
    hero.insertAdjacentHTML('beforeend', spots.map(([x, y, s], i) => `<i class="fx-star" aria-hidden="true" style="left:${x}%;top:${y}%;--s:${s}px;--dl:${-i * .45}s"></i>`).join(''));
  }

  /* snowfall */
  const btn = document.getElementById('fxsnow');
  if (reduced) { btn && (btn.hidden = true); return; }
  const cv = document.createElement('canvas'); cv.className = 'fx-snowcv'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W, H, flakes = [], raf = 0, on = store('aw-snow') !== 'off';
  const size = () => {
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    const n = Math.max(25, Math.min(90, Math.round(W * H / 20000)));
    flakes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 2.4 + .8, v: Math.random() * .6 + .35, p: Math.random() * 6.28, a: Math.random() * .5 + .4 }));
  };
  const loop = () => {
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.p += .012; f.y += f.v; f.x += Math.sin(f.p) * .45;
      if (f.y > H + 5) { f.y = -5; f.x = Math.random() * W; }
      ctx.fillStyle = `rgba(255,255,255,${f.a})`;
      ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 7); ctx.fill();
    }
    raf = requestAnimationFrame(loop);
  };
  const set = v => {
    on = v; store('aw-snow', v ? 'on' : 'off');
    btn && btn.setAttribute('aria-pressed', String(v));
    cv.style.display = v ? '' : 'none';
    cancelAnimationFrame(raf); raf = 0;
    if (v && !document.hidden) raf = requestAnimationFrame(loop);
  };
  size(); addEventListener('resize', size);
  document.addEventListener('visibilitychange', () => set(on));
  btn && btn.addEventListener('click', () => set(!on));
  set(on);
})();
