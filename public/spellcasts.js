/*!
 * Spellcasts v1.1 · FFXVI + FFXV-inspired micro-effects for any website
 * One file, no dependencies, no build step.
 *
 * ── QUICK START ──────────────────────────────────────────────────────────────────────────────
 *   <script src="spellcasts.js" defer><\/script>       (the \/ keeps this file safe to paste inline)
 *
 *   <button data-spell="titan">Lorem ipsum</button>             plays on click
 *   <a href="#" data-spell-hover="drift">Dolor sit</a>          plays while hovered
 *   <a href="#" data-spell="phoenix" data-spell-hover="phoenix">Lorem ipsum →</a>
 *
 *   Every element with data-spell / data-spell-hover is wired up when the page loads.
 *   Added elements later? Call Spellcasts.scan(). Already-wired elements are skipped.
 *   Want to wire everything yourself? <script src="spellcasts.js" data-manual defer><\/script>
 *
 * ── SPELLS ───────────────────────────────────────────────────────────────────────────────────
 *   name        click (data-spell)                         hover (data-spell-hover)
 *   drift       a puff of fire + crystal motes             motes keep drifting up while hovered
 *   halo        motes form around the frame                motes keep forming (photos, images, cards)
 *   embers      embers lift off the words                  embers keep lifting off the words (headlines)
 *   odin        white-blue sparks snap off the text        sparks snap off every 1–2 s (a name, a logo)
 *   crack       molten seam under the text, cools          Ifrit seam draws in, holds, cools on leave
 *   phoenix     Phoenix Shift: ring collapses, shoots →    2 faint crescents circle the text (power-up)
 *   titan       gold glass shards + a crescent under it    (one-shot on enter)
 *   rebirth     ring closes, soft bloom, embers rise       (one-shot on enter)
 *   sendoff     fire gathers, shoots right, blue flakes    (one-shot on enter)
 *   bolt        Ramuh lightning strikes the element        (one-shot on enter)
 *   burst       soft burst of embers + a ring              (one-shot on enter)
 *   converge    fire from the left, crystal from the right spiral in
 *   impact      white-hot core, embers + spark streaks
 *   ignite      the outline catches fire, flames lick up
 *   wind        Garuda filaments along top + bottom edge   (good on nav links)
 *   pill-wind   Garuda filaments whip around a pill        (good on pill buttons)
 *   warp        Warp-strike (FFXV): on a #link, a blue blade throws to the target, the page scrolls there,
 *               and it lands in crystal shards. Keyboard users get focus moved to the target
 *   limit       Hold to Limit Break: press and hold; an ember aura builds and a ring of fire fills.
 *               Full charge blasts, then the real click goes through. Let go early and it drains.
 *               Sets --limit (0 → 1) on the element while charging. (Reduced motion: a normal click)
 *   diamond-dust  frost creeps round the border from the click, then shatters into ice glitter
 *   rime        frost on the corners, then melts           Shiva frost gathers on the edges, melts on leave
 *   wall        (form fields) The Wall (FFXV): a hex shield shimmers round the field on focus and
 *               flashes ember-red when the field is invalid. Spellcasts.wall(el, { error: true }) by hand
 *
 *   Any click spell also works as data-spell-hover (it plays once each time the pointer enters).
 *
 * ── OPTIONS (attributes on the same element) ─────────────────────────────────────────────────
 *   data-spell-delay="500"      links: wait this long (ms) before following the link, so the
 *                               effect is seen. Defaults: phoenix 500, sendoff 760, wind/pill-wind 380.
 *                               Cmd/Ctrl/Shift/middle clicks always open right away, with no effect.
 *   data-spell-from="#orb"      bolt: where the lightning starts (default: up and to the right)
 *   data-spell-to="#button"     sendoff: curve the shot toward this element (default: straight right)
 *   data-spell-scale="0.6"      titan: smaller or bigger shatter
 *   data-spell-hold="900"       limit: how long (ms) to hold for a full charge
 *   data-spell-to="#section"    warp: where to go, if it isn't the link's own #href
 *   [data-spell-target] child   the effect centres on this child instead of the whole element
 *   [data-spell-arrow]  child   phoenix: the ring collapses into this child (e.g. the → arrow)
 *
 * ── CONTAINERS ───────────────────────────────────────────────────────────────────────────────
 *   data-spell-field            ember field. Embers rise inside the panel;
 *                               on hover they race to the cursor, swirl, then fly into the target.
 *     [data-spell-field-target]            embers land here; its CSS var --charge goes 0 → 1
 *     [data-spell-field-burst="fire"]      embers burst from it while hovered ("fire" | "crystal")
 *     [data-spell-field-source="fire"]     embers rise from it; click it for a firework
 *   data-spell-ambient="dual"   drifting background particles: "dual" (fire + crystal) or "dust"
 *     data-spell-count="85"     how many
 *
 *   Glow the field target as embers land, e.g.:
 *     .my-button { box-shadow: 0 0 0 1px rgba(255,190,140, calc(.35 + var(--charge, 0) * .45)),
 *                  0 6px calc(26px + var(--charge, 0) * 22px) -8px rgba(255,160,100, calc(.45 + var(--charge, 0) * .4)); }
 *
 * ── JS API ───────────────────────────────────────────────────────────────────────────────────
 *   Spellcasts.titan(el, { scale })         Spellcasts.bolt(el | [x, y], { from: el | [x, y] })
 *   Spellcasts.phoenix(el, { arrow })       Spellcasts.sendoff(el, { to: el | [x, y], distance })
 *   Spellcasts.crack(el) → { release() }    Spellcasts.pillWind(el, { full: true })
 *   Spellcasts.rime(el) → { release() }     Spellcasts.warp(el, { to: el })
 *   Spellcasts.limit(el, { hold: 900 })     Spellcasts.wall(el, { error: true })
 *   Spellcasts.diamondDust(el, { at: [x, y] })
 *   ...and drift, halo, embers, odin, rebirth, burst, converge, impact, ignite, wind
 *   Spellcasts.hover(el, 'drift')           Spellcasts.click(el, 'titan', { delay: 0 })
 *   Spellcasts.field(container, { target, sources: { fire, crystal }, bursts: [[el, 'fire']] })
 *     → { explode(el), vortex(), firework(el | [x, y], 'fire' | 'crystal'), destroy() }
 *   Spellcasts.ambient(container, { palette: 'dual' | 'dust', count }) → { destroy() }
 *   Spellcasts.palette.fire / .crystal / .dust / .flakes   arrays of 'rgba(r, g, b, ' prefixes
 *   Spellcasts.setZIndex(n)                 overlay canvas z-index (default 9999)
 *
 * ── RULES IT FOLLOWS ─────────────────────────────────────────────────────────────────────────
 *   Respects prefers-reduced-motion (spells do nothing; links open right away).
 *   One fixed overlay canvas, pointer-events: none, aria-hidden, DPR capped at 2, and the
 *   animation loop stops when nothing is alive. Additive light (white core → colour → nothing).
 *   Keep it tasteful: effects belong on clickable things and a few chosen highlights,
 *   never on body text people are reading.
 *
 * GlitchFix theme: generated from spellcasts v1.1 by recolour.py.
 * Fire tones are GlitchFix lime (#C6F432); crystal, lightning and ice are GlitchFix pink (#FF4D8D).
 */
