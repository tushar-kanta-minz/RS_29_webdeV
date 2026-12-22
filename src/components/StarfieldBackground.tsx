"use client";

import { useEffect, useRef } from "react";

interface StarfieldBackgroundProps {
  starCount?: number;
  backgroundColor?: string;
  className?: string;
}

interface Star {
      x: number;
      y: number;
      size: number;
      depth: number;
      twinklePhase: number;
      twinkleSpeed: number;
      baseAlpha: number;
    }
/**
 * StarfieldBackground — a galaxy-style background with minimal, very small
 * interactive stars. Stars respond to cursor movement with a parallax
 * effect (nearer stars move more, farther stars move less).
 *
 * Also includes a subtle galaxy glow (radial nebula) for depth.
 * Stars are tiny dots (0.4–1.2px) with subtle twinkle — no glow halos.
 */
export default function StarfieldBackground({
  starCount = 150,
  backgroundColor = "#02030a",
  className = "",
}: StarfieldBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const starsRef = useRef<Star[]>([]);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    

    let width = 0;
    let height = 0;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      starsRef.current = Array.from({ length: starCount }, () => {
        const depth = Math.random();
        return {
          x: Math.random(),
          y: Math.random(),
          size: 0.4 + depth * 0.8,
          depth,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.3 + Math.random() * 1.2,
          baseAlpha: 0.25 + depth * 0.6,
        };
      });
    };

    setup();

    const draw = (time: number) => {
      animationRef.current = requestAnimationFrame(draw);

      mouseRef.current.x += (mouseRef.current.tx - mouseRef.current.x) * 0.08;
      mouseRef.current.y += (mouseRef.current.ty - mouseRef.current.y) * 0.08;

      // Solid galaxy-black background
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, width, height);

      // Subtle galaxy nebula glow (radial, off-center for depth)
      const galaxyGrad = ctx.createRadialGradient(
        width * 0.6,
        height * 0.4,
        0,
        width * 0.6,
        height * 0.4,
        Math.max(width, height) * 0.7
      );
      galaxyGrad.addColorStop(0, "rgba(40, 20, 80, 0.15)");
      galaxyGrad.addColorStop(0.3, "rgba(20, 10, 50, 0.1)");
      galaxyGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = galaxyGrad;
      ctx.fillRect(0, 0, width, height);

      // Second nebula glow (blue-ish, opposite side)
      const galaxyGrad2 = ctx.createRadialGradient(
        width * 0.25,
        height * 0.7,
        0,
        width * 0.25,
        height * 0.7,
        Math.max(width, height) * 0.5
      );
      galaxyGrad2.addColorStop(0, "rgba(10, 30, 80, 0.12)");
      galaxyGrad2.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = galaxyGrad2;
      ctx.fillRect(0, 0, width, height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (const star of starsRef.current) {
        // Parallax — nearer stars (high depth) move more.
        // Increased sensitivity: 80px max offset (was 35px).
        const parallaxX = mx * star.depth * 80;
        const parallaxY = my * star.depth * 80;

        const px = star.x * width + parallaxX;
        const py = star.y * height + parallaxY;

        // Wrap around
        const fx = ((px % width) + width) % width;
        const fy = ((py % height) + height) % height;

        const twinkle =
          0.75 + 0.25 * Math.sin(time * 0.001 * star.twinkleSpeed + star.twinklePhase);
        const alpha = star.baseAlpha * twinkle;

        // Star core only — minimal, no glow
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(fx, fy, star.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    animationRef.current = requestAnimationFrame(draw);

    const handleResize = () => setup();
    window.addEventListener("resize", handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current.tx =
          (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
        mouseRef.current.ty =
          (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
      }
    };
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("touchmove", handleTouchMove);
    };
  }, [starCount, backgroundColor]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`absolute inset-0 h-full w-full ${className}`}
    />
  );
}
