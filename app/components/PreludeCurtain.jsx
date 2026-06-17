"use client";

import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import confetti from "canvas-confetti";
import SVGBalloon from "./SVGBalloon";
import { playChime, playPopper } from "../utils/audio";

export default function PreludeCurtain({ onComplete }) {
  const [dustParticles, setDustParticles] = useState([]);
  const containerRef = useRef(null);

  useEffect(() => {
    // Generate dust particle coordinates
    const generated = Array.from({ length: 18 }).map((_, i) => ({
      id: i,
      left: Math.random() * 80 + 10,
      size: Math.random() * 4 + 2, // 2px to 6px
      delay: Math.random() * 8,
      duration: Math.random() * 6 + 6, // 6s to 12s
    }));
    setDustParticles(generated);
  }, []);

  const handleTap = () => {
    // Prevent double triggers
    if (containerRef.current.classList.contains("animating")) return;
    containerRef.current.classList.add("animating");

    // Play chime sound immediately on user interaction
    playChime();

    const tl = gsap.timeline({
      onComplete: () => {
        if (onComplete) onComplete();
      },
    });

    // 1. Instantly fade instruction text
    tl.to(".glow-instruction", {
      opacity: 0,
      scale: 0.9,
      y: -20,
      duration: 0.35,
      ease: "power2.out",
    });

    // 2. Curtains slide open
    tl.to(
      ".left-curtain",
      {
        xPercent: -100,
        duration: 1.8,
        ease: "power2.inOut",
      },
      0.1
    );

    tl.to(
      ".right-curtain",
      {
        xPercent: 100,
        duration: 1.8,
        ease: "power2.inOut",
      },
      0.1
    );

    // 3. Vignette spotlight fades
    tl.to(
      ".curtain-overlay-effect",
      {
        opacity: 0,
        duration: 1.4,
        ease: "power2.inOut",
      },
      0.1
    );

    // 4. Detach and release front balloons
    // They fly upward with organic sways, speed, and slight rotation
    tl.to(
      ".curtain-balloon",
      {
        y: -1000,
        x: (index) => {
          const drifts = [-130, -60, 10, 60, 130];
          return drifts[index] + (Math.random() * 40 - 20);
        },
        rotation: () => Math.random() * 30 - 15,
        duration: () => 2.4 + Math.random() * 1.2,
        ease: "power1.out",
        stagger: 0.04,
      },
      0.1
    );

    // 5. Celebration explosion
    tl.add(() => {
      playPopper();

      // Explode confetti from left and right edges
      confetti({
        particleCount: 80,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ff9e2c"],
      });

      confetti({
        particleCount: 80,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ff9e2c"],
      });
    }, 1.1); // trigger as curtains open wide
  };

  return (
    <div
      ref={containerRef}
      onClick={handleTap}
      className="fixed inset-0 w-full h-screen z-50 flex items-center justify-center cursor-pointer overflow-hidden select-none bg-[#0d0d0d]"
    >
      {/* Spotlight vignette overlay */}
      <div className="absolute inset-0 curtain-overlay-effect stage-vignette z-10" />

      {/* Spotlight beam */}
      <div className="light-beam z-10 pointer-events-none" />

      {/* Left Curtain */}
      <div className="absolute left-0 top-0 bottom-0 w-[50%] left-curtain curtain-velvet z-0 flex justify-end pr-0.5 shadow-2xl">
        <div className="w-[12px] h-full bg-gradient-to-r from-transparent to-black/35" />
      </div>

      {/* Right Curtain */}
      <div className="absolute right-0 top-0 bottom-0 w-[50%] right-curtain curtain-velvet z-0 flex justify-start pl-0.5 shadow-2xl">
        <div className="w-[12px] h-full bg-gradient-to-l from-transparent to-black/35" />
      </div>

      {/* Spotlight dust particles */}
      {dustParticles.map((particle) => (
        <div
          key={particle.id}
          className="dust-particle z-10"
          style={{
            left: `${particle.left}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            animationDelay: `${particle.delay}s`,
            animationDuration: `${particle.duration}s`,
          }}
        />
      ))}

      {/* Instruction text */}
      <div className="glow-instruction absolute z-30 text-center px-6 pointer-events-none">
        <h3 className="font-fredoka text-3xl sm:text-4xl font-bold tracking-wide text-white uppercase pulse-glow-prelude">
          Tap to Open the Surprise 🎈
        </h3>
      </div>

      {/* 5 Swaying balloons at the bottom fold */}
      <div className="absolute bottom-[-10px] inset-x-0 h-[220px] pointer-events-none z-20 flex justify-center items-end">
        <SVGBalloon
          color="#ff3d9a"
          className="curtain-balloon balloon-sway-css absolute"
          style={{ left: "calc(50% - 130px)", bottom: "10px" }}
        />
        <SVGBalloon
          color="#ffe234"
          className="curtain-balloon balloon-sway-css-delayed absolute"
          style={{ left: "calc(50% - 70px)", bottom: "25px" }}
        />
        <SVGBalloon
          color="#4ecdc4"
          className="curtain-balloon balloon-sway-css absolute z-10"
          style={{ left: "calc(50% - 15px)", bottom: "40px" }}
        />
        <SVGBalloon
          color="#ff9e2c"
          className="curtain-balloon balloon-sway-css-delayed absolute"
          style={{ left: "calc(50% + 40px)", bottom: "20px" }}
        />
        <SVGBalloon
          color="#a8e6cf"
          className="curtain-balloon balloon-sway-css absolute"
          style={{ left: "calc(50% + 90px)", bottom: "12px" }}
        />
      </div>
    </div>
  );
}