(function (global) {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const mq = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  const reduced = () => !!(mq && mq.matches);

  // ── Palettes ──────────────────────────────────────────────────────────────────────────────
  const palette = {
    fire: ['rgba(211, 255, 80, ', 'rgba(198, 240, 70, ', 'rgba(214, 255, 90, ', 'rgba(185, 220, 80, ', 'rgba(206, 255, 60, '],
    crystal: ['rgba(255, 80, 144, ', 'rgba(255, 140, 182, ', 'rgba(255, 60, 131, ', 'rgba(255, 200, 220, ', 'rgba(255, 100, 157, '],
    dust: ['rgba(255, 255, 255, ', 'rgba(235, 235, 240, ', 'rgba(210, 212, 220, ', 'rgba(190, 192, 200, ', 'rgba(245, 245, 248, '],
    flakes: ['rgba(249, 112, 162, ', 'rgba(255, 200, 220, ', 'rgba(255, 45, 122, ', 'rgba(255, 230, 239, '],   // GlitchFix pink
  };
  const PHX = ['226, 255, 140', '219, 255, 110', '237, 255, 184'];   // Phoenix spark tints
  const GARUDA = ['198, 244, 50', '226, 255, 138'];                  // wind (GlitchFix lime)

  // ── Helpers ───────────────────────────────────────────────────────────────────────────────
  const rand = (a, b) => Math.random() * (b - a) + a;
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const $ = t => (typeof t === 'string' ? document.querySelector(t) : t);
  const box = el => el.getBoundingClientRect();
  const camel = s => String(s || '').trim().replace(/-(\w)/g, (_, ch) => ch.toUpperCase());
  const centerOf = t => {
    if (Array.isArray(t)) return t;
    const r = box($(t));
    return [r.left + r.width / 2, r.top + r.height / 2];
  };
  // The text itself (tighter than the element's box); the box if there is no text
  function textBox(el) {
    const rg = document.createRange();
    rg.selectNodeContents(el);
    const r = rg.getBoundingClientRect();
    return r.width && r.height ? r : el.getBoundingClientRect();
  }
  // One rect per line of text
  function lineRects(el) {
    const rg = document.createRange();
    rg.selectNodeContents(el);
    const out = [];
    for (const r of rg.getClientRects()) {
      if (r.width < 2 || r.height < 2) continue;
      const L = out.find(o => Math.abs(o.bottom - r.bottom) < r.height * 0.5);
      if (L) { L.left = Math.min(L.left, r.left); L.right = Math.max(L.right, r.right); L.top = Math.min(L.top, r.top); }
      else out.push({ left: r.left, right: r.right, top: r.top, bottom: r.bottom });
    }
    out.forEach(o => { o.width = o.right - o.left; o.height = o.bottom - o.top; });
    return out.length ? out : [el.getBoundingClientRect()];
  }

  // ══════════════════════════════════════════════════════════════════════════════════════════
  // Shared overlay: one fixed canvas for every spell, idle when nothing is alive
  // ══════════════════════════════════════════════════════════════════════════════════════════
  let cv = null, c = null, running = false, z = 9999;
  const motes = [];
  const loops = new Set();    // active hover loops: { el, name, last, gap }
  const rings = new Map();    // Phoenix hover power-up: el → { on, a, ang, last }

  function size() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function ensure() {
    if (cv) return true;
    if (!document.body) return false;
    cv = document.createElement('canvas');
    cv.className = 'spellcasts-overlay';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = `position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:${z}`;
    document.body.appendChild(cv);
    c = cv.getContext('2d');
    size();
    window.addEventListener('resize', size);
    return true;
  }
  function start() {
    if (running || reduced() || !ensure()) return;
    running = true;
    requestAnimationFrame(tick);
  }

  const LIGHT = new Set(['core', 'streak', 'crack', 'bolt', 'flame', 'rim', 'wind', 'shard', 'capsule', 'tarc', 'gcore', 'parc', 'pspark', 'pshot',
    'frost', 'glint', 'rime', 'wall', 'shock']);

  function tick(t) {
    c.clearRect(0, 0, innerWidth, innerHeight);

    loops.forEach(L => {
      if (t - L.last > L.gap) { L.last = t; LOOP[L.name].spawn(L.el); L.gap = LOOP[L.name].gap(); }
    });

    for (let i = motes.length - 1; i >= 0; i--) {
      const m = motes[i];
      if (m.hold && !m.released) m.life = Math.min(m.life + 1, m.hold);   // crack, rime: hold while hovered
      else m.life++;
      if (m.life > m.max) { if (m.onEnd) m.onEnd(); motes.splice(i, 1); continue; }
      const k = m.life / m.max;

      if (LIGHT.has(m.kind)) {
        c.save(); c.globalCompositeOperation = 'lighter';
        drawLight(m, k);
        c.restore();
        continue;
      }

      if (m.kind === 'ring') {                       // soft fire → crystal ring
        if (m.life < 0) continue;
        const R = 6 + k * 22;
        const g = c.createRadialGradient(m.cx, m.cy, 0, m.cx, m.cy, R);
        g.addColorStop(0, `rgba(236, 255, 179, ${0.35 * (1 - k)})`);
        g.addColorStop(0.6, `rgba(255, 159, 194, ${0.18 * (1 - k)})`);
        g.addColorStop(1, 'rgba(255, 159, 194, 0)');
        c.fillStyle = g; c.beginPath(); c.arc(m.cx, m.cy, R, 0, 6.29); c.fill();
        continue;
      }

      if (m.life < 0) continue;                      // delayed motes wait out of sight
      let x, y, o;
      if (m.kind === 'in') {                         // spiralling in to a point
        const e = 1 - Math.pow(1 - k, 3);
        m.a += m.spin;
        const d = m.d0 * (1 - e);
        x = m.cx + Math.cos(m.a) * d; y = m.cy + Math.sin(m.a) * d * 0.6;
        o = Math.sin(k * Math.PI) * 0.9;
      } else {                                       // drift: a soft round mote
        if (m.drag) { m.vx *= m.drag; m.vy = m.vy * m.drag - 0.02; }
        m.x += m.vx + Math.sin(t * 0.004 + m.phase) * 0.08; m.y += m.vy;
        x = m.x; y = m.y;
        o = (k < 0.2 ? k / 0.2 : 1 - (k - 0.2) / 0.8) * 0.75;
      }
      const gr = m.size * 3.5;
      const g = c.createRadialGradient(x, y, 0, x, y, gr);
      g.addColorStop(0, m.color + o + ')');
      g.addColorStop(0.5, m.color + o * 0.3 + ')');
      g.addColorStop(1, m.color + '0)');
      c.fillStyle = g; c.beginPath(); c.arc(x, y, gr, 0, 6.29); c.fill();
      c.fillStyle = m.color + Math.min(o * 1.6, 0.95) + ')';
      c.beginPath(); c.arc(x, y, m.size * 0.5, 0, 6.29); c.fill();
    }

    // Phoenix power-up while hovered: 2 faint crescents slowly circling the text
    rings.forEach((R, el) => {
      R.a += ((R.on ? 1 : 0) - R.a) * 0.09;
      if (R.a <= 0.01 && !R.on) { rings.delete(el); return; }
      if (!el.isConnected) { rings.delete(el); return; }
      const g = ringGeom(el);
      R.ang = (R.ang + 0.012) % (Math.PI * 2);
      c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 2; i++) drawLight({ kind: 'parc', cx: g.cx, cy: g.cy, rx: g.rx, ry: g.ry, a0: R.ang + i * Math.PI, span: 0.55, rot: 0, sc0: 1.3, sc1: 1.3, fixedA: 0.16 * R.a }, 0);
      c.restore();
      if (R.on && t - R.last > 280) {
        R.last = t;
        motes.push({ kind: 'pspark', cx: g.cx, cy: g.cy, rx: g.rx, ry: g.ry, a: rand(0, 6.28), d0: rand(1.15, 1.4), spin: rand(0.02, 0.035),
          len: rand(1.4, 2.6), col: '225, 255, 135', life: 0, max: rand(40, 55) });
      }
    });

    limitFrame(t);

    if (motes.length || loops.size || rings.size || limits.size) requestAnimationFrame(tick);
    else { running = false; c.clearRect(0, 0, innerWidth, innerHeight); }
  }

  // ── Light kinds (all drawn additively) ────────────────────────────────────────────────────
  function drawLight(m, k) {
    if (m.kind === 'core') {                         // white-hot flash → coloured shell → nothing
      if (m.life < 0) return;
      const r = (6 + 16 * Math.min(1, k * 2.5)) * (m.rs || 1), a = (1 - k) * (m.s || 1);
      const g = c.createRadialGradient(m.x, m.y, 0, m.x, m.y, r * 1.6);
      g.addColorStop(0, m.blue ? `rgba(255, 236, 243, ${0.8 * a})` : `rgba(237, 255, 184, ${0.75 * a})`);
      g.addColorStop(0.3, m.blue ? `rgba(249, 112, 162, ${0.45 * a})` : `rgba(219, 255, 110, ${0.4 * a})`);
      g.addColorStop(1, m.blue ? 'rgba(194, 10, 77, 0)' : 'rgba(206, 255, 60, 0)');
      c.fillStyle = g; c.beginPath(); c.arc(m.x, m.y, r * 1.6, 0, 6.29); c.fill();
    } else if (m.kind === 'streak') {                // rectangular spark aligned to its velocity
      if (m.life < 0) return;
      m.vx *= 0.93; m.vy = m.vy * 0.93 + 0.02; m.x += m.vx; m.y += m.vy;
      const a = (k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85) * 0.8;
      const len = 2 + Math.hypot(m.vx, m.vy) * 2.2;
      c.translate(m.x, m.y); c.rotate(Math.atan2(m.vy, m.vx));
      c.fillStyle = m.color + a + ')'; c.fillRect(-len / 2, -0.6, len, 1.2);
    } else if (m.kind === 'crack') {                 // Ifrit seam: draws in, holds while hovered, cools on release
      const r = m.el.getBoundingClientRect();
      const reveal = Math.min(1, m.life / 18);
      const a = m.released ? Math.max(0, 1 - (m.life - m.relAt) / 54) : 1;
      for (const line of m.lines) {
        const n = Math.max(2, Math.ceil(line.length * reveal));
        const grad = c.createLinearGradient(r.left, 0, r.right, 0);
        grad.addColorStop(0, 'rgba(210, 255, 76, 0)');
        grad.addColorStop(0.15, `rgba(229, 255, 150, ${line.w * a})`);
        grad.addColorStop(0.55, `rgba(214, 255, 90, ${line.w * 0.85 * a})`);
        grad.addColorStop(0.9, `rgba(221, 255, 120, ${line.w * 0.55 * a})`);
        grad.addColorStop(1, `rgba(255, 159, 194, ${line.w * 0.2 * a})`);
        c.strokeStyle = grad; c.lineWidth = line.lw; c.lineJoin = 'miter'; c.lineCap = 'round';
        c.beginPath();
        for (let j = 0; j < n; j++) { const [ox, oy] = line[j]; j ? c.lineTo(r.left + ox, r.top + oy) : c.moveTo(r.left + ox, r.top + oy); }
        c.stroke();
      }
      if (m.released && a <= 0) m.life = m.max + 1;
    } else if (m.kind === 'rim') {                   // the outline glows: fire left → crystal right
      const r = m.el.getBoundingClientRect(), a = (k < 0.1 ? k / 0.1 : 1 - (k - 0.1) / 0.9) * 0.55;
      const g = c.createLinearGradient(r.left, 0, r.right, 0);
      g.addColorStop(0, `rgba(214, 255, 90, ${a})`); g.addColorStop(0.5, `rgba(237, 255, 184, ${a * 0.7})`); g.addColorStop(1, `rgba(255, 140, 182, ${a})`);
      c.strokeStyle = g; c.lineWidth = 1.3;
      const rad = Math.min(r.height / 2 + 1, parseFloat(getComputedStyle(m.el).borderTopLeftRadius) + 1 || 0);
      c.beginPath();
      if (c.roundRect) c.roundRect(r.left - 1, r.top - 1, r.width + 2, r.height + 2, rad); else c.rect(r.left - 1, r.top - 1, r.width + 2, r.height + 2);
      c.stroke();
    } else if (m.kind === 'flame') {                 // a small flickering tongue licking up off the top edge
      if (m.life < 0) return;
      const r = m.el.getBoundingClientRect();
      m.rise += 0.22;
      const x = r.left + m.u * r.width, y = r.top + m.v - m.rise;
      const now = performance.now();
      const f = 1 + Math.sin(now * 0.07 + m.phase) * 0.12 + Math.sin(now * 0.031 + m.phase) * 0.06;
      const a = (k < 0.12 ? k / 0.12 : 1 - (k - 0.12) / 0.88) * 0.7;
      const col = m.fire ? '211, 255, 80' : '255, 110, 163', core = m.fire ? '237, 255, 184' : '255, 228, 238';
      c.translate(x, y); c.scale(m.w * f, m.h * f);
      const g = c.createRadialGradient(0, 3, 0, 0, 0, 10);
      g.addColorStop(0, `rgba(${core}, ${a})`); g.addColorStop(0.35, `rgba(${col}, ${a * 0.55})`); g.addColorStop(1, `rgba(${col}, 0)`);
      c.fillStyle = g; c.beginPath(); c.arc(0, 0, 10, 0, 6.29); c.fill();
    } else if (m.kind === 'wind') {                  // Garuda: thin jagged filaments whip past, trail fading behind the head
      const head = Math.min(1, k * 1.7), tail = Math.max(0, head - 0.45);
      const fade = k < 0.6 ? 1 : 1 - (k - 0.6) / 0.4;
      const n = m.pts.length - 1, i0 = Math.floor(tail * n), i1 = Math.ceil(head * n);
      c.lineCap = 'round'; c.lineJoin = 'miter';
      for (let j = i0; j < i1; j++) {
        const u = (j - tail * n) / Math.max(1, (head - tail) * n);   // 0 at the tail, 1 at the head
        c.strokeStyle = `rgba(${j % 3 ? m.col[0] : m.col[1]}, ${0.35 * u * fade * m.s})`;
        c.lineWidth = 0.8 * m.s;
        c.beginPath(); c.moveTo(m.pts[j][0], m.pts[j][1]); c.lineTo(m.pts[j + 1][0], m.pts[j + 1][1]); c.stroke();
      }
    } else if (m.kind === 'gcore') {                 // Titan: a small white-gold flash, very faint
      const r = 3 + 9 * Math.min(1, k * 3), a = (1 - k) * 0.28;
      const g = c.createRadialGradient(m.x, m.y, 0, m.x, m.y, r);
      g.addColorStop(0, `rgba(237, 255, 184, ${a})`); g.addColorStop(0.4, `rgba(221, 255, 120, ${a * 0.5})`); g.addColorStop(1, 'rgba(214, 255, 90, 0)');
      c.fillStyle = g; c.beginPath(); c.arc(m.x, m.y, r, 0, 6.29); c.fill();
    } else if (m.kind === 'shard') {                 // Titan: an angular glassy facet, white-hot edge, gold body
      if (m.life < 0) return;
      m.vx *= 0.9; m.vy *= 0.9; m.x += m.vx; m.y += m.vy; m.rot += m.spin;
      const a = (k < 0.12 ? k / 0.12 : 1 - (k - 0.12) / 0.88) * m.peak;
      c.translate(m.x, m.y); c.rotate(m.rot);
      c.beginPath(); c.moveTo(m.len, 0); c.lineTo(-m.len * 0.4, -m.w); c.lineTo(-m.len * 0.6, m.w * 0.7); c.closePath();
      c.fillStyle = `rgba(${m.col}, ${a * 0.7})`; c.fill();
      c.strokeStyle = `rgba(${m.edge || '237, 255, 184'}, ${a * 0.8})`; c.lineWidth = 0.6;
      c.beginPath(); c.moveTo(m.len, 0); c.lineTo(-m.len * 0.4, -m.w); c.stroke();
    } else if (m.kind === 'capsule') {               // Titan: rounded gold streak spark along its motion
      m.vx *= 0.92; m.vy = m.vy * 0.92 + 0.01; m.x += m.vx; m.y += m.vy;
      const a = (k < 0.15 ? k / 0.15 : 1 - (k - 0.15) / 0.85) * 0.7;
      const len = m.len * (0.6 + 0.4 * Math.min(1, Math.hypot(m.vx, m.vy) / 2));
      c.translate(m.x, m.y); c.rotate(Math.atan2(m.vy, m.vx));
      c.strokeStyle = `rgba(221, 255, 120, ${a})`; c.lineWidth = 1.2; c.lineCap = 'round';
      c.beginPath(); c.moveTo(-len / 2, 0); c.lineTo(len / 2, 0); c.stroke();
    } else if (m.kind === 'tarc') {                  // Titan counter: one tapered gold crescent sweeps under it
      const head = Math.min(1, k * 1.6), tail = Math.max(0, head - 0.55);
      const fade = k < 0.55 ? 1 : 1 - (k - 0.55) / 0.45;
      const N = 26;
      c.lineCap = 'round';
      for (let j = 0; j < N; j++) {
        const u0 = j / N, u1 = (j + 1) / N;
        if (u1 < tail || u0 > head) continue;
        const u = (u0 - tail) / Math.max(0.001, head - tail);          // 0 tail → 1 head
        const a0 = m.a0 + (m.a1 - m.a0) * u0, a1 = m.a0 + (m.a1 - m.a0) * u1;
        c.strokeStyle = u > 0.85 ? `rgba(237, 255, 184, ${0.3 * fade})` : `rgba(219, 255, 110, ${0.3 * u * fade})`;
        c.lineWidth = 0.4 + 1.4 * Math.sin(Math.min(1, u) * Math.PI * 0.9);
        c.beginPath(); c.ellipse(m.cx, m.cy, m.rx, m.ry, 0, a0, a1, a1 < a0); c.stroke();
      }
    } else if (m.kind === 'parc') {                  // Phoenix Shift: a tapered crescent of flame that spins and tightens
      const e = 1 - Math.pow(1 - k, 3);
      const s0 = m.sc0 != null ? m.sc0 : 1.4, s1 = m.sc1 != null ? m.sc1 : 1.0;
      const sc = s0 + (s1 - s0) * e, head = m.a0 + m.rot * e;
      const A = m.fixedA != null ? m.fixedA : (k < 0.12 ? k / 0.12 : k < 0.75 ? 1 : 1 - (k - 0.75) / 0.25) * 0.5 * (m.pa || 1);
      const ccx = m.cx + ((m.cx1 != null ? m.cx1 : m.cx) - m.cx) * e, ccy = m.cy + ((m.cy1 != null ? m.cy1 : m.cy) - m.cy) * e;
      const N = 16;
      c.lineCap = 'round';
      for (let j = 0; j < N; j++) {
        const t0 = j / N, t1 = (j + 1) / N;                         // 0 tail → 1 head
        const a0 = head - m.span * (1 - t0), a1 = head - m.span * (1 - t1);
        c.strokeStyle = t1 > 0.86 ? `rgba(237, 255, 184, ${A})` : `rgba(211, 255, 80, ${A * t1})`;
        c.lineWidth = (0.4 + 2 * Math.pow(t1, 1.4)) * (m.w || 1);
        c.beginPath(); c.ellipse(ccx, ccy, m.rx * sc, m.ry * sc, 0, a0, a1); c.stroke();
      }
    } else if (m.kind === 'pshot') {                 // Phoenix Shift: the gathered light shoots off
      if (m.life < 0) return;
      const e = k * k * (3 - 2 * k);                 // smooth accelerate → settle
      const y0 = m.y0 != null ? m.y0 : m.y, y1 = m.y1 != null ? m.y1 : m.y;
      const D = Math.hypot(m.x1 - m.x0, y1 - y0) || 1;
      const ux = (m.x1 - m.x0) / D, uy = (y1 - y0) / D;
      const hd = D * e, len = 26 + 150 * Math.sin(Math.min(1, k * 1.2) * Math.PI * 0.9), td = Math.max(0, hd - len);
      const A = (k < 0.15 ? k / 0.15 : 1 - Math.max(0, k - 0.55) / 0.45) * 0.6 * (m.pa || 1);
      const N = 14;
      const at = m.qx === undefined ? (d => [m.x0 + ux * d, y0 + uy * d]) : (d => {   // optional bend through (qx, qy)
        const f = Math.max(0, Math.min(1, d / D)), g = 1 - f;
        return [g * g * m.x0 + 2 * g * f * m.qx + f * f * m.x1, g * g * y0 + 2 * g * f * m.qy + f * f * y1];
      });
      c.lineCap = 'round';
      for (let j = 0; j < N; j++) {
        const t1 = (j + 1) / N, da = td + (hd - td) * (j / N), db = td + (hd - td) * t1;
        c.strokeStyle = t1 > 0.86 ? `rgba(${m.blue ? '255, 236, 243' : '237, 255, 184'}, ${A})` : `rgba(${m.blue ? '255, 110, 163' : '211, 255, 80'}, ${A * t1 * 0.85})`;
        c.lineWidth = (0.3 + 1.8 * Math.pow(t1, 1.6)) * (m.w || 1);
        const pa = at(da), pb = at(db);
        c.beginPath(); c.moveTo(pa[0], pa[1]); c.lineTo(pb[0], pb[1]); c.stroke();
      }
    } else if (m.kind === 'pspark') {                // Phoenix Shift: tiny spark streaks spiralling in with the ring
      const e = 1 - Math.pow(1 - k, 2);
      m.a += m.spin;
      const d = m.d0 * (1 - e * 0.85);
      const x = m.cx + Math.cos(m.a) * m.rx * d, y = m.cy + Math.sin(m.a) * m.ry * d;
      const a = Math.sin(k * Math.PI) * 0.75;
      c.translate(x, y); c.rotate(m.a + Math.PI / 2 * Math.sign(m.spin));
      c.fillStyle = `rgba(${m.col}, ${a})`; c.fillRect(-m.len / 2, -0.55, m.len, 1.1);
    } else if (m.kind === 'frost') {                 // Diamond Dust: frost creeps both ways round the border
      const r = m.el.getBoundingClientRect(), front = Math.min(1, m.life / m.creep) * 0.5;
      const fade = k > 0.85 ? 1 - (k - 0.85) / 0.15 : 1;
      const steps = Math.max(2, Math.ceil(front * 2 * m.per / 6));
      c.lineCap = 'round'; c.lineWidth = 0.8;
      c.strokeStyle = `rgba(255, 200, 220, ${0.32 * fade})`;
      c.beginPath();
      for (let j = 0; j <= steps; j++) { const p = rrPt(r, m.R, m.u0 - front + (2 * front * j) / steps, 0.5); j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }
      c.stroke();
      if (m.life < m.creep) for (const sgn of [-1, 1]) {   // a bright point at each creeping front
        const p = rrPt(r, m.R, m.u0 + sgn * front, 0.5);
        const g = c.createRadialGradient(p[0], p[1], 0, p[0], p[1], 4);
        g.addColorStop(0, 'rgba(255, 240, 245, .8)'); g.addColorStop(1, 'rgba(255, 160, 195, 0)');
        c.fillStyle = g; c.beginPath(); c.arc(p[0], p[1], 4, 0, 6.29); c.fill();
      }
      for (const cr of m.crystals) {
        const g = Math.max(0, Math.min(1, (m.life - cr.delay) / 6));
        if (!g) continue;
        const p = rrPt(r, m.R, cr.u, 0.5);
        dendrite(p[0], p[1], cr.ang, cr.len, g, 0.55 * fade);
        if (cr.two) dendrite(p[0], p[1], cr.ang + 0.9, cr.len * 0.55, g, 0.4 * fade);
      }
    } else if (m.kind === 'glint') {                 // ice glitter: a tiny four-point sparkle that twinkles as it falls
      if (m.life < 0) return;
      m.vx *= 0.94; m.vy = m.vy * 0.94 + 0.03; m.x += m.vx; m.y += m.vy;
      const a = (k < 0.1 ? k / 0.1 : 1 - (k - 0.1) / 0.9) * (0.55 + 0.45 * Math.sin(m.life * 0.7 + m.phase)) * 0.85, z = m.size;
      c.translate(m.x, m.y); c.rotate(m.rot);
      c.fillStyle = `rgba(${m.col}, ${a})`;
      c.beginPath(); c.moveTo(0, -z * 1.6); c.lineTo(z * 0.35, 0); c.lineTo(0, z * 1.6); c.lineTo(-z * 0.35, 0); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(-z, 0); c.lineTo(0, z * 0.25); c.lineTo(z, 0); c.lineTo(0, -z * 0.25); c.closePath(); c.fill();
    } else if (m.kind === 'rime') {                  // Rime: frost on the corners while hovered, melts on release
      const r = m.el.getBoundingClientRect();
      const melt = m.released ? Math.min(1, (m.life - m.relAt) / 40) : 0, A = 1 - melt;
      if (m.released && melt >= 1) { m.life = m.max + 1; return; }
      const grow = Math.min(1, m.life / m.hold);
      c.lineCap = 'round'; c.lineWidth = 0.9;
      for (let j = 0; j < m.rim.length - 1; j++) {
        const a = (0.04 + 0.3 * m.rim[j].w) * grow * A;
        if (a < 0.012) continue;
        const p = rrPt(r, m.R, m.rim[j].u, 0.5), q = rrPt(r, m.R, m.rim[j + 1].u, 0.5);
        c.strokeStyle = `rgba(255, 200, 220, ${a})`; c.beginPath(); c.moveTo(p[0], p[1]); c.lineTo(q[0], q[1]); c.stroke();
      }
      for (const cr of m.crystals) {
        const g = Math.max(0, Math.min(1, (m.life - cr.delay) / 8)) * (1 - melt * 0.6);
        if (!g) continue;
        const p = rrPt(r, m.R, cr.u, 0.5);
        dendrite(p[0], p[1] + melt * 2, cr.ang, cr.len, g, 0.5 * A);
      }
    } else if (m.kind === 'wall') {                  // The Wall: a wave of hexagon panels round the field
      const r = m.el.getBoundingClientRect(), col = m.error ? '214, 255, 90' : '255, 150, 188', peak = m.error ? 0.42 : 0.26, z = m.s * 0.92;
      c.lineWidth = 0.7; c.lineJoin = 'round';
      for (const h of m.cells) {
        const t = (m.life - h.delay) / m.P;
        if (t <= 0 || t >= 1) continue;
        const pulse = m.error ? Math.abs(Math.sin(t * Math.PI * 2)) * (1 - t * 0.5) : Math.sin(t * Math.PI);
        const a = pulse * peak * h.fall;
        if (a < 0.01) continue;
        const cx = r.left + h.x, cy = r.top + h.y;
        c.beginPath();
        for (let i = 0; i < 6; i++) { const an = Math.PI / 6 + i * Math.PI / 3; i ? c.lineTo(cx + Math.cos(an) * z, cy + Math.sin(an) * z) : c.moveTo(cx + Math.cos(an) * z, cy + Math.sin(an) * z); }
        c.closePath();
        c.fillStyle = `rgba(${col}, ${a * 0.18})`; c.fill();
        c.strokeStyle = `rgba(${col}, ${a})`; c.stroke();
      }
      const ea = (m.error ? 0.5 : 0.3) * Math.sin(Math.min(1, k * 1.4) * Math.PI);   // the field's own edge glows with it
      if (ea > 0.01) {
        c.strokeStyle = `rgba(${col}, ${ea})`; c.lineWidth = 1;
        c.beginPath();
        if (c.roundRect) c.roundRect(r.left - 0.5, r.top - 0.5, r.width + 1, r.height + 1, m.R + 0.5); else c.rect(r.left - 0.5, r.top - 0.5, r.width + 1, r.height + 1);
        c.stroke();
      }
    } else if (m.kind === 'shock') {                 // Limit Break: a shockwave outline that races outward and fades
      const e = 1 - Math.pow(1 - k, 3), pad = 3 + 44 * e, r = m.r, w = r.width + 2 * pad, h = r.height + 2 * pad;
      c.strokeStyle = `rgba(231, 255, 160, ${0.42 * (1 - k)})`; c.lineWidth = 0.5 + 1.4 * (1 - k);
      c.beginPath();
      if (c.roundRect) c.roundRect(r.left - pad, r.top - pad, w, h, Math.min(m.R + pad, w / 2, h / 2)); else c.rect(r.left - pad, r.top - pad, w, h);
      c.stroke();
    } else if (m.kind === 'bolt') {                  // Ramuh arc: ~120ms flash, ~400ms decay
      if (m.life < 0) return;
      const hold = 7 + (m.grow || 0), g = m.grow ? Math.min(1, (m.life + 1) / m.grow) : 1;
      const a = m.life < hold ? 1 : Math.max(0, 1 - (m.life - hold) / 23);
      const layers = m.layers || [[5, 0.12, '255, 120, 169'], [1.1, 0.85, '255, 235, 242']];
      for (const path of m.paths) {
        if (path.lag && g < path.lag * 0.6) continue;
        const n = Math.max(2, Math.ceil(path.pts.length * Math.min(1, g * (path.lag ? 1 / path.lag : 1))));
        for (const [lw, al, col] of layers) {
          c.strokeStyle = `rgba(${col}, ${al * a * path.s * (m.a || 1)})`; c.lineWidth = lw * path.s; c.lineJoin = 'round';
          c.beginPath(); path.pts.slice(0, n).forEach(([x, y], j) => (j ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke();
        }
      }
    }
  }

  // ══════════════════════════════════════════════════════════════════════════════════════════
  // Spells
  // ══════════════════════════════════════════════════════════════════════════════════════════

  // Drift: a fire or crystal mote rises off the element (alternates)
  let flip = false;
  function drift1(el) {
    const r = box(el);
    flip = !flip;
    const fire = flip;
    motes.push({ kind: 'drift', x: r.left + rand(0.15, 0.85) * r.width, y: r.top + r.height * 0.7,
      vx: rand(-0.12, 0.12) + (fire ? -0.05 : 0.05), vy: rand(-0.55, -0.25),
      size: rand(0.7, 1.4), life: 0, max: rand(45, 80), phase: rand(0, 6.28), color: pick(fire ? palette.fire : palette.crystal) });
  }

  // Halo: a tiny mote forms just outside the frame and drifts up and away. Fire on the left half, crystal on the right
  function halo1(el) {
    const r = box(el), per = 2 * (r.width + r.height);
    let p = Math.random() * per, x, y, nx = 0, ny = 0;
    if (p < r.width) { x = r.left + p; y = r.top; ny = -1; }
    else if ((p -= r.width) < r.height) { x = r.right; y = r.top + p; nx = 1; }
    else if ((p -= r.height) < r.width) { x = r.right - p; y = r.bottom; ny = 1; }
    else { p -= r.width; x = r.left; y = r.bottom - p; nx = -1; }
    const fire = x < r.left + r.width / 2;
    motes.push({ kind: 'drift', x: x + nx * rand(2, 8), y: y + ny * rand(2, 8),
      vx: nx * rand(0.08, 0.2) + rand(-0.05, 0.05), vy: ny * rand(0.08, 0.2) - rand(0.15, 0.35),
      size: rand(0.7, 1.3), life: 0, max: rand(60, 100), phase: rand(0, 6.28), color: pick(fire ? palette.fire : palette.crystal) });
  }

  // Text embers: an ember lifts off the top of a random spot in the words
  function ember1(el) {
    const r = pick(lineRects(el));
    const fire = Math.random() < 0.55;
    motes.push({ kind: 'drift', x: r.left + rand(0.05, 0.95) * r.width, y: r.top + r.height * rand(0.2, 0.45),
      vx: rand(-0.12, 0.12), vy: rand(-0.45, -0.2),
      size: rand(0.7, 1.3), life: 0, max: rand(60, 100), phase: rand(0, 6.28), color: pick(fire ? palette.fire : palette.crystal) });
  }

  // Odin (Zantetsuken): tiny white-blue rectangular sparks snap off the text and just under it
  function odin(el, a = 0.55) {
    const lines = lineRects(el), r = box(el);
    for (let i = 0; i < (a > 0.4 ? 6 : 2); i++) {
      const dir = Math.random() < 0.5 ? -1 : 1, under = i % 2 === 1;
      const L = under ? r : pick(lines);
      const y = under ? L.bottom + 3 : L.top + L.height * rand(0.2, 0.8);
      motes.push({ kind: 'streak', x: L.left + L.width * rand(0.05, 0.95), y: y + rand(-1.5, 1.5), vx: dir * rand(1, 2.4), vy: rand(-1, 0.2),
        life: -Math.floor(rand(0, 6)), max: rand(14, 24), color: pick(palette.crystal) });
    }
  }

  // Burst: a quick, soft burst out from the element's edge, then a ring
  function burst(el) {
    const r = box(el), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 34; i++) {
      const a = rand(0, Math.PI * 2), fire = Math.random() < 0.6, v = rand(1.2, 3.2);
      motes.push({ kind: 'drift', x: cx + Math.cos(a) * r.width * 0.45, y: cy + Math.sin(a) * r.height * 0.45,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.7 - 0.4, drag: 0.93,
        size: rand(0.8, 1.7), life: 0, max: rand(34, 56), phase: rand(0, 6.28), color: pick(fire ? palette.fire : palette.crystal) });
    }
    motes.push({ kind: 'ring', cx, cy, life: 0, max: 22 });
  }

  // Converge: fire from the left and crystal from the right spiral in and meet, then a soft ring
  function converge(el) {
    const r = box(el), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    for (let i = 0; i < 14; i++) {
      const fire = i % 2 === 0, a = (fire ? Math.PI : 0) + rand(-0.9, 0.9), d = rand(34, 60);
      motes.push({ kind: 'in', cx, cy, a, d0: d, spin: (fire ? 1 : -1) * rand(0.05, 0.08),
        size: rand(0.8, 1.6), life: 0, max: rand(26, 36), phase: rand(0, 6.28), color: pick(fire ? palette.fire : palette.crystal) });
    }
    motes.push({ kind: 'ring', cx, cy, life: -24, max: 26 });
  }

  // Impact (fire + crystal): white core, round embers + rectangular streaks. Fire left, crystal right
  function impact(el) {
    const r = box(el), x = r.left + r.width / 2, y = r.top + r.height / 2;
    motes.push({ kind: 'core', x, y, life: 0, max: 18 });
    for (let i = 0; i < 30; i++) {
      const a = rand(0, Math.PI * 2), v = rand(1.4, 3.6);
      const fire = Math.cos(a) < 0.25 ? Math.random() < 0.85 : Math.random() < 0.3;
      const sx = x + Math.cos(a) * r.width * 0.42, sy = y + Math.sin(a) * r.height * 0.42;
      if (i % 10 < 3) motes.push({ kind: 'streak', x: sx, y: sy, vx: Math.cos(a) * v * 1.4, vy: Math.sin(a) * v, life: 0, max: rand(26, 40), color: pick(fire ? palette.fire : palette.crystal) });
      else motes.push({ kind: 'drift', x: sx, y: sy, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.7 - 0.3, drag: 0.93,
        size: rand(0.8, 1.6), life: 0, max: rand(34, 60), phase: rand(0, 6.28), color: pick(fire ? palette.fire : palette.crystal) });
    }
  }

  // Ignite: the outline catches fire for a moment; flame tongues lick up off the top edge
  function ignite(el) {
    motes.push({ kind: 'rim', el, life: 0, max: 54 });
    for (let i = 0; i < 9; i++) {
      const u = 0.12 + (i / 8) * 0.76 + rand(-0.03, 0.03);
      motes.push({ kind: 'flame', el, fire: u < 0.55 ? Math.random() < 0.85 : Math.random() < 0.2,
        u, v: rand(-1, 3), rise: 0, w: rand(0.35, 0.5), h: rand(0.9, 1.4), phase: rand(0, 6.28),
        life: -Math.floor(rand(0, 10)), max: Math.floor(rand(40, 62)) });
    }
  }

  // Ifrit crack: a jagged molten seam (plus short branches) under each line of text.
  // Returns { release() }: the seam holds until released, then cools over ~0.9s
  function crack(el) {
    const R = box(el), lines = [];
    for (const r of lineRects(el)) {
      const ox = r.left - R.left, base = r.bottom - R.top + 3, main = [];
      for (let x = 0; x <= r.width; x += 22) main.push([ox + x + rand(-3, 3), base + rand(-2.5, 2.5)]);
      main.push([ox + r.width, base + rand(-1.5, 1.5)]);
      main.w = 0.55; main.lw = 1; lines.push(main);
      if (main.length < 3) continue;
      for (let b = 0; b < 3; b++) {
        const p = pick(main.slice(1, -1)), dir = Math.random() < 0.5 ? -1 : 1;
        const br = [p, [p[0] + rand(4, 9), p[1] + dir * rand(3, 6)], [p[0] + rand(10, 16), p[1] + dir * rand(6, 11)]];
        br.w = 0.35; br.lw = 0.7; lines.push(br);
      }
    }
    const m = { kind: 'crack', el, lines, hold: 18, life: 0, max: 400, released: false };
    motes.push(m);
    return { release() { if (!m.released) { m.released = true; m.relAt = m.life; start(); } } };
  }

  // Ramuh lightning: midpoint displacement with one fork. Strikes the element's nearest edge from `from`
  function boltPts(a, b, depth, off) {
    if (!depth) return [a, b];
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2;
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
    const d = rand(-off, off), m = [mx - dy / len * d, my + dx / len * d];
    return boltPts(a, m, depth - 1, off / 2).slice(0, -1).concat(boltPts(m, b, depth - 1, off / 2));
  }
  function bolt(target, o = {}) {
    let to, from = o.from ? centerOf(o.from) : null;
    if (Array.isArray(target)) {
      to = target;
      if (!from) from = [to[0] + 150, to[1] - 110];
    } else {
      const r = box(target);
      if (!from) from = [Math.min(innerWidth - 10, r.right + 150), Math.max(10, r.top - 110)];
      to = [Math.max(r.left + 6, Math.min(r.right - 6, from[0])), r.top + r.height / 2];   // lands on the near end
    }
    const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const main = boltPts(from, to, 5, len * 0.18);
    const fp = main[Math.floor(main.length * rand(0.35, 0.6))];
    const fa = Math.atan2(to[1] - from[1], to[0] - from[0]) + (Math.random() < 0.5 ? -1 : 1) * rand(0.5, 0.9), fl = rand(25, 60);
    const fork = boltPts(fp, [fp[0] + Math.cos(fa) * fl, fp[1] + Math.sin(fa) * fl], 3, 14);
    motes.push({ kind: 'bolt', paths: [{ pts: main, s: 1 }, { pts: fork, s: 0.6 }], layers: o.layers, life: 0, max: 30 });
  }

  // Titan: gold light shatters off the element (angular shards, capsule streaks, 1–2 violet flecks)
  // and one thin gold crescent sweeps under it. ≤ ~0.5s
  function titan(el, o = {}) {
    const sc = o.scale || 1;
    const r = o.box ? box(el) : textBox(el);
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    motes.push({ kind: 'gcore', x, y, life: 0, max: 16 });
    for (let i = 0; i < Math.round(9 * sc); i++) {
      const a = rand(0, Math.PI * 2), v = rand(1.1, 2.4) * (0.7 + 0.3 * sc);
      motes.push({ kind: 'shard', x: x + Math.cos(a) * r.width * 0.25, y: y + Math.sin(a) * r.height * 0.3,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.8, rot: a, spin: rand(-0.08, 0.08),
        len: rand(3, 6.5), w: rand(1, 1.8), peak: rand(0.55, 0.75), col: '221, 255, 120', life: 0, max: rand(22, 30) });
    }
    for (let i = 0; i < 2 - (Math.random() < 0.4 ? 1 : 0); i++) {   // the rare violet fleck
      const a = rand(0, Math.PI * 2), v = rand(0.8, 1.6);
      motes.push({ kind: 'shard', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, rot: a, spin: rand(-0.06, 0.06),
        len: rand(2.2, 3.6), w: 1, peak: 0.55, col: '196, 170, 255', life: 0, max: rand(20, 26) });
    }
    for (let i = 0; i < Math.round(8 * sc); i++) {
      const a = rand(0, Math.PI * 2), v = rand(1.6, 3) * (0.7 + 0.3 * sc);
      motes.push({ kind: 'capsule', x: x + Math.cos(a) * r.width * 0.3, y: y + Math.sin(a) * r.height * 0.3,
        vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.75, len: rand(4, 8), life: 0, max: rand(20, 30) });
    }
    const dir = Math.random() < 0.5 ? 1 : -1;
    const a0 = dir > 0 ? Math.PI * 0.95 : Math.PI * 0.05, a1 = dir > 0 ? Math.PI * 0.05 : Math.PI * 0.95;
    motes.push({ kind: 'tarc', cx: x, cy: y - r.height * 0.1, rx: r.width * 0.62 + 10, ry: r.height * 0.75 + 4, a0, a1, life: 0, max: 22 });
  }

  // Phoenix Shift. Click: the ring spins fast and collapses into the arrow (or the end of the text), a tiny flash,
  // then the light shoots off to the right (~0.5s in all). Hover: see ringOn / ringOff
  function ringGeom(el) {
    const r = textBox(el);
    return { r, cx: r.left + r.width / 2, cy: r.top + r.height / 2, rx: r.width / 2 + 18, ry: r.height / 2 + 16 };
  }
  function phoenix(el, o = {}) {
    const { cx, cy, rx, ry, r } = ringGeom(el);
    const arrow = o.arrow ? $(o.arrow) : el.querySelector('[data-spell-arrow]');
    const ar = arrow ? arrow.getBoundingClientRect() : null;
    const ax = ar ? ar.left + ar.width / 2 : r.right, ay = ar ? ar.top + ar.height * 0.55 : cy;
    const R = rings.get(el);
    const from = R && R.a > 0.05 ? R.ang : rand(0, Math.PI * 2);   // pick up where the hover arcs are
    if (R) { R.on = false; R.a = 0; }
    for (let i = 0; i < 4; i++) {
      motes.push({ kind: 'parc', cx, cy, rx, ry, a0: from + i * Math.PI / 2 + rand(-0.12, 0.12), span: rand(0.5, 0.7),
        rot: Math.PI * 0.75, sc0: 1.3, sc1: 0.04, cx1: ax, cy1: ay, life: 0, max: 16 });
    }
    for (let i = 0; i < 12; i++) {
      motes.push({ kind: 'pspark', cx: ax, cy: ay, rx: rx * 0.35, ry: ry * 0.9, a: rand(0, Math.PI * 2), d0: rand(0.8, 1.2), spin: rand(0.08, 0.13),
        len: rand(1.4, 3), col: pick(PHX), life: 0, max: rand(14, 18) });
    }
    motes.push({ kind: 'core', x: ax, y: ay, rs: 0.55, s: 0.5, life: -13, max: 12 });
    motes.push({ kind: 'pshot', x0: ax, x1: Math.min(innerWidth - 8, ax + (o.distance || 240)), y: ay, life: -15, max: 15 });
    for (let i = 0; i < 7; i++) {
      motes.push({ kind: 'streak', x: ax + rand(0, 30), y: ay + rand(-2, 2), vx: rand(3, 6.5), vy: rand(-0.6, 0.4),
        life: -16 - Math.floor(rand(0, 6)), max: rand(16, 22), color: pick(palette.fire) });
    }
  }
  function ringOn(el) {
    if (reduced() || !ensure()) return;
    let R = rings.get(el);
    if (!R) rings.set(el, (R = { on: true, a: 0, ang: rand(0, Math.PI * 2), last: 0 }));
    R.on = true;
    start();
  }
  function ringOff(el) { const R = rings.get(el); if (R) R.on = false; }

  // Phoenix rebirth: a ring of crescents closes around the element and collapses to a soft bloom; embers rise out of it
  function rebirth(el) {
    const r = textBox(el);
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2, rx = r.width / 2 + 40, ry = r.height / 2 + 34;
    const off = rand(0, Math.PI * 2);
    for (let i = 0; i < 4; i++) {
      motes.push({ kind: 'parc', cx, cy, rx, ry, a0: off + i * Math.PI / 2 + rand(-0.12, 0.12), span: rand(0.55, 0.75),
        rot: Math.PI * 0.8, sc0: 1.25, sc1: 0.05, life: 0, max: 20 });
    }
    for (let i = 0; i < 14; i++) {
      motes.push({ kind: 'pspark', cx, cy, rx, ry, a: rand(0, Math.PI * 2), d0: rand(0.8, 1.2), spin: rand(0.07, 0.11),
        len: rand(1.4, 3), col: pick(PHX), life: 0, max: rand(18, 22) });
    }
    motes.push({ kind: 'core', x: cx, y: cy, rs: 1.4, s: 0.5, life: -16, max: 26 });
    for (let i = 0; i < 10; i++) {
      motes.push({ kind: 'drift', x: cx + rand(-30, 30), y: cy + rand(-6, 6), vx: rand(-0.4, 0.4), vy: rand(-1.6, -0.6), drag: 0.97,
        size: rand(0.8, 1.5), life: -18 - Math.floor(rand(0, 8)), max: rand(50, 80), phase: rand(0, 6.28), color: pick(palette.fire) });
    }
  }

  // Phoenix send-off: crescents ring the button, spin and tighten just below its lower-right
  // corner, a small flash, a fire shot launches right (or curves to `to`), and ends in a blast of blue electric flakes
  function sendoff(el, o = {}) {
    const r = box(el);
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2, rx = r.width / 2 + 32, ry = r.height / 2 + 26;
    const px = r.right - r.height * 0.4, py = r.bottom + 9;
    let to, qx, qy;
    if (o.to) {
      to = centerOf(o.to);
      qx = Math.max(px + 20, to[0] - 140); qy = py + 4;   // runs along the bottom, then sweeps to the target
    } else {
      to = [Math.min(innerWidth - 24, px + (o.distance || 320)), py];
    }
    const off = rand(0, Math.PI * 2);
    for (let i = 0; i < 4; i++) {
      motes.push({ kind: 'parc', cx, cy, rx, ry, a0: off + i * Math.PI / 2 + rand(-0.12, 0.12), span: rand(0.6, 0.8),
        rot: Math.PI * 0.85, sc0: 1.3, sc1: 0.05, cx1: px, cy1: py, pa: 1.5, w: 1.5, life: 0, max: 24 });
    }
    for (let i = 0; i < 18; i++) {
      motes.push({ kind: 'pspark', cx: px, cy: py, rx: rx * 0.9, ry: ry * 0.9, a: rand(0, Math.PI * 2), d0: rand(0.9, 1.3), spin: rand(0.07, 0.11),
        len: rand(1.8, 3.4), col: pick(PHX), life: 0, max: rand(20, 26) });
    }
    motes.push({ kind: 'core', x: px, y: py, rs: 0.7, s: 0.65, life: -19, max: 12 });
    motes.push({ kind: 'pshot', x0: px, y0: py, x1: to[0], y1: to[1], qx, qy, pa: 1.4, w: 1.6, life: -21, max: 20 });
    motes.push({ kind: 'core', x: to[0], y: to[1], rs: 0.55, s: 0.5, blue: true, life: -36, max: 14 });
    for (let i = 0; i < 36; i++) {
      const fa = rand(0, Math.PI * 2), v = rand(1.4, 4.6);
      motes.push({ kind: 'streak', x: to[0] + rand(-3, 3), y: to[1] + rand(-3, 3), vx: Math.cos(fa) * v, vy: Math.sin(fa) * v * 0.8,
        life: -35 - Math.floor(rand(0, 8)), max: rand(18, 32), color: pick(palette.flakes) });
    }
  }

  // Garuda wind: a jagged filament traces an edge left to right
  function edgeWind(r, y, s, delay) {
    const pts = [], n = Math.max(6, Math.round(r.width / 26));
    for (let i = 0; i <= n; i++) pts.push([r.left + 10 + (i / n) * (r.width - 20), y + rand(-1.6, 1.6)]);
    motes.push({ kind: 'wind', col: GARUDA, pts, s, life: -delay, max: 34 });
  }
  function wind(el) {
    const r = box(el);
    edgeWind(r, r.top + 0.5, 0.95, 0);
    edgeWind(r, r.bottom - 0.5, 0.65, 5);
  }
  // A point on a pill's outline (a stadium), u in 0..1 clockwise from the top-left of the straight edge, pushed out by pad
  function pillPt(r, u, pad) {
    const R = r.height / 2, s = Math.max(0, r.width - 2 * R), per = 2 * s + 2 * Math.PI * R;
    let d = (((u % 1) + 1) % 1) * per;
    if (d < s) return [r.left + R + d, r.top - pad];
    if ((d -= s) < Math.PI * R) { const a = -Math.PI / 2 + d / R; return [r.right - R + Math.cos(a) * (R + pad), r.top + R + Math.sin(a) * (R + pad)]; }
    if ((d -= Math.PI * R) < s) return [r.right - R - d, r.bottom + pad];
    d -= s; const a = Math.PI / 2 + d / R; return [r.left + R + Math.cos(a) * (R + pad), r.top + R + Math.sin(a) * (R + pad)];
  }
  // Garuda on a pill: two jagged filaments whip around opposite halves of the outline, each with a fork
  function pillWind(el, o = {}) {
    const r = box(el), start0 = rand(0, 1), full = !!o.full;
    for (let f = 0; f < 2; f++) {
      const u0 = start0 + f * 0.5, span = full ? 0.52 : rand(0.32, 0.42), pts = [];
      for (let i = 0; i <= 16; i++) pts.push(pillPt(r, u0 + (i / 16) * span, 2.5 + rand(-1.4, 1.4)));
      motes.push({ kind: 'wind', col: GARUDA, pts, s: f ? 0.75 : 1, life: -f * 2, max: full ? 24 : 30 });
      const at = Math.floor(rand(6, 12)), p = pts[at], q = pillPt(r, u0 + (at / 16) * span, 9);
      const dx = q[0] - p[0], dy = q[1] - p[1];
      motes.push({ kind: 'wind', col: GARUDA, pts: [p, [p[0] + dx * 0.6 + rand(-3, 3), p[1] + dy * 0.6 + rand(-3, 3)], [p[0] + dx * 1.3 + rand(-4, 4), p[1] + dy * 1.3 + rand(-4, 4)]], s: 0.55, life: -f * 2 - 5, max: 24 });
    }
  }

  // ══════════════════════════════════════════════════════════════════════════════════════════
  // v1.1 · FFXV + FFXVI: Warp-strike, Hold to Limit Break, Diamond Dust, Rime, The Wall
  // ══════════════════════════════════════════════════════════════════════════════════════════
  const ICE = ['255, 235, 242', '255, 190, 214', '255, 140, 182'];

  // Rounded-rectangle outline helpers (any border-radius, pills included)
  function radiusOf(el, r) {
    const v = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
    return Math.max(0, Math.min(v, r.width / 2, r.height / 2));
  }
  function rrLen(r, R) { return 2 * Math.max(0, r.width - 2 * R) + 2 * Math.max(0, r.height - 2 * R) + 2 * Math.PI * R; }
  // u in 0..1 clockwise from the start of the top straight edge, pushed out by pad
  function rrPt(r, R, u, pad) {
    const sw = Math.max(0, r.width - 2 * R), sh = Math.max(0, r.height - 2 * R), q = Math.PI / 2 * R;
    let d = (((u % 1) + 1) % 1) * (2 * sw + 2 * sh + 4 * q);
    const arc = (cx, cy, a0) => { const a = a0 + d / (R || 1); return [cx + Math.cos(a) * (R + pad), cy + Math.sin(a) * (R + pad)]; };
    if (d < sw) return [r.left + R + d, r.top - pad];
    if ((d -= sw) < q) return arc(r.right - R, r.top + R, -Math.PI / 2);
    if ((d -= q) < sh) return [r.right + pad, r.top + R + d];
    if ((d -= sh) < q) return arc(r.right - R, r.bottom - R, 0);
    if ((d -= q) < sw) return [r.right - R - d, r.bottom + pad];
    if ((d -= sw) < q) return arc(r.left + R, r.bottom - R, Math.PI / 2);
    if ((d -= q) < sh) return [r.left - pad, r.bottom - R - d];
    d -= sh; return arc(r.left + R, r.top + R, Math.PI);
  }
  function normalAt(r, R, u) {                       // outward normal angle at u
    const a = rrPt(r, R, u - 0.002, 0), b = rrPt(r, R, u + 0.002, 0);
    return Math.atan2(-(b[0] - a[0]), b[1] - a[1]);
  }
  function nearestU(r, R, p) {
    let best = 0, bd = Infinity;
    for (let i = 0; i < 96; i++) { const q = rrPt(r, R, i / 96, 0), d = (q[0] - p[0]) ** 2 + (q[1] - p[1]) ** 2; if (d < bd) { bd = d; best = i / 96; } }
    return best;
  }
  const cdist = (a, b) => { const d = Math.abs(a - b) % 1; return Math.min(d, 1 - d); };   // distance round the loop
  // A tiny ice dendrite: a spike with 2 pairs of barbs, grown by g (0..1)
  function dendrite(x, y, a, len, g, alpha) {
    const L = len * g;
    if (L < 0.3 || alpha < 0.01) return;
    const ca = Math.cos(a), sa = Math.sin(a);
    c.beginPath();
    c.moveTo(x, y); c.lineTo(x + ca * L, y + sa * L);
    for (const f of [0.45, 0.75]) {
      const bx = x + ca * L * f, by = y + sa * L * f, bl = L * (1 - f) * 0.75;
      for (const s of [-1, 1]) { const b = a + s * 1.05; c.moveTo(bx, by); c.lineTo(bx + Math.cos(b) * bl, by + Math.sin(b) * bl); }
    }
    c.strokeStyle = `rgba(255, 225, 236, ${alpha})`; c.lineWidth = 0.7; c.lineCap = 'round'; c.stroke();
  }
  function crystalShards(x, y, n, sp) {              // blue glassy facets (Warp-strike)
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), v = rand(0.8, 2.4) * sp;
      motes.push({ kind: 'shard', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.85, rot: a, spin: rand(-0.09, 0.09),
        len: rand(2.5, 5.5), w: rand(0.8, 1.5), peak: rand(0.5, 0.72), col: '255, 150, 188', edge: '255, 235, 242', life: 0, max: rand(18, 28) });
    }
  }

  // Warp-strike (FFXV): a blue blade throws from the link toward its target. If the target is off screen, the page
  // scrolls there and the blade drops in from the far edge; it lands with a blue flash and a spray of crystal shards
  function afterScroll(fn) {
    let lx = scrollX, ly = scrollY, still = 0, n = 0;
    const step = () => {
      n++;
      if (scrollX === lx && scrollY === ly) still++; else { still = 0; lx = scrollX; ly = scrollY; }
      if ((still > 5 && n > 8) || n > 150) fn(); else requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function warpLand(to) {
    const h = to.matches('h1, h2, h3, h4, h5, h6') ? to : to.querySelector('h1, h2, h3, h4, h5, h6') || to;
    const t = textBox(h);
    return [t.left + t.width / 2, t.top + t.height / 2];
  }
  function warpImpact(x, y, delay) {
    motes.push({ kind: 'core', x, y, rs: 0.8, s: 0.7, blue: true, life: -delay, max: 16 });
    for (let i = 0; i < 14; i++) {
      const a = rand(0, Math.PI * 2), v = rand(0.9, 3.2);
      motes.push({ kind: 'shard', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.85, rot: a, spin: rand(-0.09, 0.09),
        len: rand(2.5, 5.5), w: rand(0.8, 1.5), peak: rand(0.5, 0.72), col: '255, 150, 188', edge: '255, 235, 242', life: -delay, max: rand(20, 30) });
    }
    for (let i = 0; i < 10; i++) {
      const a = rand(0, Math.PI * 2), v = rand(1.5, 4);
      motes.push({ kind: 'streak', x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.8, life: -delay - Math.floor(rand(0, 3)), max: rand(14, 24), color: pick(palette.crystal) });
    }
  }
  function warp(el, o = {}) {
    const to = o.to ? $(o.to) : null;
    const r = textBox(el), ox = r.left + r.width / 2, oy = r.top + r.height / 2;
    motes.push({ kind: 'core', x: ox, y: oy, rs: 0.5, s: 0.45, blue: true, life: 0, max: 12 });   // afterimage
    crystalShards(ox, oy, 6, 0.8);
    if (!to) return;
    const done = () => {
      if (o.hash && history.pushState) history.pushState(null, '', o.hash);
      if (o.keyboard) {                              // keyboard users: move focus like a skip link would
        if (!to.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA)$/.test(to.tagName)) to.setAttribute('tabindex', '-1');
        to.focus({ preventScroll: true });
      }
    };
    let [lx, ly] = warpLand(to);
    if (ly > 40 && ly < innerHeight - 40) {          // already on screen: one throw, straight there
      motes.push({ kind: 'pshot', x0: ox, y0: oy, x1: lx, y1: ly, blue: true, pa: 1.3, w: 1.3, life: 0, max: 12 });
      warpImpact(lx, ly, 10);
      done();
      return;
    }
    const dir = ly > oy ? 1 : -1;
    motes.push({ kind: 'pshot', x0: ox, y0: oy, x1: ox + (lx - ox) * 0.3, y1: dir > 0 ? innerHeight + 30 : -30, blue: true, pa: 1.3, w: 1.3, life: 0, max: 12 });
    setTimeout(() => {
      to.scrollIntoView({ behavior: 'smooth', block: 'start' });
      afterScroll(() => {
        [lx, ly] = warpLand(to);
        const sx = Math.max(20, Math.min(innerWidth - 20, lx + rand(-70, 70)));
        motes.push({ kind: 'pshot', x0: sx, y0: dir > 0 ? -30 : innerHeight + 30, x1: lx, y1: ly, blue: true, pa: 1.3, w: 1.3, life: 0, max: 12 });
        warpImpact(lx, ly, 10);
        start();
        done();
      });
    }, 110);
  }

  // Hold to Limit Break (Ifrit Risen): press and hold. An ember aura builds and a ring of fire fills round the
  // element; let go early and it drains away. At full charge it blasts, and then the element's real click goes
  // through. The element gets --limit (0 → 1) while charging, for your own CSS
  const limits = new Map();                         // el → { holding, charge, t0, dur, last, R, fire }
  const limitEls = new Set();
  let limitPass = null;
  function limitGuard(e) {                           // only a finished charge lets the click through
    if (reduced()) return;
    for (const el of limitEls) if (el !== limitPass && el.contains(e.target)) { e.preventDefault(); e.stopImmediatePropagation(); return; }
  }
  function bindLimit(el, o = {}) {
    el = $(el);
    if (!el || limitEls.has(el)) return;
    if (!limitEls.size) window.addEventListener('click', limitGuard, true);
    limitEls.add(el);
    el.style.userSelect = el.style.webkitUserSelect = 'none';
    el.style.webkitTouchCallout = 'none';
    const dur = o.hold || 900;
    const begin = () => {
      if (reduced() || !ensure()) return;
      let L = limits.get(el);
      if (!L) limits.set(el, (L = { charge: 0, last: 0 }));
      if (L.holding) return;
      const r = el.getBoundingClientRect();
      L.R = radiusOf(el, r); L.holding = true; L.dur = dur;
      L.t0 = performance.now() - L.charge * dur;     // carries on from whatever charge is left
      L.fire = () => setTimeout(() => { limitPass = el; try { el.click(); } finally { limitPass = null; } }, o.delay != null ? o.delay : 160);
      start();
    };
    const end = () => { const L = limits.get(el); if (L) L.holding = false; };
    el.addEventListener('pointerdown', e => { if (e.button === 0) begin(); });
    ['pointerup', 'pointerleave', 'pointercancel', 'blur'].forEach(t => el.addEventListener(t, end));
    el.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) begin(); });
    el.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') end(); });
    el.addEventListener('contextmenu', e => { const L = limits.get(el); if (L && L.holding) e.preventDefault(); });
  }
  function limitFrame(t) {
    limits.forEach((L, el) => {
      if (!el.isConnected) { limits.delete(el); return; }
      L.charge = L.holding ? Math.min(1, (t - L.t0) / L.dur) : Math.max(0, L.charge - 0.06);
      if (!L.holding && L.charge <= 0) { limits.delete(el); el.style.removeProperty('--limit'); return; }
      el.style.setProperty('--limit', L.charge.toFixed(3));
      const r = el.getBoundingClientRect(), ch = L.charge, fade = L.holding ? 1 : ch;
      const per = rrLen(r, L.R), u0 = Math.max(0, r.width - 2 * L.R) / 2 / per;   // starts at the top middle
      c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      // a faint track, then the ring of fire filling clockwise: orange tail, white-hot head
      c.strokeStyle = `rgba(221, 255, 120, ${0.07 * Math.min(1, ch * 4) * fade})`; c.lineWidth = 1;
      c.beginPath();
      for (let j = 0; j <= 64; j++) { const p = rrPt(r, L.R, u0 + j / 64, 4); j ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]); }
      c.stroke();
      const N = Math.max(2, Math.ceil(72 * ch));
      let p0 = rrPt(r, L.R, u0, 4);
      for (let j = 1; j <= N; j++) {
        const s = j / N, p1 = rrPt(r, L.R, u0 + ch * s, 4);
        c.strokeStyle = s > 0.92 ? `rgba(237, 255, 184, ${0.75 * fade})` : `rgba(211, 255, 80, ${(0.12 + 0.45 * s) * fade})`;
        c.lineWidth = 0.7 + 1.5 * s * (0.5 + 0.5 * ch);
        c.beginPath(); c.moveTo(p0[0], p0[1]); c.lineTo(p1[0], p1[1]); c.stroke();
        p0 = p1;
      }
      c.restore();
      if (L.holding && t - L.last > 80 - 55 * ch) {   // the aura: embers rise off the edge, faster as it charges
        L.last = t;
        const p = rrPt(r, L.R, rand(0, 1), 3);
        motes.push({ kind: 'drift', x: p[0], y: p[1], vx: rand(-0.25, 0.25), vy: -rand(0.4, 1.1) * (0.6 + ch), size: rand(0.7, 1.5),
          life: 0, max: rand(36, 60), phase: rand(0, 6.28), color: pick(palette.fire) });
      }
      if (L.holding && ch >= 1) {                    // Limit Break
        limits.delete(el); el.style.removeProperty('--limit');
        limitBlast(r, L.R);
        L.fire();
      }
    });
  }
  function limitBlast(r, R) {
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    motes.push({ kind: 'core', x, y, rs: 1.3, s: 0.75, life: 0, max: 20 });
    motes.push({ kind: 'shock', r: { left: r.left, top: r.top, width: r.width, height: r.height }, R, life: 0, max: 22 });
    for (let i = 0; i < 28; i++) {
      const u = rand(0, 1), p = rrPt(r, R, u, 2), a = normalAt(r, R, u) + rand(-0.4, 0.4), v = rand(1.4, 3.8), fire = Math.random() < 0.85;
      motes.push({ kind: 'drift', x: p[0], y: p[1], vx: Math.cos(a) * v, vy: Math.sin(a) * v * 0.8 - 0.4, drag: 0.92,
        size: rand(0.8, 1.7), life: 0, max: rand(34, 56), phase: rand(0, 6.28), color: pick(fire ? palette.fire : palette.crystal) });
    }
    for (let i = 0; i < 8; i++) {
      const a = rand(0, Math.PI * 2), v = rand(2.5, 5);
      motes.push({ kind: 'streak', x, y, vx: Math.cos(a) * v * 1.3, vy: Math.sin(a) * v * 0.7, life: 0, max: rand(16, 26), color: pick(palette.fire) });
    }
  }

  // Diamond Dust (Shiva): frost creeps both ways round the border from where it was clicked, holds a beat, then
  // shatters into ice glitter. ~0.8s
  function diamondDust(el, o = {}) {
    const r = box(el), R = radiusOf(el, r), per = rrLen(r, R);
    const u0 = nearestU(r, R, o.at || [r.left, r.top + r.height / 2]);
    const CREEP = 22, n = Math.max(12, Math.round(per / 7)), crystals = [];
    for (let i = 0; i < n; i++) {
      const u = (i + rand(-0.3, 0.3)) / n;
      crystals.push({ u, delay: cdist(u, u0) * 2 * CREEP, ang: normalAt(r, R, u) + rand(-0.75, 0.75),
        len: rand(2.5, 6.5) * (Math.random() < 0.15 ? 1.5 : 1), two: Math.random() < 0.35 });
    }
    const m = { kind: 'frost', el, R, u0, per, crystals, creep: CREEP, life: 0, max: CREEP + 18 };
    m.onEnd = () => {                                // shatter: each crystal flies off as a twinkling glint
      const rr = m.el.getBoundingClientRect(), every = Math.ceil(crystals.length / 40);
      crystals.forEach((cr, i) => {
        if (i % every) return;
        const p = rrPt(rr, R, cr.u, 0.5), v = rand(0.4, 1.6);
        motes.push({ kind: 'glint', x: p[0] + Math.cos(cr.ang) * cr.len * 0.6, y: p[1] + Math.sin(cr.ang) * cr.len * 0.6,
          vx: Math.cos(cr.ang) * v + rand(-0.2, 0.2), vy: Math.sin(cr.ang) * v - rand(0, 0.4), size: rand(0.8, 1.8),
          rot: rand(-0.3, 0.3), phase: rand(0, 6.28), col: pick(ICE), life: -Math.floor(rand(0, 4)), max: rand(30, 52) });
      });
    };
    motes.push(m);
  }

  // Rime (Shiva): frost gathers on the corners and edges while hovered and melts on leave. Returns { release() }
  function rime(el) {
    const r = box(el), R = radiusOf(el, r), per = rrLen(r, R);
    const sw = Math.max(0, r.width - 2 * R), sh = Math.max(0, r.height - 2 * R), q = Math.PI / 2 * R;
    const corners = [sw + q / 2, 2 * q + sw + sh - q / 2, 2 * sw + sh + 2.5 * q, 2 * sw + 2 * sh + 3.5 * q].map(d => d / per);
    const spread = Math.min(46, per * 0.07) / per;
    const rim = [];
    for (let j = 0; j <= 140; j++) {
      const u = j / 140;
      rim.push({ u, w: Math.max(...corners.map(cu => Math.exp(-((cdist(u, cu) / spread) ** 2)))) });
    }
    const crystals = [];
    corners.forEach(cu => {
      for (let i = 0; i < 7; i++) {
        const off = (rand(-1, 1) + rand(-1, 1) + rand(-1, 1)) / 3 * spread * 1.6, u = cu + off, near = 1 - Math.min(1, Math.abs(off) / (spread * 2));
        crystals.push({ u, ang: normalAt(r, R, u) + rand(-0.8, 0.8), len: rand(3, 7) * (0.5 + 0.5 * near), delay: (1 - near) * 12 + rand(0, 4) });
      }
    });
    for (let i = 0; i < Math.round(per / 45); i++) {
      const u = rand(0, 1);
      crystals.push({ u, ang: normalAt(r, R, u) + rand(-0.8, 0.8), len: rand(2, 3.5), delay: rand(10, 20) });
    }
    const m = { kind: 'rime', el, R, rim, crystals, hold: 30, life: 0, max: 400, released: false };
    motes.push(m);
    return { release() { if (!m.released) { m.released = true; m.relAt = m.life; start(); } } };
  }

  // The Wall (FFXV): a band of faint hexagon panels round a form field. Focus: a soft wave lights them from the
  // pointer (or the left edge). Invalid: they flash ember-red twice
  function wall(el, o = {}) {
    const r = box(el), R = radiusOf(el, r), pad = 12, s = 5.5, W = r.width, H = r.height, hw = W / 2, hh = H / 2;
    const sdf = (x, y) => {                          // signed distance to the field's outline, + outside
      const qx = Math.abs(x - hw) - (hw - R), qy = Math.abs(y - hh) - (hh - R);
      return Math.hypot(Math.max(qx, 0), Math.max(qy, 0)) + Math.min(Math.max(qx, qy), 0) - R;
    };
    const ox = o.at ? o.at[0] - r.left : o.error ? hw : 0, oy = o.at ? o.at[1] - r.top : hh, speed = o.error ? 14 : 9;
    const dx = Math.sqrt(3) * s, dy = 1.5 * s, cells = [];
    let last = 0;
    for (let row = 0, y = -pad; y <= H + pad; row++, y += dy) {
      for (let x = -pad + (row % 2 ? dx / 2 : 0); x <= W + pad; x += dx) {
        const d = sdf(x, y);
        if (d < -1 || d > pad - 1) continue;
        const delay = Math.hypot(x - ox, y - oy) / speed;
        cells.push({ x, y, delay, fall: 1 - Math.max(0, d) / pad });
        last = Math.max(last, delay);
      }
    }
    const P = o.error ? 26 : 20;
    motes.push({ kind: 'wall', el, R, cells, s, P, error: !!o.error, life: 0, max: Math.ceil(last + P) });
  }
  function bindWall(el) {
    el = $(el);
    if (!el) return;
    let at = null, lastErr = 0;
    el.addEventListener('pointerdown', e => { at = [e.clientX, e.clientY]; });
    el.addEventListener('focus', () => { if (performance.now() - lastErr > 400) cast('wall', el, { at }); at = null; });
    el.addEventListener('invalid', () => { lastErr = performance.now(); cast('wall', el, { error: true }); });
  }

  // ── Spell tables ──────────────────────────────────────────────────────────────────────────
  // Hover loops: spawn a little, repeatedly, while the pointer is over the element
  const LOOP = {
    drift: { spawn: drift1, gap: () => 110 },
    halo: { spawn: halo1, gap: () => 150 },
    embers: { spawn: ember1, gap: () => 140 },
    odin: { first: el => odin(el, 0.55), spawn: el => odin(el, 0.35), gap: () => rand(1100, 1900) },
  };
  // One-shots
  const CAST = {
    drift: el => { for (let i = 0; i < 6; i++) drift1(el); },
    halo: el => { for (let i = 0; i < 12; i++) halo1(el); },
    embers: el => { for (let i = 0; i < 6; i++) ember1(el); },
    odin: el => odin(el, 0.55),
    crack, burst, converge, impact, ignite, bolt, titan, phoenix, rebirth, sendoff, wind, pillWind,
    warp, diamondDust, rime, wall,
  };
  const NAV_DELAY = { phoenix: 500, sendoff: 760, wind: 380, pillWind: 380 };

  const NOOP_HANDLE = { release() {} };
  function cast(name, target, o) {
    const fn = CAST[camel(name)];
    if (!fn || reduced() || !ensure()) return NOOP_HANDLE;
    const t = Array.isArray(target) ? target : $(target);
    if (!t) return NOOP_HANDLE;
    const res = fn(t, o || {});
    start();
    return res || NOOP_HANDLE;
  }
  const spotOf = el => el.querySelector('[data-spell-target]') || el;

  // ── Binding ───────────────────────────────────────────────────────────────────────────────
  function hover(el, name, o = {}) {
    el = $(el);
    const key = camel(name);
    if (!el) return;
    const spot = spotOf(el);
    if (LOOP[key]) {
      const st = { el: spot, name: key, last: 0, gap: 0 };
      el.addEventListener('pointerenter', () => {
        if (reduced() || !ensure()) return;
        (LOOP[key].first || LOOP[key].spawn)(spot);
        st.last = performance.now(); st.gap = LOOP[key].gap();
        loops.add(st); start();
      });
      el.addEventListener('pointerleave', () => loops.delete(st));
    } else if (key === 'phoenix') {
      el.addEventListener('pointerenter', () => ringOn(spot));
      el.addEventListener('pointerleave', () => ringOff(spot));
    } else if (key === 'crack' || key === 'rime') {
      let h = null;
      el.addEventListener('pointerenter', () => { if (h) h.release(); h = cast(key, spot); });
      el.addEventListener('pointerleave', () => { if (h) { h.release(); h = null; } });
    } else if (CAST[key]) {
      let last = 0;
      el.addEventListener('pointerenter', () => {
        const now = performance.now();
        if (now - last < 250) return;                // no stutter when the pointer skims the edge
        last = now;
        cast(key, spot, o);
      });
    }
  }

  function click(el, name, o = {}) {
    el = $(el);
    const key = camel(name);
    if (!el) return;
    if (key === 'limit') return bindLimit(el, o);    // press and hold, not a click
    if (key === 'wall') return bindWall(el);         // form fields: focus + invalid
    if (!CAST[key]) return;
    const spot = spotOf(el);
    el.addEventListener('click', e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;   // new tab/window: no effect, no delay
      const link = el.closest('a[href]');
      if (key === 'warp') {                          // in-page link: the spell does the scrolling
        const href = link ? link.getAttribute('href') || '' : '';
        const to = o.to || (href.length > 1 && href[0] === '#' ? document.getElementById(decodeURIComponent(href.slice(1))) : null);
        if (!to || reduced()) return;                // native jump
        e.preventDefault();
        cast('warp', spot, { to, keyboard: !e.detail, hash: href[0] === '#' ? href : null });
        return;
      }
      const opts = Object.assign({}, o);
      if (e.detail) opts.at = [e.clientX, e.clientY];
      if (key === 'pillWind' && opts.full == null) opts.full = true;
      if (key === 'phoenix' && !opts.arrow) opts.arrow = el.querySelector('[data-spell-arrow]');
      const h = cast(key, spot, opts);
      if (key === 'crack' || key === 'rime') setTimeout(() => h.release(), 700);
      const delay = o.delay != null ? o.delay : NAV_DELAY[key] || 0;
      if (!link || !delay || reduced()) return;
      const href = link.getAttribute('href') || '';
      if (href.startsWith('#') || /^(mailto|tel|javascript):/i.test(href) || link.hasAttribute('download')) return;
      e.preventDefault();
      setTimeout(() => {
        if (link.target === '_blank') {
          const w = window.open(link.href, '_blank');
          if (w) w.opener = null; else location.href = link.href;   // popup blocked: same tab
        } else location.href = link.href;
      }, delay);
    });
  }

  function optsFrom(el) {
    const d = el.dataset, o = {};
    if (d.spellDelay != null && d.spellDelay !== '') o.delay = +d.spellDelay;
    if (d.spellFrom) o.from = $(d.spellFrom);
    if (d.spellTo) o.to = $(d.spellTo);
    if (d.spellScale) o.scale = +d.spellScale;
    if (d.spellHold) o.hold = +d.spellHold;
    if (o.from === null) delete o.from;
    if (o.to === null) delete o.to;
    return o;
  }

  // ══════════════════════════════════════════════════════════════════════════════════════════
  // Ember field: its own canvas inside a container
  // ══════════════════════════════════════════════════════════════════════════════════════════
  function field(container, o = {}) {
    container = $(container);
    if (!container) return null;
    if (container.__spellField) return container.__spellField;
    const noop = { explode() {}, vortex() {}, firework() {}, destroy() {} };
    if (reduced()) return (container.__spellField = noop);

    if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
    container.style.isolation = 'isolate';           // the canvas sits on the panel's background, under its content
    const fcv = document.createElement('canvas');
    fcv.className = 'spellcasts-field';
    fcv.setAttribute('aria-hidden', 'true');
    fcv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:-1';
    container.prepend(fcv);
    const fc = fcv.getContext('2d');
    const ac = new AbortController(), sig = { signal: ac.signal };

    const target = o.target ? $(o.target) : null;
    const src = { fire: o.sources ? $(o.sources.fire) : null, crystal: o.sources ? $(o.sources.crystal) : null };
    const bursts = (o.bursts || []).map(([el, type]) => [$(el), type === 'crystal' ? 'crystal' : 'fire']).filter(b => b[0]);
    const parts = [];
    let w = 0, h = 0, visible = false, hover = false, swell = 0, mouse = null, hoverBtn = null, frame = 0, charge = 0, frunning = false, alive = true;
    if (target) target.style.setProperty('--charge', 0);

    const P = () => { const r = container.getBoundingClientRect(); return { left: r.left + container.clientLeft, top: r.top + container.clientTop }; };
    function fsize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = container.clientWidth; h = container.clientHeight;
      fcv.width = w * dpr; fcv.height = h * dpr;
      fc.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function orb(el) {
      if (!el) return null;
      const r = el.getBoundingClientRect(), p = P();
      if (!r.width) return null;
      return { x: r.left - p.left + r.width / 2, y: r.top - p.top + r.height / 2, r: r.width / 2 };
    }
    function spawn(type, x, y, isBurst) {
      const fire = type === 'fire', pal = fire ? palette.fire : palette.crystal;
      const a = isBurst ? rand(0, Math.PI * 2) : rand(-Math.PI * 0.75, -Math.PI * 0.25);
      const v = isBurst ? rand(0.8, 2.4) : rand(0.25, 0.9);
      const q = {
        type, x, y,
        vx: Math.cos(a) * v * (isBurst ? 1 : 0.5), vy: Math.sin(a) * v - (isBurst ? 0.3 : 0),
        size: (fire ? rand(0.8, 2.0) : rand(0.9, 2.4)) * (isBurst ? 1.4 : 1),
        life: 0, max: rand(140, 300), phase: rand(0, Math.PI * 2), color: pick(pal),
        peak: isBurst ? rand(0.7, 1) : rand(0.45, 0.85),
        freed: !!isBurst,                            // bursts fly out and rise; the cursor swirl doesn't grab them
      };
      parts.push(q);
      return q;
    }
    function emitAmbient(rate) {
      const n = Math.floor(rate) + (Math.random() < rate % 1 ? 1 : 0);
      const f = orb(src.fire), ic = orb(src.crystal);
      for (let i = 0; i < n; i++) {
        const r = Math.random();
        if (r < 0.3 && f) spawn('fire', f.x + rand(-f.r, f.r) * 0.6, f.y - f.r * 0.4);
        else if (r < 0.55 && ic) spawn('crystal', ic.x + rand(-ic.r, ic.r) * 0.6, ic.y - ic.r * 0.4);
        else { const fire = Math.random() < 0.5; spawn(fire ? 'fire' : 'crystal', fire ? rand(0, w * 0.6) : rand(w * 0.4, w), rand(h * 0.45, h)); }
      }
    }
    function burstFrom(btn, type) {
      const r = btn.getBoundingClientRect(), p = P();
      for (let i = 0; i < 48; i++) {
        spawn(Math.random() < 0.8 ? type : (type === 'fire' ? 'crystal' : 'fire'),
          r.left - p.left + Math.random() * r.width, r.top - p.top + (Math.random() < 0.5 ? 0 : r.height), true);
      }
    }

    function ftick() {
      if (!alive) { frunning = false; return; }
      if (!visible && !parts.length) { frunning = false; return; }
      fc.clearRect(0, 0, w, h);
      swell *= 0.985;
      let tgt = null;                                // after swirling, embers fly into the target
      if (target && !target.closest('[inert]')) {
        const r = target.getBoundingClientRect(), p = P();
        if (r.width) tgt = { x: r.left - p.left + r.width / 2, y: r.top - p.top + r.height / 2, hw: r.width / 2, hh: r.height / 2 };
      }
      if (charge > 0.004) { charge *= 0.972; target.style.setProperty('--charge', charge.toFixed(3)); }
      else if (charge) { charge = 0; target.style.setProperty('--charge', 0); }
      if (visible) emitAmbient(0.35 + swell * 3 + (hover ? 1.6 : 0));
      frame++;
      if (hoverBtn && frame % 5 === 0) {             // a gentle trickle from a hovered burst element
        const r = hoverBtn[0].getBoundingClientRect(), p = P(), type = hoverBtn[1];
        spawn(Math.random() < 0.85 ? type : (type === 'fire' ? 'crystal' : 'fire'),
          r.left - p.left + Math.random() * r.width, r.top - p.top + (Math.random() < 0.5 ? 0 : r.height), true);
      }

      const now = performance.now() * 0.001;
      for (let i = parts.length - 1; i >= 0; i--) {
        const q = parts[i];
        if (!((q.orbit > 0 && hover) || q.toBtn)) q.life++;   // fade pauses while swirling and while flying to the target
        const t = q.life / q.max;
        if (t >= 1 || q.y < -12) { parts.splice(i, 1); continue; }

        // hovering: embers race toward the cursor, swirl around it for a moment, then let go
        if (hover && mouse && !q.freed) {
          const dx = mouse.x - q.x, dy = mouse.y - q.y;
          const d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d;
          if (q.orbit == null && d < 46) { q.orbit = rand(20, 34); q.dir = Math.random() < 0.5 ? 1 : -1; q.r0 = rand(16, 32); }
          if (q.orbit != null) {
            const radial = (d - q.r0) * 0.02;
            q.vx += ux * radial - uy * 0.3 * q.dir;
            q.vy += uy * radial + ux * 0.3 * q.dir;
            q.vx *= 0.92; q.vy *= 0.92;
            if (--q.orbit <= 0) { q.freed = true; q.toBtn = !!tgt; q.travel = 0; q.tx = tgt ? rand(-0.75, 0.75) * tgt.hw : 0; if (!tgt) q.vy -= 0.7; }
          } else {
            q.vx += ux * 0.09; q.vy += uy * 0.09;
            const sp = Math.hypot(q.vx, q.vy);
            if (sp > 4.4) { q.vx *= 4.4 / sp; q.vy *= 4.4 / sp; }
          }
        }
        // flying to the target: steer at a spot along it, land, fade into it
        if (q.toBtn && tgt && q.land == null) {
          const dx = tgt.x + q.tx - q.x, dy = tgt.y - q.y, d = Math.hypot(dx, dy) || 1;
          q.vx += dx / d * 0.19; q.vy += dy / d * 0.19;
          const sp = Math.hypot(q.vx, q.vy);
          if (sp > 5.8) { q.vx *= 5.8 / sp; q.vy *= 5.8 / sp; }
          if (Math.abs(tgt.x - q.x) < tgt.hw * 0.92 && Math.abs(dy) < tgt.hh + 4) { q.land = 14; charge = Math.min(1, charge + 0.1); }
          else if (++q.travel > 240) q.toBtn = false;   // safety: give up and float away
        } else if (q.toBtn && !tgt) q.toBtn = false;
        if (q.land != null && --q.land <= 0) { parts.splice(i, 1); continue; }
        // vortex: swirl around the centre, then let go and rise
        if (q.vortex) {
          const v = q.vortex, dx = q.x - v.cx, dy = q.y - v.cy, d = Math.hypot(dx, dy) || 1;
          if (v.t-- > 0) {
            q.vx += (-dy / d) * 0.22 * v.dir - (dx / d) * (d - v.r) * 0.0016;
            q.vy += (dx / d) * 0.22 * v.dir * 0.55 - (dy / d) * (d - v.r) * 0.0016;
            const sp = Math.hypot(q.vx, q.vy); if (sp > 4) { q.vx *= 4 / sp; q.vy *= 4 / sp; }
          } else { q.vortex = null; q.vy -= 0.4; }
        }
        const pulled = (hover && mouse && !q.freed) || q.toBtn;
        q.vx *= 0.985; q.vy = q.vy * 0.985 - (pulled ? 0.002 : 0.006);   // embers keep rising
        const fire = q.type === 'fire';
        q.x += q.vx + Math.sin(now * (fire ? 1.4 : 0.6) + q.phase) * (fire ? 0.18 : 0.08);
        q.y += q.vy;

        const fade = t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85;
        const flick = fire ? 0.75 + 0.25 * Math.sin(now * 9 + q.phase) : 1;
        const op = Math.max(0, q.peak * fade * flick * (q.land != null ? q.land / 14 : 1));
        const gr = q.size * (fire ? 4 : 3);
        const g = fc.createRadialGradient(q.x, q.y, 0, q.x, q.y, gr);
        g.addColorStop(0, q.color + op + ')');
        g.addColorStop(0.5, q.color + op * 0.3 + ')');
        g.addColorStop(1, q.color + '0)');
        fc.beginPath(); fc.arc(q.x, q.y, gr, 0, Math.PI * 2); fc.fillStyle = g; fc.fill();
        fc.beginPath(); fc.arc(q.x, q.y, q.size * 0.5, 0, Math.PI * 2);
        fc.fillStyle = q.color + Math.min(op * 2, 0.95) + ')'; fc.fill();
      }
      requestAnimationFrame(ftick);
    }
    function fstart() { if (!frunning && alive && !reduced()) { frunning = true; requestAnimationFrame(ftick); } }

    const api = {
      // a big two-colour explosion out of an element
      explode(el) {
        el = $(el); if (!el) return;
        const r = el.getBoundingClientRect(), p = P();
        for (let i = 0; i < 64; i++) {
          const q = spawn(i % 2 ? 'fire' : 'crystal', r.left - p.left + Math.random() * r.width, r.top - p.top + Math.random() * r.height, true);
          q.vx *= 1.7; q.vy *= 1.7; q.max = rand(70, 120);
        }
        swell = Math.max(swell, 0.8); fstart();
      },
      // embers swirl around the panel's centre, then rise (a "reveal")
      vortex() {
        const cx = w / 2, cy = h * 0.48, dir = Math.random() < 0.5 ? 1 : -1;
        for (let i = 0; i < 56; i++) {
          const a = rand(0, Math.PI * 2), rr = rand(90, 230);
          const q = spawn(Math.cos(a) < 0 ? 'fire' : 'crystal', cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.55, false);
          q.freed = true; q.vx = 0; q.vy = 0; q.max = rand(90, 130); q.peak = rand(0.55, 0.9);
          q.vortex = { cx, cy, r: rand(70, 160), t: Math.floor(rand(40, 55)), dir };
        }
        swell = Math.max(swell, 0.6); fstart();
      },
      // a little firework: a fast ring that slows and drifts up, then a few crackles where it opened
      firework(at, type = 'fire') {
        let o2;
        if (Array.isArray(at)) { const p = P(); o2 = { x: at[0] - p.left, y: at[1] - p.top }; }
        else o2 = orb($(at));
        if (!o2) return;
        const other = type === 'fire' ? 'crystal' : 'fire';
        const ring = (x, y, n, speed, life) => {
          const made = [];
          for (let i = 0; i < n; i++) {
            const q = spawn(Math.random() < 0.85 ? type : other, x, y, true), a = (i / n) * Math.PI * 2 + rand(-0.12, 0.12), v = speed * rand(0.75, 1.15);
            q.vx = Math.cos(a) * v; q.vy = Math.sin(a) * v - 0.6; q.max = rand(life[0], life[1]); q.peak = rand(0.75, 1);
            made.push(q);
          }
          return made;
        };
        ring(o2.x, o2.y, 42, 3.4, [60, 110]);
        const crackled = [];
        for (let k = 0; k < 3; k++) setTimeout(() => {
          const a = rand(-Math.PI * 0.95, -Math.PI * 0.05), d = rand(50, 110);
          crackled.push(...ring(o2.x + Math.cos(a) * d, o2.y + Math.sin(a) * d, 12, 1.5, [35, 65])); fstart();
        }, 260 + k * rand(90, 160));
        for (let k = 0; k < 4; k++) setTimeout(() => {
          const live = crackled.filter(q => parts.includes(q) && q.life < q.max * 0.8);
          if (!live.length) return;
          const q = pick(live);
          ring(q.x, q.y, 8, 1.05, [26, 48]); fstart();
        }, 720 + k * rand(110, 190));
        swell = Math.max(swell, 0.7); fstart();
      },
      destroy() {
        alive = false; ac.abort(); io && io.disconnect(); ro && ro.disconnect();
        fcv.remove(); if (target) target.style.removeProperty('--charge');
        delete container.__spellField;
      },
    };

    fsize();
    const ro = window.ResizeObserver ? new ResizeObserver(fsize) : null;
    if (ro) ro.observe(container); else window.addEventListener('resize', fsize, sig);
    const io = window.IntersectionObserver ? new IntersectionObserver(([e]) => {
      const was = visible;
      visible = e.isIntersecting;
      if (visible && !was) { swell = 1; fstart(); }
    }, { threshold: 0.35 }) : null;
    if (io) io.observe(container); else { visible = true; swell = 1; fstart(); }

    container.addEventListener('pointerenter', () => { hover = true; fstart(); }, sig);
    container.addEventListener('pointerleave', () => { hover = false; mouse = null; }, sig);
    container.addEventListener('pointermove', e => { const p = P(); mouse = { x: e.clientX - p.left, y: e.clientY - p.top }; }, sig);

    bursts.forEach(([btn, type]) => {
      btn.addEventListener('pointerenter', () => { hoverBtn = [btn, type]; burstFrom(btn, type); swell = Math.max(swell, 0.5); fstart(); }, sig);
      btn.addEventListener('pointerleave', () => { if (hoverBtn && hoverBtn[0] === btn) hoverBtn = null; }, sig);
      btn.addEventListener('focus', () => { burstFrom(btn, type); fstart(); }, sig);
    });

    // click a source (orb) for a firework, with a generous hit area
    if (o.fireworks !== false && (src.fire || src.crystal)) {
      container.addEventListener('click', e => {
        if (e.target.closest('a, button, input, select, textarea, label')) return;
        const p = P(), x = e.clientX - p.left, y = e.clientY - p.top;
        for (const type of ['fire', 'crystal']) {
          const ob = orb(src[type]);
          if (ob && Math.hypot(x - ob.x, y - ob.y) < Math.max(22, ob.r * 1.6)) { api.firework(src[type], type); return; }
        }
      }, sig);
    }

    return (container.__spellField = api);
  }

  // ══════════════════════════════════════════════════════════════════════════════════════════
  // Ambient particles: slow drifting background motes ("dual" fire + crystal, or white "dust")
  // ══════════════════════════════════════════════════════════════════════════════════════════
  function ambient(container, o = {}) {
    container = $(container) || document.body;
    if (container.__spellAmbient) return container.__spellAmbient;
    const dust = o.palette === 'dust';
    const count = o.count || (dust ? 60 : 85);
    const page = container === document.body || container === document.documentElement;
    const acv = document.createElement('canvas');
    acv.className = 'spellcasts-ambient';
    acv.setAttribute('aria-hidden', 'true');
    if (page) acv.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:-1';
    else {
      if (getComputedStyle(container).position === 'static') container.style.position = 'relative';
      container.style.isolation = 'isolate';
      acv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:-1';
    }
    (page ? document.body : container).prepend(acv);
    const ctx = acv.getContext('2d');
    let W = 0, H = 0, raf = 0, on = true, alive = true;
    const ps = [];

    function asize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = page ? innerWidth : container.clientWidth; H = page ? innerHeight : container.clientHeight;
      acv.width = W * dpr; acv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ps.forEach(p => { if (p.x > W) p.x = rand(0, W); if (p.y > H) p.y = rand(0, H); });
    }
    function make(type) {
      if (dust) return { type: 'dust', x: rand(0, W), y: rand(0, H), size: rand(0.5, 1.7), speedY: -rand(0.04, 0.2), speedX: rand(-0.03, 0.03),
        opacity: rand(0.04, 0.22), twinkle: rand(0.003, 0.011), phase: rand(0, Math.PI * 2), flicker: 0, color: pick(palette.dust) };
      type = type || (Math.random() < 0.38 ? 'fire' : 'crystal');
      const fire = type === 'fire';
      return {                                       // fire leans left, crystal leans right
        type, x: fire ? rand(0, W * 0.6) : rand(W * 0.3, W), y: rand(0, H),
        size: fire ? rand(0.6, 1.6) : rand(0.8, 2.4), speedY: fire ? rand(-0.32, -0.1) : rand(-0.2, -0.06), speedX: fire ? rand(-0.1, 0.1) : rand(-0.06, 0.06),
        opacity: fire ? rand(0.12, 0.4) : rand(0.08, 0.42), twinkle: rand(0.004, 0.014), phase: rand(0, Math.PI * 2),
        flicker: fire ? rand(0.02, 0.06) : 0, color: pick(fire ? palette.fire : palette.crystal),
      };
    }
    function draw() {
      ctx.clearRect(0, 0, W, H);
      const now = performance.now() * 0.001;
      for (const p of ps) {
        const flick = p.flicker ? Math.sin(now * p.flicker * 100 + p.phase) * 0.3 : 0;
        const op = Math.max(0, p.opacity * (0.5 + 0.5 * Math.sin(now * p.twinkle * 60 + p.phase)) + flick);
        const gr = p.type === 'fire' ? p.size * 4 : p.size * 3;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, gr);
        g.addColorStop(0, p.color + op + ')');
        g.addColorStop(0.5, p.color + op * 0.3 + ')');
        g.addColorStop(1, p.color + '0)');
        ctx.beginPath(); ctx.arc(p.x, p.y, gr, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (dust ? 0.4 : 0.5), 0, Math.PI * 2);
        ctx.fillStyle = p.color + Math.min(op * 2, dust ? 0.9 : 0.95) + ')'; ctx.fill();
        if (reduced()) continue;                     // reduced motion: one still frame
        p.x += p.speedX + Math.sin(now * 0.3 + p.phase) * (dust ? 0.04 : 0.05);
        p.y += p.speedY;
        if (p.type === 'fire') p.x += Math.sin(now * 1.2 + p.phase) * 0.08;
        if (p.y < -10) { Object.assign(p, make(p.type === 'dust' ? null : p.type)); p.y = H + 10; }
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;
      }
      raf = alive && on && !reduced() ? requestAnimationFrame(draw) : 0;
    }
    const resume = () => { if (!raf && alive && on) raf = requestAnimationFrame(draw); };

    asize();
    for (let i = 0; i < count; i++) ps.push(make());
    const ro = !page && window.ResizeObserver ? new ResizeObserver(asize) : null;
    if (ro) ro.observe(container); else window.addEventListener('resize', asize);
    const io = !page && window.IntersectionObserver ? new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) resume(); }) : null;
    if (io) io.observe(container);
    draw();

    return (container.__spellAmbient = {
      destroy() {
        alive = false; cancelAnimationFrame(raf); ro && ro.disconnect(); io && io.disconnect();
        if (!ro) window.removeEventListener('resize', asize);
        acv.remove(); delete container.__spellAmbient;
      },
    });
  }

  // ══════════════════════════════════════════════════════════════════════════════════════════
  // Auto-wiring from data attributes
  // ══════════════════════════════════════════════════════════════════════════════════════════
  const wired = { click: new WeakSet(), hover: new WeakSet() };
  function scan(root = document) {
    root.querySelectorAll('[data-spell]').forEach(el => {
      if (wired.click.has(el)) return;
      wired.click.add(el);
      click(el, el.dataset.spell, optsFrom(el));
    });
    root.querySelectorAll('[data-spell-hover]').forEach(el => {
      if (wired.hover.has(el)) return;
      wired.hover.add(el);
      hover(el, el.dataset.spellHover, optsFrom(el));
    });
    root.querySelectorAll('[data-spell-field]').forEach(el => {
      const q = s => el.querySelector(s);
      field(el, {
        target: q('[data-spell-field-target]'),
        sources: { fire: q('[data-spell-field-source="fire"]'), crystal: q('[data-spell-field-source="crystal"]') },
        bursts: [...el.querySelectorAll('[data-spell-field-burst]')].map(b => [b, b.dataset.spellFieldBurst || 'fire']),
      });
    });
    root.querySelectorAll('[data-spell-ambient]').forEach(el => {
      ambient(el, { palette: el.dataset.spellAmbient || 'dual', count: +el.dataset.spellCount || undefined });
    });
  }

  // ── Public API ────────────────────────────────────────────────────────────────────────────
  const API = {
    version: '1.1',
    palette,
    get enabled() { return !reduced(); },
    scan, hover, click, field, ambient,
    cast,
    setZIndex(n) { z = n; if (cv) cv.style.zIndex = n; },
    crack: el => cast('crack', el),
    rime: el => cast('rime', el),
    limit: (el, o) => bindLimit(el, o || {}),
  };
  Object.keys(CAST).forEach(name => { if (!API[name]) API[name] = (el, o) => { cast(name, el, o); }; });

  global.Spellcasts = API;
  if (typeof module === 'object' && module.exports) module.exports = API;

  const script = document.currentScript;
  if (!(script && script.hasAttribute('data-manual'))) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => scan());
    else scan();
  }
})(typeof window !== 'undefined' ? window : this);
