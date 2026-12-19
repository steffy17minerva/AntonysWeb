/* Cinematic opening: plays once per browser session, about 5 seconds, skippable.
   The page underneath loads normally the whole time; this is only an overlay. */
(() => {
  const html = document.documentElement;
  const el = document.getElementById('intro');
  const finish = () => { html.classList.remove('intro-on', 'intro-go'); el && el.remove(); document.dispatchEvent(new Event('aw:intro-done')); };
  if (!el || !html.classList.contains('intro-on')) { el && el.remove(); return; }
  try { sessionStorage.setItem('aw-intro', '1'); } catch (e) {}

  const OPEN_AT = 4150;           // ms since page start when the portal opens
  const PORTAL = 1000;            // portal duration
  const cv = document.getElementById('itcv'), ctx = cv.getContext('2d');
  const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
  let W, H, cx, cy, R, raf, opened = false, openT = 0;

  const size = () => {
    W = innerWidth; H = innerHeight; cx = W / 2; cy = H / 2; R = Math.hypot(W, H) / 2;
    cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  };
  size(); addEventListener('resize', size);

  const small = W * H < 500000;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const GOLD = '246,196,69', BLUE = '41,197,255';

  // star field (moves toward the viewer; becomes warp streaks when the portal opens)
  const stars = Array.from({ length: small ? 90 : 200 }, () => ({ x: rnd(-1, 1), y: rnd(-1, 1), z: rnd(.15, 1), c: Math.random() < .2 ? GOLD : '255,255,255' }));
  // light trails spiralling toward the centre
  const mkTrail = () => ({ a: rnd(0, Math.PI * 2), r: R * rnd(1, 1.3), sp: rnd(.35, .6), w: rnd(.9, 1.6) * (Math.random() < .5 ? 1 : -1), c: Math.random() < .5 ? GOLD : BLUE, h: [], lw: rnd(1.2, 2.6) });
  const trails = Array.from({ length: small ? 10 : 18 }, mkTrail);

  const t0 = performance.now();
  let last = t0;
  const frame = now => {
    const t = now - t0, dt = Math.min(now - last, 50) / 1000; last = now;
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = opened ? 'rgba(3,4,18,.32)' : 'rgba(3,4,18,.42)';
    ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    const fadeIn = Math.min(t / 600, 1);
    const warp = opened ? Math.min((now - openT) / 400, 1) : 0;
    const speed = .06 + warp * 2.2;

    for (const s of stars) {
      const pz = s.z; s.z -= speed * dt;
      if (s.z <= .02) { s.x = rnd(-1, 1); s.y = rnd(-1, 1); s.z = 1; continue; }
      const k = R * .9, x = cx + s.x / s.z * k * .5, y = cy + s.y / s.z * k * .5;
      const a = fadeIn * Math.min(1, (1 - s.z) * 1.6);
      if (warp > 0) {
        const px = cx + s.x / pz * k * .5, py = cy + s.y / pz * k * .5;
        ctx.strokeStyle = `rgba(${s.c},${a})`; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(x, y); ctx.stroke();
      } else {
        ctx.fillStyle = `rgba(${s.c},${a * (.6 + .4 * Math.sin(t / 200 + s.x * 9))})`;
        ctx.fillRect(x, y, 1.6 / s.z * .6, 1.6 / s.z * .6);
      }
    }

    if (!opened) {
      for (const tr of trails) {
        tr.r -= tr.sp * dt * (R * .55 + tr.r * .9);
        tr.a += tr.w * dt * (1.4 - Math.min(tr.r / R, 1));
        tr.h.push([cx + Math.cos(tr.a) * tr.r, cy + Math.sin(tr.a) * tr.r * .62]);
        if (tr.h.length > 22) tr.h.shift();
        for (let i = 1; i < tr.h.length; i++) {
          const f = i / tr.h.length;
          ctx.strokeStyle = `rgba(${tr.c},${f * .9 * fadeIn})`; ctx.lineWidth = tr.lw * f;
          ctx.beginPath(); ctx.moveTo(tr.h[i - 1][0], tr.h[i - 1][1]); ctx.lineTo(tr.h[i][0], tr.h[i][1]); ctx.stroke();
        }
        if (tr.r < 18) Object.assign(tr, t < 3300 ? mkTrail() : { r: 1e9, sp: 0, h: [] });
      }
    }

    // centre glow: builds up, flashes as the logo completes (~1.3s), then breathes
    const flash = Math.exp(-Math.pow((t - 1350) / 260, 2));
    const glow = Math.min(t / 1300, 1) * .35 + flash * .65 + warp * .5;
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(W, H) * (.35 + flash * .25));
    g.addColorStop(0, `rgba(255,236,180,${glow * .55})`);
    g.addColorStop(.35, `rgba(${BLUE},${glow * .22})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  const open = () => {
    if (opened) return; opened = true; openT = performance.now();
    el.classList.add('open'); html.classList.add('intro-go');
    setTimeout(() => { cancelAnimationFrame(raf); removeEventListener('resize', size); finish(); }, PORTAL + 150);
  };
  const timer = setTimeout(open, Math.max(OPEN_AT - performance.now(), 1200));
  const skip = () => { clearTimeout(timer); open(); };
  document.getElementById('itskip').addEventListener('click', skip);
  addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Enter') skip(); });
})();
