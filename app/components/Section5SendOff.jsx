"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sparseConfetti = Array.from({ length: 10 }).map((_, i) => ({
  left: `${Math.random() * 90 + 5}%`,
  size: 3 + Math.random() * 5,
  color: ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ffffff"][
    Math.floor(Math.random() * 5)
  ],
  delay: Math.random() * 8,
  duration: 6 + Math.random() * 6,
}));

export default function Section5SendOff() {
  const sectionRef = useRef(null);
  const photoRef = useRef(null);
  const headlineRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(photoRef.current, { opacity: 1, scale: 1 });
      gsap.set(headlineRef.current, { opacity: 1 });
      gsap.set(footerRef.current, { opacity: 0.4 });
      return;
    }

    const ctx = gsap.context(() => {
      // Photo bounces in
      gsap.fromTo(
        photoRef.current,
        { opacity: 0, scale: 0.8, y: 30 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.2,
          ease: "elastic.out(1, 0.6)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Headline drifts up after photo
      gsap.fromTo(
        headlineRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          delay: 0.4,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 50%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Footer fades in
      gsap.fromTo(
        footerRef.current,
        { opacity: 0 },
        {
          opacity: 0.4,
          duration: 1,
          delay: 0.8,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 40%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-6 py-16"
    >
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #ff3d9a 0%, #1a0a2e 100%)", zIndex: -1 }} />

      {/* Sparse settling confetti */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {sparseConfetti.map((piece, i) => (
          <div
            key={i}
            className="confetti-piece"
            style={{
              left: piece.left,
              top: "-10px",
              width: `${piece.size}px`,
              height: `${piece.size * 0.5}px`,
              backgroundColor: piece.color,
              opacity: 0.2,
              borderRadius: i % 2 === 0 ? "50%" : "1px",
              animation: `driftDown ${piece.duration}s linear ${piece.delay}s infinite`,
            }}
          />
        ))}
      </div>

      {/* Photo 4 — large and centered */}
      <div
        ref={photoRef}
        className="relative z-10 mb-8 opacity-0 will-change-transform"
        style={{ width: "65vw", maxWidth: "320px" }}
      >
        <Image
          src="/photos/photo4.png"
          alt="Adhish"
          width={480}
          height={480}
          loading="lazy"
          className="photo-cutout photo-rotate-3 w-full h-auto"
          style={{ objectFit: "contain", transform: "rotate(-2deg)" }}
        />
      </div>

      {/* Headline */}
      <h2
        ref={headlineRef}
        className="font-fredoka text-white text-center z-10 mb-4 opacity-0"
        style={{ fontSize: "clamp(2rem, 7vw, 3.5rem)" }}
      >
        See you there! 🎉
      </h2>

      {/* Sign off line placeholder */}
      <div className="z-10 text-center mb-8">
        {/* SIGN OFF LINE HERE */}
      </div>

      {/* Footer reminder */}
      <p
        ref={footerRef}
        className="font-nunito text-white text-center z-10 text-sm opacity-0"
      >
        June 21 · 7 PM · Our Home {/* ADDRESS HERE */}
      </p>
    </section>
  );
}
