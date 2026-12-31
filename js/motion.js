// One switch for all continuous motion. Respects the system setting and the
// "Pause motion" button in the hero.
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const motion = { paused: reduced, listeners: new Set() };

export function setupMotionToggle() {
  const button = document.querySelector('.motion-toggle');
  if (reduced) return;
  button.hidden = false;
  button.addEventListener('click', () => {
    motion.paused = !motion.paused;
    button.textContent = motion.paused ? 'Play motion' : 'Pause motion';
    motion.listeners.forEach((fn) => fn(motion.paused));
  });
}
