"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const confettiPieces = Array.from({ length: 15 }).map((_, i) => ({
  left: `${Math.random() * 90 + 5}%`,
  size: 4 + Math.random() * 6,
  color: ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ffffff"][
    Math.floor(Math.random() * 5)
  ],
  delay: Math.random() * 5,
  duration: 4 + Math.random() * 4,
}));

export default function Section3Details() {
  const sectionRef = useRef(null);
  const setupRef = useRef(null);
  const detailsRef = useRef([]);
  const photoRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(setupRef.current, { opacity: 1 });
      detailsRef.current.forEach((el) => el && gsap.set(el, { opacity: 1 }));
      gsap.set(photoRef.current, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // Setup line fades in
      gsap.fromTo(
        setupRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Details stagger in
      detailsRef.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "back.out(1.5)",
            delay: 0.3 + i * 0.2,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // Photo slides in
      gsap.fromTo(
        photoRef.current,
        { opacity: 0, x: 60, rotation: 8 },
        {
          opacity: 1,
          x: 0,
          rotation: 3,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 50%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const details = [
    { emoji: "📅", text: "June 21, 2026", dotColor: "#ff3d9a" },
    { emoji: "⏰", text: "7:00 PM", dotColor: "#ffe234" },
    {
      emoji: "📍",
      text: "Our Home",
      dotColor: "#4ecdc4",
      isAddress: true,
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex items-center overflow-hidden py-16"
    >
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, #1a0a2e 0%, #ff3d9a 100%)", zIndex: -1 }} />

      {/* Background settling confetti */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {confettiPieces.map((piece, i) => (
          <div
            key={i}
            className="confetti-piece"
            style={{
              left: piece.left,
              top: "-10px",
              width: `${piece.size}px`,
              height: `${piece.size * 0.6}px`,
              backgroundColor: piece.color,
              opacity: 0.25,
              borderRadius: piece.size > 7 ? "50%" : "1px",
              animation: `driftDown ${piece.duration}s linear ${piece.delay}s infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-md mx-auto px-6">
        {/* Setup line */}
        <p
          ref={setupRef}
          className="font-nunito text-white text-lg italic mb-10 opacity-0"
          style={{ fontSize: "clamp(1rem, 4vw, 1.25rem)" }}
        >
          And you&apos;re invited to celebrate.
        </p>

        {/* Party details */}
        <div className="space-y-6 mb-10">
          {details.map((detail, i) => (
            <div
              key={i}
              ref={(el) => (detailsRef.current[i] = el)}
              className="flex items-start gap-4 opacity-0"
            >
              <div
                className="detail-dot mt-1"
                style={{ backgroundColor: detail.dotColor }}
              />
              <div>
                <span
                  className="font-fredoka text-white"
                  style={{ fontSize: "clamp(1.4rem, 5vw, 2rem)" }}
                >
                  {detail.emoji} {detail.text}
                </span>
                {detail.isAddress && (
                  <span className="sr-only">
                    {/* ADDRESS HERE */}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Photo 2 */}
      <div
        ref={photoRef}
        className="absolute right-2 bottom-16 z-10 opacity-0 will-change-transform"
        style={{ width: "35vw", maxWidth: "160px" }}
      >
        <Image
          src="/photos/photo2.png"
          alt="Celebration"
          width={320}
          height={320}
          loading="lazy"
          className="photo-cutout photo-rotate-2 w-full h-auto"
          style={{ objectFit: "contain" }}
        />
      </div>
    </section>
  );
}
