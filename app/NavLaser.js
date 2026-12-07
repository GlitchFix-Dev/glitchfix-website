'use client';

// Header links fire a small pink laser bolt at the label of the section they point to
// ("How it works" → "Game plan", "Schedule" → "Level map", and so on).
// The bolt flies from the link to the label in step with the page scroll, bursts on arrival,
// and the label glows pink for a couple of seconds before fading back to normal.
// With reduced motion there is no bolt: the page jumps and the label still glows.

import { useEffect } from 'react';

const BOLT_LENGTH = 34; // px, matches .laser-bolt in globals.css
const MIN_FLIGHT_MS = 450; // the bolt never arrives faster than this, even on a short scroll
const MAX_FLIGHT_MS = 3000; // safety net if the scroll never settles
const BURST_MS = 400; // impact burst on the label
const GLOW_MS = 2200; // how long the label glows pink (matches .laser-glow in globals.css)

const labelFor = (section) => section.querySelector('.eyebrow') || section.querySelector('h2') || section;
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export default function NavLaser() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    let current = null; // { bolt, raf, link }

    const glow = (label) => {
      label.classList.remove('laser-glow');
      void label.offsetWidth; // restart the glow on repeat clicks
      label.classList.add('laser-glow');
      clearTimeout(label.laserGlowTimer);
      label.laserGlowTimer = setTimeout(() => label.classList.remove('laser-glow'), GLOW_MS);
    };

    // A one-off flash at a point: the muzzle at the link, the burst at the label.
    const flash = (className, x, y, ms) => {
      const el = document.createElement('div');
      el.className = className;
      el.style.transform = `translate(${x}px, ${y}px)`;
      document.body.append(el);
      setTimeout(() => el.remove(), ms);
    };

    const stop = () => {
      if (!current) return;
      cancelAnimationFrame(current.raf);
      current.bolt.remove();
      current.link.classList.remove('laser-firing');
      current = null;
    };

    const shoot = (link, section) => {
      stop();
      const label = labelFor(section);

      // Where the scroll will end: the label centred on screen, within the page's limits.
      const startY = window.scrollY;
      const b0 = label.getBoundingClientRect();
      const maxY = document.documentElement.scrollHeight - window.innerHeight;
      const targetY = clamp(startY + b0.top + b0.height / 2 - window.innerHeight / 2, 0, maxY);
      const scrollDistance = targetY - startY;

      const a0 = link.getBoundingClientRect();
      flash('laser-muzzle', a0.left + a0.width / 2, a0.bottom + 2, 300);

      const bolt = document.createElement('div');
      bolt.className = 'laser-bolt';
      document.body.append(bolt);
      const shot = { bolt, raf: 0, link };
      current = shot;
      link.classList.add('laser-firing'); // the link glows pink while it fires

      label.scrollIntoView({ behavior: 'smooth', block: 'center' });

      const start = performance.now();
      let lastX = null;
      let lastY = null;
      let angle = Math.atan2(b0.top - a0.bottom, b0.left - (a0.left + a0.width / 2));
      let lastScroll = window.scrollY;
      let still = 0;

      const frame = (now) => {
        const t = now - start;
        const a = link.getBoundingClientRect();
        const b = label.getBoundingClientRect();
        const ax = a.left + a.width / 2;
        const ay = a.bottom + 2;
        const bx = b.left + Math.min(b.width, 12);
        const by = b.top + b.height / 2;

        // How far along the bolt is: follows the scroll, but takes at least MIN_FLIGHT_MS.
        const scrollP = Math.abs(scrollDistance) < 1 ? 1 : clamp((window.scrollY - startY) / scrollDistance, 0, 1);
        const timeP = clamp(t / MIN_FLIGHT_MS, 0, 1);
        const p = Math.min(scrollP, 1 - (1 - timeP) ** 2);

        const x = ax + (bx - ax) * p;
        const y = ay + (by - ay) * p;
        // Point the bolt the way it is travelling on screen.
        if (lastX !== null && Math.hypot(x - lastX, y - lastY) > 0.5) angle = Math.atan2(y - lastY, x - lastX);
        lastX = x;
        lastY = y;
        bolt.style.transform = `translate(${x - BOLT_LENGTH}px, ${y}px) rotate(${angle}rad)`;

        // Land once the bolt has reached the label and the page has stopped moving.
        const sy = window.scrollY;
        still = sy === lastScroll ? still + 1 : 0;
        lastScroll = sy;
        if ((p >= 0.999 && still >= 4) || t > MAX_FLIGHT_MS) {
          flash('laser-burst', bx, by, BURST_MS);
          glow(label);
          if (current === shot) stop();
          return;
        }
        shot.raf = requestAnimationFrame(frame);
      };
      shot.raf = requestAnimationFrame(frame);
    };

    const onClick = (e) => {
      const link = e.target.closest?.('.nav-link');
      if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const id = link.getAttribute('href')?.slice(1);
      const section = id && document.getElementById(id);
      if (!section) return;

      if (reduce.matches) {
        glow(labelFor(section)); // let the browser jump as normal
        return;
      }
      e.preventDefault();
      history.pushState(null, '', `#${id}`);
      shoot(link, section);
    };

    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      stop();
    };
  }, []);

  return null;
}
