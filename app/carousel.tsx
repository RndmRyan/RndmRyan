"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";

export type Project = { name: string; site: string; href: string; what: string; stack: string; internal?: boolean };

/** Projects on a turning globe: the front card is the largest, the others curve away round the sides.
 *  Endless both ways, by buttons, arrow keys, swipe or a click on a side card. The slides' transform is
 *  derived in CSS from one number per slide, --o, their signed distance from the front. */

const wrap = (v: number, n: number) => {
  const o = ((v % n) + n) % n;
  return o >= n / 2 ? o - n : o;
};
const slideStyle = (o: number) => {
  const a = Math.abs(o);
  return {
    "--o": o.toFixed(4),
    "--shade": Math.min(a * 0.32, 0.75).toFixed(3),
    opacity: Math.max(0, Math.min(1, (2.55 - a) / 0.55)).toFixed(3),
    zIndex: 100 - Math.round(a * 10),
  } as CSSProperties;
};

export function ProjectCarousel({ projects }: { projects: Project[] }) {
  const n = projects.length;
  const [active, setActive] = useState(0);
  const pos = useRef(0); // where the globe is now, unbounded
  const target = useRef(0); // where it is heading, an integer
  const raf = useRef(0);
  const slides = useRef<(HTMLDivElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: number; x: number; from: number; moved: boolean } | null>(null);

  const paint = useCallback(() => {
    slides.current.forEach((el, i) => {
      if (!el) return;
      const st = slideStyle(wrap(i - pos.current, n)) as Record<string, string | number>;
      for (const k of ["--o", "--shade"]) el.style.setProperty(k, String(st[k]));
      el.style.opacity = String(st.opacity);
      el.style.zIndex = String(st.zIndex);
    });
  }, [n]);

  const animate = useCallback(() => {
    cancelAnimationFrame(raf.current);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let prev = performance.now();
    const step = (now: number) => {
      const dt = Math.min(64, now - prev) / 1000;
      prev = now;
      const d = target.current - pos.current;
      if (reduce || Math.abs(d) < 0.001) {
        pos.current = target.current;
        paint();
        return;
      }
      pos.current += d * (1 - Math.exp(-dt * 9));
      paint();
      raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, [paint]);

  const go = useCallback((to: number) => {
    target.current = to;
    setActive(((to % n) + n) % n);
    animate();
  }, [animate, n]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(target.current + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); go(target.current - 1); }
  };

  const unit = () => (stage.current?.querySelector<HTMLElement>(".slide")?.offsetWidth ?? 320) * 0.8;
  const onDown = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    cancelAnimationFrame(raf.current);
    drag.current = { id: e.pointerId, x: e.clientX, from: pos.current, moved: false };
  };
  const onMove = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      stage.current?.setPointerCapture(e.pointerId);
    }
    if (d.moved) { pos.current = d.from - dx / unit(); paint(); }
  };
  const onUp = (e: PointerEvent) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    drag.current = null;
    if (!d.moved) { if (pos.current !== target.current) animate(); return; }
    const dx = e.clientX - d.x;
    const base = Math.round(d.from);
    let to = Math.round(pos.current);
    if (dx < -40) to = Math.max(to, base + 1);
    else if (dx > 40) to = Math.min(to, base - 1);
    go(to);
    // the click that ends a drag must not open the card under it
    const stop = (ev: Event) => { ev.preventDefault(); ev.stopPropagation(); };
    stage.current?.addEventListener("click", stop, { capture: true, once: true });
    setTimeout(() => stage.current?.removeEventListener("click", stop, { capture: true }), 0);
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label="Projects" onKeyDown={onKey}>
      <div
        ref={stage}
        className="carousel-stage"
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
      >
        <div className="carousel-track">
          {projects.map((p, i) => {
            // render the resting layout only; after mount paint() owns these styles, so React never fights it
            const o = wrap(i, n);
            const front = i === active;
            const body = (
              <>
                <span className="site">{p.site}</span>
                <h3>{p.internal ? <>{p.name}, a case study</> : p.name}</h3>
                <p>{p.what}</p>
                <span className="stack">{p.stack}</span>
                <span className="slide-cta">{p.internal ? "Read the case study" : `Visit ${p.site}`}<span aria-hidden="true"> →</span></span>
              </>
            );
            return (
              <div
                key={p.name}
                ref={(el) => { slides.current[i] = el; }}
                className="slide"
                style={slideStyle(o)}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${n}: ${p.name}`}
                aria-hidden={!front}
                onClick={front ? undefined : () => go(target.current + wrap(i - target.current, n))}
              >
                {p.internal ? (
                  <Link className="slide-card" href={p.href} inert={!front} draggable={false}>{body}</Link>
                ) : (
                  <a className="slide-card" href={p.href} target="_blank" rel="noopener noreferrer" inert={!front} draggable={false}>{body}</a>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="carousel-controls">
        <button type="button" className="carousel-btn" onClick={() => go(target.current - 1)} aria-label="Previous project">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5" /></svg>
        </button>
        <div className="carousel-dots">
          {projects.map((p, i) => (
            <button
              key={p.name}
              type="button"
              className="carousel-dot"
              aria-label={`Show ${p.name}`}
              aria-current={i === active ? "true" : undefined}
              onClick={() => go(target.current + wrap(i - target.current, n))}
            />
          ))}
        </div>
        <button type="button" className="carousel-btn" onClick={() => go(target.current + 1)} aria-label="Next project">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.5 4.5 13 10l-5.5 5.5" /></svg>
        </button>
      </div>
      <p className="visually-hidden" aria-live="polite">{`${projects[active].name}, ${active + 1} of ${n}`}</p>
    </div>
  );
}
