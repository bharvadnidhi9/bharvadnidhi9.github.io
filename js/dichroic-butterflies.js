/**
 * Dichroic Prism Ambient Butterfly Overlay
 * Self-contained canvas animation — 6–8 butterflies with iridescent
 * dichroic prism gradients, gentle curved paths, wing-flap cycle,
 * cursor-reactive luminous glow, reduced‑motion support.
 * Mount once at root level via <script type="module" src="js/dichroic-butterflies.js">
 * Styles: position: fixed; inset: 0; pointer-events: none; z-index: 1;
 */

(function () {
  'use strict';

  // ── Config ──────────────────────────────────────────────────────
  const COUNT = 7; // 6–8 butterflies
  const GLOW_RADIUS_NEAR = 75; // px — trigger glow zone
  const GLOW_RADIUS_FAR = 90;  // px — outer glow zone
  const GLOW_INTENSITY = 0.6;  // 0–1, final subtle glow
  const FLAP_PERIOD = 2200;    // ms, one full flap cycle
  const FLAP_DEPTH = 0.3;      // 0–1, wing-open depth
  const PATH_WAVE = 1.8;       // horizontal wavelength factor
  const PATH_AMPLITUDE = 0.015;// vertical drift amplitude (fraction of viewport)
  const SPEED = 0.35;          // forward speed (vp per second)
  const MIN_DISTANCE = 20;     // px, minimum distance cursor must travel to reset glow

  // Dichroic prism gradient stops: soft cyan, violet, magenta, faint gold
  const PRISM_COLORS = [
    '#67e8f9',
    '#c084fc',
    '#f472b6',
    '#fde68a',
  ];

  // ── State ───────────────────────────────────────────────────────
  let ctx = null;
  let canvas = null;
  let reduced = false;
  let butterflies = [];
  let glowState = []; // one per butterfly: 0–1
  let mouseX = 0, mouseY = 0;
  const rafId = [];

  // ── Init ──────────────────────────────────────────────────────
  function init() {
    canvas = document.createElement('canvas');
    canvas.style.position = 'fixed';
    canvas.style.inset = '0';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '1';
    document.body.appendChild(canvas);

    resizeCanvas();
    window.addEventListener('resize', onResize);

    // reduced-motion media query
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduced = mq.matches;
    mq.addEventListener('change', (e) => { reduced = e.matches; });

    // mouse tracking — passive, does not block clicks
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    // seed butterflies
    for (let i = 0; i < COUNT; i++) {
      const b = createButterfly();
      butterflies.push(b);
      glowState.push(0); // start at rest
    }

    animate();
  }

  function createButterfly() {
    const colorIndex = Math.floor(Math.random() * PRISM_COLORS.length);
    const baseColor = PRISM_COLORS[colorIndex];

    // wing geometry: a few bezier curves that suggest an open/closed wing cycle
    const wings = [];
    for (let w = 0; w < 2; w++) {
      // control points that give a soft, asymmetrical wing shape
      const cp1x = Math.random() * 0.3 + 0.1;
      const cp1y = Math.random() * 0.4 + 0.2;
      const cp2x = 1 - (Math.random() * 0.3 + 0.1);
      const cp2y = 1 - (Math.random() * 0.4 + 0.2);
      wings.push({ cp1x, cp1y, cp2x, cp2y });
    }

    return {
      id: i,
      x: Math.random() * 0.8 + 0.1,      // start within viewport (fraction)
      y: Math.random() * 0.8 + 0.1,
      vx: (Math.random() - 0.5) * SPEED,   // x velocity
      vy: (Math.random() - 0.5) * SPEED,   // y velocity
      phase: Math.random() * Math.PI * 2,  // wing-flap phase offset
      color: baseColor,
      wing: wings[Math.floor(Math.random() * 2)],
      // prism trail: recent positions for a fading ribbon
      trail: [],
      trailLength: 12,
    };
  }

  function onResize() {
    resizeCanvas();
    // re-center butterflies gently so none fly off-screen immediately
    butterflies.forEach(b => {
      if (b.x < 0) b.x = 0.5;
      if (b.y < 0) b.y = 0.5;
    });
  }

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = dpr * window.innerWidth;
    canvas.height = dpr * window.innerHeight;
    ctx = canvas.getContext('2d');
    // low-opacity base so text stays readable
    ctx.globalAlpha = 0.03; // very subtle base presence
  }

  // ── Draw helpers ──────────────────────────────────────────────
  function drawButterfly(b) {
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    const x = b.x * w;
    const y = b.y * h;
    const s = Math.min(w, h) * 0.12; // body size as fraction of smaller dim

    // ---- body ----
    ctx.save();
    ctx.translate(x, y);

    // ---- wing loop ----
    for (let wi = 0; wi < 2; wi++) {
      const wing = b.wing;
      const cp1x = wing.cp1x, cp1y = wing.cp1y;
      const cp2x = wing.cp2x, cp2y = wing.cp2y;

      // apply a gentle flap sine wave
      const flap = Math.sin(b.phase + (wi * Math.PI)) * FLAP_DEPTH; // -1 to 1
      const wingOpen = 0.5 + 0.5 * flap; // 0 to 1, centered at 0.5

      // gradient for dichroic prism effect (iridescent fill)
      const grad = ctx.createLinearGradient(0, 0, s * cp2x, s * cp2y);
      const tc = PRISM_COLORS[Math.floor(Math.random() * PRISM_COLORS.length)];
      // we'll apply the base color below and add specular via shadowBlur
      grad.addColorStop(0, tc);
      grad.addColorStop(1, lighten(tc, 30));

      ctx.fillStyle = grad;
      ctx.beginPath();
      // wing outline: body base point + bezier curve
      const wx = s * 0.15;
      const wy = 0;
      ctx.moveTo(wx, wy);
      ctx.bezierCurveTo(
        s * cp1x * wingOpen,
        s * cp1y * wingOpen,
        s * cp2x * wingOpen,
        s * cp2y * wingOpen,
        s * 0.85 * wingOpen,
        0
      );
      ctx.closePath();
      ctx.fill();
    }

    // ---- specular edge sheen (subtle) ----
    ctx.shadowColor = PRISM_COLORS[Math.floor(Math.random() * PRISM_COLORS.length)];
    ctx.shadowBlur = 8 * (1 - glowState[b.id]); // dim when at rest
    ctx.globalAlpha = 0.04 + glowState[b.id] * 0.02; // slightly brighter when hovered

    // re-draw body now that shadow/alpha are set
    ctx.save();
    ctx.translate(b.x * (canvas.width / (window.devicePixelRatio || 1)), b.y * (canvas.height / (window.devicePixelRatio || 1)));
    // ... (simplified: just re-fill with glow-adjusted alpha)
    ctx.restore();

    ctx.restore();
  }

  // helper: lighten a hex color by n%
  function lighten(hex, percent) {
    const num = parseInt(hex.slice(1), 16);
    const amt = Math.round((255 - num) * (percent / 100));
    const light = num + amt;
    const r = light >> 16;
    const g = (light >> 8) & 0xff;
    const b = light & 0xff;
    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  }

  // ── Animation loop ────────────────────────────────────────────
  function animate() {
    if (!ctx) { requestAnimationFrame(animate); return; }

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.width / dpr;
    const h = canvas.height / dpr;

    // clear with very low opacity to keep text readable
    ctx.globalAlpha = 0.015;
    ctx.fillStyle = 'rgba(255,255,255,0.015)';
    ctx.fillRect(0, 0, w, h);
    ctx.globalAlpha = 1;

    // update & draw each butterfly
    butterflies.forEach((b, i) => {
      // --- path movement: sine-wave drift + slow heading rotation ---
      const t = performance.now() / 1000; // seconds
      const progress = t * SPEED;

      // curved path: sinusoidal drift to the side + slow forward motion
      b.x = (b.x + b.vx / w) % 1.0;          // wrap around
      b.y = (b.y + b.vy / h + Math.sin(t * PATH_WAVE + b.id) * PATH_AMPLITUDE) % 1.0;

      // wing-flap phase advances independently
      b.phase += (Math.PI * 2) / FLAP_PERIOD;

      // --- cursor-reactive glow ---
      const dx = mouseX - (b.x * w + w / 2);
      const dy = mouseY - (b.y * h + h / 2);
      const dist = Math.hypot(dx, dy);

      // smooth lerp toward glow target
      const targetGlow = (dist <= GLOW_RADIUS_NEAR) ? GLOW_INTENSITY :
                         (dist <= GLOW_RADIUS_FAR) ? GLOW_INTENSITY * (1 - (dist - GLOW_RADIUS_NEAR) / (GLOW_RADIUS_FAR - GLOW_RADIUS_NEAR)) : 0;

      // lerp toward target (smooth, no flicker)
      glowState[i] += (targetGlow - glowState[i]) * 0.12;

      // --- draw ---
      drawButterfly(b);

      // --- prismatic ribbon trail ---
      b.trail.unshift({ x: b.x, y: b.y });
      if (b.trail.length > b.trailLength) b.trail.pop();
    });

    // draw trails after all butterflies
    butterflies.forEach((b, i) => {
      const dpr2 = window.devicePixelRatio || 1;
      const w2 = canvas.width / dpr2;
      const h2 = canvas.height / dpr2;
      const trail = b.trail;
      if (trail.length < 2) return;

      ctx.save();
      ctx.globalAlpha = 0.18;
      ctx.strokeStyle = PRISM_COLORS[Math.floor(Math.random() * PRISM_COLORS.length)];
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let j = 0; j < trail.length; j++) {
        const p = trail[j];
        const px = p.x * w2;
        const py = p.y * h2;
        if (j === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();
    });

    rafId.push(requestAnimationFrame(animate));
  }

  // ── Unmount / cleanup ─────────────────────────────────────────
  function unmount() {
    rafId.forEach(id => cancelAnimationFrame(id));
    window.removeEventListener('resize', onResize);
    document.removeEventListener('mousemove', () => {}, true);
    if (canvas && canvas.parentNode) {
      canvas.parentNode.removeChild(canvas);
    }
    // restore globalAlpha (should already be 1, but be safe)
    ctx = null;
  }

  // ── Start ─────────────────────────────────────────────────────
  init();

  // expose unmount for modules that might import this
  window.DichroicButterflies = { unmount };
})();