/* מאמרים: סרגל שקוף מעל תמונת הפתיחה, וואטסאפ, תפריט, תוכן עניינים פעיל */
(() => {
  const $$ = (s) => [...document.querySelectorAll(s)];
  const h1 = document.querySelector('h1');
  const WA = 'https://wa.me/972526248756?text=' + encodeURIComponent(h1 && document.querySelector('.a-hero') ? 'היי חורחה, קראתי את המאמר "' + h1.textContent.trim() + '" באתר ואשמח להתייעץ' : 'היי חורחה, הגעתי מהמגזין של CASA PUEBLO ואשמח להתייעץ');
  $$('.wa-link').forEach((a) => { a.href = WA; a.target = '_blank'; a.rel = 'noopener'; });
  const hdr = document.getElementById('hdr'), hero = document.querySelector('.a-hero');
  const onScroll = () => hdr.classList.toggle('is-solid', !hero || scrollY > hero.offsetHeight - 90);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
  const burger = document.getElementById('burger');
  const menu = (o) => { document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', o); };
  if (burger) {
    burger.onclick = () => menu(!document.body.classList.contains('menu-open'));
    document.addEventListener('click', (e) => { if (!e.target.closest('#hdr')) menu(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { menu(false); burger.focus(); } });
  }
  const toc = $$('.toc a[href^="#"]');
  const obs = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) toc.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-20% 0px -70% 0px' });
  $$('.prose h2[id]').forEach((h) => obs.observe(h));
})();
