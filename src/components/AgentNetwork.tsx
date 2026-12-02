"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "./LanguageProvider";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  label?: string;
  // Anchored agents float around a home position instead of drifting freely.
  homeX?: number;
  homeY?: number;
  phase: number;
  flash: number;
};

type Pulse = {
  from: number;
  to: number;
  t: number;
  speed: number;
  hops: number;
};

const AGENTS = {
  en: ["Planner", "Retriever", "Router", "Evaluator", "Guardrails", "Memory", "Tools"],
  ar: ["المخطِّط", "المسترجِع", "الموجِّه", "المقيِّم", "الضوابط", "الذاكرة", "الأدوات"],
};

// Home positions (fractions of the canvas) chosen to sit around the hero copy,
// not on top of it.
// Mirrored horizontally in RTL, where the photo moves to the other side.
const AGENT_HOMES = [
  [0.9, 0.22],
  [0.94, 0.52],
  [0.86, 0.82],
  [0.6, 0.16],
  [0.08, 0.86],
  [0.27, 0.92],
  [0.07, 0.2],
];

const CREAM = "232, 222, 201";
const LINK_DIST = 150;
const MOUSE_DIST = 190;

export function AgentNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { locale } = useLanguage();
  const localeRef = useRef(locale);

  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const font = getComputedStyle(document.body).fontFamily;

    let width = 0;
    let height = 0;
    let nodes: Node[] = [];
    let pulses: Pulse[] = [];
    let frame = 0;
    let running = false;
    let lastSpawn = 0;
    let builtRtl = false;
    const isRtl = () => document.documentElement.dir === "rtl";
    const mouse = { x: -9999, y: -9999, active: false };

    const showLabels = () => width >= 768;

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const agentCount = showLabels() ? AGENT_HOMES.length : 0;
      builtRtl = isRtl();
      const looseCount = Math.round(Math.min(70, (width * height) / 14000));

      nodes = [];
      for (let i = 0; i < agentCount; i++) {
        const [fx, fy] = AGENT_HOMES[i];
        const x = (builtRtl ? 1 - fx : fx) * width;
        const y = fy * height;
        nodes.push({ x, y, vx: 0, vy: 0, r: 5, homeX: x, homeY: y, label: String(i), phase: Math.random() * Math.PI * 2, flash: 0 });
      }
      for (let i = 0; i < looseCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.4 + 1,
          phase: Math.random() * Math.PI * 2,
          flash: 0,
        });
      }
      pulses = [];
    };

    const neighbours = (index: number) => {
      const a = nodes[index];
      const out: number[] = [];
      const reach = a.label ? LINK_DIST * 1.6 : LINK_DIST;
      for (let j = 0; j < nodes.length; j++) {
        if (j === index) continue;
        const b = nodes[j];
        if (Math.hypot(a.x - b.x, a.y - b.y) < reach) out.push(j);
      }
      return out;
    };

    const spawnFrom = (index: number, hops = 4) => {
      const options = neighbours(index);
      if (options.length === 0) return;
      const to = options[Math.floor(Math.random() * options.length)];
      pulses.push({ from: index, to, t: 0, speed: 0.012 + Math.random() * 0.012, hops });
    };

    const spawnFromAgent = () => {
      const agents = nodes.map((n, i) => (n.label ? i : -1)).filter((i) => i >= 0);
      const pool = agents.length ? agents : nodes.map((_, i) => i);
      spawnFrom(pool[Math.floor(Math.random() * pool.length)]);
    };

    const step = (time: number) => {
      // Move
      for (const n of nodes) {
        if (n.homeX !== undefined && n.homeY !== undefined) {
          n.x = n.homeX + Math.sin(time / 2200 + n.phase) * 10;
          n.y = n.homeY + Math.cos(time / 2600 + n.phase) * 8;
        } else {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
          if (mouse.active) {
            const dx = n.x - mouse.x;
            const dy = n.y - mouse.y;
            const d = Math.hypot(dx, dy);
            if (d < 110 && d > 0.1) {
              n.x += (dx / d) * 1.2;
              n.y += (dy / d) * 1.2;
            }
          }
        }
        n.flash = Math.max(0, n.flash - 0.02);
      }

      // Pulses
      if (time - lastSpawn > 450) {
        spawnFromAgent();
        lastSpawn = time;
      }
      const next: Pulse[] = [];
      for (const p of pulses) {
        p.t += p.speed;
        if (p.t >= 1) {
          const target = nodes[p.to];
          if (target) target.flash = target.label ? 1 : 0.6;
          if (p.hops > 0 && pulses.length < 60) {
            const options = neighbours(p.to).filter((j) => j !== p.from);
            if (options.length) {
              const to = options[Math.floor(Math.random() * options.length)];
              next.push({ from: p.to, to, t: 0, speed: p.speed, hops: p.hops - 1 });
            }
          }
        } else {
          next.push(p);
        }
      }
      pulses = next;
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Links
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const reach = a.label || b.label ? LINK_DIST * 1.6 : LINK_DIST;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < reach) {
            ctx.strokeStyle = `rgba(${CREAM}, ${(1 - d / reach) * 0.22})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Cursor links
      if (mouse.active) {
        for (const n of nodes) {
          const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (d < MOUSE_DIST) {
            ctx.strokeStyle = `rgba(${CREAM}, ${(1 - d / MOUSE_DIST) * 0.45})`;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // Pulses with a short trail
      for (const p of pulses) {
        const a = nodes[p.from];
        const b = nodes[p.to];
        if (!a || !b) continue;
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const tt = Math.max(0, p.t - 0.18);
        const gradient = ctx.createLinearGradient(a.x + (b.x - a.x) * tt, a.y + (b.y - a.y) * tt, x, y);
        gradient.addColorStop(0, `rgba(${CREAM}, 0)`);
        gradient.addColorStop(1, `rgba(${CREAM}, 0.9)`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(a.x + (b.x - a.x) * tt, a.y + (b.y - a.y) * tt);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
        ctx.beginPath();
        ctx.arc(x, y, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Nodes
      const labels = AGENTS[localeRef.current];
      for (const n of nodes) {
        if (n.label !== undefined) {
          const glow = 14 + n.flash * 18;
          const halo = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glow);
          halo.addColorStop(0, `rgba(${CREAM}, ${0.35 + n.flash * 0.4})`);
          halo.addColorStop(1, `rgba(${CREAM}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(n.x, n.y, glow, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(${CREAM}, ${0.5 + n.flash * 0.5})`;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + 4 + n.flash * 3, 0, Math.PI * 2);
          ctx.stroke();

          ctx.fillStyle = `rgb(${CREAM})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fill();

          const text = labels[Number(n.label)];
          ctx.font = `600 11px ${font}`;
          const tw = ctx.measureText(text).width;
          const px = n.x - tw / 2 - 8;
          const py = n.y + 16;
          ctx.direction = "ltr";
          ctx.textAlign = "center";
          ctx.fillStyle = `rgba(26, 47, 53, ${0.45 + n.flash * 0.25})`;
          ctx.strokeStyle = `rgba(${CREAM}, ${0.25 + n.flash * 0.5})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(px, py, tw + 16, 20, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = `rgba(${CREAM}, ${0.85 + n.flash * 0.15})`;
          ctx.textBaseline = "middle";
          ctx.fillText(text, n.x, py + 10.5);
        } else {
          ctx.fillStyle = `rgba(${CREAM}, ${0.45 + n.flash * 0.55})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r + n.flash * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (time: number) => {
      if (isRtl() !== builtRtl) build();
      step(time);
      draw();
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      frame = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    build();
    draw();
    start();

    // Pause when the hero is off-screen or the tab is hidden.
    const visibility = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !document.hidden) start();
      else stop();
    });
    visibility.observe(canvas);
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    const resizeObserver = new ResizeObserver(() => {
      build();
      draw();
    });
    resizeObserver.observe(canvas);

    const section = canvas.parentElement ?? canvas;
    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const onClick = (e: MouseEvent) => {
      if ((e.target as HTMLElement).closest("a, button")) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      let nearest = -1;
      let best = Infinity;
      nodes.forEach((n, i) => {
        const d = Math.hypot(n.x - x, n.y - y);
        if (d < best) {
          best = d;
          nearest = i;
        }
      });
      if (nearest >= 0) {
        nodes[nearest].flash = 1;
        for (let k = 0; k < 6; k++) spawnFrom(nearest, 6);
      }
    };
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    section.addEventListener("click", onClick);

    return () => {
      stop();
      visibility.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      section.removeEventListener("click", onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
}
