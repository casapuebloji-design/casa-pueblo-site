/* CASA PUEBLO · תפריט נגישות. נבנה כאן, בלי שירות חיצוני ובלי עלות. הבחירה נשמרת בדפדפן. */
(() => {
  const root = document.documentElement, base = (document.currentScript && document.currentScript.dataset.root) || '';
  const KEY = 'cp-a11y', STEPS = [1, 1.15, 1.3, 1.45];
  const OPT = [['contrast', 'ניגודיות גבוהה'], ['read', 'גופן קריא'], ['links', 'הדגשת קישורים'], ['still', 'עצירת תנועה']];
  let st = { fs: 0 };
  try { st = { fs: 0, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch (e) { /* אין גישה לזיכרון הדפדפן */ }

  const btn = document.createElement('button');
  btn.type = 'button'; btn.className = 'a11y'; btn.setAttribute('aria-label', 'תפריט נגישות'); btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'a11yP');
  btn.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="6" r="2.6"/><path d="M6 11.5c6.5 2 13.500 2 20 0M16 13.200v6M16 19l-4.500 9M16 19l4.500 9"/></svg>';
  const box = document.createElement('div');
  box.className = 'a11y-p'; box.id = 'a11yP'; box.hidden = true; box.setAttribute('role', 'dialog'); box.setAttribute('aria-labelledby', 'a11yT');
  box.innerHTML = '<button type="button" class="x" data-x aria-label="סגירת תפריט הנגישות">✕</button><h2 id="a11yT">נגישות</h2><div class="fsz"><button type="button" data-f="1">הגדלת טקסט</button><button type="button" data-f="-1">הקטנת טקסט</button></div>'
    + OPT.map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="false">${t}</button>`).join('')
    + `<button type="button" data-reset>חזרה לתצוגה הרגילה</button><a href="${base}accessibility/">הצהרת נגישות</a>`;
  document.body.append(btn, box);

  const apply = () => {
    root.style.setProperty('--fs', STEPS[st.fs] || 1);
    OPT.forEach(([k]) => { root.classList.toggle('a-' + k, !!st[k]); box.querySelector(`[data-k=${k}]`).setAttribute('aria-pressed', !!st[k]); });
    try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* ממשיכים בלי לשמור */ }
    dispatchEvent(new Event('resize'));
  };
  const toggle = (open) => { box.hidden = !open; btn.setAttribute('aria-expanded', open); (open ? box.querySelector('[data-f="1"]') : btn).focus(); };
  btn.onclick = () => toggle(box.hidden);
  box.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.x !== undefined) return toggle(false);
    if (b.dataset.f) st.fs = Math.max(0, Math.min(STEPS.length - 1, st.fs + +b.dataset.f));
    if (b.dataset.k) st[b.dataset.k] = !st[b.dataset.k];
    if (b.dataset.reset !== undefined) st = { fs: 0 };
    apply();
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) toggle(false); });
  document.addEventListener('click', (e) => { if (!box.hidden && !box.contains(e.target) && !btn.contains(e.target)) { box.hidden = true; btn.setAttribute('aria-expanded', false); } });
  apply();
})();
