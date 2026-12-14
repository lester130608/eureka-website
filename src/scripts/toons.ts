// Interaction for the cartoon pieces (see src/components/Toon.astro):
// - sections with [data-reveal] appear while scrolling;
// - inside a [data-stage], the children lean toward the cursor and the doodles follow it;
// - a clicked child jumps and throws hearts and hand prints;
// - [data-count] numbers count up when they come into view.

const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
document.documentElement.classList.add('has-js');

// Scroll reveals.
const seen = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('is-in');
      seen.unobserve(e.target);
    }
  },
  { threshold: 0, rootMargin: '0px 0px -12% 0px' },
);
document.querySelectorAll('[data-reveal]').forEach((el) => seen.observe(el));

// Numbers that count up.
const counted = new IntersectionObserver(
  (entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      counted.unobserve(e.target);
      const el = e.target as HTMLElement;
      const end = Number(el.dataset.count);
      if (calm || !Number.isFinite(end)) continue;
      const t0 = performance.now();
      const step = (now: number) => {
        const k = Math.min(1, (now - t0) / 1400);
        el.textContent = String(Math.round(end * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }
  },
  { threshold: 0.6 },
);
document.querySelectorAll('[data-count]').forEach((el) => counted.observe(el));

// Depth of each doodle, read once from its data attribute.
document.querySelectorAll<HTMLElement>('.toon-par').forEach((el) => {
  el.style.setProperty('--depth', `${Number(el.dataset.depth) || 0}px`);
});

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

// Cursor: children lean toward it, doodles shift a little.
if (!calm) {
  document.querySelectorAll<HTMLElement>('[data-stage]').forEach((stage) => {
    const kids = [...stage.querySelectorAll<HTMLElement>('[data-kid]')];
    stage.addEventListener('pointermove', (ev) => {
      const box = stage.getBoundingClientRect();
      stage.style.setProperty('--px', String(((ev.clientX - box.left) / box.width - 0.5) * 2));
      stage.style.setProperty('--py', String(((ev.clientY - box.top) / box.height - 0.5) * 2));
      for (const kid of kids) {
        const k = kid.getBoundingClientRect();
        const dx = (ev.clientX - (k.left + k.width / 2)) / (box.width / 2);
        kid.style.setProperty('--lean', String(clamp(dx * 14, -11, 11)));
      }
    });
    stage.addEventListener('pointerleave', () => {
      stage.style.setProperty('--px', '0');
      stage.style.setProperty('--py', '0');
      for (const kid of kids) kid.style.setProperty('--lean', '0');
    });
  });
}

// Click: the child jumps and throws a few pieces into the air.
const confetti = ['doodle-heart-small', 'doodle-heart-big', 'hand-green', 'hand-yellow', 'hand-pink-1', 'hand-blue-1', 'hand-orange-1', 'doodle-flower'];

function burst(x: number, y: number) {
  for (let i = 0; i < 9; i++) {
    const img = document.createElement('img');
    img.src = `/images/cartoons/${confetti[Math.floor(Math.random() * confetti.length)]}.svg`;
    img.alt = '';
    const size = 26 + Math.random() * 30;
    Object.assign(img.style, {
      position: 'fixed', left: `${x - size / 2}px`, top: `${y - size / 2}px`,
      width: `${size}px`, height: 'auto', pointerEvents: 'none', zIndex: '60',
    });
    document.body.appendChild(img);
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
    const far = 110 + Math.random() * 150;
    const dx = Math.cos(angle) * far;
    const dy = Math.sin(angle) * far;
    const turn = (Math.random() - 0.5) * 240;
    img
      .animate(
        [
          { transform: 'translate(0, 0) scale(0.3) rotate(0deg)', opacity: 1 },
          { transform: `translate(${dx}px, ${dy}px) scale(1.15) rotate(${turn}deg)`, opacity: 1, offset: 0.55 },
          { transform: `translate(${dx * 1.15}px, ${dy + 130}px) scale(0.9) rotate(${turn * 1.4}deg)`, opacity: 0 },
        ],
        { duration: 1100 + Math.random() * 500, easing: 'cubic-bezier(0.2, 0.7, 0.3, 1)' },
      )
      .finished.then(() => img.remove());
  }
}

document.querySelectorAll<HTMLElement>('[data-kid]').forEach((kid) => {
  kid.addEventListener('click', () => {
    if (calm) return;
    kid.classList.remove('is-jump');
    void kid.offsetWidth; // restart the jump if it is clicked again
    kid.classList.add('is-jump');
    const box = kid.getBoundingClientRect();
    burst(box.left + box.width / 2, box.top + box.height * 0.2);
  });
  kid.addEventListener('animationend', (ev) => {
    if (ev.animationName === 'toon-jump') kid.classList.remove('is-jump');
  });
});
