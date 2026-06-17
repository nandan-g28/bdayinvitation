"use client";

import React from "react";

export default function CSSCake({ cakeRef }) {
  // Sparkle configuration around the cake
  const sparkles = [
    { id: 1, top: "20%", left: "-15%", delay: "0s", size: 16 },
    { id: 2, top: "10%", right: "-10%", delay: "0.6s", size: 20 },
    { id: 3, top: "50%", left: "-18%", delay: "1.2s", size: 22 },
    { id: 4, top: "45%", right: "-20%", delay: "0.3s", size: 14 },
    { id: 5, top: "-5%", left: "40%", delay: "0.8s", size: 18 },
  ];

  return (
    <div ref={cakeRef} className="relative z-10 select-none pointer-events-none scale-100 opacity-100" style={{ willChange: "transform, opacity" }}>
      
      {/* Warm Background Radial Glow */}
      <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-gradient-to-r from-amber-400/35 to-transparent rounded-full blur-[60px] pointer-events-none z-0" />

      {/* Floating Sparkles around Cake */}
      {sparkles.map((sp) => (
        <svg
          key={sp.id}
          className="sparkle-slow"
          style={{
            top: sp.top,
            left: sp.left,
            right: sp.right,
            width: `${sp.size}px`,
            height: `${sp.size}px`,
            animationDelay: sp.delay,
          }}
          viewBox="0 0 100 100"
        >
          <path
            d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z"
            fill="#ffe234"
          />
        </svg>
      ))}

      {/* 3D Cake Shape Wrapper */}
      <div className="cake-container z-10">
        
        {/* 9 Candles in a semi-circle */}
        <div className="candles-row z-30">
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} className="candle-wrapper">
              <div className="candle-body" />
              <div className="candle-wick" />
              <div className="flame" />
            </div>
          ))}
        </div>

        {/* Top Tier */}
        <div className="cake-tier cake-tier--top z-20">
          <div className="drips drips-top">
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
          </div>
        </div>

        {/* Middle Tier */}
        <div className="cake-tier cake-tier--middle z-15">
          <div className="drips drips-middle">
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
          </div>
        </div>

        {/* Bottom Tier */}
        <div className="cake-tier cake-tier--bottom z-10">
          <div className="drips drips-bottom">
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
            <div className="drip" />
          </div>
        </div>

      </div>
    </div>
  );
}
