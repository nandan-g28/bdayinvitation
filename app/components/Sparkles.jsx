"use client";

import React, { useEffect, useState } from "react";

const SPARKLE_COLORS = ["#ffe234", "#ff3d9a", "#4ecdc4", "#ffffff", "#ff9e2c"];

export default function Sparkles({ count = 25 }) {
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    // Generate random values on the client side to avoid SSR mismatch
    const generated = Array.from({ length: count }).map((_, i) => {
      const size = Math.random() * 16 + 10; // 10px to 26px
      const left = Math.random() * 100; // 0% to 100%
      const top = Math.random() * 100; // 0% to 100%
      const delay = Math.random() * 6; // 0s to 6s
      const duration = Math.random() * 4 + 4; // 4s to 8s
      const color = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];

      return {
        id: i,
        size,
        left,
        top,
        delay,
        duration,
        color,
      };
    });

    setSparkles(generated);
  }, [count]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
      {sparkles.map((sparkle) => (
        <svg
          key={sparkle.id}
          className="absolute animate-sparkle"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            width: `${sparkle.size}px`,
            height: `${sparkle.size}px`,
            color: sparkle.color,
            animationDelay: `${sparkle.delay}s`,
            animationDuration: `${sparkle.duration}s`,
          }}
          viewBox="0 0 100 100"
          fill="currentColor"
        >
          {/* Elegant 4-pointed sparkle shape */}
          <path d="M50 0 C50 35 65 50 100 50 C65 50 50 65 50 100 C50 65 35 50 0 50 C35 50 50 35 50 0 Z" />
        </svg>
      ))}
    </div>
  );
}
