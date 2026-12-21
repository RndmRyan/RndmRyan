"use client";

import { useEffect, useRef } from "react";

/** "Thinking orb": the hero's background, run like a pipeline on a loop.
 *  Scattered points line up on a grid, gather into a turning sphere, then get wired to their neighbours.
 *  One canvas, about 30 frames a second, stopped when offscreen, hidden or under reduced motion. */

type P = { rx: number; ry: number; nx: number; ny: number; gx: number; gy: number; sx: number; sy: number; sz: number; w: number };

const LOOP = 15; // seconds
// phase boundaries, in seconds into the loop
const T = { grid0: 2.2, grid1: 4.4, orb0: 5.6, orb1: 8, wire0: 8.2, wire1: 10.6, out0: 12.8, out1: 15 };

const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const span = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const rnd = () => Math.random() * 2 - 1;

function makePoints(n: number): { pts: P[]; edges: [number, number, number][] } {
  const cols = Math.ceil(Math.sqrt(n * 1.25));
  const rows = Math.ceil(n / cols);
  const pts: P[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const c = i % cols, rw = Math.floor(i / cols);
    pts.push({
      rx: rnd() * 0.95, ry: rnd() * 0.95, nx: rnd() * 0.95, ny: rnd() * 0.95,
      gx: ((c + 0.5) / cols) * 1.5 - 0.75, gy: ((rw + 0.5) / rows) * 1.2 - 0.6,
      sx: Math.cos(th) * r, sy: y, sz: Math.sin(th) * r, w: Math.random() * Math.PI * 2,
    });
  }
  // each point wired to its three nearest neighbours on the sphere; the third value orders the reveal
  const seen = new Set<string>();
  const edges: [number, number, number][] = [];
  pts.forEach((p, i) => {
    pts
      .map((q, j) => ({ j, d: (p.sx - q.sx) ** 2 + (p.sy - q.sy) ** 2 + (p.sz - q.sz) ** 2 }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (seen.has(key)) return;
        seen.add(key);
        edges.push([i, j, (p.sy + 1) / 2]);
      });
  });
  return { pts, edges };
}

export function ThinkingOrb() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const small = window.matchMedia("(max-width: 40rem)").matches;
    const { pts, edges } = makePoints(small ? 46 : 70);
    const color = getComputedStyle(document.documentElement).getPropertyValue("--color-accent").trim() || "orange";

    let w = 0, h = 0, raf = 0, last = 0, start = performance.now(), loopIndex = 0;
    let onScreen = false;
    const xy = new Float32Array(pts.length * 3);

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const secs = (now - start) / 1000;
      const loop = Math.floor(secs / LOOP);
      if (loop !== loopIndex) {
        // new scatter: what was the next random set becomes the current one, so the wrap is seamless
        loopIndex = loop;
        for (const p of pts) { p.rx = p.nx; p.ry = p.ny; p.nx = rnd() * 0.95; p.ny = rnd() * 0.95; }
      }
      const t = secs - loop * LOOP;
      const toGrid = span(t, T.grid0, T.grid1);
      const toOrb = span(t, T.orb0, T.orb1);
      const wire = span(t, T.wire0, T.wire1) * (1 - span(t, T.out0, T.out0 + 0.8));
      const out = span(t, T.out0 + 0.4, T.out1);

      const cx = w / 2, cy = h / 2, s = Math.min(w, h) * 0.46;
      const spin = secs * 0.32, tilt = 0.38;
      const ct = Math.cos(tilt), st = Math.sin(tilt), cs = Math.cos(spin), ss = Math.sin(spin);

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;

      pts.forEach((p, i) => {
        const drift = 0.03 * (1 - toOrb);
        const rx = p.rx + Math.sin(secs * 0.5 + p.w) * drift;
        const ry = p.ry + Math.cos(secs * 0.43 + p.w) * drift;
        // sphere, turned and tilted
        const x1 = p.sx * cs + p.sz * ss, z1 = -p.sx * ss + p.sz * cs;
        const y2 = p.sy * ct - z1 * st, z2 = p.sy * st + z1 * ct;
        const k = 0.78 / (1.15 - z2 * 0.35);
        const ox = x1 * 0.78 * k, oy = y2 * 0.78 * k;
        // random -> grid -> orb -> next random
        let x = rx + (p.gx - rx) * toGrid, y = ry + (p.gy - ry) * toGrid;
        x += (ox - x) * toOrb; y += (oy - y) * toOrb;
        x += (p.nx - x) * out; y += (p.ny - y) * out;
        const depth = toOrb * (1 - out) * z2; // -1 back .. 1 front
        xy[i * 3] = cx + x * s; xy[i * 3 + 1] = cy + y * s; xy[i * 3 + 2] = depth;
        ctx.globalAlpha = 0.55 + depth * 0.3;
        ctx.beginPath();
        ctx.arc(xy[i * 3], xy[i * 3 + 1], 1.6 + depth * 0.7 + (1 - toGrid) * 0.4, 0, Math.PI * 2);
        ctx.fill();
      });

      if (wire > 0) {
        ctx.lineWidth = 0.8;
        for (const [a, b, order] of edges) {
          const on = Math.min(1, Math.max(0, wire * 1.6 - order * 0.6));
          if (on <= 0) continue;
          const d = (xy[a * 3 + 2] + xy[b * 3 + 2]) / 2;
          ctx.globalAlpha = on * (0.28 + d * 0.16);
          ctx.beginPath();
          ctx.moveTo(xy[a * 3], xy[a * 3 + 1]);
          ctx.lineTo(xy[b * 3], xy[b * 3 + 1]);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      if (now - last < 33) return; // about 30 fps is plenty for a background
      last = now;
      draw(now);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      if (motion.matches) { ctx.clearRect(0, 0, w, h); return; }
      if (onScreen && !document.hidden) raf = requestAnimationFrame(tick);
    };

    size();
    const ro = new ResizeObserver(() => { size(); if (!raf && !motion.matches) draw(performance.now()); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; run(); });
    io.observe(canvas);
    const onVis = () => run();
    document.addEventListener("visibilitychange", onVis);
    motion.addEventListener("change", run);
    start = performance.now();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      motion.removeEventListener("change", run);
    };
  }, []);

  return <canvas ref={ref} className="orb" aria-hidden="true" />;
}
