/* Antony's Web assistant: a lightweight, rule-based chat that runs fully in the browser
   (works on GitHub Pages, no server, no data stored). Edit the answers in KB below. */
(() => {
  const WA = 'https://wa.me/918940804630?text=';
  const wa = t => WA + encodeURIComponent(t);
  const festive = document.documentElement.classList.contains('festive');

  const go = (label, href) => ({ label, href });
  const ask = label => ({ label, ask: label });
  const ENQ = go('Get a free proposal', '#contact');
  const WAB = go('Chat on WhatsApp', wa("Hi Antony's Web & Marketing, I'd like to know more about your services."));

  // Each entry: keywords (any match scores), answer (HTML from us only), buttons.
  const KB = [
    { id: 'hi', k: ['hi', 'hello', 'hey', 'vanakkam', 'good morning', 'good evening', 'namaste'],
      a: "Hello! 👋 I'm the Antony's Web assistant. Ask me about websites, SEO, social media, ads, branding, packages or how to reach us.",
      b: [ask('Services'), ask('Packages & prices'), ask('Industries')] },
    { id: 'services', k: ['service', 'what do you do', 'offer', 'help me', 'provide'],
      a: 'We do <b>website design &amp; e-commerce</b>, <b>SEO &amp; Google Business Profile</b>, <b>social media marketing</b>, <b>Google &amp; Meta ads</b>, <b>branding &amp; logo design</b>, plus content, email marketing, analytics and maintenance — all from one team in Vedasandur, Dindigul.',
      b: [ask('Packages & prices'), ask('Website'), ask('SEO')] },
    { id: 'web', k: ['website', 'web site', 'web design', 'landing page', 'redesign', 'site'],
      a: 'We build fast, mobile-first business websites, landing pages and online stores — designed to load quickly and turn visitors into enquiries. Our Starter package (5-page responsive site, basic SEO, contact form, Google Maps and Business Profile setup) is <b>₹9,999 one-time</b>.',
      b: [ask('E-commerce'), go('See our work', '#work'), ENQ] },
    { id: 'shop', k: ['ecommerce', 'e-commerce', 'online store', 'online shop', 'shop', 'store', 'payment', 'sell online'],
      a: 'Yes — we build online stores with payments, product catalogues and easy order management. Custom stores are part of our <b>Premium</b> package, or we can quote a store on its own after a free call.',
      b: [go('See store designs', '#work'), ENQ] },
    { id: 'seo', k: ['seo', 'google rank', 'ranking', 'search engine', 'google search', 'maps', 'business profile', 'gmb', 'local search'],
      a: 'Our SEO covers keyword research, on-page fixes, local SEO and Google Business Profile so you show up on Google Search and Maps. Monthly SEO and blog posts are included from the <b>Growth</b> package.',
      b: [ask('Packages & prices'), ENQ] },
    { id: 'social', k: ['social', 'instagram', 'facebook', 'linkedin', 'reels', 'posts', 'youtube', 'creative'],
      a: 'We plan and design posts and reels for Instagram, Facebook and LinkedIn and manage your community. Growth includes <b>12 posts a month</b>; Premium includes <b>20 posts + reels</b>.',
      b: [ask('Packages & prices'), ENQ] },
    { id: 'ads', k: ['ads', 'advert', 'google ads', 'meta ads', 'ppc', 'campaign', 'leads', 'promotion'],
      a: 'We run targeted Google and Meta ad campaigns with tracked conversions, so you can see cost per lead clearly. Ads management is included in Growth (Google or Meta) and Premium (both).',
      b: [ask('Packages & prices'), ENQ] },
    { id: 'brand', k: ['brand', 'logo', 'identity', 'colours', 'colors'],
      a: 'We design logos, colour palettes and typography that make your business instantly recognisable — and apply them across your website and social media.',
      b: [ENQ, WAB] },
    { id: 'price', w: 1.6, k: ['price', 'pricing', 'cost', 'package', 'plan', 'rate', 'charges', 'fees', 'how much', 'budget', 'rs', '₹', 'rupee', 'vilai'],
      a: 'Our packages:<br>• <b>Starter</b> — ₹9,999 one-time (5-page website, basic SEO, contact form &amp; Maps, Google Business Profile, 1 month support)<br>• <b>Growth</b> — ₹19,999/month (Starter + monthly SEO, 12 social posts, Google or Meta ads, monthly report)<br>• <b>Premium</b> — ₹39,999/month (custom website or store, full SEO, 20 posts + reels, Google &amp; Meta ads, dedicated manager)<br>Every package can be customised after a free consultation.',
      b: [go('View packages', '#packages'), ENQ] },
    { id: 'ind', k: ['industry', 'industries', 'school', 'college', 'play school', 'kindergarten', 'preschool', 'restaurant', 'hotel', 'cafe', 'retail', 'corporate', 'company', 'clinic', 'business type'],
      a: 'We design industry-specific experiences for <b>play schools, schools, colleges, hospitals &amp; clinics, corporate businesses, retail stores and restaurants</b>. For schools and colleges we also build teacher &amp; student login portals and AI admission chatbots.',
      b: [go('See industries', '#industries'), ask('School portals')] },
    { id: 'portal', w: 1.3, k: ['portal', 'login', 'teacher', 'student', 'chatbot', 'chat bot', 'ai', 'erp', 'attendance', 'results'],
      a: 'For schools and colleges we build <b>teacher logins</b> (attendance, marks, homework), <b>student logins</b> (results, timetable, fees) and an <b>AI admissions chatbot</b> that answers parents 24/7. These are quoted per project after a free call.',
      b: [go('See the portals', '#industries'), ENQ] },
    { id: 'hospital', w: 1.4, k: ['hospital', 'clinic', 'doctor', 'patient', 'appointment', 'medical', 'health', 'records', 'emr', 'opd', 'nursing home', 'dental', 'pharmacy', 'android app', 'mobile app', 'play store'],
      a: 'For <b>hospitals &amp; clinics</b> we build websites with <b>online doctor appointments</b>, secure <b>patient records</b>, a <b>doctor panel</b> for the OPD queue and video consults, and a <b>patient app for Android</b> published on Google Play under your hospital\'s name. These are quoted per project after a free call.',
      b: [go('See hospital systems', '#hospital'), ENQ] },
    { id: 'process', k: ['process', 'how do you work', 'steps', 'timeline', 'how long', 'time', 'days', 'weeks', 'deliver'],
      a: 'We work in 4 steps: <b>Discover</b> (a free call) → <b>Plan</b> (strategy, timeline and a fixed quote) → <b>Build &amp; launch</b> (after your approval) → <b>Grow &amp; report</b> (monthly results). You get an exact timeline with your quote.',
      b: [ENQ] },
    { id: 'work', k: ['portfolio', 'work', 'projects', 'samples', 'examples', 'previous', 'clients'],
      a: 'Take a look at our recent websites, online stores and SEO projects — tap any one to see it larger.',
      b: [go('Open our work', '#work')] },
    { id: 'contact', k: ['contact', 'phone', 'call', 'number', 'email', 'mail', 'address', 'location', 'where', 'office', 'visit', 'hours', 'timing', 'open'],
      a: '📞 <a href="tel:+918940804630">+91 89408 04630</a> (call or WhatsApp)<br>✉️ <a href="mailto:minervacreative17@gmail.com">minervacreative17@gmail.com</a><br>📍 George Wilson, No. 1, Dolphin Complex, Authumedu, Vedasandur, Dindigul – 624710<br>🕘 Monday to Friday, 9:00 am – 6:00 pm',
      b: [WAB, go('Get directions', 'https://www.google.com/maps/search/?api=1&query=No.1+Dolphin+Complex+Authumedu+Vedasandur+Tamil+Nadu+624710')] },
    { id: 'quote', k: ['quote', 'proposal', 'estimate', 'start', 'hire', 'interested', 'book', 'consult', 'meeting'],
      a: "Great! Tell us a little about your business in the enquiry form and we'll send a free proposal within two working days. Or message us on WhatsApp for a quicker chat.",
      b: [ENQ, WAB] },
    { id: 'human', k: ['human', 'person', 'agent', 'talk to', 'speak', 'whatsapp', 'someone'],
      a: 'Sure — our team is on WhatsApp at +91 89408 04630 during office hours.',
      b: [WAB] },
    { id: 'thanks', k: ['thank', 'thanks', 'ok', 'okay', 'great', 'super', 'nice'],
      a: "You're welcome! Anything else I can help with? 😊", b: [ask('Packages & prices'), ENQ] },
  ];
  if (festive) KB.push({ id: 'offer', k: ['offer', 'discount', 'christmas', 'new year', 'festive', 'deal'],
    a: '🎄 <b>Christmas &amp; New Year 2027 offer:</b> book a website before 5 January 2027 and get 3 festive social media creatives free.',
    b: [go('Claim the offer', '#contact')] });

  const FALLBACK = { a: "I'm not sure about that one yet. Our team can answer it directly — message us on WhatsApp or send an enquiry and we'll reply within two working days.", b: [WAB, ENQ] };

  const norm = s => ' ' + s.toLowerCase().replace(/[^\p{L}\p{N}₹\s-]/gu, ' ').replace(/\s+/g, ' ') + ' ';
  const answer = q => {
    const t = norm(q);
    let best = null, score = 0;
    for (const e of KB) {
      let s = 0;
      for (const k of e.k) if (t.includes(' ' + k + ' ') || (k.length > 4 && t.includes(k))) s += (k.length > 4 ? 2 : 1) * (e.w || 1);
      if (s > score) { score = s; best = e; }
    }
    return best || FALLBACK;
  };

  /* ---------- UI ---------- */
  const css = document.createElement('style');
  css.textContent = `
.cb-btn{position:fixed;right:18px;bottom:88px;z-index:21;width:58px;height:58px;border-radius:50%;border:0;cursor:pointer;display:grid;place-items:center;color:#121c5e;background:linear-gradient(135deg,#ffe39a,#f6c445 55%,#e9a923);box-shadow:0 10px 26px -8px rgba(18,28,94,.6),0 0 0 4px rgba(246,196,69,.25);transition:transform .2s}
.cb-btn:hover{transform:scale(1.06)}
.cb-btn .pulse{position:absolute;inset:0;border-radius:50%;box-shadow:0 0 0 0 rgba(246,196,69,.6);animation:cbp 2.4s infinite}
@keyframes cbp{70%{box-shadow:0 0 0 16px rgba(246,196,69,0)}100%{box-shadow:0 0 0 0 rgba(246,196,69,0)}}
.cb-tip{position:fixed;right:86px;bottom:100px;z-index:21;background:#fff;color:#121c5e;font:600 13px/1.3 system-ui;padding:9px 13px;border-radius:12px 12px 4px 12px;box-shadow:0 10px 26px -10px rgba(18,28,94,.5);animation:cbtip .5s both}
@keyframes cbtip{from{opacity:0;transform:translateY(8px)}}
.cb{position:fixed;right:18px;bottom:156px;z-index:60;width:min(370px,calc(100vw - 24px));height:min(560px,calc(100svh - 180px));display:flex;flex-direction:column;border-radius:22px;overflow:hidden;background:#f5f7ff;color:#121c5e;box-shadow:0 30px 70px -20px rgba(5,8,34,.65);transform-origin:100% 100%;animation:cbin .35s cubic-bezier(.2,.8,.2,1)}
.cb[hidden]{display:none}
@keyframes cbin{from{opacity:0;transform:scale(.9) translateY(10px)}}
@media(max-width:520px){.cb{right:12px;bottom:12px;height:calc(100svh - 24px)}}
.cb-h{display:flex;align-items:center;gap:10px;padding:14px 16px;color:#fff;background:linear-gradient(120deg,#121c5e,#2342d8)}
.cb-h .av{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-weight:900;color:#121c5e;background:linear-gradient(135deg,#ffe39a,#f6c445);flex:none}
.cb-h b{display:block;font-size:15px}.cb-h small{font-size:12px;color:#c8d0f4}
.cb-h small::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#28c840;margin-right:5px}
.cb-x{margin-left:auto;width:36px;height:36px;border-radius:50%;border:0;background:rgba(255,255,255,.14);color:#fff;font-size:16px;cursor:pointer}
.cb-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
.cb-m{max-width:88%;padding:9px 12px;border-radius:16px;font-size:14px;line-height:1.45;animation:cbm .3s both;overflow-wrap:anywhere}
@keyframes cbm{from{opacity:0;transform:translateY(6px)}}
.cb-m.u{align-self:flex-end;background:#2342d8;color:#fff;border-bottom-right-radius:4px}
.cb-m.b{align-self:flex-start;background:#fff;border-bottom-left-radius:4px;box-shadow:0 4px 14px -10px rgba(18,28,94,.6)}
.cb-m.b a{color:#2342d8;font-weight:700}
.cb-acts{display:flex;flex-wrap:wrap;gap:6px;align-self:flex-start;max-width:100%}
.cb-acts a,.cb-acts button{font:700 12.5px/1 system-ui;padding:8px 12px;border-radius:99px;border:1.5px solid #cfd6f3;background:#fff;color:#2342d8;text-decoration:none;cursor:pointer}
.cb-acts a:hover,.cb-acts button:hover{border-color:#2342d8}
.cb-typing{display:inline-flex;gap:4px}.cb-typing i{width:7px;height:7px;border-radius:50%;background:#9aa6db;animation:cbb 1s infinite}.cb-typing i:nth-child(2){animation-delay:.15s}.cb-typing i:nth-child(3){animation-delay:.3s}
@keyframes cbb{50%{transform:translateY(-4px)}}
.cb-f{display:flex;gap:8px;padding:10px 12px;background:#fff;border-top:1px solid #e3e7f5}
.cb-f input{flex:1;min-height:44px;border-radius:99px;border:1.5px solid #cfd6f3;padding:0 14px;font:inherit;font-size:16px}
.cb-f button{width:44px;height:44px;border-radius:50%;border:0;background:#2342d8;color:#fff;font-size:16px;cursor:pointer;flex:none}
.cb-note{font-size:11px;color:#6a7396;text-align:center;padding:0 12px 8px;background:#fff}
@media(prefers-reduced-motion:reduce){.cb-btn .pulse,.cb,.cb-m,.cb-tip{animation:none}}`;
  document.head.appendChild(css);

  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'cb-btn'; btn.setAttribute('aria-label', "Chat with Antony's Web assistant");
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'cb');
  btn.innerHTML = '<span class="pulse" aria-hidden="true"></span><svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.5 3 2 6.9 2 11.7c0 2.4 1.1 4.6 3 6.2L4.3 21l3.7-1.6c1.2.4 2.6.6 4 .6 5.5 0 10-3.9 10-8.7S17.5 3 12 3Zm-4 10a1.3 1.3 0 1 1 0-2.6A1.3 1.3 0 0 1 8 13Zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Zm4 0a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6Z"/></svg>';

  const box = document.createElement('section');
  box.className = 'cb'; box.id = 'cb'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', "Antony's Web assistant");
  box.innerHTML = `<div class="cb-h"><span class="av" aria-hidden="true">A</span><span><b>Antony's Web Assistant</b><small>Usually replies instantly</small></span><button type="button" class="cb-x" aria-label="Close chat">✕</button></div>
<div class="cb-log" role="log" aria-live="polite"></div>
<form class="cb-f"><label for="cbq" style="position:absolute;left:-9999px">Your question</label><input id="cbq" autocomplete="off" placeholder="Ask about websites, SEO, prices…" maxlength="300"><button aria-label="Send">➤</button></form>
<div class="cb-note">Automated assistant · for a person, tap “Chat on WhatsApp”</div>`;
  document.body.append(btn, box);

  const log = box.querySelector('.cb-log'), form = box.querySelector('.cb-f'), input = box.querySelector('input');
  const scroll = () => { log.scrollTop = log.scrollHeight; };
  const addUser = text => { const m = document.createElement('div'); m.className = 'cb-m u'; m.textContent = text; log.appendChild(m); scroll(); };
  const addBot = (r, lastQ) => {
    const t = document.createElement('div'); t.className = 'cb-m b'; t.innerHTML = '<span class="cb-typing" aria-label="typing"><i></i><i></i><i></i></span>';
    log.appendChild(t); scroll();
    setTimeout(() => {
      t.innerHTML = r.a; // answers come only from KB above, never from user input
      if (r.b && r.b.length) {
        const acts = document.createElement('div'); acts.className = 'cb-acts';
        for (const x of r.b) {
          if (x.ask) { const b = document.createElement('button'); b.type = 'button'; b.textContent = x.label; b.onclick = () => send(x.label); acts.appendChild(b); }
          else {
            const a = document.createElement('a'); a.textContent = x.label; a.href = x.href;
            if (/^https?:/.test(x.href)) { a.target = '_blank'; a.rel = 'noopener'; }
            else a.onclick = () => {
              if (x.href === '#contact' && lastQ) { const m = document.getElementById('fm'); if (m && !m.value.trim()) m.value = `Hi, I was asking your assistant: "${lastQ}"`; }
              if (innerWidth < 520) close();
            };
            acts.appendChild(a);
          }
        }
        log.appendChild(acts);
      }
      scroll();
    }, 450 + Math.min(r.a.length * 4, 700));
  };
  const send = q => { q = q.trim(); if (!q) return; addUser(q); addBot(answer(q), q); };

  let started = false;
  const open = () => {
    box.hidden = false; btn.setAttribute('aria-expanded', 'true'); tip && tip.remove();
    if (!started) { started = true; addBot({ a: "Hi there! 👋 I'm the Antony's Web assistant. What would you like to know?", b: [ask('Services'), ask('Packages & prices'), ask('Industries'), ask('Contact details')] }); }
    setTimeout(() => input.focus(), 50);
  };
  const close = () => { box.hidden = true; btn.setAttribute('aria-expanded', 'false'); btn.focus(); };
  btn.addEventListener('click', () => (box.hidden ? open() : close()));
  box.querySelector('.cb-x').addEventListener('click', close);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !box.hidden) close(); });
  form.addEventListener('submit', e => { e.preventDefault(); const q = input.value; input.value = ''; send(q); });

  // one gentle hint per session, after the visitor has had time to look around
  let tip = null;
  try {
    if (!sessionStorage.getItem('aw-cb-tip')) setTimeout(() => {
      if (!box.hidden) return;
      tip = document.createElement('div'); tip.className = 'cb-tip'; tip.textContent = 'Hi! Need help choosing a package? 💬';
      tip.addEventListener('click', open); document.body.appendChild(tip);
      sessionStorage.setItem('aw-cb-tip', '1');
      setTimeout(() => tip && tip.remove(), 7000);
    }, 12000);
  } catch (e) {}
})();
