/* Hero particles, parallax, 3D tilt, scroll reveals, industry scenes, festive loader. */
(() => {
  const html = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hero = document.getElementById('hero');

  /* ---------- interactive particles in the hero ---------- */
  const cv = document.getElementById('hxcv');
  if (cv && hero) {
    const ctx = cv.getContext('2d');
    const DPR = Math.min(window.devicePixelRatio || 1, 1.5);
    let W = 0, H = 0, parts = [], raf = 0, visible = true;
    const mouse = { x: -9999, y: -9999 };
    const size = () => {
      const r = hero.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = W * DPR; cv.height = H * DPR; ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const n = Math.max(24, Math.min(85, Math.round(W * H / 15000)));
      parts = Array.from({ length: n }, () => ({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25,
        r: Math.random() * 1.6 + .6, g: Math.random() < .25
      }));
    };
    const LINK = W => W < 600 ? 0 : 110;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      const link = LINK(W);
      for (const p of parts) {
        if (!reduced) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
          if (d < 130 && d > 0) { const f = (130 - d) / 130 * .9; p.vx += dx / d * f; p.vy += dy / d * f; }
          p.vx *= .94; p.vy *= .94;
          p.x += p.vx + Math.sign(p.vx || 1) * .12; p.y += p.vy - .08;
          if (p.x < -10) p.x = W + 10; if (p.x > W + 10) p.x = -10;
          if (p.y < -10) p.y = H + 10; if (p.y > H + 10) p.y = -10;
        }
        ctx.fillStyle = p.g ? 'rgba(246,196,69,.9)' : 'rgba(170,215,255,.75)';
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      }
      if (link) {
        for (let i = 0; i < parts.length; i++) for (let j = i + 1; j < parts.length; j++) {
          const a = parts[i], b = parts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) { ctx.strokeStyle = `rgba(41,197,255,${(1 - d / link) * .22})`; ctx.lineWidth = .7; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); }
        }
        for (const p of parts) {
          const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
          if (d < 180) { ctx.strokeStyle = `rgba(246,196,69,${(1 - d / 180) * .5})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke(); }
        }
      }
    };
    const loop = () => { draw(); raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0; };
    const start = () => { if (!raf && !reduced) raf = requestAnimationFrame(loop); };
    size(); draw();
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { size(); draw(); }, 150); });
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }).observe(hero);
    document.addEventListener('visibilitychange', start);
    hero.addEventListener('pointermove', e => { const r = hero.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    start();
  }

  /* ---------- pointer parallax on the 3D stage + scroll parallax ---------- */
  const stage = document.getElementById('stage');
  if (stage && hero && !reduced) {
    let tx = 0, ty = 0, cx = 0, cy = 0, pr = 0;
    const tick = () => {
      cx += (tx - cx) * .07; cy += (ty - cy) * .07;
      stage.style.setProperty('--mx', cx.toFixed(3)); stage.style.setProperty('--my', cy.toFixed(3));
      pr = Math.abs(tx - cx) + Math.abs(ty - cy) > .001 ? requestAnimationFrame(tick) : 0;
    };
    const kick = () => { if (!pr) pr = requestAnimationFrame(tick); };
    if (finePointer) {
      hero.addEventListener('pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; kick(); });
      hero.addEventListener('pointerleave', () => { tx = ty = 0; kick(); });
    } else {
      // touch screens: a slow automatic sway instead of pointer tracking
      let t = 0; const sway = () => { t += .008; tx = Math.sin(t) * .5; ty = Math.cos(t * .8) * .3; kick(); };
      setInterval(sway, 60);
    }
    let sp = 0;
    addEventListener('scroll', () => {
      if (sp) return;
      sp = requestAnimationFrame(() => { sp = 0; const y = scrollY; if (y < hero.offsetHeight + 200) hero.style.setProperty('--sy', y.toFixed(0)); });
    }, { passive: true });
  }

  /* ---------- scroll reveals ---------- */
  if (!reduced && 'IntersectionObserver' in window) {
    const sel = '.band h2, .band .lead, .two > .box, .steps li, .plan, .gal a, .ind, .dl, .info, .contact form, .fx-note';
    const items = [...document.querySelectorAll(sel)].filter(el => !el.closest('.hx') && el.getBoundingClientRect().top > innerHeight);
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => {
      const sibs = el.parentElement ? [...el.parentElement.children].filter(c => c.matches(sel)) : [];
      el.style.setProperty('--rvd', Math.min(sibs.indexOf(el), 5) * 0.08 + 's');
      el.classList.add('rv'); io.observe(el);
    });
    // reveal transitions shouldn't slow down the tilt afterwards
    document.addEventListener('transitionend', e => { if (e.target.classList?.contains('rv') && e.propertyName === 'opacity') e.target.style.removeProperty('--rvd'); });
  }

  /* ---------- subtle 3D hover ---------- */
  if (finePointer && !reduced) {
    document.querySelectorAll('.gal a, .plan, .box, [data-tilt]').forEach(el => {
      const MAX = el.matches('.box') ? 3 : 6;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        el.style.transitionDelay = '0s';
        el.style.transform = `perspective(900px) rotateY(${x * MAX * 2}deg) rotateX(${-y * MAX * 2}deg) translateY(-4px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- industry scenes animate only while on screen ---------- */
  const inds = document.querySelectorAll('.ind');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('on', e.isIntersecting)), { rootMargin: '60px' });
    inds.forEach(el => io.observe(el));
  } else inds.forEach(el => el.classList.add('on'));

  /* CTA links pre-fill the enquiry message (only if it's still empty) */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-ind]'); if (!a) return;
    const m = document.getElementById('fm');
    if (m && !m.value.trim()) m.value = a.dataset.ind.startsWith('the ')
      ? `Hi, I'd like to claim ${a.dataset.ind}.`
      : `Hi, I run ${a.dataset.ind} and I'd like a website and marketing plan.`;
  });

  /* ---------- festive season ---------- */
  if (html.classList.contains('festive')) {
    const s = document.createElement('script'); s.src = 'assets/festive.js'; s.defer = true; document.body.appendChild(s);
  }
})();
