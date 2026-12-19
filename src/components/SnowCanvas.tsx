import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

interface Snowflake {
  x: number;
  y: number;
  radius: number;
  baseSpeedY: number;
  baseSpeedX: number;
  vx: number;
  vy: number;
  opacity: number;
  swayOffset: number;
  swayAmplitude: number;
  swaySpeed: number;
}

/**
 * Subtle, peaceful winter snow inspired by LeetCode's winter theme.
 * - Light mode: dark/charcoal snowflakes
 * - Dark mode: white/light snowflakes
 * - Gentle wind push around moving cursor, smooth return to normal fall.
 * - Respects prefers-reduced-motion.
 */
export function SnowCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const isSmall = width < 768;
    const flakeCount = isSmall ? 26 : 44;

    const flakes: Snowflake[] = Array.from({ length: flakeCount }, () => {
      const radius = 1.25 + Math.random() * 2.0;
      const baseSpeedY = 0.28 + Math.random() * 0.44;
      const baseSpeedX = (Math.random() - 0.5) * 0.14;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        radius,
        baseSpeedY,
        baseSpeedX,
        vx: baseSpeedX,
        vy: baseSpeedY,
        opacity: 0.24 + Math.random() * 0.34,
        swayOffset: Math.random() * Math.PI * 2,
        swayAmplitude: 0.12 + Math.random() * 0.2,
        swaySpeed: 0.008 + Math.random() * 0.012,
      };
    });

    const pointer = {
      x: -1000,
      y: -1000,
      lastX: -1000,
      lastY: -1000,
      vx: 0,
      vy: 0,
      active: false,
      lastMoveTime: 0,
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const now = performance.now();
      if (!pointer.active) {
        pointer.lastX = e.clientX;
        pointer.lastY = e.clientY;
        pointer.active = true;
      }
      pointer.vx = (e.clientX - pointer.lastX) * 0.22;
      pointer.vy = (e.clientY - pointer.lastY) * 0.22;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.lastX = e.clientX;
      pointer.lastY = e.clientY;
      pointer.lastMoveTime = now;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true });

    let tick = 0;

    const render = () => {
      tick += 1;
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const now = performance.now();
      const pointerIdle = !pointer.active || now - pointer.lastMoveTime > 120;
      if (pointerIdle) {
        pointer.vx *= 0.88;
        pointer.vy *= 0.88;
      }

      const windRadius = 115;

      for (const f of flakes) {
        if (pointer.active) {
          const dx = f.x - pointer.x;
          const dy = f.y - pointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < windRadius * windRadius && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const falloff = (1 - dist / windRadius) ** 2;
            const speedMag = Math.hypot(pointer.vx, pointer.vy);
            const push = Math.min(speedMag * 0.35 + 0.16, 1.4) * falloff;

            f.vx += (dx / dist) * push * 0.24 + pointer.vx * falloff * 0.045;
            f.vy += (dy / dist) * push * 0.14 + pointer.vy * falloff * 0.025;
          }
        }

        const sway = Math.sin(tick * f.swaySpeed + f.swayOffset) * f.swayAmplitude;
        const targetVx = f.baseSpeedX + sway;
        f.vx += (targetVx - f.vx) * 0.032;
        f.vy += (f.baseSpeedY - f.vy) * 0.032;

        f.vx = Math.max(-2.2, Math.min(2.2, f.vx));
        f.vy = Math.max(-0.6, Math.min(2.0, f.vy));

        f.x += f.vx;
        f.y += f.vy;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
          f.vx = f.baseSpeedX;
          f.vy = f.baseSpeedY;
        }
        if (f.x > width + 10) f.x = -10;
        if (f.x < -10) f.x = width + 10;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 1.45);
        if (isDark) {
          // Light/white snow particles in dark mode
          grad.addColorStop(0, `rgba(241, 245, 249, ${Math.min(f.opacity + 0.18, 0.72)})`);
          grad.addColorStop(0.65, `rgba(203, 213, 225, ${f.opacity * 0.6})`);
          grad.addColorStop(1, 'rgba(241, 245, 249, 0)');
        } else {
          // Dark/black snow particles in light mode
          grad.addColorStop(0, `rgba(15, 23, 42, ${Math.min(f.opacity + 0.08, 0.52)})`);
          grad.addColorStop(0.65, `rgba(30, 41, 59, ${f.opacity * 0.45})`);
          grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
        }
        ctx.fillStyle = grad;
        ctx.fill();
      }

      animationId = window.requestAnimationFrame(render);
    };

    animationId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  );
}
