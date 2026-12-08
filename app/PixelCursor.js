'use client';

// A pixel-art arrow that replaces the mouse cursor and glitches now and then (and on every click).
// It only turns on for a real mouse; touch screens and keyboards keep the normal behaviour.
// Over links and buttons the arrow turns lime.

import { useEffect, useRef } from 'react';

// 10 x 16 pixel arrow. B = outline, W = fill, . = transparent. Hotspot is the top-left pixel.
const ARROW = [
  'B.........',
  'BB........',
  'BWB.......',
  'BWWB......',
  'BWWWB.....',
  'BWWWWB....',
  'BWWWWWB...',
  'BWWWWWWB..',
  'BWWWWWWWB.',
  'BWWWWWWWWB',
  'BWWWWWBBBB',
  'BWWBWWB...',
  'BWB.BWWB..',
  'BB..BWWB..',
  'B....BWWB.',
  '.....BBB..',
];

const COLS = ARROW[0].length;
const ROWS = ARROW.length;

// Draw the arrow as SVG squares. With `solid` every pixel gets one colour (for the glitch copies).
function Arrow({ className, solid }) {
  const rects = [];
  ARROW.forEach((row, y) => {
    [...row].forEach((cell, x) => {
      if (cell === '.') return;
      const fill = solid ? 'currentColor' : cell === 'B' ? 'var(--cursor-outline)' : 'var(--cursor-fill)';
      rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={fill} />);
    });
  });
  return (
    <svg className={className} viewBox={`0 0 ${COLS} ${ROWS}`} shapeRendering="crispEdges" aria-hidden="true">
      {rects}
    </svg>
  );
}

const INTERACTIVE = 'a, button, [role="button"], input, select, textarea, label, summary';
// Over the alien game the canvas draws its own crosshair, so the arrow steps aside.
const HIDE_OVER = '.alien-canvas';

export default function PixelCursor() {
  const ref = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!finePointer.matches) return;

    const el = ref.current;
    const root = document.documentElement;
    let clickTimer = 0;

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      el.classList.add('is-visible');
      root.classList.add('has-pixel-cursor');
      el.classList.toggle('is-active', !!e.target.closest?.(INTERACTIVE));
      el.classList.toggle('is-hidden', !!e.target.closest?.(HIDE_OVER));
    };
    const onLeave = () => el.classList.remove('is-visible');
    const onDown = () => {
      el.classList.remove('is-clicking');
      // Restart the click glitch even on quick double clicks.
      void el.offsetWidth;
      el.classList.add('is-clicking');
      clearTimeout(clickTimer);
      clickTimer = setTimeout(() => el.classList.remove('is-clicking'), 320);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    window.addEventListener('blur', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      document.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('blur', onLeave);
      clearTimeout(clickTimer);
      root.classList.remove('has-pixel-cursor');
    };
  }, []);

  return (
    <div ref={ref} className="pixel-cursor" aria-hidden="true">
      <Arrow className="pixel-cursor-ghost pixel-cursor-lime" solid />
      <Arrow className="pixel-cursor-ghost pixel-cursor-pink" solid />
      <Arrow className="pixel-cursor-main" />
    </div>
  );
}
