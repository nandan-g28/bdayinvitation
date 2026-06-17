"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const balloons = [
  { id: 1, color: "#ff3d9a", left: "8%", top: "15%", duration: 2.8 },
  { id: 2, color: "#ffe234", left: "22%", top: "20%", duration: 3.2 },
  { id: 3, color: "#4ecdc4", left: "40%", top: "25%", duration: 3.5 }, // Has photo
  { id: 4, color: "#a8e6cf", left: "55%", top: "30%", duration: 2.6 },
  { id: 5, color: "#ff3d9a", left: "72%", top: "35%", duration: 3.8 },
  { id: 6, color: "#ffffff", left: "88%", top: "40%", duration: 2.9 },
];

export default function Section2NameDrop() {
  const sectionRef = useRef(null);
  const balloonsContainerRef = useRef(null);
  const textRef = useRef(null);
  const balloonRefs = useRef([]);
  const photoRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(balloonsContainerRef.current, { opacity: 1 });
      gsap.set(textRef.current, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      // Entrance stagger
      balloonRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: "120vh", opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.2 + i * 0.15,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
          }
        );

        // Continuous sway
        gsap.fromTo(
          el,
          { rotation: -6 },
          {
            rotation: 6,
            duration: balloons[i].duration,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            transformOrigin: "50% 100%", // Anchor at bottom of string
            delay: 1.2 + i * 0.15,
          }
        );
      });

      // Photo pendulum sway (trails balloon 3)
      if (photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { rotation: -6 },
          {
            rotation: 6,
            duration: balloons[2].duration,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
            transformOrigin: "top center",
            delay: 1.2 + 2 * 0.15 + 0.15, // Balloon entrance delay + 0.15s trail
          }
        );
      }

      // Text bounce in
      gsap.fromTo(
        textRef.current,
        { opacity: 0, scale: 0.3, y: 40 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1,
          ease: "elastic.out(1, 0.5)",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // Scroll out exit
      gsap.to(balloonsContainerRef.current, {
        y: "-100vh",
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "bottom 80%",
          end: "bottom top",
          scrub: 1,
        },
      });

      gsap.to(textRef.current, {
        opacity: 0,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "bottom 80%",
          end: "bottom 40%",
          scrub: 1,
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
      <div className="absolute inset-0" style={{ background: "#1a0a2e", zIndex: -1 }} />

      {/* Balloons Container */}
      <div ref={balloonsContainerRef} className="absolute inset-0 z-10">
        {balloons.map((b, i) => {
          const isBalloon3 = i === 2;
          const stringHeight = isBalloon3 ? 160 : 80;
          const totalHeight = 96 + stringHeight; // SVG body + string length

          return (
            <div
              key={b.id}
              ref={(el) => (balloonRefs.current[i] = el)}
              className="absolute will-change-transform"
              style={{
                left: b.left,
                top: b.top,
                width: "76px",
                height: `${totalHeight}px`,
                marginLeft: "-38px", // Center origin for sway
              }}
            >
              <svg
                width="76"
                height={totalHeight}
                viewBox={`0 0 76 ${totalHeight}`}
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <radialGradient
                    id={`grad-${b.id}`}
                    cx="35%"
                    cy="30%"
                    r="50%"
                    fx="35%"
                    fy="30%"
                  >
                    <stop
                      offset="0%"
                      stopColor={
                        b.color === "#ffffff"
                          ? "#ffffff"
                          : "rgba(255,255,255,0.9)"
                      }
                    />
                    <stop
                      offset="100%"
                      stopColor={b.color === "#ffffff" ? "#e0e0e0" : b.color}
                    />
                  </radialGradient>
                  <filter id={`blur-${b.id}`}>
                    <feGaussianBlur stdDeviation="2" />
                  </filter>
                </defs>

                {/* String: Subtle S-curve */}
                <path
                  d={`M 38 96 C 33 120 43 ${96 + stringHeight / 2} 38 ${
                    96 + stringHeight
                  }`}
                  stroke="rgba(255, 255, 255, 0.4)"
                  strokeWidth="1.5"
                  fill="none"
                />

                {/* Knot */}
                <polygon points="33,96 43,96 38,88" fill={b.color} />

                {/* Main Body */}
                <ellipse cx="38" cy="48" rx="38" ry="48" fill={`url(#grad-${b.id})`} />

                {/* Specular Highlight */}
                <ellipse
                  cx="25"
                  cy="25"
                  rx="10"
                  ry="18"
                  fill="rgba(255,255,255,0.3)"
                  filter={`url(#blur-${b.id})`}
                  transform="rotate(-25 25 25)"
                />
              </svg>

              {/* Attached Photo */}
              {isBalloon3 && (
                <div
                  ref={photoRef}
                  className="absolute will-change-transform"
                  style={{
                    top: `${96 + stringHeight}px`,
                    left: "50%",
                    transform: "translateX(-50%)",
                  }}
                >
                  <Image
                    src="/photos/photo1.png"
                    alt="Adhish"
                    width={90}
                    height={90}
                    priority
                    className="photo-cutout rounded-lg"
                    style={{ objectFit: "contain" }}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Text */}
      <div ref={textRef} className="relative z-20 text-center px-6 opacity-0">
        <h2
          className="font-fredoka text-white leading-tight"
          style={{ fontSize: "clamp(2.2rem, 8vw, 4rem)" }}
        >
          Adhish is turning 9! 🎂
        </h2>
      </div>
    </section>
  );
}
