"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const sparklePositions = [
  { top: "8%", left: "12%" },
  { top: "15%", left: "78%" },
  { top: "22%", left: "45%" },
  { top: "35%", left: "88%" },
  { top: "42%", left: "5%" },
  { top: "55%", left: "68%" },
  { top: "62%", left: "25%" },
  { top: "70%", left: "92%" },
  { top: "78%", left: "38%" },
  { top: "85%", left: "72%" },
  { top: "90%", left: "15%" },
  { top: "48%", left: "52%" },
];

export default function Section1Hook() {
  const sectionRef = useRef(null);
  const cakeRef = useRef(null);
  const textRef = useRef(null);
  const sparklesRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Entrance animation — text fades in with upward drift
    if (!prefersReducedMotion) {
      gsap.fromTo(
        textRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, delay: 0.3, ease: "power2.out" }
      );
    } else {
      gsap.set(textRef.current, { opacity: 1 });
    }

    if (prefersReducedMotion) return;

    // Scroll-driven exit: cake scales down, text and sparkles fade
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        pin: true,
        pinSpacing: true,
      },
    });

    tl.to(
      textRef.current,
      { opacity: 0, y: -30, duration: 0.25 },
      0
    );

    tl.to(
      cakeRef.current,
      { scale: 0, opacity: 0, duration: 0.3 },
      0
    );

    tl.to(
      sparklesRef.current,
      { opacity: 0, duration: 0.3 },
      0
    );

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <div>
      <section
        ref={sectionRef}
        className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden"
      >
      {/* Background layer at -1 so bubbles can sit at 0 */}
      <div className="absolute inset-0" style={{ background: "#0d0d0d", zIndex: -1 }} />

      {/* Sparkles */}
      <div ref={sparklesRef} className="absolute inset-0 z-10 pointer-events-none">
        {sparklePositions.map((pos, i) => (
          <div
            key={i}
            className="sparkle"
            style={{ top: pos.top, left: pos.left }}
          >
            ✦
          </div>
        ))}
      </div>

      {/* Invitation text */}
      <h1
        ref={textRef}
        className="font-fredoka text-white text-center z-20 mb-12 opacity-0"
        style={{ fontSize: "clamp(2rem, 6vw, 3.5rem)" }}
      >
        You&apos;ve been invited.
      </h1>

      {/* Birthday cake */}
      <div ref={cakeRef} className="cake-container z-20 will-change-transform">
        {/* Cake glow */}
        <div className="cake-glow" />

        {/* Candles */}
        <div className="candle-row">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="candle">
              <div className="candle-flame" />
            </div>
          ))}
        </div>

        {/* Tiers */}
        <div className="cake-tier cake-tier--top" />
        <div className="cake-tier cake-tier--middle" />
        <div className="cake-tier cake-tier--bottom" />
      </div>
      </section>
    </div>
  );
}
