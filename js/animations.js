// Slides sections into place as they arrive. Elements stay visible throughout.
export function setupReveals() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        target.classList.add('is-in');
        reveal.unobserve(target);
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  for (const el of document.querySelectorAll('[data-reveal]')) {
    if (el.getBoundingClientRect().top < innerHeight) continue;
    el.classList.add('will-reveal');
    reveal.observe(el);
  }
}

// Award cards lean toward the mouse
export function setupTilt() {
  if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
  for (const card of document.querySelectorAll('.award')) {
    card.addEventListener('pointermove', (e) => {
      const box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      const y = (e.clientY - box.top) / box.height - 0.5;
      card.style.setProperty('--tilt', `perspective(1100px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg)`);
    });
    card.addEventListener('pointerleave', () => card.style.removeProperty('--tilt'));
  }
}
