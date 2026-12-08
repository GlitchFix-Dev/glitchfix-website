'use client';

// Hero mini-game: pixel cyber beaver aliens fly across the court and you click (or tap) to shoot them.
// Each level has a goal (aliens to hit) and a time limit. Hit the goal in time to clear the level;
// run out of time and you lose, with the option to retry that level. Clear the last level to win.
// Higher levels send more aliens at once, flying faster. The clock only starts on your first shot,
// pauses while the court is off screen, and people who prefer reduced motion get a still scene.

import { useEffect, useRef, useState } from 'react';

// The view is from a ship's cockpit: a dashboard runs along the bottom and the aliens stay above it.
const dashFor = (W, H) => Math.round(Math.min(Math.max(H * 0.2, 70), 110));
const MAX_LEVEL = 9;
const CLEAR_MS = 1500; // "Level clear" pause before the next level

// 15 x 12 cyber beaver alien, a nod to the logo: headphone ears, glowing visor, triangle nose, two big front
// teeth, plus antennae and flickering thrusters. Two frames. B body, D ear blocks, K visor / antenna tips /
// thrusters, H visor glints and teeth, E nose and tooth gap, . empty.
const FRAMES = [
  [
    '...K.......K...',
    '...B.......B...',
    '.DDBBBBBBBBBDD.',
    '.DBBBBBBBBBBBD.',
    '.BKKKKKKKKKKKB.',
    '.BKHKKKKKKKHKB.',
    '.BBBBBEEEBBBBB.',
    '..BBBBBEBBBBB..',
    '...BBHHEHHBB...',
    '....BHHEHHB....',
    '.....HHEHH.....',
    '.....K...K.....',
  ],
  [
    '..K.........K..',
    '...B.......B...',
    '.DDBBBBBBBBBDD.',
    '.DBBBBBBBBBBBD.',
    '.BKKKKKKKKKKKB.',
    '.BKKHKKKKKHKKB.',
    '.BBBBBEEEBBBBB.',
    '..BBBBBEBBBBB..',
    '...BBHHEHHBB...',
    '....BHHEHHB....',
    '.....HHEHH.....',
    '....KK...KK....',
  ],
];
const SPRITE_COLS = FRAMES[0][0].length;
const SPRITE_ROWS = FRAMES[0].length;
// Screen pixels per sprite pixel: bigger sprites on a bigger stage.
const pixelFor = (width) => (width >= 1100 ? 4 : 3);

const goalFor = (level) => 3 + level; // aliens to hit to clear the level
const TIME_LIMIT = 20; // seconds per level
const maxAliensFor = (level) => Math.min(1 + Math.floor((level - 1) * 0.7), 6);
const speedFor = (level) => Math.min(80 + (level - 1) * 30, 340); // px per second
const lifeFor = (level) => Math.max(6.5 - level * 0.4, 3); // seconds before a alien flies away

const LIVES = 3; // alien hits you can take per level
const fireGapFor = (level) => Math.max(4.6 - level * 0.32, 1.6); // seconds between an alien's shots
const boltSpeedFor = (level) => 130 + level * 16; // px per second
const SAFE_MS = 1200; // after being hit you can't be hit again for this long

const START = { phase: 'ready', level: 1, hits: 0, score: 0, time: TIME_LIMIT, lives: LIVES, reason: '' };

// 7 x 7 pixel icons for the pause, play and stop buttons.
const ICONS = {
  pause: ['XX.XX..', 'XX.XX..', 'XX.XX..', 'XX.XX..', 'XX.XX..', 'XX.XX..', 'XX.XX..'],
  play: ['X......', 'XXX....', 'XXXXX..', 'XXXXXX.', 'XXXXX..', 'XXX....', 'X......'],
  stop: ['XXXXXX.', 'XXXXXX.', 'XXXXXX.', 'XXXXXX.', 'XXXXXX.', 'XXXXXX.', '.......'],
  heart: ['.XX.XX.', 'XXXXXXX', 'XXXXXXX', '.XXXXX.', '..XXX..', '...X...', '.......'],
};
function PixelIcon({ name }) {
  const rects = [];
  ICONS[name].forEach((row, y) =>
    [...row].forEach((cell, x) => {
      if (cell === 'X') rects.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" />);
    }),
  );
  return (
    <svg viewBox="0 0 7 7" width="12" height="12" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
      {rects}
    </svg>
  );
}

