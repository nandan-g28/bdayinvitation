"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import confetti from "canvas-confetti";
import PreludeCurtain from "./components/PreludeCurtain";
import CSSCake from "./components/CSSCake";
import SVGBalloon from "./components/SVGBalloon";
import ConfettiTunnel from "./components/ConfettiTunnel";

// Register GSAP ScrollTrigger
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const [curtainOpened, setCurtainOpened] = useState(false);
  const [preludeActive, setPreludeActive] = useState(true);

  // References for GSAP ScrollTrigger
  const section1Ref = useRef(null);
  const cakeOuterRef = useRef(null);
  const inviteTextRef = useRef(null);

  const section2Ref = useRef(null);
  const nameHeadlineRef = useRef(null);
  const balloonsRef = useRef([]);

  const section3Ref = useRef(null);
  const inviteHeadlineRef = useRef(null);
  const detailsRef = useRef([]);

  const section4Ref = useRef(null);
  const burstPhotoRef = useRef(null);

  const section5Ref = useRef(null);
  const sendoffPhotoRef = useRef(null);
  const seeYouHeadlineRef = useRef(null);

  // Handle curtain open completion
  const handleCurtainComplete = () => {
    setCurtainOpened(true);
    document.body.classList.remove("curtain-locked");
    
    // Smoothly transition and remove prelude from DOM
    gsap.to(".prelude-container", {
      opacity: 0,
      duration: 0.5,
      onComplete: () => {
        setPreludeActive(false);
      },
    });

    // Reset window scroll to top
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  useEffect(() => {
    // Lock scroll on mount
    if (!curtainOpened) {
      document.body.classList.add("curtain-locked");
    }

    return () => {
      document.body.classList.remove("curtain-locked");
    };
  }, [curtainOpened]);

  // Set up GSAP ScrollTrigger animations when curtains open
  useEffect(() => {
    if (!curtainOpened) return;

    // --- SECTION 1: THE HOOK (PINNED SCROLL OUT) ---
    const s1Tl = gsap.timeline({
      scrollTrigger: {
        trigger: section1Ref.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
        pin: true,
      },
    });

    // Scale down and fade out cake
    s1Tl.to(
      cakeOuterRef.current,
      {
        scale: 0.35,
        opacity: 0,
        y: -100,
        ease: "power1.inOut",
      },
      0
    );

    // Fade out text earlier
    s1Tl.to(
      inviteTextRef.current,
      {
        opacity: 0,
        y: -60,
        ease: "power1.inOut",
      },
      0
    );

    // Fade out ambient background glows
    s1Tl.to(
      ".s1-glow",
      {
        opacity: 0,
        ease: "power1.inOut",
      },
      0
    );

    // --- SECTION 2: THE NAME DROP ---
    // Balloons rise entrance
    const balloonsEnterTl = gsap.timeline({
      scrollTrigger: {
        trigger: section2Ref.current,
        start: "top bottom",
        end: "top top",
        scrub: 1.2,
      },
    });

    balloonsRef.current.forEach((balloon, index) => {
      const startY = 900 + index * 120;
      const endY = 0;
      
      balloonsEnterTl.fromTo(
        balloon,
        { y: startY, rotation: 0 },
        {
          y: endY,
          ease: "power1.out",
        },
        0
      );
    });

    // Headline elastic zoom
    gsap.fromTo(
      nameHeadlineRef.current,
      { scale: 0.4, opacity: 0 },
      {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "elastic.out(1.1, 0.6)",
        scrollTrigger: {
          trigger: section2Ref.current,
          start: "top center",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Exit balloons and text on scroll out
    const s2ExitTl = gsap.timeline({
      scrollTrigger: {
        trigger: section2Ref.current,
        start: "top top",
        end: "bottom top",
        scrub: 1,
      },
    });

    s2ExitTl.to(
      ".name-drop-balloon",
      {
        y: -900,
        stagger: 0.04,
        ease: "power1.in",
      },
      0
    );

    s2ExitTl.to(
      nameHeadlineRef.current,
      {
        opacity: 0,
        y: -60,
        ease: "power1.inOut",
      },
      0
    );

    // --- SECTION 3: THE INVITATION ---
    // Background transition (Deep Purple -> Hot Pink)
    gsap.to(section3Ref.current, {
      backgroundColor: "#ff3d9a",
      scrollTrigger: {
        trigger: section3Ref.current,
        start: "top bottom",
        end: "top center",
        scrub: 1,
      },
    });

    // Opening italic text fade up
    gsap.fromTo(
      inviteHeadlineRef.current,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section3Ref.current,
          start: "top 70%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Details elements slide/fade in with stagger
    gsap.fromTo(
      detailsRef.current,
      { opacity: 0, x: -30 },
      {
        opacity: 1,
        x: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "back.out(1.2)",
        scrollTrigger: {
          trigger: section3Ref.current,
          start: "top 55%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Organically placed Photo2 slide-in
    gsap.fromTo(
      ".s3-photo-wrapper",
      { opacity: 0, scale: 0.85, x: 60, rotation: 12 },
      {
        opacity: 1,
        scale: 1,
        x: 0,
        rotation: 3,
        duration: 1.0,
        ease: "power2.out",
        scrollTrigger: {
          trigger: section3Ref.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // --- SECTION 4: THE BURST ---
    // Background transition (Hot Pink -> Sunshine Yellow)
    gsap.to(section4Ref.current, {
      backgroundColor: "#ffe234",
      scrollTrigger: {
        trigger: section4Ref.current,
        start: "top bottom",
        end: "top center",
        scrub: 1,
      },
    });

    // Trigger massive confetti blast and photo3 launch on center enter
    ScrollTrigger.create({
      trigger: section4Ref.current,
      start: "top center",
      onEnter: () => {
        confetti({
          particleCount: 200,
          spread: 160,
          origin: { x: 0.5, y: 0.5 },
          colors: ["#ff3d9a", "#ffe234", "#4ecdc4", "#a8e6cf", "#ffffff"],
        });
      },
    });

    // Photo3 launch animation
    gsap.fromTo(
      burstPhotoRef.current,
      { scale: 0.5, opacity: 0, rotation: -25 },
      {
        scale: 1,
        opacity: 1,
        rotation: -2,
        duration: 1.4,
        ease: "elastic.out(1.15, 0.55)",
        scrollTrigger: {
          trigger: section4Ref.current,
          start: "top 45%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // --- SECTION 5: THE SEND-OFF ---
    // Large Photo4 slide-in
    gsap.fromTo(
      sendoffPhotoRef.current,
      { scale: 0.7, opacity: 0, rotation: -12, y: 80 },
      {
        scale: 1,
        opacity: 1,
        rotation: 5,
        y: 0,
        duration: 1.2,
        ease: "elastic.out(1.1, 0.6)",
        scrollTrigger: {
          trigger: section5Ref.current,
          start: "top 60%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // "See you there! 🎉" elastic reveal
    gsap.fromTo(
      seeYouHeadlineRef.current,
      { opacity: 0, y: 40, scale: 0.95 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        ease: "back.out(1.1)",
        scrollTrigger: {
          trigger: section5Ref.current,
          start: "top 45%",
          toggleActions: "play none none reverse",
        },
      }
    );

    // Refresh scroll triggers just in case
    ScrollTrigger.refresh();
  }, [curtainOpened]);

  return (
    <div className="w-full relative overflow-x-hidden min-h-screen bg-[#0d0d0d]">
      
      {/* ========================================================
          PRELUDE: CLOSED THEATER CURTAINS LAYER (OVERLAY)
          ======================================================== */}
      {preludeActive && (
        <div className="prelude-container absolute inset-0 z-50">
          <PreludeCurtain onComplete={handleCurtainComplete} />
        </div>
      )}

      {/* ========================================================
          CINEMATIC LONG-SCROLL STORY (UNDERNEATH)
          ======================================================== */}
      <div className={`w-full relative transition-opacity duration-700 ${curtainOpened ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        
        {/* SECTION 1 — THE HOOK (100vh) */}
        <section
          ref={section1Ref}
          id="section1"
          className="w-full h-screen relative flex flex-col items-center justify-center bg-[#0d0d0d] overflow-hidden"
        >
          {/* Subtle slow floating sparkles inside the section */}
          <div className="absolute inset-0 pointer-events-none z-0">
            {Array.from({ length: 12 }).map((_, i) => (
              <svg
                key={i}
                className="absolute animate-sparkle"
                style={{
                  top: `${Math.random() * 80 + 10}%`,
                  left: `${Math.random() * 85 + 5}%`,
                  width: `${Math.random() * 12 + 10}px`,
                  height: `${Math.random() * 12 + 10}px`,
                  animationDelay: `${Math.random() * 4}s`,
                  animationDuration: `${Math.random() * 3 + 3}s`,
                  color: ["#ffe234", "#4ecdc4", "#ff3d9a"][i % 3],
                }}
                viewBox="0 0 100 100"
                fill="currentColor"
              >
                <path d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z" />
              </svg>
            ))}
          </div>

          <div className="w-full max-w-[375px] mx-auto px-6 h-full flex flex-col justify-between py-16 relative z-10">
            
            {/* Upper Hook Title */}
            <div ref={inviteTextRef} className="text-center opacity-0 scale-95 translate-y-6 animate-pulse select-none" style={{ animationDuration: "3s" }}>
              <h2 className="font-fredoka text-4xl sm:text-5xl font-extrabold text-white tracking-wide leading-tight drop-shadow-lg">
                You&apos;ve Been
                <br />
                Invited.
              </h2>
            </div>

            {/* Pinned 3D CSS Birthday Cake */}
            <div ref={cakeOuterRef} className="flex-1 flex items-center justify-center my-4">
              <CSSCake />
            </div>

            {/* Scroll Indicator Hint */}
            <div className="text-center select-none animate-bounce duration-1000">
              <p className="font-nunito font-semibold text-neutral-400 text-sm tracking-wider uppercase">
                Scroll to Open 🎂
              </p>
              <div className="text-lg mt-0.5">👇</div>
            </div>

          </div>
        </section>

        {/* SECTION 2 — THE NAME DROP (100vh) */}
        <section
          ref={section2Ref}
          id="section2"
          className="w-full h-screen relative bg-[#1a0a2e] overflow-hidden"
        >
          {/* 6 Balloons rising from below */}
          <div className="absolute inset-0 pointer-events-none z-10 select-none">
            {/* Balloon 1: Pink */}
            <div
              ref={(el) => (balloonsRef.current[0] = el)}
              className="absolute name-drop-balloon"
              style={{ left: "8%" }}
            >
              <SVGBalloon color="#ff3d9a" className="balloon-sway-css" width={80} height={220} />
            </div>

            {/* Balloon 2: Yellow */}
            <div
              ref={(el) => (balloonsRef.current[1] = el)}
              className="absolute name-drop-balloon"
              style={{ left: "28%" }}
            >
              <SVGBalloon color="#ffe234" className="balloon-sway-css-delayed" width={75} height={210} />
            </div>

            {/* Balloon 3: Sky Blue carrying photo1.png (Pendulum Physics) */}
            <div
              ref={(el) => (balloonsRef.current[2] = el)}
              className="absolute name-drop-balloon flex flex-col items-center"
              style={{ left: "45%" }}
            >
              {/* Balloon Body */}
              <SVGBalloon color="#4ecdc4" className="balloon-sway-css" width={90} height={240} />
              
              {/* Delayed Pendulum Photo Asset */}
              <div
                className="absolute top-[180px] pendulum-swing flex flex-col items-center"
                style={{ willChange: "transform" }}
              >
                {/* Visual String hanging down */}
                <div className="w-[1.5px] h-[75px] bg-[#4ecdc4]/60" />
                
                {/* Photo 1 Container */}
                <div
                  className="w-[125px] h-[125px] relative rotate-[-4deg] border-4 border-white shadow-xl rounded-lg overflow-hidden bg-neutral-900"
                  style={{ filter: "drop-shadow(0px 8px 24px rgba(0,0,0,0.4))" }}
                >
                  <Image
                    src="/photos/photo1.png"
                    alt="Adhish Profile"
                    fill
                    priority
                    sizes="125px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Balloon 4: Mint Green */}
            <div
              ref={(el) => (balloonsRef.current[3] = el)}
              className="absolute name-drop-balloon"
              style={{ left: "68%" }}
            >
              <SVGBalloon color="#a8e6cf" className="balloon-sway-css-delayed" width={78} height={215} />
            </div>

            {/* Balloon 5: Pink */}
            <div
              ref={(el) => (balloonsRef.current[4] = el)}
              className="absolute name-drop-balloon"
              style={{ left: "80%" }}
            >
              <SVGBalloon color="#ff3d9a" className="balloon-sway-css" width={76} height={210} />
            </div>

            {/* Balloon 6: White */}
            <div
              ref={(el) => (balloonsRef.current[5] = el)}
              className="absolute name-drop-balloon"
              style={{ left: "91%" }}
            >
              <SVGBalloon color="#ffffff" className="balloon-sway-css-delayed" width={72} height={205} />
            </div>
          </div>

          <div className="w-full max-w-[375px] mx-auto px-6 h-full flex items-center justify-center relative z-20">
            {/* Elastic Name Announcement */}
            <div ref={nameHeadlineRef} className="text-center opacity-0 scale-50 select-none">
              <h1 className="font-fredoka text-5xl sm:text-6xl font-extrabold text-white tracking-wide drop-shadow-2xl leading-none">
                Adhish
                <br />
                is turning
                <br />
                <span className="text-[#ffe234] drop-shadow-[0_4px_12px_rgba(255,226,52,0.4)]">9! 🎂</span>
              </h1>
            </div>
          </div>
        </section>

        {/* SECTION 2.5 — THE CONFETTI TUNNEL (250vh Pinned Canvas) */}
        <ConfettiTunnel />

        {/* SECTION 3 — THE INVITATION (100vh) */}
        <section
          ref={section3Ref}
          id="section3"
          className="w-full h-screen relative bg-[#1a0a2e] overflow-hidden"
        >
          {/* Sparse falling confetti remnants in the background */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="ambient-confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  backgroundColor: ["#ff3d9a", "#ffe234", "#4ecdc4", "#ffffff"][i % 4],
                  width: `${Math.random() * 6 + 6}px`,
                  height: `${Math.random() * 8 + 8}px`,
                  animationDelay: `${Math.random() * 4}s`,
                  animationDuration: `${Math.random() * 4 + 5}s`,
                  top: "-20px",
                }}
              />
            ))}
          </div>

          <div className="w-full max-w-[375px] mx-auto px-6 h-full flex flex-col justify-center relative z-10">
            
            {/* Italic Supporting Header */}
            <div ref={inviteHeadlineRef} className="mb-6 opacity-0 translate-y-6">
              <p className="font-nunito text-lg sm:text-xl font-medium text-white italic tracking-wide">
                And you&apos;re invited to celebrate.
              </p>
            </div>

            {/* Event Specific Details */}
            <div className="space-y-6 select-none mb-8">
              
              {/* Date */}
              <div
                ref={(el) => (detailsRef.current[0] = el)}
                className="flex items-center gap-4 opacity-0 -translate-x-6"
              >
                <div className="w-4 h-4 rounded-full bg-[#ff3d9a] flex-shrink-0 animate-pulse" />
                <div>
                  <h3 className="font-fredoka text-2xl sm:text-3xl font-bold text-white tracking-wide flex items-center gap-2">
                    <span>📅</span> June 21, 2026
                  </h3>
                </div>
              </div>

              {/* Time */}
              <div
                ref={(el) => (detailsRef.current[1] = el)}
                className="flex items-center gap-4 opacity-0 -translate-x-6"
              >
                <div className="w-4 h-4 rounded-full bg-[#ffe234] flex-shrink-0 animate-pulse" />
                <div>
                  <h3 className="font-fredoka text-2xl sm:text-3xl font-bold text-white tracking-wide flex items-center gap-2">
                    <span>⏰</span> 7:00 PM
                  </h3>
                </div>
              </div>

              {/* Venue */}
              <div
                ref={(el) => (detailsRef.current[2] = el)}
                className="flex items-center gap-4 opacity-0 -translate-x-6"
              >
                <div className="w-4 h-4 rounded-full bg-[#4ecdc4] flex-shrink-0 animate-pulse" />
                <div>
                  <h3 className="font-fredoka text-2xl sm:text-3xl font-bold text-white tracking-wide flex items-center gap-2">
                    <span>📍</span> Our Home
                  </h3>
                  {/* ADDRESS HERE */}
                </div>
              </div>

            </div>

            {/* Organic photo2 placement below text, slightly tilted */}
            <div className="s3-photo-wrapper flex justify-end w-full pr-4 opacity-0 translate-x-12 select-none">
              <div
                className="relative w-[130px] h-[130px] rounded-xl border-4 border-white rotate-[3deg] overflow-hidden bg-neutral-900"
                style={{ filter: "drop-shadow(0px 8px 24px rgba(0,0,0,0.4))" }}
              >
                <Image
                  src="/photos/photo2.png"
                  alt="Adhish Details Organic"
                  fill
                  loading="lazy"
                  sizes="130px"
                  className="object-cover"
                />
              </div>
            </div>

          </div>
        </section>

        {/* SECTION 4 — THE BURST (100vh) */}
        <section
          ref={section4Ref}
          id="section4"
          className="w-full h-screen relative bg-[#ff3d9a] overflow-hidden flex items-center justify-center"
        >
          {/* Slowly drifting large confetti particles */}
          <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="absolute"
                style={{
                  top: `${Math.random() * 80 + 10}%`,
                  left: `${Math.random() * 80 + 10}%`,
                  backgroundColor: ["#ffe234", "#4ecdc4", "#ffffff"][i % 3],
                  width: "16px",
                  height: "22px",
                  opacity: 0.25,
                  borderRadius: "2px",
                  transform: `rotate(${Math.random() * 360}deg)`,
                  animation: `fallConfetti 12s linear infinite`,
                  animationDelay: `${i * 1.5}s`,
                }}
              />
            ))}
          </div>

          <div className="w-full max-w-[375px] mx-auto px-6 h-full flex items-center justify-center relative z-10 select-none">
            {/* photo3.png - launched with elastic scale */}
            <div
              ref={burstPhotoRef}
              className="relative w-[240px] h-[240px] rounded-2xl border-4 border-white rotate-[-2deg] overflow-hidden bg-neutral-900 opacity-0 scale-50"
              style={{ filter: "drop-shadow(0px 8px 24px rgba(0,0,0,0.4))" }}
            >
              <Image
                src="/photos/photo3.png"
                alt="Adhish Burst Visual"
                fill
                loading="lazy"
                sizes="240px"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* SECTION 5 — THE SEND OFF (100vh) */}
        <section
          ref={section5Ref}
          id="section5"
          className="w-full h-screen relative overflow-hidden flex flex-col justify-between py-12"
          style={{ background: "linear-gradient(to bottom, #ff3d9a 0%, #1a0a2e 100%)" }}
        >
          {/* Ambient Sparkles */}
          <div className="absolute inset-0 pointer-events-none z-0 select-none">
            {Array.from({ length: 6 }).map((_, i) => (
              <svg
                key={i}
                className="absolute ambient-sparkle-card"
                style={{
                  top: `${Math.random() * 60 + 10}%`,
                  left: `${Math.random() * 80 + 10}%`,
                  width: "16px",
                  height: "16px",
                  color: ["#ffe234", "#4ecdc4", "#ffffff"][i % 3],
                  animationDelay: `${i * 0.5}s`,
                }}
                viewBox="0 0 100 100"
                fill="currentColor"
              >
                <path d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z" />
              </svg>
            ))}
          </div>

          <div className="w-full max-w-[375px] mx-auto px-6 h-full flex flex-col justify-between items-center relative z-10 text-center">
            
            {/* Organic Largest photo4.png placed in the upper half */}
            <div
              ref={sendoffPhotoRef}
              className="w-[220px] h-[220px] relative border-4 border-white rotate-[5deg] rounded-3xl overflow-hidden bg-neutral-900 opacity-0 mt-4 select-none"
              style={{ filter: "drop-shadow(0px 8px 24px rgba(0,0,0,0.4))" }}
            >
              <Image
                src="/photos/photo4.png"
                alt="Adhish Sendoff Action"
                fill
                loading="lazy"
                sizes="220px"
                className="object-cover"
              />
            </div>

            {/* Headline and Sign off placeholder */}
            <div ref={seeYouHeadlineRef} className="my-4 opacity-0 translate-y-8 select-none">
              <h2 className="font-fredoka text-5xl font-extrabold text-white tracking-wide drop-shadow-lg leading-tight uppercase">
                See you
                <br />
                there! 🎉
              </h2>
              {/* SIGN OFF LINE HERE */}
            </div>

            {/* Low Opacity Footer Info */}
            <div className="w-full border-t border-white/10 pt-4 opacity-40 select-none">
              <p className="font-nunito text-sm font-semibold tracking-wide text-white">
                June 21 · 7 PM · Our Home
              </p>
              {/* ADDRESS HERE */}
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
