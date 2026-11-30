(() => {
  const btn = document.querySelector('.menu-btn');
  const nav = document.getElementById('nav');
  const links = [...nav.querySelectorAll('.nav__link')];
  const setMenu = (open) => {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
  };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setMenu(false); btn.focus(); } });
  links.forEach((a) => a.addEventListener('click', () => setMenu(false)));

  // Active nav indicator
  const sections = links.map((a) => document.querySelector(a.getAttribute('href')));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => s && spy.observe(s));
  const setActive = (href) => links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === href));
window.addEventListener('scroll', () => {
  if (window.scrollY < 40) setActive('#home');
  else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) setActive('#contact');
}, { passive: true });

  // Scroll-triggered fade-in
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

  const dlg = document.querySelector('.preview');
const frame = dlg.querySelector('iframe');
document.querySelector('[data-preview]').addEventListener('click', (e) => {
  frame.src = e.currentTarget.dataset.preview;
  dlg.showModal();
});
dlg.querySelector('.preview__close').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('close', () => { frame.src = 'about:blank'; });
})();
