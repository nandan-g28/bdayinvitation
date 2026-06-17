"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function FloatingBubblesBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let animationFrameId;
    let bubbles = [];
    let mouseX = -1000;
    let mouseY = -1000;

    // Shared color object for GSAP to interpolate
    const colorObj = { r: 255, g: 255, b: 255, a: 0.15 };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Initialize bubbles
    for (let i = 0; i < 25; i++) {
      bubbles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 20 + Math.random() * 50,
        vx: (Math.random() - 0.5) * 0.8,
        vy: (Math.random() - 0.5) * 0.8,
        baseVx: (Math.random() - 0.5) * 0.8,
        baseVy: (Math.random() - 0.5) * 0.8,
      });
    }

    const updateMouse = (e) => {
      if (e.touches && e.touches.length > 0) {
        mouseX = e.touches[0].clientX;
        mouseY = e.touches[0].clientY;
      } else {
        mouseX = e.clientX;
        mouseY = e.clientY;
      }
    };

    window.addEventListener("mousemove", updateMouse);
    window.addEventListener("touchmove", updateMouse);

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      bubbles.forEach((b) => {
        // Distance to cursor
        const dx = b.x - mouseX;
        const dy = b.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 120) {
          const angle = Math.atan2(dy, dx);
          // Apply repulsion force
          b.vx += Math.cos(angle) * 0.8;
          b.vy += Math.sin(angle) * 0.8;
        }

        // Cap max velocity
        const speed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
        if (speed > 3) {
          b.vx = (b.vx / speed) * 3;
          b.vy = (b.vy / speed) * 3;
        }

        // Decelerate back to base speed
        if (dist >= 120) {
          b.vx = b.vx * 0.97 + b.baseVx * 0.03;
          b.vy = b.vy * 0.97 + b.baseVy * 0.03;
        }

        b.x += b.vx;
        b.y += b.vy;

        // Wrap around screen edges
        if (b.x > canvas.width + b.r) b.x = -b.r;
        if (b.x < -b.r) b.x = canvas.width + b.r;
        if (b.y > canvas.height + b.r) b.y = -b.r;
        if (b.y < -b.r) b.y = canvas.height + b.r;

        // Draw bubble body
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255, 255, 255, 0.06)";
        ctx.fill();
        ctx.strokeStyle = `rgba(${Math.round(colorObj.r)}, ${Math.round(
          colorObj.g
        )}, ${Math.round(colorObj.b)}, ${colorObj.a})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        // Draw specular highlight (shine spot)
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.15, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,0.3)";
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    // Setup color shifting via ScrollTrigger based on sections
    const colors = [
      { r: 255, g: 255, b: 255, a: 0.15 }, // Section 1 (dark)
      { r: 180, g: 130, b: 255, a: 0.2 },  // Section 2 (purple)
      { r: 180, g: 130, b: 255, a: 0.2 },  // Section 2.5 (purple)
      { r: 255, g: 100, b: 180, a: 0.25 }, // Section 3 (pink)
      { r: 255, g: 220, b: 50, a: 0.2 },   // Section 4 (yellow)
      { r: 255, g: 255, b: 255, a: 0.15 }, // Section 5 (send-off)
    ];

    const sections = document.querySelectorAll("section");
    const stInstances = [];

    sections.forEach((section, index) => {
      const targetColor = colors[Math.min(index, colors.length - 1)];
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top center",
        end: "bottom center",
        onEnter: () => {
          gsap.to(colorObj, {
            r: targetColor.r,
            g: targetColor.g,
            b: targetColor.b,
            a: targetColor.a,
            duration: 1,
            ease: "power2.out",
          });
        },
        onEnterBack: () => {
          gsap.to(colorObj, {
            r: targetColor.r,
            g: targetColor.g,
            b: targetColor.b,
            a: targetColor.a,
            duration: 1,
            ease: "power2.out",
          });
        },
      });
      stInstances.push(st);
    });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", updateMouse);
      window.removeEventListener("touchmove", updateMouse);
      cancelAnimationFrame(animationFrameId);
      stInstances.forEach((st) => st.kill());
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 0 }}
    />
  );
}
