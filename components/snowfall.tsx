"use client";

import { useEffect, useRef } from "react";

type Flake = { x: number; y: number; r: number; speed: number; drift: number; phase: number; alpha: number };

/**
 * Seasonal snowfall drawn on a canvas that fills its positioned parent.
 * Flakes vary in size, speed and sway so the fall never looks like a repeating pattern.
 * It pauses off-screen and in background tabs, and shows still snow under reduced motion.
 */
export function Snowfall({ density = 1 }: { density?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let flakes: Flake[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let last = performance.now();

    const makeFlake = (anywhere: boolean): Flake => {
      // Most flakes are small and far away; a few large ones drift close to the viewer.
      const depth = Math.random() ** 2.2;
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -10,
        r: 1 + depth * 3.6,
        speed: 18 + depth * 62,
        drift: 6 + Math.random() * 18,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.45 + depth * 0.5,
      };
    };

    const resize = () => {
      const rect = canvas.parentElement?.getBoundingClientRect();
      if (!rect) return;
      // Snow is soft, so it does not need the full screen resolution; this keeps the canvas light on phones.
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.round(Math.min(220, (width * height) / 7000) * density);
      flakes = Array.from({ length: count }, () => makeFlake(true));
      draw(0);
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, width, height);
      for (const f of flakes) {
        if (dt) {
          f.y += f.speed * dt;
          f.phase += dt * 0.9;
          if (f.y > height + 10) Object.assign(f, makeFlake(false));
        }
        const x = f.x + Math.sin(f.phase) * f.drift;
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = "#fffdf5";
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      draw(dt);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (reduced || frame || !visible || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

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
  }, [density]);

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />;
}
