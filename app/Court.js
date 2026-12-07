'use client';

// Hero mini-game: pixel cyber beaver aliens fly across the court and you click (or tap) to shoot them.
// Each level has a goal (aliens to hit) and a time limit. Hit the goal in time to clear the level;
// run out of time and you lose, with the option to retry that level. Clear the last level to win.
// Higher levels send more aliens at once, flying faster. The clock only starts on your first shot,
// pauses while the court is off screen, and people who prefer reduced motion get a still scene.

import { useEffect, useRef, useState } from 'react';

const PX = 3; // screen pixels per sprite pixel
const HUD_H = 52; // space kept clear at the top for the status bar
const GROUND_H = 46; // aliens stay above the dashed ground line; the pause and stop buttons sit below it
const SIDE_W = 34; // goal column on the right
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
const SPRITE_W = FRAMES[0][0].length * PX;
const SPRITE_H = FRAMES[0].length * PX;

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
    let clock = 0; // seconds, drives the twinkle and the planets' drift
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
      // Scatter the stars again for the new size.
      stars = Array.from({ length: Math.round((W * H) / 2600) }, () => ({
        x: Math.floor(Math.random() * W),
        y: Math.floor(Math.random() * (H - GROUND_H)),
        size: Math.random() < 0.18 ? 3 : 2,
        speed: 0.6 + Math.random() * 2.2,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const drawPlanet = (p) => {
      const drift = (clock * 1.5) % (W + 80);
      const cx = Math.round(((p.fx * W + drift) % (W + 80)) - 40);
      const cy = Math.round(p.fy * (H - GROUND_H));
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
      stars.forEach((st) => {
        const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(clock * st.speed + st.phase));
        ctx.globalAlpha = a;
        ctx.fillStyle = C.star;
        ctx.fillRect(st.x, st.y, st.size, st.size);
        // The bigger stars get a small pixel sparkle when they're brightest.
        if (st.size === 3 && a > 0.9) {
          ctx.fillRect(st.x - 2, st.y + 1, 1, 1);
          ctx.fillRect(st.x + 4, st.y + 1, 1, 1);
          ctx.fillRect(st.x + 1, st.y - 2, 1, 1);
          ctx.fillRect(st.x + 1, st.y + 4, 1, 1);
        }
      });
      ctx.globalAlpha = 0.7;
      PLANETS.forEach(drawPlanet);
      ctx.globalAlpha = 1;
    };

    const fieldRight = () => W - SIDE_W - 4;

    const spawn = () => {
      const speed = speedFor(g.level) * (0.85 + Math.random() * 0.3);
      const fromLeft = Math.random() < 0.5;
      const angle = (25 + Math.random() * 35) * (Math.PI / 180);
      const span = fieldRight();
      aliens.push({
        x: fromLeft ? 20 + Math.random() * (span * 0.35) : span * 0.55 + Math.random() * (span * 0.35) - SPRITE_W,
        y: H - GROUND_H - SPRITE_H,
        vx: Math.cos(angle) * speed * (fromLeft ? 1 : -1),
        vy: -Math.sin(angle) * speed,
        age: 0,
        life: lifeFor(g.level),
        state: 'fly', // fly, escape or fall
        flap: Math.random(),
        fireIn: 0.8 + Math.random() * fireGapFor(g.level),
      });
    };

    const target = () => aim || { x: fieldRight() / 2, y: H - GROUND_H - 16 };

    const fire = (d) => {
      const t = target();
      const sx = d.x + SPRITE_W / 2;
      const sy = d.y + SPRITE_H;
      // Aim at you, a little off so a still crosshair isn't hit every time.
      const ang = Math.atan2(t.y - sy, t.x - sx) + (Math.random() - 0.5) * 0.18;
      const sp = boltSpeedFor(g.level);
      bolts.push({ x: sx, y: sy, vx: Math.cos(ang) * sp, vy: Math.sin(ang) * sp });
    };

    const takeHit = (x, y) => {
      g.lives -= 1;
      safeUntil = clock + SAFE_MS / 1000;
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
          d.vy = -speedFor(g.level) * 1.2;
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

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      drawSky();
      // Ground: a dashed pixel line.
      ctx.fillStyle = C.line;
      for (let x = 12; x < W - 12; x += 16) ctx.fillRect(x, H - GROUND_H + 4, 8, 4);
      aliens.forEach(drawAlien);
      bolts.forEach(drawBolt);
      bits.forEach((b) => {
        ctx.globalAlpha = Math.max(0, 1 - b.t / b.life);
        ctx.fillStyle = b.c;
        ctx.fillRect(Math.round(b.x), Math.round(b.y), PX, PX);
      });
      ctx.globalAlpha = 1;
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
      if (spawning && flying < maxAliensFor(g.level) && spawnIn <= 0) {
        spawn();
        spawnIn = 0.5 + Math.random() * 0.6;
      }

      const top = HUD_H;
      const floor = H - GROUND_H - SPRITE_H;
      const right = fieldRight() - SPRITE_W;
      aliens.forEach((d) => {
        d.age += dt;
        d.flap += dt * (d.state === 'escape' ? 9 : 6);
        if (d.state === 'fall') {
          d.vy += 900 * dt;
        } else if (d.state === 'fly' && d.age > d.life) {
          d.state = 'escape';
          d.vy = -speedFor(g.level) * 1.1;
          d.vx *= 0.4;
        }
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.state === 'fly') {
          if (d.x < 4 || d.x > right) {
            d.vx *= -1;
            d.x = Math.min(Math.max(d.x, 4), right);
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
          <p className="alien-end-title">Stopped</p>
          <p className="alien-end-meta">
            Reached level {ui.level} · score {ui.score}
          </p>
          <div className="alien-end-actions">
            <button type="button" className="alien-btn alien-btn-main" onClick={() => controls.current.restart()}>
              Play again
            </button>
          </div>
        </div>
      )}

      {(ui.phase === 'lose' || ui.phase === 'win') && (
        <div className={`alien-end alien-end-${ui.phase}`} role="status">
          <p className="alien-end-title">{ui.phase === 'win' ? 'You win!' : 'You lose'}</p>
          <p className="alien-end-meta">
            {ui.phase === 'win'
              ? `All ${MAX_LEVEL} levels cleared · score ${ui.score}`
              : ui.reason === 'shot'
                ? `Shot down on level ${ui.level} · hit ${ui.hits} of ${goal}`
                : `Out of time on level ${ui.level} · hit ${ui.hits} of ${goal}`}
          </p>
          <div className="alien-end-actions">
            {ui.phase === 'lose' && (
              <button type="button" className="alien-btn alien-btn-main" onClick={() => controls.current.retry()}>
                Retry level
              </button>
            )}
            <button
              type="button"
              className={`alien-btn${ui.phase === 'win' ? ' alien-btn-main' : ''}`}
              onClick={() => controls.current.restart()}
            >
              {ui.phase === 'win' ? 'Play again' : 'Start over'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
