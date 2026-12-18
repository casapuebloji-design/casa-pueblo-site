/* CASA PUEBLO · אתר 2027 · גרסה 7 */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('a-still');
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  // שם המשרד בטקסט: C ו-P בגודל מלא, שאר האותיות קטנות יותר
  const cp = (t) => t.replace(/CASA PUEBLO/g, '<bdi class="cp"><span>CASA</span> <span>PUEBLO</span></bdi>');
  const IMG = (n) => `img/n/${n}.webp`;

  // וואטסאפ ישיר לנייד של חורחה
  const WA = 'היי חורחה, הגעתי מהאתר של CASA PUEBLO ואשמח לשמוע פרטים על שיפוץ';
  $$('.wa-link').forEach((a) => { a.href = 'https://wa.me/972526248756?text=' + encodeURIComponent(a.dataset.wa || WA); a.target = '_blank'; a.rel = 'noopener'; });

  // תפריט: קבוע בצד במחשב, מגירה בטלפון
  const burger = $('#burger'), side = $('#side');
  const menu = (o) => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', o); burger.setAttribute('aria-label', o ? 'סגירת התפריט' : 'תפריט'); };
  burger.onclick = () => { const o = !document.body.classList.contains('menu-open'); menu(o); if (o) setTimeout(() => $('#nav a').focus({ preventScroll: true }), 60); };
  $$('a', side).forEach((a) => a.addEventListener('click', () => menu(false)));
  document.addEventListener('click', (e) => { if (document.body.classList.contains('menu-open') && !e.target.closest('#hdr')) menu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { menu(false); burger.focus(); } });

  // הדגמה: חורחה משווה בין רקע כחול לרקע בהיר. יורד אחרי הבחירה
  const bgs = $$('[data-bg]');
  const setBg = (t) => {
    document.documentElement.classList.toggle('neg', t === 'navy');
    bgs.forEach((b) => b.setAttribute('aria-pressed', b.dataset.bg === t));
    try { localStorage.setItem('cp-bg', t); } catch (e) { /* לא נשמר */ }
  };
  bgs.forEach((b) => (b.onclick = () => setBg(b.dataset.bg)));
  setBg(document.documentElement.classList.contains('neg') ? 'navy' : 'light');

  const links = $$('#nav a');
  const secObs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => { const on = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('is-on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }), { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((a) => { const h = a.getAttribute('href'), s = h[0] === '#' && $(h); if (s) secObs.observe(s); });

  // ---------- פתיחה: סקיצה ← בנייה ← בית גמור ----------
  const hero = $('#top'), room = $('#room'), txt = $('#heroTxt');
  const fit = () => hero.style.setProperty('--txt', txt.offsetHeight + 'px');
  fit(); addEventListener('resize', fit); document.fonts && document.fonts.ready.then(fit);
  const btns = $$('#phases button'); let pos = 2, raf = 0;
  const paint = (p) => {
    pos = p;
    const b = 100 - clamp(p, 0, 1) * 100, c = 100 - clamp(p - 1, 0, 1) * 100, f = p % 1;
    room.style.setProperty('--b', b + '%'); room.style.setProperty('--c', c + '%');
    room.style.setProperty('--x', (100 - f * 100) + '%'); room.style.setProperty('--o', f > 0.004 && f < 0.996 ? 1 : 0);
    const on = Math.round(p); btns.forEach((x, i) => x.classList.toggle('on', i === on));
  };
  const glide = (to, ms) => new Promise((ok) => {
    cancelAnimationFrame(raf); const from = pos, t0 = performance.now();
    if (reduce || from === to) { paint(to); return ok(); }
    const ez = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
    const step = (t) => { const k = Math.min(1, (t - t0) / ms); paint(from + (to - from) * ez(k)); if (k < 1) raf = requestAnimationFrame(step); else ok(); };
    raf = requestAnimationFrame(step);
  });
  let manual = false;
  btns.forEach((b) => (b.onclick = () => { manual = true; const to = +b.dataset.p; glide(to, 900 + 700 * Math.abs(to - pos)); }));
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const ready = (im) => (im.complete ? Promise.resolve() : new Promise((r) => { im.onload = im.onerror = r; }));
  if (!reduce && scrollY < 200) {
    paint(0);
    (async () => {
      await Promise.race([Promise.all($$('img', room).map(ready)), wait(5000)]);
      await wait(1500); if (manual) return; await glide(1, 1700);
      await wait(1100); if (manual) return; await glide(2, 1900);
    })();
  } else paint(2);

  // ---------- מעברים בגלילה ----------
  const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });

  // מספרים רצים פעם אחת, כשמגיעים אליהם
  const cnt = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; cnt.unobserve(e.target);
    const b = e.target, to = +b.dataset.count, suf = b.dataset.suffix || '', from = +(b.dataset.from || 0), t0 = performance.now(), dur = 1700;
    if (reduce) return;
    const step = (t) => { const k = Math.min(1, (t - t0) / dur); b.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 4))) + suf; if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  }), { threshold: 0.4 });
  $$('[data-count]').forEach((b) => cnt.observe(b));

  // ---------- 12 מול 1 ----------
  const PROS = ['אדריכל', 'מעצבת פנים', 'קבלן', 'מפקח', 'חשמלאי', 'אינסטלטור', 'נגר', 'מיזוג', 'רצף', 'צבעי', 'אלומיניום', 'תאורה'];
  const pill = (x, y, t, w) => `<rect class="pill" x="${x - w / 2}" y="${y - 19}" width="${w}" height="38" rx="19"/><text x="${x}" y="${y + 1}">${t}</text>`;
  (() => {
    // ימין: כולם מול כולם, ואתם באמצע
    const P = PROS.map((t, i) => { const a = (i / 12) * Math.PI * 2 - 1.3; return [300 + Math.cos(a) * (i % 2 ? 232 : 214), 200 + Math.sin(a) * (i % 2 ? 172 : 148), t]; });
    let w = '';
    P.forEach(([x, y], i) => {
      const k = i % 2 ? 1 : -1;
      w += `<path class="w" pathLength="1" style="transition-delay:${i * 0.07}s" d="M300 200C${300 + k * 120} ${200 - k * 90} ${x - k * 90} ${y + k * 80} ${x.toFixed()} ${y.toFixed()}"/>`;
      const q = P[(i + 5) % 12], z = P[(i + 3) % 12], n = i % 3 ? q : z;
      w += `<path class="w" pathLength="1" style="transition-delay:${0.4 + i * 0.07}s" d="M${x.toFixed()} ${y.toFixed()}Q${300 + k * 70} ${200 + k * 60} ${n[0].toFixed()} ${n[1].toFixed()}"/>`;
    });
    $('#netA').innerHTML = w + P.map(([x, y, t]) => pill(x, y, t, t.length > 7 ? 124 : t.length > 5 ? 104 : 88)).join('') + '<circle class="me" cx="300" cy="200" r="44"/><text x="300" y="201" style="font-size:22px;font-weight:800">אתם</text>';
    // שמאל: קו אחד אליכם, והשאר מסודר מאחור
    let g = '<defs><linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#d2a55c"/><stop offset=".5" stop-color="#f7e3b1"/><stop offset="1" stop-color="#c9974a"/></linearGradient></defs>';
    g += '<rect class="w main" x="372" y="197.5" width="112" height="5" style="fill:url(#gl);stroke:none"/>';
    const L = PROS.map((t, i) => [i % 2 ? 182 : 66, 20 + i * 32.7, t]);
    L.forEach(([x, y], i) => { const ex = x + 50; g += `<path class="w" pathLength="1" style="transition-delay:${0.3 + i * 0.06}s" d="M300 200C${ex + 70} 200 ${ex + 60} ${y} ${ex} ${y}"/>`; });
    g += L.map(([x, y, t]) => pill(x, y, t, t.length > 7 ? 112 : 98)).join('');
    g += '<circle class="hub" cx="320" cy="200" r="66"/><text x="320" y="189" style="font-size:19px"><tspan font-size="24">C</tspan>ASA</text><text x="320" y="214" style="font-size:19px"><tspan font-size="24">P</tspan>UEBLO</text><circle class="me" cx="528" cy="200" r="50"/><text x="528" y="201" style="font-size:24px;font-weight:800">אתם</text>';
    $('#netB').innerHTML = g;
  })();

  // ---------- השלבים ----------
  const stgs = $$('.stg'), lays = $$('#lays .lay'), bar = $$('#stBar li'), now = $('#stNow'), list = $('#stgs');
  const setStage = (n) => {
    stgs.forEach((s, i) => { s.classList.toggle('on', i === n); s.classList.toggle('done', i < n); });
    lays.forEach((l, i) => l.classList.toggle('on', i <= n)); bar.forEach((l, i) => l.classList.toggle('on', i <= n));
    now.textContent = `שלב ${n + 1} מתוך 6`;
  };
  let cur = -1;
  const onStages = () => {
    const mid = innerHeight * 0.52; let n = 0;
    stgs.forEach((s, i) => { if (s.getBoundingClientRect().top < mid) n = i; });
    if (n !== cur) { cur = n; setStage(n); }
    const r = list.getBoundingClientRect(), span = r.height - 30 - innerHeight * 0.38;
    list.style.setProperty('--pr', clamp((mid - r.top - 30) / span, 0, 1));
  };
  let tick = false;
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { tick = false; onStages(); }); } }, { passive: true });
  addEventListener('resize', onStages); onStages();

  // ---------- חלון ----------
  const modal = $('#modal'), mIn = $('#modalIn'); let back = null, keys = null;
  const open = (html) => { back = document.activeElement; mIn.innerHTML = html; modal.classList.add('on'); document.body.style.overflow = 'hidden'; $('#modalX').focus(); };
  const close = () => { modal.classList.remove('on'); mIn.innerHTML = ''; document.body.style.overflow = ''; keys = null; back && back.focus(); };
  $('#modalX').onclick = close;
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  addEventListener('keydown', (e) => { if (!modal.classList.contains('on')) return; if (e.key === 'Escape') return close();
    if (e.key === 'Tab') {
      const f = $$('button,a[href],iframe', modal).filter((x) => x.offsetParent !== null), a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { z.focus(); e.preventDefault(); } else if (!e.shiftKey && document.activeElement === z) { a.focus(); e.preventDefault(); }
    }
    keys && keys(e);
  });

  // ---------- פרויקטים ----------
  // קרדיטים כפי שפורסמו בפוסטים של CASA PUEBLO באינסטגרם
  const PJ = {
    dup: { n: 'דופלקס בפרדסיה', c: 'ביצוע וניהול: CASA PUEBLO · תכנון ועיצוב: Yael Gitelman · צילום: Gadi Yosef', k: 13, d: 'דופלקס סטנדרטי מהקבלן, שהפך לבית לבן, שקט ומואר.' },
    lamed: { n: 'מול הים, ל׳ החדשה תל אביב', c: 'תכנון אדריכלי וביצוע: CASA PUEBLO · עיצוב פנים: Shahar Niv · מטבח ונגרות: פנינה אמור · צילום: Gadi Yosef', k: 9, d: 'דירת 3 חדרים שזוג רכש בשביל הפנסיה: כוס יין מול השקיעה.' },
    gan: { n: 'דירת גן, פרדסיה', c: 'ביצוע וניהול: CASA PUEBLO · תכנון ועיצוב: Yael Gitelman · צילום: Gadi Yosef', k: 10 },
    clinic: { n: 'קליניקה, תל אביב', c: 'תכנון וביצוע: CASA PUEBLO · עיצוב: Ruth Goldman', k: 6 },
    gindi: { n: 'פנטהאוז, גינדי TLV', c: 'תכנון וביצוע: CASA PUEBLO · עיצוב: פנינה אמור', k: 6 },
    zemer: { n: 'נווה זמר, רעננה', c: 'ביצוע: CASA PUEBLO · תכנון: פנינה אמור', k: 4 },
    raanana: { n: 'דירה ברעננה', c: 'תכנון אדריכלי וביצוע: CASA PUEBLO', k: 5 },
  };
  const pb = (id, i, cls) => `<button type="button" class="${cls}" data-pj="${id}" data-i="${i}" aria-label="${PJ[id].n}, תמונה ${i}"><img src="${IMG(id + '-' + i)}" alt="" loading="lazy"></button>`;
  const show = (id, a, cls = '') => { const p = PJ[id]; return `<article class="show ${cls}"><div class="show__g rv">${pb(id, a[0], 's-l')}${pb(id, a[1], 's-p')}${a.slice(2).map((i) => pb(id, i, 's-3')).join('')}</div><div class="cap rv"><div><h3>${p.n}</h3><p>${p.d}</p><small>${cp(p.c)}</small></div><button type="button" class="more" data-pj="${id}" data-i="1">לכל ${p.k} התמונות</button></div></article>`; };
  $('#shows').innerHTML = show('dup', [1, 2, 4, 6, 9]) + show('lamed', [1, 2, 6, 7, 8], 'show--b');
  $('#pj').innerHTML = ['gan', 'clinic', 'gindi', 'zemer', 'raanana'].map((id, i) => `<button type="button" class="pj rv" style="--d:${(i % 3) * 0.1}s" data-pj="${id}" data-i="1"><div class="pj__i"><img src="${IMG(id + '-1')}" alt="" loading="lazy"></div><h3>${PJ[id].n}</h3><small>${cp(PJ[id].c)}</small></button>`).join('') + '<a class="pj pj--cta rv" style="--d:.2s" href="#contact"><strong>הבית הבא:<br><span class="au au--l">שלכם.</span></strong><span class="btn btn--line">לפגישת ייעוץ<i></i></span></a>';
  $('#projects').addEventListener('click', (e) => {
    const t = e.target.closest('[data-pj]'); if (!t) return;
    const id = t.dataset.pj, p = PJ[id]; let g = +t.dataset.i;
    open(`<div class="gal"><div class="gal__h"><div><b>${p.n}</b><small>${cp(p.c)}</small></div><span id="gC"></span></div><div class="gal__s"><img id="gI" alt="${p.n}"><button class="gal__n p" aria-label="הקודמת">›</button><button class="gal__n n" aria-label="הבאה">‹</button></div><div class="gal__t">${Array.from({ length: p.k }, (_, j) => `<button data-g="${j + 1}" aria-label="תמונה ${j + 1}"><img src="${IMG(id + '-' + (j + 1))}" alt="" loading="lazy"></button>`).join('')}</div></div>`);
    const go = (j) => { g = ((j - 1 + p.k) % p.k) + 1; const im = $('#gI'); im.style.animation = 'none'; void im.offsetWidth; im.style.animation = ''; im.src = IMG(id + '-' + g); $('#gC').textContent = `${g} / ${p.k}`; $$('[data-g]', mIn).forEach((b) => b.classList.toggle('on', +b.dataset.g === g)); const on = $('.gal__t .on', mIn); on && on.scrollIntoView({ block: 'nearest', inline: 'center' }); };
    $('.gal__n.p', mIn).onclick = () => go(g - 1); $('.gal__n.n', mIn).onclick = () => go(g + 1);
    $$('[data-g]', mIn).forEach((b) => (b.onclick = () => go(+b.dataset.g)));
    keys = (ev) => { if (ev.key === 'ArrowLeft') go(g + 1); if (ev.key === 'ArrowRight') go(g - 1); };
    let sx = 0; const st = $('.gal__s', mIn);
    st.addEventListener('touchstart', (ev) => (sx = ev.touches[0].clientX), { passive: true });
    st.addEventListener('touchend', (ev) => { const dx = ev.changedTouches[0].clientX - sx; if (Math.abs(dx) > 45) go(g + (dx > 0 ? 1 : -1)); });
    go(g);
  });

  // ---------- לפני ואחרי ----------
  const BA = [['ba1', 'הסלון · פרדסיה'], ['ba2', 'המטבח · פרדסיה'], ['ba3', 'קליניקה · תל אביב']];
  const ba = $('#ba'), tabs = $('#baTabs'); let v = 50, used = false;
  const setP = (x) => { v = clamp(x, 0, 100); ba.style.setProperty('--p', v + '%'); ba.setAttribute('aria-valuenow', Math.round(v)); ba.setAttribute('aria-valuetext', `${Math.round(v)}% מהתמונה מציג את המצב לפני`); };
  const setBA = (i) => { $('#baB').src = IMG(BA[i][0] + '-b'); $('#baA').src = IMG(BA[i][0] + '-a'); $$('button', tabs).forEach((b, k) => b.classList.toggle('on', k === i)); };
  tabs.innerHTML = BA.map((b, i) => `<button type="button" data-i="${i}">${b[1]}</button>`).join('');
  tabs.onclick = (e) => { const b = e.target.closest('button'); if (b) { setBA(+b.dataset.i); setP(50); } };
  setBA(0); setP(50);
  const drag = (x) => { const r = ba.getBoundingClientRect(); setP(((x - r.left) / r.width) * 100); };
  let dn = false;
  ba.addEventListener('pointerdown', (e) => { dn = used = true; ba.setPointerCapture(e.pointerId); drag(e.clientX); });
  ba.addEventListener('pointermove', (e) => dn && drag(e.clientX));
  ['pointerup', 'pointercancel'].forEach((n) => ba.addEventListener(n, () => (dn = false)));
  ba.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { used = true; setP(v - 5); e.preventDefault(); } if (e.key === 'ArrowRight') { used = true; setP(v + 5); e.preventDefault(); } });
  // רמז תנועה פעם אחת, כדי שיבינו שאפשר לגרור
  const hint = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return; hint.disconnect(); if (reduce) return; const t0 = performance.now();
    const step = (t) => { const k = (t - t0) / 2600; if (used || k > 1) { if (!used) setP(50); return; } setP(50 + Math.sin(k * Math.PI * 2) * 26 * (1 - k * 0.3)); requestAnimationFrame(step); };
    setTimeout(() => requestAnimationFrame((t) => step(t)), 500);
  }), { threshold: 0.6 });
  hint.observe(ba);

  // ---------- לקוחות מספרים ----------
  const VIDS = [
    ['0nMwH53Q8O8', 'ליהיא ביטון', 'תמיד נענו לשאלות ולבקשות'],
    ['Qrs-qCNeSSY', 'איציק ונטלי עוז', 'חורחה היה כאן'],
    ['kllxWLKoF9o', 'טלי לסר', 'אמין. ישר. ברור.'],
    ['vZHGsxXhC5w', 'טלי ברנדמן', 'מפקח על התוצאה'],
    ['yFy9ISO4u7A', 'מיכה גורן', ''],
    ['VvcuLNaEyyw', 'דודו בלייכר', ''],
  ];
  $('#vids').innerHTML = VIDS.map(([id, n, q], i) => `<button type="button" class="vid rv" style="--d:${i * 0.07}s" data-yt="${id}" aria-label="לצפייה בסרטון: ${n}"><span class="vid__i"><img src="${IMG('v-' + id)}" alt="" loading="lazy"><span class="vid__p"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span></span><span class="vid__t">${q ? `<q>"${q}"</q>` : `<q class="s">הסיפור של ${n.split(' ')[0]}</q>`}<b>${n}</b></span></button>`).join('');
  [$('#vids'), $('#says')].forEach((x) => x.addEventListener('click', (e) => {
    const b = e.target.closest('[data-yt]'); if (!b) return;
    open(`<div class="modal__video"><iframe src="https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="סרטון: ${b.dataset.n || $('b', b).textContent}"></iframe></div>`);
  }));

  // שאלות נפוצות: אחת פתוחה בכל פעם
  $$('.faq details').forEach((d) => d.addEventListener('toggle', () => { if (d.open) $$('.faq details').forEach((o) => o !== d && (o.open = false)); }));

  // טופס: כל פנייה נשמרת כליד ב"על הפרק" בפורטל (Supabase, הפונקציה submit_site_lead)
  const LEADS_API = 'https://yomliylemvynbjpowbkw.supabase.co/rest/v1/rpc/submit_site_lead', LEADS_KEY = 'sb_publishable_N4auybc1POD77LMg3A9HbA_0bAUPGet';
  const LEADS_MAIL = 'https://formsubmit.co/ajax/ji@casa-pueblo.co.il'; // אחרי ההפעלה אפשר להחליף את המייל בכינוי ש־FormSubmit שולח
  $('#form').addEventListener('submit', async (e) => {
    e.preventDefault(); const f = e.target, err = $('#formErr'), btn = $('button[type=submit]', f);
    if (btn.disabled) return;
    const fields = [[f.name, !f.name.value.trim(), 'חסר שם'], [f.phone, f.phone.value.replace(/\D/g, '').length < 9, 'חסר מספר טלפון מלא']];
    fields.forEach(([x, bad]) => { x.setAttribute('aria-invalid', bad); x.setAttribute('aria-describedby', 'formErr'); });
    const miss = fields.filter((m) => m[1]);
    err.textContent = miss.length ? miss.map((m) => m[2]).join(', ') + '.' : ''; err.classList.toggle('on', miss.length > 0);
    if (miss.length) { miss[0][0].focus(); return; }
    if (f.company.value) { f.classList.add('sent'); return; } // מלכודת לרובוטים: נראה כאילו נשלח, לא נשמר
    btn.disabled = true; btn.style.opacity = '.6';
    const post = (url, headers, body) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...headers }, body: JSON.stringify(body) }).then(async (r) => { if (!r.ok) throw new Error(r.status); const j = await r.json().catch(() => ({})); if ('success' in j && String(j.success) !== 'true') throw new Error(j.message || 'fail'); });
    // שני ערוצים במקביל: שמירה בפורטל, ומייל לחורחה דרך FormSubmit. מספיק שאחד מהם הצליח.
    const saved = post(LEADS_API, { apikey: LEADS_KEY }, { p_name: f.name.value, p_phone: f.phone.value, p_msg: f.msg.value, p_page: location.pathname });
    const mailed = post(LEADS_MAIL, {}, { 'שם': f.name.value.trim(), 'טלפון': f.phone.value.trim(), 'הודעה': f.msg.value.trim() || '—', _subject: 'פנייה חדשה מהאתר: ' + f.name.value.trim(), _template: 'table', _captcha: 'false' })
      .catch(() => { throw 0; });
    try {
      await Promise.any([saved, mailed]);
      f.classList.add('sent');
    } catch (x) {
      err.textContent = 'השליחה לא הצליחה. נסו שוב בעוד רגע, או כתבו לנו בוואטסאפ.'; err.classList.add('on');
    } finally { btn.disabled = false; btn.style.opacity = ''; }
  });

  $$('.rv, .rv-in').forEach((el) => rv.observe(el));
})();
