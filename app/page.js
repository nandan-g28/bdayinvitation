"use client";

import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import confetti from "canvas-confetti";
import SVGBalloon from "./components/SVGBalloon";
import Sparkles from "./components/Sparkles";
import InvitationCard from "./components/InvitationCard";
import { playChime, playPopper } from "./utils/audio";

export default function Home() {
  const [stageState, setStageState] = useState("closed"); // 'closed', 'opening', 'opened'
  const [dustParticles, setDustParticles] = useState([]);
  const [clouds, setClouds] = useState([]);
  const [ambientConfetti, setAmbientConfetti] = useState([]);

  const cardRef = useRef(null);

  // Initialize random particle variables on mount to avoid Next.js SSR hydration mismatches
  useEffect(() => {
    // 1. Scene 1 Dust Particles
    const generatedDust = Array.from({ length: 16 }).map((_, i) => ({
      id: i,
      left: Math.random() * 80 + 10,
      size: Math.random() * 4 + 2, // 2px to 6px
      delay: Math.random() * 10,
      duration: Math.random() * 6 + 7, // 7s to 13s
    }));
    setDustParticles(generatedDust);

    // 2. Scene 4 Background Clouds
    const generatedClouds = Array.from({ length: 3 }).map((_, i) => ({
      id: i,
      top: 8 + i * 14 + Math.random() * 4, // separate vertical bands
      scale: 0.65 + Math.random() * 0.45,
      delay: i * 9 + Math.random() * 3,
      duration: 35 + Math.random() * 15, // slow drifting
    }));
    setClouds(generatedClouds);

    // 3. Scene 5 Falling Ambient Confetti
    const colors = ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ff9e2c"];
    const generatedConfetti = Array.from({ length: 14 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: Math.random() * 5 + 6, // 6px to 11px
      delay: Math.random() * 8,
      duration: Math.random() * 5 + 6, // 6s to 11s
    }));
    setAmbientConfetti(generatedConfetti);
  }, []);

  // Handle curtain tap / click
  const handleOpenCurtains = () => {
    if (stageState !== "closed") return;

    setStageState("opening");
    
    // Play chime sound immediately on user interaction
    playChime();

    // Start GSAP Animation Timeline
    const tl = gsap.timeline({
      onComplete: () => {
        setStageState("opened");
      },
    });

    // Fade out tap instructions
    tl.to(".glow-instruction", {
      opacity: 0,
      scale: 0.9,
      y: -10,
      duration: 0.35,
      ease: "power2.out",
    });

    // Slide curtains open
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

    // Soften spotlight vignette on curtains
    tl.to(
      ".stage-overlay",
      {
        opacity: 0,
        duration: 1.4,
        ease: "power2.inOut",
      },
      0.1
    );

    // Detach and release front balloons
    tl.to(
      ".front-balloon",
      {
        y: -1000,
        x: (index) => {
          const drifts = [-140, -60, 0, 60, 140];
          return drifts[index] + (Math.random() * 50 - 25);
        },
        rotation: () => Math.random() * 40 - 20,
        duration: () => 2.4 + Math.random() * 1.2,
        ease: "power1.out",
        stagger: 0.04,
      },
      0.1
    );

    // Celebration Burst (Confetti & Popper audio)
    tl.add(() => {
      playPopper();

      // Side explosions
      confetti({
        particleCount: 75,
        angle: 55,
        spread: 55,
        origin: { x: 0, y: 0.8 },
        colors: ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ff9e2c"],
      });
      confetti({
        particleCount: 75,
        angle: 125,
        spread: 55,
        origin: { x: 1, y: 0.8 },
        colors: ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ff9e2c"],
      });
      
      // Center explosion
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { x: 0.5, y: 0.45 },
        colors: ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ff9e2c"],
      });
    }, 1.1); // trigger just as curtains part wide

    // Reveal Invitation Card
    tl.to(
      cardRef.current,
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 1.1,
        ease: "back.out(1.1)",
      },
      1.3
    );

    // Floating idle animation for card
    tl.add(() => {
      gsap.to(cardRef.current, {
        y: -12,
        duration: 2.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    });
  };

  return (
    <main className="w-full h-screen relative overflow-hidden flex items-center justify-center select-none bg-[#09030e]">
      
      {/* ========================================================
          SCENE 4/5: SURPRISE REVEAL LAYER (BEHIND CURTAINS)
          ======================================================== */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#ffb3c6] via-[#ffe5ec] to-[#a1c4fd] flex items-center justify-center p-4">
        
        {/* Soft Background Clouds Drifting */}
        {clouds.map((cloud) => (
          <div
            key={cloud.id}
            className="ambient-cloud select-none opacity-20"
            style={{
              top: `${cloud.top}%`,
              animationDelay: `${cloud.delay}s`,
              animationDuration: `${cloud.duration}s`,
            }}
          >
            <svg
              width="150"
              height="90"
              viewBox="0 0 100 60"
              className="fill-white"
              style={{ transform: `scale(${cloud.scale})` }}
            >
              <path d="M 20 40 A 15 15 0 0 1 35 15 A 22 22 0 0 1 70 18 A 15 15 0 0 1 85 40 A 10 10 0 0 1 78 50 L 22 50 A 10 10 0 0 1 20 40 Z" />
            </svg>
          </div>
        ))}

        {/* Ambient Distant Floating Balloons */}
        {stageState !== "closed" && (
          <>
            <SVGBalloon
              color="#ff3d9a"
              width={50}
              height={140}
              className="ambient-balloon"
              style={{ left: "12%", animationDelay: "0s", animationDuration: "25s" }}
            />
            <SVGBalloon
              color="#ffe234"
              width={50}
              height={140}
              className="ambient-balloon"
              style={{ left: "74%", animationDelay: "8s", animationDuration: "30s" }}
            />
            <SVGBalloon
              color="#4ecdc4"
              width={50}
              height={140}
              className="ambient-balloon"
              style={{ left: "86%", animationDelay: "3s", animationDuration: "27s" }}
            />
          </>
        )}

        {/* Sparkles (ambient background overlay) */}
        {stageState !== "closed" && <Sparkles count={22} />}

        {/* Ambient Falling Confetti pieces */}
        {stageState === "opened" &&
          ambientConfetti.map((c) => (
            <div
              key={c.id}
              className="ambient-confetti"
              style={{
                left: `${c.left}%`,
                backgroundColor: c.color,
                width: `${c.size}px`,
                height: `${c.size * 1.5}px`,
                borderRadius: Math.random() > 0.5 ? "50%" : "2px",
                animationDelay: `${c.delay}s`,
                animationDuration: `${c.duration}s`,
                top: "-20px",
              }}
            />
          ))}

        {/* Centerpiece: The Invitation Card */}
        <InvitationCard cardRef={cardRef} />
      </div>

      {/* ========================================================
          SCENE 1/2: THEATRICAL CLOSED CURTAIN LAYER
          ======================================================== */}
      {stageState !== "opened" && (
        <div
          onClick={handleOpenCurtains}
          className="absolute inset-0 z-20 flex items-center justify-center cursor-pointer active:cursor-grabbing overflow-hidden"
        >
          {/* Spotlight vignette overlay */}
          <div className="absolute inset-0 stage-overlay stage-vignette z-10 transition-opacity duration-1000" />
          
          {/* Spotlight light beam */}
          <div className="light-beam" />

          {/* Left Curtain */}
          <div className="absolute left-0 top-0 bottom-0 w-[50%] curtain-left curtain-velvet z-0 left-curtain flex justify-end pr-0.5">
            {/* Fabric draping shadow trim on right side */}
            <div className="w-[15px] h-full bg-gradient-to-r from-transparent to-black/40" />
          </div>

          {/* Right Curtain */}
          <div className="absolute right-0 top-0 bottom-0 w-[50%] curtain-right curtain-velvet z-0 right-curtain flex justify-start pl-0.5">
            {/* Fabric draping shadow trim on left side */}
            <div className="w-[15px] h-full bg-gradient-to-l from-transparent to-black/40" />
          </div>

          {/* Floating dust particles in the spotlight beam */}
          {dustParticles.map((particle) => (
            <div
              key={particle.id}
              className="dust-particle"
              style={{
                left: `${particle.left}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDelay: `${particle.delay}s`,
                animationDuration: `${particle.duration}s`,
              }}
            />
          ))}

          {/* Glowing Instruction Text */}
          <div className="glow-instruction absolute z-25 text-center px-6 pointer-events-none select-none">
            <h3 className="font-fredoka text-2xl sm:text-3xl font-bold tracking-wide text-white uppercase pulse-glow select-none">
              Tap to Open the Surprise 🎈
            </h3>
          </div>

          {/* 5 Swaying Balloons at the bottom center */}
          <div className="absolute bottom-[-10px] inset-x-0 h-[220px] pointer-events-none z-15 flex justify-center items-end select-none">
            <SVGBalloon
              color="#ff3d9a"
              className="front-balloon animate-sway absolute"
              style={{ left: "calc(50% - 130px)", bottom: "10px" }}
            />
            <SVGBalloon
              color="#ffe234"
              className="front-balloon animate-sway-delayed absolute"
              style={{ left: "calc(50% - 70px)", bottom: "25px" }}
            />
            <SVGBalloon
              color="#4ecdc4"
              className="front-balloon animate-sway absolute font-bold z-10"
              style={{ left: "calc(50% - 15px)", bottom: "40px" }}
            />
            <SVGBalloon
              color="#ff9e2c"
              className="front-balloon animate-sway-delayed absolute"
              style={{ left: "calc(50% + 40px)", bottom: "20px" }}
            />
            <SVGBalloon
              color="#a8e6cf"
              className="front-balloon animate-sway absolute"
              style={{ left: "calc(50% + 90px)", bottom: "12px" }}
            />
          </div>
        </div>
      )}
    </main>
  );
}
