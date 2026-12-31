// Text that arrives the way an AI assistant writes: a few letters at a time,
// with a caret. The full text is always in the page, so nothing shifts and
// screen readers get it at once.
import { reduced } from './motion.js';

const running = new WeakMap();

function split(el) {
  const chunks = [];
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const texts = [];
  while (walk.nextNode()) if (walk.currentNode.data.trim()) texts.push(walk.currentNode);
  for (const text of texts) {
    const parts = document.createDocumentFragment();
    for (const piece of text.data.match(/\s+|\S{1,4}/g)) {
      if (!piece.trim()) {
        parts.append(piece);
        continue;
      }
      const span = document.createElement('span');
      span.className = 'chunk';
      span.textContent = piece;
      chunks.push(span);
      parts.append(span);
    }
    text.replaceWith(parts);
  }
  return chunks;
}

export function stream(el, { longest = 1500 } = {}) {
  running.get(el)?.();
  const original = el.innerHTML;
  const chunks = split(el);
  const pace = Math.min(42, longest / chunks.length);
  el.classList.remove('waiting');
  el.classList.add('streaming');
  return new Promise((done) => {
    let shown = 0;
    let due = 0;
    let frame;
    const finish = () => {
      cancelAnimationFrame(frame);
      running.delete(el);
      el.innerHTML = original;
      el.classList.remove('streaming');
      done();
    };
    running.set(el, finish);
    const tick = (now) => {
      due ||= now;
      while (shown < chunks.length && now >= due) {
        chunks[shown - 1]?.classList.remove('caret');
        chunks[shown].classList.add('on', 'caret');
        // Small pauses after punctuation make the rhythm feel written
        due += pace * (/[.,?]$/.test(chunks[shown].textContent) ? 3 : 0.6 + Math.random() * 0.8);
        shown++;
      }
      if (shown < chunks.length) frame = requestAnimationFrame(tick);
      else setTimeout(() => running.get(el) === finish && finish(), 500);
    };
    frame = requestAnimationFrame(tick);
  });
}

export async function setupStreaming() {
  const answer = document.querySelector('.answer-text');
  const spoken = document.querySelector('.answer-spoken');
  const questions = [...document.querySelectorAll('.questions button')];

  for (const button of questions) {
    button.addEventListener('click', () => {
      questions.forEach((q) => q.setAttribute('aria-pressed', q === button));
      running.get(answer)?.();
      answer.textContent = button.dataset.answer;
      spoken.textContent = button.dataset.answer;
      if (!reduced) stream(answer, { longest: 2600 });
    });
  }
  if (reduced) return;

  const later = document.querySelectorAll('main h2, .big, .section-head p, .interests p');
  const watch = new IntersectionObserver(
    (entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue;
        watch.unobserve(target);
        stream(target);
      }
    },
    { rootMargin: '0px 0px -10% 0px' },
  );
  for (const el of later) {
    if (el.getBoundingClientRect().top < innerHeight * 0.9) continue;
    el.classList.add('waiting');
    watch.observe(el);
  }

  const headline = document.querySelector('h1');
  const root = document.documentElement;
  answer.classList.add('waiting');
  const first = stream(headline, { longest: 900 });
  root.classList.remove('motion');
  await first;
  if (answer.classList.contains('waiting')) stream(answer, { longest: 2600 });
}
