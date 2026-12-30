"use client";

import { useEffect, useRef } from "react";
import { logoLeftBar, logoRightBar } from "@/components/logo";

type Bar = { shape: 0 | 1; x: number; y: number; scale: number; speed: number; color: string; alpha: number };

/** The slant of the logo: how far a bar moves sideways for every pixel it falls. */
const SLANT = 0.62;
const COLORS = ["#5B00FF", "#7A33FF", "#4300C2", "#A78BFF"];

/**
 * The two bars of the logo falling along their own slant, drawn on a canvas behind a dark hero.
 * Right bars slide down to the left, left bars down to the right, as in the mark itself.
 * It pauses off-screen and in background tabs, and shows still bars under reduced motion.
 */
export function FallingBars() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const shapes = [new Path2D(logoLeftBar), new Path2D(logoRightBar)];
    let bars: Bar[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let last = 0;

    const makeBar = (depth: number): Bar => {
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      return {
        shape: Math.random() < 0.7 ? 1 : 0,
        x: Math.random(),
        y: Math.random(),
        scale: 0.07 + depth * 0.5,
        speed: 14 + depth * 46,
        color,
        // The light violet stays faint so white labels in front of it remain readable.
        alpha: (0.28 + depth * 0.5) * (color === "#A78BFF" ? 0.45 : 1),
      };
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const bar of bars) {
        const size = 200 * bar.scale;
        const travel = height + size * 2;
        bar.y += (bar.speed * dt) / travel;
        if (bar.y > 1) { bar.y -= 1; bar.x = Math.random(); }
        const fallen = bar.y * travel;
        const direction = bar.shape === 1 ? -1 : 1;
        // Spread the starting points so bars cover the full width despite sliding sideways.
        const span = width + travel * SLANT;
        const start = bar.shape === 1 ? bar.x * span : bar.x * span - travel * SLANT;
        ctx.save();
        ctx.translate(start + direction * fallen * SLANT - 163 * bar.scale, fallen - size);
        ctx.scale(bar.scale, bar.scale);
        ctx.globalAlpha = bar.alpha;
        ctx.fillStyle = bar.color;
        ctx.fill(shapes[bar.shape]);
        ctx.restore();
      }
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect || (Math.round(rect.width) === width && Math.round(rect.height) === height)) return;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.max(12, Math.min(34, (width * height) / 34000)));
      if (bars.length !== count) {
        // Mostly small bars far away, a few large ones close; small first so large ones pass in front.
        bars = Array.from({ length: count }, (_, index) => makeBar((index / (count - 1)) ** 2.6));
      }
      draw(0);
    };

    const tick = (now: number) => {
      draw(Math.min((now - last) / 1000, 0.05));
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      if (frame || reduced || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };

    resize();
    start();

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    observer.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);
    const resizeObserver = new ResizeObserver(resize);
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement);

    return () => {
      stop();
      observer.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} className="falling-bars" aria-hidden="true" />;
}
