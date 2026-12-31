// Custom cursor for mouse users: a dot held between two code brackets.
//   moving     the brackets stretch and turn with the direction of travel
//   on links   they open and clasp the target
//   on text    the dot becomes a typing caret
//   pressed    they snap shut
// Code characters float away behind it. The photo is left alone.
import { motion, reduced } from './motion.js';

const GLYPHS = ['{', '}', '<', '>', '/', ';', '0', '1', '+', '='];
const INK = { contact: ['#15181b', '#3552f5'], achievements: ['#ffffff', '#d9cba4'] };
const REST = 13;

export function setupCursor() {
  if (reduced || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const cursor = document.createElement('div');
  cursor.className = 'cursor';
  cursor.setAttribute('aria-hidden', 'true');
  const bracket = (d) => `<svg viewBox="0 0 10 20"><path d="${d}"/></svg>`;
  cursor.innerHTML = `${bracket('M8 2 2 10l6 8')}${bracket('M2 2l6 8-6 8')}<i></i>`;
  const [left, right, dot] = cursor.children;
  const canvas = document.createElement('canvas');
  canvas.className = 'cursor-trail';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas, cursor);
  const ctx = canvas.getContext('2d');

  const root = document.documentElement;
  const mouse = { x: 0, y: 0 };
  const at = { x: 0, y: 0, gap: REST, tall: 1, angle: 0 };
  let target = null;
  let mode = '';
  let pressed = false;
  let inside = false;
  let frame = 0;
  let trail = [];
  let travelled = 0;

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  addEventListener('resize', resize);

  const read = (el) => {
    target = el?.closest?.('a, button') ?? null;
    if (target) mode = 'link';
    else mode = el?.closest?.('h1, h2, h3, p, dt, dd, li, td') ? 'text' : '';
    cursor.dataset.mode = mode;
  };

  const release = (el) => el && (el.style.translate = '');

  const tick = () => {
    let goX = mouse.x;
    let goY = mouse.y;
    let gap = REST;
    let tall = 1;
    if (target?.isConnected) {
      const box = target.getBoundingClientRect();
      if (box.width < 340 && box.height < 90) {
        goX = box.left + box.width / 2;
        goY = box.top + box.height / 2;
        gap = box.width / 2 + 9;
        tall = Math.min(2.2, Math.max(1, box.height / 26));
        if (target.classList.contains('button')) {
          target.style.translate = `${(mouse.x - goX) * 0.12}px ${(mouse.y - goY) * 0.18}px`;
        }
      } else gap = 24;
    }
    const dx = goX - at.x;
    const dy = goY - at.y;
    const speed = Math.hypot(dx, dy);
    if (!target) {
      gap = mode === 'text' ? REST - 3 : REST;
      gap += Math.min(20, speed * 0.28);
    }
    if (pressed) gap *= 0.7;
    let turn = target || speed < 6 ? 0 : Math.atan2(dy, dx);
    if (turn > Math.PI / 2) turn -= Math.PI;
    if (turn < -Math.PI / 2) turn += Math.PI;
    at.x += dx * 0.3;
    at.y += dy * 0.3;
    at.gap += (gap - at.gap) * 0.24;
    at.tall += (tall - at.tall) * 0.24;
    at.angle += (turn - at.angle) * 0.2;

    const spin = `translate(${at.x}px, ${at.y}px) rotate(${at.angle}rad)`;
    left.style.transform = `${spin} translateX(${-at.gap}px) scaleY(${at.tall})`;
    right.style.transform = `${spin} translateX(${at.gap}px) scaleY(${at.tall})`;
    dot.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;

    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.textAlign = 'center';
    trail = trail.filter((g) => (g.life -= 0.016) > 0);
    for (const g of trail) {
      g.x += g.vx;
      g.y += g.vy;
      g.vy -= 0.012;
      g.spin += g.turn;
      ctx.save();
      ctx.translate(g.x, g.y);
      ctx.rotate(g.spin);
      ctx.globalAlpha = Math.min(1, g.life * 1.6) * 0.85;
      ctx.fillStyle = g.colour;
      ctx.font = `700 ${g.size}px ui-monospace, Consolas, monospace`;
      ctx.fillText(g.char, 0, 0);
      ctx.restore();
    }
    const settled = speed < 0.2 && Math.abs(gap - at.gap) < 0.2 && Math.abs(at.angle) < 0.01 && !trail.length;
    frame = inside && !settled ? requestAnimationFrame(tick) : 0;
  };
  const wake = () => (frame ||= requestAnimationFrame(tick));

  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    if (!inside) {
      inside = true;
      Object.assign(at, { x: e.clientX, y: e.clientY });
      Object.assign(mouse, at);
      root.classList.add('has-cursor');
    }
    travelled += Math.hypot(e.clientX - mouse.x, e.clientY - mouse.y);
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    const before = target;
    read(e.target);
    if (before !== target) release(before);
    if (travelled > 26 && !motion.paused && !e.target.closest('.portrait') && trail.length < 48) {
      travelled = 0;
      const colours = INK[e.target.closest('section')?.id] ?? ['#a3b2ff', '#d9cba4'];
      trail.push({
        x: mouse.x + (Math.random() - 0.5) * 16,
        y: mouse.y + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 1.1,
        vy: -0.2 - Math.random() * 0.6,
        spin: (Math.random() - 0.5) * 0.8,
        turn: (Math.random() - 0.5) * 0.05,
        size: 12 + Math.random() * 10,
        life: 1,
        char: GLYPHS[(Math.random() * GLYPHS.length) | 0],
        colour: colours[(Math.random() * 2) | 0],
      });
    }
    wake();
  });
  addEventListener('scroll', () => {
    if (!inside) return;
    const before = target;
    read(document.elementFromPoint(mouse.x, mouse.y));
    if (before !== target) release(before);
    wake();
  }, { passive: true });
  addEventListener('pointerdown', () => { pressed = true; if (inside) wake(); });
  addEventListener('pointerup', () => { pressed = false; if (inside) wake(); });
  root.addEventListener('pointerleave', () => {
    inside = false;
    release(target);
    target = null;
    trail = [];
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    root.classList.remove('has-cursor');
  });
}
