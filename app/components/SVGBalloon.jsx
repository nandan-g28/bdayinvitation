"use client";

import React, { useId } from "react";

/**
 * SVGBalloon
 * Renders a premium, 3D-looking SVG balloon with customizable colors and string.
 */
export default function SVGBalloon({
  color = "#ff3d9a", // primary balloon color
  highlightColor = "#ffffff", // specular highlight center
  stringColor = "rgba(255, 255, 255, 0.4)",
  width = 90,
  height = 240,
  className = "",
  style = {},
  balloonRef, // optional ref for GSAP targeting
}) {
  const uniqueId = useId().replace(/:/g, "");

  return (
    <svg
      ref={balloonRef}
      width={width}
      height={height}
      viewBox="0 0 100 250"
      className={`select-none pointer-events-none overflow-visible ${className}`}
      style={style}
    >
      <defs>
        {/* Radial gradient for the 3D shiny latex look */}
        <radialGradient
          id={`balloonGrad-${uniqueId}`}
          cx="30%"
          cy="30%"
          r="65%"
          fx="30%"
          fy="30%"
        >
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="15%" stopColor={color} stopOpacity="1" />
          <stop offset="100%" stopColor={darkenColor(color)} stopOpacity="1" />
        </radialGradient>

        {/* Drop shadow for depth */}
        <filter id={`shadow-${uniqueId}`} x="-20%" y="-20%" width="150%" height="150%">
          <feDropShadow
            dx="0"
            dy="8"
            stdDeviation="6"
            floodColor="#000"
            floodOpacity="0.25"
          />
        </filter>

        {/* Blur filter for the specular highlight */}
        <filter id={`blur-${uniqueId}`}>
          <feGaussianBlur stdDeviation="1.5" />
        </filter>
      </defs>

      <g filter={`url(#shadow-${uniqueId})`}>
        {/* Balloon string: S-curve path using cubic Bezier */}
        <path
          d="M 50 103 C 40 140, 60 180, 45 210 C 38 225, 50 238, 50 250"
          fill="none"
          stroke={stringColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Small tie/knot at the bottom of the balloon */}
        <polygon
          points="50,103 44,111 56,111"
          fill={darkenColor(color)}
        />
        <circle cx="50" cy="104" r="2.5" fill={darkenColor(color)} />

        {/* Main balloon body: taller than wide ellipse */}
        <ellipse
          cx="50"
          cy="55"
          rx="38"
          ry="48"
          fill={`url(#balloonGrad-${uniqueId})`}
        />

        {/* Specular highlight: white crescent shine in top-left */}
        <ellipse
          cx="34"
          cy="30"
          rx="8"
          ry="5"
          transform="rotate(-25 34 30)"
          fill="#ffffff"
          opacity="0.35"
          filter={`url(#blur-${uniqueId})`}
        />
      </g>
    </svg>
  );
}

/**
 * Utility function to darken a hex color for shadows and knots
 */
function darkenColor(hex) {
  // Simple darkening of hex values
  let cleanHex = hex.replace("#", "");
  if (cleanHex.length === 3) {
    cleanHex = cleanHex[0] + cleanHex[0] + cleanHex[1] + cleanHex[1] + cleanHex[2] + cleanHex[2];
  }
  
  let r = parseInt(cleanHex.substring(0, 2), 16);
  let g = parseInt(cleanHex.substring(2, 4), 16);
  let b = parseInt(cleanHex.substring(4, 6), 16);

  // Darken by 30%
  r = Math.max(0, Math.floor(r * 0.7));
  g = Math.max(0, Math.floor(g * 0.7));
  b = Math.max(0, Math.floor(b * 0.7));

  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}