// When a game ends: join the jam (primary), learn more (scrolls to the intro below), and a small grey retry.
function EndActions({ retryLabel, onRetry }) {
  return (
    <>
      <div className="alien-end-actions">
        <a href="#register" className="alien-btn alien-btn-main">
          Join the jam
        </a>
        <a href="#intro" className="alien-btn">
          Learn more
        </a>
      </div>
      <button type="button" className="alien-retry" onClick={onRetry}>
        {retryLabel}
      </button>
    </>
  );
}

export default function Court() {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const controls = useRef({});
  // phase: ready (waiting for the first shot), play, paused, clear (between levels), stopped, lose, win
  const [ui, setUi] = useState(START);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const css = getComputedStyle(document.documentElement);
    const color = (name, fallback) => css.getPropertyValue(name).trim() || fallback;
    const C = {
      B: color('--lime', '#c6f432'),
      H: color('--cream', '#f3f0e8'),
      E: color('--night', '#14121f'),
      K: color('--pink', '#ff4d8d'),
      D: '#8fb320',
      line: color('--line', '#3a3456'),
      star: color('--cream', '#f3f0e8'),
    };
    // Two small pixel planets far in the background, in plain muted greys so they don't pull focus.
    const PLANET = { base: '#2a2640', shade: '#211e33', light: '#353050', ring: '#3a3456' };
    const PLANETS = [
      { fx: 0.2, fy: 0.3, r: 6, ring: false },
      { fx: 0.68, fy: 0.66, r: 4, ring: true },
    ];
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let W = 0;
    let H = 0;
    let PX = 3;
    let SPRITE_W = SPRITE_COLS * PX;
    let SPRITE_H = SPRITE_ROWS * PX;
    let scale = 1; // speeds grow with the stage so a wide screen doesn't feel slow
    let topEdge = 52; // below the status bar
    let rightEdge = 0; // left of the goal column
    let aliens = [];
    let bits = []; // hit and miss particles
    let bolts = []; // alien shots
    let pointer = null; // crosshair position while a mouse is over the court
    let aim = null; // where the aliens aim: your crosshair, or your last tap on a touch screen
    let safeUntil = 0; // clock time until which you can't be hit
    let hitTimer = 0;
    let raf = 0;
    let last = 0;
    let visible = true;
    let clearTimer = 0;
    let spawnIn = 0.4;
    let stars = [];
    let DASH = 80; // dashboard height
    let shakeUntil = 0; // clock time until which the cockpit shakes after a hit
    let clock = 0; // seconds, drives the stars, radar and planets' drift
    // Game state lives here; `ui` is a copy for rendering, pushed with sync().
    const g = { ...START, levelStartScore: 0 };
    let shownSecond = TIME_LIMIT;

    const sync = () =>
      setUi({
        phase: g.phase,
        level: g.level,
        hits: g.hits,
        score: g.score,
        time: Math.ceil(g.time),
        lives: g.lives,
        reason: g.reason,
      });

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      W = wrap.clientWidth;
      H = wrap.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
      PX = pixelFor(W);
      SPRITE_W = SPRITE_COLS * PX;
      SPRITE_H = SPRITE_ROWS * PX;
      scale = Math.min(Math.max(W / 500, 1), 2.2);
      const hud = wrap.querySelector('.alien-hud');
      const goal = wrap.querySelector('.alien-goal');
      topEdge = hud ? hud.offsetTop + hud.offsetHeight + 10 : 52;
      rightEdge = Math.min(goal ? goal.offsetLeft - 6 : W - 38, W - Math.min(W * 0.1, 120));
      DASH = dashFor(W, H);
      wrap.style.setProperty('--dash-h', `${DASH}px`);
      // Stars in 3D in front of the ship; they fly towards you and are projected onto the windscreen.
      stars = Array.from({ length: Math.round((W * H) / 3200) }, () => newStar(Math.random()));
    };

    const newStar = (z) => ({ x: (Math.random() - 0.5) * 2, y: (Math.random() - 0.5) * 2, z: 0.05 + z * 0.95 });
    const STAR_SPEED = 0.05; // depth per second: a slow, gentle drift so the stars don't pull focus

    const moveStars = (dt) => {
      stars.forEach((st) => {
        st.z -= dt * STAR_SPEED;
        if (st.z <= 0.04) Object.assign(st, newStar(1));
      });
    };

    const drawPlanet = (p) => {
      const drift = (clock * 1.5) % (W + 80);
      const cx = Math.round(((p.fx * W + drift) % (W + 80)) - 40);
      const cy = Math.round(p.fy * (H - DASH));
      const s = PX;
      for (let gy = -p.r; gy <= p.r; gy++) {
        for (let gx = -p.r; gx <= p.r; gx++) {
          const d = Math.hypot(gx + 0.5, gy + 0.5);
          if (d > p.r) continue;
          // Light from the top left: a highlight there, a shadow on the bottom right.
          const lit = gx + gy;
          ctx.fillStyle = lit < -p.r * 0.9 ? PLANET.light : lit > p.r * 0.5 ? PLANET.shade : PLANET.base;
          ctx.fillRect(cx + gx * s, cy + gy * s, s, s);
        }
      }
      if (p.ring) {
        ctx.fillStyle = PLANET.ring;
        for (let gx = -p.r - 3; gx <= p.r + 2; gx++) {
          const gy = Math.round(gx * 0.35);
          // Hide the part of the ring that passes behind the planet.
          if (gy < 0 && Math.hypot(gx + 0.5, gy + 0.5) < p.r) continue;
          ctx.fillRect(cx + gx * s, cy + gy * s, s, s);
        }
      }
    };

    const drawSky = () => {
      ctx.globalAlpha = 0.7;
      PLANETS.forEach(drawPlanet);
      // Stars drift slowly out from the middle of the windscreen; near ones are a little bigger and brighter.
      const cx = W / 2;
      const cy = (H - DASH) * 0.45;
      const spread = Math.max(W, H) * 0.5;
      ctx.fillStyle = C.star;
      stars.forEach((st) => {
        const x = cx + (st.x / st.z) * spread * 0.25;
        const y = cy + (st.y / st.z) * spread * 0.25;
        if (x < 0 || x > W || y < 0 || y > H) return;
        const near = 1 - st.z;
        const size = near > 0.8 ? 3 : 2;
        ctx.globalAlpha = 0.2 + near * 0.45;
        ctx.fillRect(Math.round(x), Math.round(y), size, size);
      });
      ctx.globalAlpha = 1;
    };

    const fieldRight = () => rightEdge;

    const spawn = () => {
      const speed = speedFor(g.level) * scale * (0.85 + Math.random() * 0.3);
      const fromLeft = Math.random() < 0.5;
      const angle = (25 + Math.random() * 35) * (Math.PI / 180);
      const span = fieldRight();
      aliens.push({
        x: fromLeft ? 20 + Math.random() * (span * 0.35) : span * 0.55 + Math.random() * (span * 0.35) - SPRITE_W,
        y: H - DASH - SPRITE_H,
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
        vy: -Math.sin(angle) * speed,
        age: 0,
        life: lifeFor(g.level),
        state: 'fly', // fly, escape or fall
        flap: Math.random(),
        fireIn: 0.8 + Math.random() * fireGapFor(g.level),
      });
    };

    const target = () => aim || { x: fieldRight() / 2, y: H - DASH - 16 };

    const fire = (d) => {
      const t = target();
      const sx = d.x + SPRITE_W / 2;
      const sy = d.y + SPRITE_H;
      // Aim at you, a little off so a still crosshair isn't hit every time.
      const ang = Math.atan2(t.y - sy, t.x - sx) + (Math.random() - 0.5) * 0.18;
      const sp = boltSpeedFor(g.level) * scale;
      bolts.push({ x: sx, y: sy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp });
    };

    const takeHit = (x, y) => {
      g.lives -= 1;
      safeUntil = clock + SAFE_MS / 1000;
      shakeUntil = clock + 0.35;
      burst(x, y, true);
      wrap.classList.remove('is-hit');
      void wrap.offsetWidth;
      wrap.classList.add('is-hit');
      clearTimeout(hitTimer);
      hitTimer = setTimeout(() => wrap.classList.remove('is-hit'), 420);
      if (g.lives <= 0) {
        g.phase = 'lose';
        g.reason = 'shot';
        scatter();
      }
      sync();
    };

    const scatter = () => {
      bolts = [];
      aliens.forEach((d) => {
        if (d.state === 'fly') {
          d.state = 'escape';
          d.vy = -speedFor(g.level) * scale * 1.2;
          d.vx *= 0.4;
        }
      });
    };

    const burst = (x, y, hit) => {
      const n = hit ? 12 : 5;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = (hit ? 90 : 50) + Math.random() * 90;
        bits.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s,
          t: 0,
          life: hit ? 0.5 : 0.3,
          c: hit ? (i % 3 === 0 ? C.H : C.K) : C.H,
        });
      }
    };

    const drawAlien = (d) => {
      const frame = d.state === 'fall' ? FRAMES[0] : FRAMES[Math.floor(d.flap * 2) % 2];
      const flipX = d.vx < 0;
      const flipY = d.state === 'fall';
      frame.forEach((row, r) => {
        for (let c = 0; c < row.length; c++) {
          const k = row[c];
          if (k === '.') continue;
          const cx = flipX ? row.length - 1 - c : c;
          const ry = flipY ? frame.length - 1 - r : r;
          // A shot beaver's visor goes dark.
          ctx.fillStyle = flipY && k === 'K' ? C.E : C[k];
          ctx.fillRect(Math.round(d.x + cx * PX), Math.round(d.y + ry * PX), PX, PX);
        }
      });
    };

    const drawBolt = (b) => {
      const len = Math.hypot(b.vx, b.vy) || 1;
      const ux = b.vx / len;
      const uy = b.vy / len;
      // A short pixel streak: bright tip, pink tail.
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = i === 0 ? C.H : C.K;
        ctx.globalAlpha = 1 - i * 0.22;
        ctx.fillRect(Math.round(b.x - ux * i * 3) - 1, Math.round(b.y - uy * i * 3) - 1, PX, PX);
      }
      ctx.globalAlpha = 1;
    };

    const drawCrosshair = (x, y, onAlien) => {
      // Blink while you're safe after a hit.
      if (clock < safeUntil && Math.floor(clock * 12) % 2) return;
      ctx.fillStyle = onAlien ? C.K : C.B;
      const s = 3;
      ctx.fillRect(x - 12, y - 1, 8, s);
      ctx.fillRect(x + 5, y - 1, 8, s);
      ctx.fillRect(x - 1, y - 12, s, 8);
      ctx.fillRect(x - 1, y + 5, s, 8);
      ctx.fillRect(x - 1, y - 1, s, s);
    };

    const alienAt = (x, y) => {
      for (let i = aliens.length - 1; i >= 0; i--) {
        const d = aliens[i];
        if (d.state === 'fall') continue;
        if (x >= d.x - 6 && x <= d.x + SPRITE_W + 6 && y >= d.y - 6 && y <= d.y + SPRITE_H + 6) return d;
      }
      return null;
    };

    // The cockpit, drawn over the scene: window struts, glass, and the dashboard with its instruments.
    const FRAME = '#0c0a14';
    const FRAME_EDGE = '#2a2640';
    const drawCockpit = () => {
      const top = H - DASH;
      const shoulder = Math.min(W * 0.12, 150);
      const strutTop = Math.min(W * 0.1, 120);
      const strutBottom = Math.min(W * 0.04, 40);

      // Glass: soft reflection streaks and darker edges.
      ctx.save();
      ctx.globalAlpha = 0.05;
      ctx.fillStyle = C.H;
      ctx.beginPath();
      ctx.moveTo(W * 0.18, 0);
      ctx.lineTo(W * 0.26, 0);
      ctx.lineTo(W * 0.12, top);
      ctx.lineTo(W * 0.06, top);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(W * 0.29, 0);
      ctx.lineTo(W * 0.31, 0);
      ctx.lineTo(W * 0.17, top);
      ctx.lineTo(W * 0.15, top);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      const vg = ctx.createRadialGradient(W / 2, top * 0.5, Math.min(W, top) * 0.35, W / 2, top * 0.5, Math.max(W, top) * 0.75);
      vg.addColorStop(0, 'rgba(12,10,20,0)');
      vg.addColorStop(1, 'rgba(12,10,20,0.7)');
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, top);

      // Window struts: wedges from the top corners down to the dashboard.
      ctx.fillStyle = FRAME;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(strutTop, 0);
      ctx.lineTo(shoulder + strutBottom, top);
      ctx.lineTo(0, top);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(W, 0);
      ctx.lineTo(W - strutTop, 0);
      ctx.lineTo(W - shoulder - strutBottom, top);
      ctx.lineTo(W, top);
      ctx.closePath();
      ctx.fill();
      // Top frame bar, a little deeper in the middle like a canopy.
      const bar = 6;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(W, 0);
      ctx.lineTo(W, bar + 4);
      ctx.lineTo(W - strutTop, bar);
      ctx.lineTo(strutTop, bar);
      ctx.lineTo(0, bar + 4);
      ctx.closePath();
      ctx.fill();
      // Lit inner edge of the frame.
      ctx.strokeStyle = FRAME_EDGE;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(shoulder + strutBottom, top);
      ctx.lineTo(strutTop, bar);
      ctx.lineTo(W - strutTop, bar);
      ctx.lineTo(W - shoulder - strutBottom, top);
      ctx.stroke();
      // Rivets down the struts.
      ctx.fillStyle = FRAME_EDGE;
      for (let i = 1; i < 6; i++) {
        const t = i / 6;
        const y = Math.round(top * t);
        const xl = Math.round((strutTop + (shoulder + strutBottom - strutTop) * t) / 2);
        ctx.fillRect(xl, y, 3, 3);
        ctx.fillRect(W - xl - 3, y, 3, 3);
      }

      // Dashboard: a raised console with angled shoulders.
      ctx.fillStyle = FRAME;
      ctx.beginPath();
      ctx.moveTo(0, top - 12);
      ctx.lineTo(shoulder, top - 12);
      ctx.lineTo(shoulder + 16, top);
      ctx.lineTo(W - shoulder - 16, top);
      ctx.lineTo(W - shoulder, top - 12);
      ctx.lineTo(W, top - 12);
      ctx.lineTo(W, H);
      ctx.lineTo(0, H);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = C.line;
      ctx.beginPath();
      ctx.moveTo(0, top - 11);
      ctx.lineTo(shoulder, top - 11);
      ctx.lineTo(shoulder + 16, top + 1);
      ctx.lineTo(W - shoulder - 16, top + 1);
      ctx.lineTo(W - shoulder, top - 11);
      ctx.lineTo(W, top - 11);
      ctx.stroke();

      // Radar in the middle of the dashboard, with a sweep and a blip for each beaver.
      const r = Math.round(DASH * 0.36);
      // On a phone the radar shifts left so it clears the "About the jam" link on the right.
      const rx = W < 640 ? Math.round(W * 0.36) : W / 2;
      const ry = top + DASH / 2 + 2;
      ctx.fillStyle = '#14121f';
      ctx.beginPath();
      ctx.arc(rx, ry, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(243,240,232,0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(rx, ry, r, 0, Math.PI * 2);
      ctx.moveTo(rx + r * 0.5, ry);
      ctx.arc(rx, ry, r * 0.5, 0, Math.PI * 2);
      ctx.moveTo(rx - r, ry);
      ctx.lineTo(rx + r, ry);
      ctx.moveTo(rx, ry - r);
      ctx.lineTo(rx, ry + r);
      ctx.stroke();
      const sweep = clock * 0.8;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.arc(rx, ry, r, sweep - 0.6, sweep);
      ctx.closePath();
      ctx.fillStyle = 'rgba(243,240,232,0.05)';
      ctx.fill();
      ctx.restore();
      ctx.strokeStyle = 'rgba(243,240,232,0.25)';
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx + Math.cos(sweep) * r, ry + Math.sin(sweep) * r);
      ctx.stroke();
      ctx.fillStyle = 'rgba(243,240,232,0.4)';
      aliens.forEach((d) => {
        if (d.state === 'fall') return;
        const bx = rx + ((d.x + SPRITE_W / 2) / W - 0.5) * 2 * r * 0.85;
        const by = ry + ((d.y + SPRITE_H / 2) / top - 0.5) * 2 * r * 0.85;
        ctx.fillRect(Math.round(bx) - 2, Math.round(by) - 2, 4, 4);
      });

      // Small screens only have room for the radar.
      if (W < 640) return;

      // Fuel gauge to the left of the radar: ten cells that drain with the level timer.
      const cells = 10;
      const cw = Math.max(6, Math.round(DASH * 0.09));
      const ch = Math.round(DASH * 0.28);
      const gap = 3;
      const gw = cells * (cw + gap) - gap;
      const gx = Math.round(rx - r - 24 - gw);
      const gy = Math.round(ry - ch / 2);
      const fuel = g.phase === 'ready' ? 1 : g.time / TIME_LIMIT;
      const lit = Math.ceil(fuel * cells);
      for (let i = 0; i < cells; i++) {
        const on = i < lit;
        ctx.fillStyle = on ? 'rgba(243,240,232,0.3)' : 'rgba(243,240,232,0.06)';
        ctx.fillRect(gx + i * (cw + gap), gy, cw, ch);
      }
      ctx.fillStyle = 'rgba(243,240,232,0.3)';
      ctx.font = `8px "Press Start 2P", monospace`;
      ctx.textBaseline = 'bottom';
      if (gx > 8) ctx.fillText('FUEL', gx, gy - 5);

      // Plain, steady panel squares to the right of the radar.
      const lx = Math.round(rx + r + 24);
      ctx.fillStyle = 'rgba(243,240,232,0.12)';
      for (let i = 0; i < 4; i++) ctx.fillRect(lx + i * 14, Math.round(ry - 4), 8, 8);
    };

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      ctx.save();
      // Shake the whole view when you're hit.
      if (clock < shakeUntil) {
        const k = (shakeUntil - clock) * 18;
        ctx.translate(Math.round((Math.random() - 0.5) * k), Math.round((Math.random() - 0.5) * k));
      }
      drawSky();
      aliens.forEach(drawAlien);
      bolts.forEach(drawBolt);
      bits.forEach((b) => {
        ctx.globalAlpha = Math.max(0, 1 - b.t / b.life);
        ctx.fillStyle = b.c;
        ctx.fillRect(Math.round(b.x), Math.round(b.y), PX, PX);
      });
      ctx.globalAlpha = 1;
      drawCockpit();
      ctx.restore();
      if (pointer) drawCrosshair(Math.round(pointer.x), Math.round(pointer.y), !!alienAt(pointer.x, pointer.y));
    };

    const step = (dt) => {
      // Aliens keep flying while you get ready; they stop coming once a level ends.
      const spawning = g.phase === 'ready' || g.phase === 'play';
      if (g.phase === 'play') {
        g.time = Math.max(0, g.time - dt);
        if (Math.ceil(g.time) !== shownSecond) {
          shownSecond = Math.ceil(g.time);
          sync();
        }
        if (g.time <= 0) {
          g.phase = 'lose';
          g.reason = 'time';
          scatter();
          sync();
        }
      }

      spawnIn -= dt;
      const flying = aliens.filter((d) => d.state === 'fly').length;
      if (spawning && flying < maxAliensFor(g.level) + (W >= 1100 ? 1 : 0) && spawnIn <= 0) {
        spawn();
        spawnIn = 0.5 + Math.random() * 0.6;
      }

      const top = topEdge;
      const floor = H - DASH - SPRITE_H;
      const right = fieldRight() - SPRITE_W;
      aliens.forEach((d) => {
        d.age += dt;
        d.flap += dt * (d.state === 'escape' ? 9 : 6);
        if (d.state === 'fall') {
          d.vy += 900 * dt;
        } else if (d.state === 'fly' && d.age > d.life) {
          d.state = 'escape';
          d.vy = -speedFor(g.level) * scale * 1.1;
          d.vx *= 0.4;
        }
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.state === 'fly') {
          // Keep them inside the windscreen, clear of the struts.
          const left = Math.min(W * 0.1, 120);
          if (d.x < left || d.x > right) {
            d.vx *= -1;
            d.x = Math.min(Math.max(d.x, left), right);
          }
          if (d.y < top) {
            d.vy = Math.abs(d.vy);
            d.y = top;
          }
          if (d.y > floor && d.age > 0.6) {
            d.vy = -Math.abs(d.vy);
            d.y = floor;
          }
          // A little wobble now and then so the flight isn't a perfect zigzag.
          if (Math.random() < dt * 0.6) d.vy *= -1;
          // Shoot back, but only once the level is really on.
          if (g.phase === 'play') {
            d.fireIn -= dt;
            if (d.fireIn <= 0) {
              fire(d);
              d.fireIn = fireGapFor(g.level) * (0.7 + Math.random() * 0.6);
            }
          }
        }
      });

      bolts.forEach((b) => {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
      });
      bolts = bolts.filter((b) => b.x > -10 && b.x < W + 10 && b.y > -10 && b.y < H + 10);
      if (g.phase === 'play' && clock >= safeUntil) {
        const t = target();
        const hit = bolts.find((b) => Math.hypot(b.x - t.x, b.y - t.y) < 9);
        if (hit) {
          bolts = bolts.filter((b) => b !== hit);
          takeHit(t.x, t.y);
        }
      }
      aliens = aliens.filter((d) => d.y < H + 40 && d.y > -SPRITE_H - 40);

      bits.forEach((b) => {
        b.t += dt;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.vy += 300 * dt;
      });
      bits = bits.filter((b) => b.t < b.life);
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.033, (now - last) / 1000 || 0);
      last = now;
      clock += dt;
      if (g.phase !== 'paused') moveStars(dt);
      // Paused: the scene freezes in place (the crosshair still follows the mouse).
      if (g.phase !== 'paused') step(dt);
      draw();
    };

    const start = () => {
      if (raf || !visible || reduceMotion) return;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const beginLevel = (level) => {
      clearTimeout(clearTimer);
      g.level = level;
      g.hits = 0;
      g.time = TIME_LIMIT;
      g.levelStartScore = g.score;
      g.lives = LIVES;
      g.reason = '';
      bolts = [];
      safeUntil = 0;
      g.phase = 'play';
      shownSecond = TIME_LIMIT;
      spawnIn = 0.3;
      sync();
    };

    // Buttons on the end screens and the pause/stop controls call these.
    controls.current = {
      pause: () => {
        if (g.phase !== 'play') return;
        g.phase = 'paused';
        sync();
      },
      resume: () => {
        if (g.phase !== 'paused') return;
        g.phase = 'play';
        sync();
      },
      // Stop ends the run: the aliens fly off, nothing new comes, and the Stopped screen shows the score.
      stop: () => {
        clearTimeout(clearTimer);
        g.phase = 'stopped';
        scatter();
        sync();
      },
      retry: () => {
        g.score = g.levelStartScore;
        beginLevel(g.level);
      },
      restart: () => {
        g.score = 0;
        beginLevel(1);
      },
    };

    const local = (e) => {
      const r = canvas.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    const onDown = (e) => {
      if (reduceMotion) return;
      if (g.phase === 'ready') beginLevel(1);
      const p = local(e);
      // On touch screens your last tap is where the aliens aim.
      if (e.pointerType !== 'mouse') aim = p;
      if (g.phase !== 'play') return;
      const d = alienAt(p.x, p.y);
      if (!d) {
        burst(p.x, p.y, false);
        return;
      }
      d.state = 'fall';
      d.vx = 0;
      d.vy = -120;
      burst(d.x + SPRITE_W / 2, d.y + SPRITE_H / 2, true);
      g.hits += 1;
      g.score += g.level;
      if (g.hits >= goalFor(g.level)) {
        scatter();
        if (g.level >= MAX_LEVEL) {
          g.phase = 'win';
        } else {
          g.phase = 'clear';
          clearTimer = setTimeout(() => beginLevel(g.level + 1), CLEAR_MS);
        }
      }
      sync();
    };
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      pointer = local(e);
      aim = pointer;
    };
    const onLeave = () => {
      pointer = null;
    };

    resize();
    if (reduceMotion) {
      // A still scene: two aliens mid-flight.
      aliens = [
        { x: W * 0.22, y: H * 0.4, vx: 1, vy: 0, flap: 0, state: 'fly' },
        { x: W * 0.56, y: H * 0.28, vx: -1, vy: 0, flap: 0.6, state: 'fly' },
      ];
      draw();
    }

    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerleave', onLeave);
    const ro = new ResizeObserver(() => {
      resize();
      if (!raf) draw();
    });
    ro.observe(wrap);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(wrap);
    start();

    return () => {
      stop();
      clearTimeout(clearTimer);
      clearTimeout(hitTimer);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  const goal = goalFor(ui.level);
  const urgent = ui.phase === 'play' && ui.time <= 5;
  return (
    <div ref={wrapRef} className="court alien-court" role="group" aria-label="Alien shoot mini-game">
      <div className="alien-hud" aria-hidden="true">
        <span className="alien-level">LVL {ui.level}</span>
        <span className="alien-lives" aria-label={`${ui.lives} lives`}>
          {Array.from({ length: LIVES }, (_, i) => (
            <span key={i} className={i < ui.lives ? 'on' : ''}>
              <PixelIcon name="heart" />
            </span>
          ))}
        </span>
        <span className={`alien-time${urgent ? ' is-urgent' : ''}`}>0:{String(ui.time).padStart(2, '0')}</span>
        <span className="alien-score">{String(ui.score).padStart(3, '0')}</span>
      </div>

      <div className="alien-goal" aria-hidden="true">
        <span className="alien-goal-label">Goal</span>
        <span className="alien-goal-count">
          {ui.hits}/{goal}
        </span>
        <span className="alien-goal-pips">
          {Array.from({ length: goal }, (_, i) => (
            <i key={i} className={i < ui.hits ? 'on' : ''} />
          ))}
        </span>
      </div>

      <canvas ref={canvasRef} className="alien-canvas" aria-hidden="true" />

      {ui.phase === 'ready' && (
        <p className="alien-hint">
          Shoot {goal} cyber beavers in {TIME_LIMIT}s
          <br />
          Dodge their fire
          <br />
          Click to start
        </p>
      )}

      {ui.phase === 'clear' && (
        <p key={ui.level} className="alien-banner" role="status">
          Level {ui.level} clear
        </p>
      )}

      {(ui.phase === 'play' || ui.phase === 'paused' || ui.phase === 'clear') && (
        <div className="alien-controls">
          {ui.phase === 'paused' ? (
            <button type="button" className="alien-icon-btn" aria-label="Resume" onClick={() => controls.current.resume()}>
              <PixelIcon name="play" />
            </button>
          ) : (
            <button
              type="button"
              className="alien-icon-btn"
              aria-label="Pause"
              disabled={ui.phase !== 'play'}
              onClick={() => controls.current.pause()}
            >
              <PixelIcon name="pause" />
            </button>
          )}
          <button type="button" className="alien-icon-btn" aria-label="Stop" onClick={() => controls.current.stop()}>
            <PixelIcon name="stop" />
          </button>
        </div>
      )}

      {ui.phase === 'paused' && (
        <div className="alien-end alien-end-paused" role="status">
          <p className="alien-end-title">Paused</p>
          <p className="alien-end-meta">
            Level {ui.level} · hit {ui.hits} of {goal} · 0:{String(ui.time).padStart(2, '0')} left
          </p>
          <div className="alien-end-actions">
            <button type="button" className="alien-btn alien-btn-main" onClick={() => controls.current.resume()}>
              Resume
            </button>
            <button type="button" className="alien-btn" onClick={() => controls.current.stop()}>
              Stop
            </button>
          </div>
        </div>
      )}

      {ui.phase === 'stopped' && (
        <div className="alien-end alien-end-stopped" role="status">
          <p className="alien-end-title">Want to learn to build something like this?</p>
          <p className="alien-end-meta">
            Reached level {ui.level} · score {ui.score}
          </p>
          <EndActions retryLabel="Play again" onRetry={() => controls.current.restart()} />
        </div>
      )}

      {(ui.phase === 'lose' || ui.phase === 'win') && (
        <div className={`alien-end alien-end-${ui.phase}`} role="status">
          <p className="alien-end-title">
            {ui.phase === 'win' ? 'You win!' : 'Want to learn to build something like this?'}
          </p>
          <p className="alien-end-meta">
            {ui.phase === 'win'
              ? `All ${MAX_LEVEL} levels cleared · score ${ui.score}`
              : ui.reason === 'shot'
                ? `Shot down on level ${ui.level} · hit ${ui.hits} of ${goal}`
                : `Out of time on level ${ui.level} · hit ${ui.hits} of ${goal}`}
          </p>
          {ui.phase === 'win' ? (
            <EndActions retryLabel="Play again" onRetry={() => controls.current.restart()} />
          ) : (
            <EndActions retryLabel="Retry level" onRetry={() => controls.current.retry()} />
          )}
        </div>
      )}
    </div>
  );
}
