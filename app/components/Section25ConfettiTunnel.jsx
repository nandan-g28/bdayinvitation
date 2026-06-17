"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const COLORS = ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ffffff"];

class ConfettiParticle {
  constructor(canvas, isForeground) {
    this.canvas = canvas;
    this.isForeground = isForeground;
    this.reset();
  }

  reset() {
    const w = this.canvas.width;
    const h = this.canvas.height;
    this.x = Math.random() * w;
    this.y = -20 - Math.random() * h * 0.3;
    this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
    this.size = this.isForeground
      ? 4 + Math.random() * 6
      : 2 + Math.random() * 3;
    this.speedY = this.isForeground
      ? 1.5 + Math.random() * 2
      : 0.5 + Math.random() * 1;
    this.speedX = (Math.random() - 0.5) * 1.5;
    this.rotation = Math.random() * 360;
    this.rotationSpeed = (Math.random() - 0.5) * 6;
    this.opacity = this.isForeground ? 0.9 : 0.5;
    // Shape: 0 = rect, 1 = circle, 2 = star
    this.shape = Math.floor(Math.random() * 3);
  }

  update(speedMultiplier, driftPhase) {
    this.y += this.speedY * speedMultiplier;
    this.x += this.speedX + (driftPhase ? Math.sin(this.y * 0.01) * 2 : 0);
    this.rotation += this.rotationSpeed * speedMultiplier;

    if (this.y > this.canvas.height + 20) {
      this.reset();
    }
  }

  draw(ctx) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate((this.rotation * Math.PI) / 180);
    ctx.globalAlpha = this.opacity;
    ctx.fillStyle = this.color;

    if (this.shape === 0) {
      // Rectangle
      ctx.fillRect(-this.size / 2, -this.size / 4, this.size, this.size / 2);
    } else if (this.shape === 1) {
      // Circle
      ctx.beginPath();
      ctx.arc(0, 0, this.size / 2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Star
      this.drawStar(ctx, 0, 0, 4, this.size / 2, this.size / 4);
    }

    ctx.restore();
  }

  drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);

    for (let i = 0; i < spikes; i++) {
      let x = cx + Math.cos(rot) * outerRadius;
      let y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;
      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }

    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fill();
  }
}

export default function Section25ConfettiTunnel() {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const particlesRef = useRef([]);
  const progressRef = useRef(0);
  const animFrameRef = useRef(null);

  const initParticles = useCallback((canvas) => {
    const particles = [];
    // Start with a base number, scroll progress will increase speed/density feel
    for (let i = 0; i < 120; i++) {
      particles.push(new ConfettiParticle(canvas, Math.random() > 0.4));
    }
    for (let i = 0; i < 60; i++) {
      particles.push(new ConfettiParticle(canvas, false));
    }
    return particles;
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    particlesRef.current = initParticles(canvas);

    // ScrollTrigger to drive progress
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.5,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    // Reference to the background div for color updates
    const bgDiv = sectionRef.current.querySelector('.bg-layer');

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Progress drives speed: gentle (1x) → storm (5x)
      const progress = progressRef.current;
      const speedMultiplier = 1 + progress * 4;
      const isExiting = progress > 0.9;

      // Update background color on the bgDiv
      if (bgDiv) {
        const r = Math.round(26 - progress * 13);
        const g = Math.round(10 - progress * 3);
        const b = Math.round(46 - progress * 33);
        bgDiv.style.background = `rgb(${r}, ${g}, ${b})`;
      }

      particlesRef.current.forEach((p) => {
        if (isExiting) {
          // Drift sideways
          p.speedX += (Math.random() - 0.5) * 0.3;
          p.speedY *= 0.98;
        }
        p.update(speedMultiplier, false);
        p.draw(ctx);
      });

      animFrameRef.current = requestAnimationFrame(animate);
    };

    animFrameRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("resize", resize);
      st.kill();
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    };
  }, [initParticles]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full"
      style={{ height: "250vh" }}
    >
      <div className="bg-layer absolute inset-0" style={{ background: "#1a0a2e", zIndex: -1 }} />
      <div className="sticky top-0 w-full h-screen overflow-hidden z-10 pointer-events-none">
        <canvas ref={canvasRef} className="confetti-canvas" />
      </div>
    </section>
  );
}
