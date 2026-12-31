export function setupNavigation() {
  const header = document.querySelector('.site-header');
  const nav = document.getElementById('site-nav');
  const button = header.querySelector('.menu-button');
  const label = button.querySelector('.menu-label');

  const setOpen = (open) => {
    button.setAttribute('aria-expanded', open);
    label.textContent = open ? 'Close' : 'Menu';
    nav.classList.toggle('is-open', open);
    header.classList.toggle('menu-open', open);
  };
  const isOpen = () => button.getAttribute('aria-expanded') === 'true';

  button.addEventListener('click', () => setOpen(!isOpen()));
  nav.addEventListener('click', (e) => e.target.closest('a') && setOpen(false));
  document.addEventListener('click', (e) => isOpen() && !header.contains(e.target) && setOpen(false));
  header.addEventListener('focusout', (e) => isOpen() && e.relatedTarget && !header.contains(e.relatedTarget) && setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      setOpen(false);
      button.focus();
    }
  });
  matchMedia('(min-width: 901px)').addEventListener('change', () => setOpen(false));

  const onScroll = () => header.classList.toggle('is-solid', scrollY > 24);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mark the section crossing the middle of the screen
  const links = [...nav.querySelectorAll('a:not(.button)')];
  const spy = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        for (const a of links) {
          if (a.hash === `#${target.id}`) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        }
      }
    },
    { rootMargin: '-45% 0px -54% 0px' },
  );
  document.querySelectorAll('main > section[id]').forEach((s) => spy.observe(s));
}
