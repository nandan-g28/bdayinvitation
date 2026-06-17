"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";

gsap.registerPlugin(ScrollTrigger);

const CONFETTI_COLORS = ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ffffff"];

const driftingPieces = Array.from({ length: 8 }).map((_, i) => ({
  left: `${Math.random() * 80 + 10}%`,
  top: `${Math.random() * 30 + 20}%`,
  size: 8 + Math.random() * 12,
  color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
  duration: 6 + Math.random() * 4,
  delay: Math.random() * 3,
  direction: Math.random() > 0.5 ? "driftLeft" : "driftRight",
}));

export default function Section4Burst() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const hasFiredRef = useRef(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(photoRef.current, { opacity: 1, scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 70%",
        onEnter: () => {
          if (hasFiredRef.current) return;
          hasFiredRef.current = true;

          // Fire confetti burst
          confetti({
            particleCount: 200,
            spread: 160,
            origin: { x: 0.5, y: 0.5 },
            colors: CONFETTI_COLORS,
            ticks: 200,
            gravity: 0.8,
            scalar: 1.2,
            shapes: ["square", "circle"],
            disableForReducedMotion: true,
          });

          // Photo pops in 0.3s after burst
          gsap.fromTo(
            photoRef.current,
            { opacity: 0, scale: 0.5, rotation: -10 },
            {
              opacity: 1,
              scale: 1,
              rotation: -4,
              duration: 0.8,
              delay: 0.3,
              ease: "elastic.out(1, 0.5)",
            }
          );
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen w-full flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #ff3d9a 0%, #ffe234 100%)", zIndex: -1 }} />

      {/* Drifting large confetti pieces */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {driftingPieces.map((piece, i) => (
          <div
            key={i}
            className="confetti-piece"
            style={{
              left: piece.left,
              top: piece.top,
              width: `${piece.size}px`,
              height: `${piece.size * 0.6}px`,
              backgroundColor: piece.color,
              opacity: 0.6,
              borderRadius: i % 2 === 0 ? "50%" : "2px",
              animation: `${piece.direction} ${piece.duration}s linear ${piece.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Photo 3 — caught in the explosion */}
      <div
        ref={photoRef}
        className="relative z-10 opacity-0 will-change-transform"
        style={{ width: "55vw", maxWidth: "280px" }}
      >
        <Image
          src="/photos/photo3.png"
          alt="Adhish celebrating"
          width={400}
          height={400}
          loading="lazy"
          className="photo-cutout w-full h-auto"
          style={{ objectFit: "contain", transform: "rotate(-4deg)" }}
        />
      </div>
    </section>
  );
}
