'use client';

import { useEffect } from 'react';

// Game plan ladder: a pink bolt climbs the level cards in steps (along a card's top, then straight up
// to the next one) and each card it reaches lights up pink, so the row reads as levelling up.
const SPEED = 150; // px per second along the path
const LIFT = 14; // how far above the card tops the bolt travels
const HOLD_MS = 1800; // all four lit before the run resets
const REST_MS = 900; // dark pause before the next run
const BOLT_LENGTH = 34;
const LADDER_QUERY = '(min-width: 900px)';

export default function LadderLaser() {
  useEffect(() => {
    const grid = document.querySelector('#how .grid-levels');
    if (!grid) return;
    const cards = [...grid.querySelectorAll('.card')];
    if (cards.length < 2) return;

    grid.classList.add('ladder');
    const ladderMq = window.matchMedia(LADDER_QUERY);
    const reduceMq = window.matchMedia('(prefers-reduced-motion: reduce)');

    const bolt = document.createElement('div');
    bolt.className = 'ladder-bolt';
    bolt.setAttribute('aria-hidden', 'true');
    grid.appendChild(bolt);

    let points = [];
    let lengths = [];
    let total = 0;
    let hitAt = []; // distance along the path where each card lights up
    let visible = false;
    let raf = 0;
    let phaseStart = 0;
    let phase = 'run';
    let lit = 0;

    const measure = () => {
      const tops = cards.map((c) => ({ x: c.offsetLeft, y: c.offsetTop - LIFT, w: c.offsetWidth }));
      const gapX = cards[1].offsetLeft - (cards[0].offsetLeft + cards[0].offsetWidth);
      points = [{ x: tops[0].x + 18, y: tops[0].y }];
      hitAt = [0];
      tops.forEach((t, i) => {
        const last = i === tops.length - 1;
        const endX = last ? t.x + t.w - 18 : t.x + t.w + gapX / 2;
        points.push({ x: endX, y: t.y });
        if (!last) points.push({ x: endX, y: tops[i + 1].y });
      });
      lengths = [0];
      for (let i = 1; i < points.length; i++) {
        const d = Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
        lengths.push(lengths[i - 1] + d);
      }
      total = lengths[lengths.length - 1];
      // Card i (after the first) lights when the bolt finishes climbing up to its top.
      for (let i = 1; i < cards.length; i++) hitAt.push(lengths[2 * i]);
    };

    const at = (dist) => {
      let i = 1;
      while (i < lengths.length - 1 && lengths[i] < dist) i++;
      const a = points[i - 1];
      const b = points[i];
      const seg = lengths[i] - lengths[i - 1] || 1;
      const t = Math.min(1, Math.max(0, (dist - lengths[i - 1]) / seg));
      return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, angle: Math.atan2(b.y - a.y, b.x - a.x) };
    };

    const burst = (x, y) => {
      const fx = document.createElement('div');
      fx.className = 'laser-burst ladder-fx';
      fx.style.transform = `translate(${x}px, ${y}px)`;
      grid.appendChild(fx);
      fx.addEventListener('animationend', () => fx.remove());
    };

    const light = (n) => {
      while (lit < n) {
        const card = cards[lit];
        card.classList.add('level-up');
        const p = at(hitAt[lit]);
        burst(p.x, p.y);
        lit++;
      }
    };

    const reset = () => {
      cards.forEach((c) => c.classList.remove('level-up'));
      lit = 0;
    };

    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const elapsed = now - phaseStart;
      if (phase === 'run') {
        const dist = Math.min(total, (elapsed / 1000) * SPEED);
        const p = at(dist);
        bolt.style.opacity = '1';
        bolt.style.transform = `translate(${p.x - BOLT_LENGTH}px, ${p.y}px) rotate(${p.angle}rad)`;
        light(hitAt.filter((h) => dist >= h).length);
        if (dist >= total) {
          burst(p.x, p.y);
          phase = 'hold';
          phaseStart = now;
          bolt.style.opacity = '0';
        }
      } else if (phase === 'hold' && elapsed > HOLD_MS) {
        reset();
        phase = 'rest';
        phaseStart = now;
      } else if (phase === 'rest' && elapsed > REST_MS) {
        phase = 'run';
        phaseStart = now;
      }
    };

    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      bolt.style.opacity = '0';
      reset();
    };

    const start = () => {
      if (raf || !visible || !ladderMq.matches || reduceMq.matches) return;
      measure();
      phase = 'run';
      phaseStart = performance.now();
      raf = requestAnimationFrame(tick);
    };

    const sync = () => {
      stop();
      start();
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        sync();
      },
      { threshold: 0.35 },
    );
    io.observe(grid);
    const ro = new ResizeObserver(() => {
      if (raf) measure();
    });
    ro.observe(grid);
    ladderMq.addEventListener('change', sync);
    reduceMq.addEventListener('change', sync);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      ladderMq.removeEventListener('change', sync);
      reduceMq.removeEventListener('change', sync);
      bolt.remove();
      grid.classList.remove('ladder');
    };
  }, []);

  return null;
}
