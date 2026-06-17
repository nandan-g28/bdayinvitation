"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Make sure GSAP registers ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const SHAPES = ["rect", "circle", "star"];
const COLORS = ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ffffff"];

export default function ConfettiTunnel() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const progressRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Handle resize
    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Setup self-contained ScrollTrigger for pinning and progress reading
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    // Star drawing helper
    const drawStar = (c, cx, cy, spikes, outerRadius, innerRadius) => {
      let rot = (Math.PI / 2) * 3;
      let x = cx;
      let y = cy;
      let step = Math.PI / spikes;

      c.beginPath();
      c.moveTo(cx, cy - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = cx + Math.cos(rot) * outerRadius;
        y = cy + Math.sin(rot) * outerRadius;
        c.lineTo(x, y);
        rot += step;

        x = cx + Math.cos(rot) * innerRadius;
        y = cy + Math.sin(rot) * innerRadius;
        c.lineTo(x, y);
        rot += step;
      }
      c.lineTo(cx, cy - outerRadius);
      c.closePath();
    };

    // Particle creation helper
    const createParticle = (isInitial = false) => {
      const progress = progressRef.current;
      
      // Depth layer assignment
      // Foreground: large, fast. Background: small, slow.
      const layer = Math.random() > 0.4 ? "fg" : "bg";
      const size = layer === "fg" ? Math.random() * 12 + 10 : Math.random() * 6 + 4;
      
      // Speed multiplier ramps up based on scroll progress (1.0x to 5.0x)
      const baseSpeedY = layer === "fg" ? Math.random() * 3 + 2.5 : Math.random() * 1.5 + 1.2;

      return {
        x: Math.random() * width,
        y: isInitial ? Math.random() * height : -size - 10,
        size,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
        layer,
        baseSpeedY,
        wobble: Math.random() * 2 * Math.PI,
        wobbleSpeed: Math.random() * 0.05 + 0.02,
        wobbleRange: Math.random() * 20 + 10,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 3 - 1.5,
        opacity: Math.random() * 0.4 + 0.6, // 0.6 to 1.0
      };
    };

    // Initialize particles list
    const initParticlesCount = 80;
    for (let i = 0; i < initParticlesCount; i++) {
      particles.push(createParticle(true));
    }

    // Animation Loop
    const animate = () => {
      const progress = progressRef.current;

      // Gradually darken the background based on progress (Deep Purple #1a0a2e to Near Black #0d0d0d)
      // Deep Purple RGB: (26, 10, 46)
      // Near Black RGB: (13, 13, 13)
      const r = Math.round(26 - (26 - 13) * progress);
      const g = Math.round(10 + (13 - 10) * progress);
      const b = Math.round(46 - (46 - 13) * progress);
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(0, 0, width, height);

      // Determine target count: starts at 80, rises to 350 at peak scroll
      const targetCount = Math.round(80 + (350 - 80) * progress);
      
      // Add particles if count is below target
      if (particles.length < targetCount && Math.random() < 0.4) {
        particles.push(createParticle(false));
      }
      
      // Trim excess particles if count exceeds target
      if (particles.length > targetCount + 50) {
        particles.splice(0, particles.length - targetCount);
      }

      // Physics factors based on progress
      const speedMultiplier = 1.0 + progress * 4.5; // up to 5.5x speed in storm
      const isExiting = progress > 0.85;
      const exitProgress = isExiting ? (progress - 0.85) / 0.15 : 0; // 0 to 1 during exit phase

      // Draw and update particles
      particles.forEach((p, idx) => {
        // Compute speed
        let speedY = p.baseSpeedY * speedMultiplier;
        
        // Wobble physics
        p.wobble += p.wobbleSpeed;
        let speedX = Math.sin(p.wobble) * (p.layer === "fg" ? 1.5 : 0.6);

        // Apply exit wind (drift sideways to the right/left and fade out)
        if (isExiting) {
          // Drifts sideways (e.g. winds up speedX +5px/frame)
          speedX += exitProgress * 6.5; 
          // Slow down speedY slightly during drift
          speedY *= 1.0 - exitProgress * 0.4;
          // Fade opacity
          p.opacity = Math.max(0, p.opacity - 0.012 * exitProgress);
        }

        // Move particle
        p.y += speedY;
        p.x += speedX;
        p.rotation += p.rotationSpeed;

        // Reset if offscreen (only if not in final exit phase)
        if (p.y > height + 20) {
          if (!isExiting) {
            Object.assign(p, createParticle(false));
          }
        }
        if (p.x > width + 20 || p.x < -20) {
          if (!isExiting) {
            p.x = p.x > width ? -10 : width + 10;
          }
        }

        // Draw particle
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.globalAlpha = p.opacity;
        ctx.fillStyle = p.color;

        if (p.shape === "rect") {
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.7);
        } else if (p.shape === "circle") {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 2, 0, 2 * Math.PI);
          ctx.fill();
        } else if (p.shape === "star") {
          drawStar(ctx, 0, 0, 4, p.size / 2, p.size / 4);
          ctx.fill();
        }

        ctx.restore();
      });

      // Filter out faded/dead particles during exit phase
      if (isExiting) {
        particles = particles.filter((p) => p.opacity > 0);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      trigger.kill();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full h-[250vh] z-10 pointer-events-none">
      {/* Canvas container stuck to viewport */}
      <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
        <canvas ref={canvasRef} className="w-full h-full block" />
      </div>
    </div>
  );
}
