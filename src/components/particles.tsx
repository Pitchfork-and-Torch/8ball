import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  max: number;
  size: number;
  color: string;
  rot: number;
  vr: number;
  shape: 0 | 1 | 2;
};

// 8-ball palette: electric blue, cyan, white, deep indigo
const COLORS = ["#4d7cff", "#7dd3fc", "#e8eefc", "#93c5fd", "#a78bfa", "#ffffff"];

type Props = {
  burstKey: number;
  origin?: { x: number; y: number } | null;
};

export function Particles({ burstKey, origin }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const partsRef = useRef<Particle[]>([]);
  const rafRef = useRef(0);
  const loopRef = useRef<() => void>(() => {});
  // Read the latest origin inside the burst effect. Depending on `origin` itself
  // spawned a second burst: fire() updates origin immediately, then burstKey 320ms
  // later, and both were effect dependencies.
  const originRef = useRef(origin);
  originRef.current = origin;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { clientWidth, clientHeight } = canvas;
      canvas.width = Math.floor(clientWidth * dpr);
      canvas.height = Math.floor(clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const frame = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);
      const parts = partsRef.current;
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i]!;
        p.life += 1;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.18;
        p.vx *= 0.99;
        p.rot += p.vr;
        const t = p.life / p.max;
        if (t >= 1) {
          parts.splice(i, 1);
          continue;
        }
        const alpha = 1 - t;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.color;
        if (p.shape === 0) {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        } else if (p.shape === 1) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.moveTo(0, -p.size / 2);
          ctx.lineTo(p.size / 2, p.size / 2);
          ctx.lineTo(-p.size / 2, p.size / 2);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      }
      if (parts.length === 0) {
        rafRef.current = 0;
        return;
      }
      rafRef.current = requestAnimationFrame(frame);
    };

    loopRef.current = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(frame);
    };

    return () => {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = 0;
      loopRef.current = () => {};
      window.removeEventListener("resize", resize);
    };
  }, []);

  useEffect(() => {
    if (burstKey === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const point = originRef.current;
    const ox = point?.x ?? rect.width / 2;
    const oy = point?.y ?? rect.height * 0.55;

    const next: Particle[] = [];
    const count = 72;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
      const speed = 4 + Math.random() * 12;
      next.push({
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - Math.random() * 4,
        life: 0,
        max: 40 + Math.random() * 40,
        size: 3 + Math.random() * 7,
        color: COLORS[Math.floor(Math.random() * COLORS.length)]!,
        rot: Math.random() * Math.PI,
        vr: (Math.random() - 0.5) * 0.3,
        shape: Math.floor(Math.random() * 3) as 0 | 1 | 2,
      });
    }
    partsRef.current = [...partsRef.current, ...next].slice(-200);
    loopRef.current();
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      aria-hidden
    />
  );
}
