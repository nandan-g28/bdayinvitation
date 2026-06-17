/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'near-black': '#0d0d0d',
        'deep-purple': '#1a0a2e',
        'hot-pink': '#ff3d9a',
        'sunshine-yellow': '#ffe234',
        'sky-blue': '#4ecdc4',
        'mint-green': '#a8e6cf',
      },
      fontFamily: {
        'fredoka': ['var(--font-fredoka)', 'cursive'],
        'nunito': ['var(--font-nunito)', 'sans-serif'],
      },
      animation: {
        'sparkle': 'sparkle 2s ease-in-out infinite',
        'flame': 'flame 0.3s ease-in-out infinite alternate',
        'flame-glow': 'flameGlow 0.4s ease-in-out infinite alternate',
        'sway': 'sway 3s ease-in-out infinite',
        'sway-delayed': 'sway 3s ease-in-out 0.3s infinite',
        'float-confetti': 'floatConfetti 6s linear infinite',
        'drift-left': 'driftLeft 8s linear infinite',
        'drift-right': 'driftRight 10s linear infinite',
      },
      keyframes: {
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0.5)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        flame: {
          '0%': { transform: 'scaleY(1) scaleX(1) translateY(0)', borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' },
          '100%': { transform: 'scaleY(1.2) scaleX(0.8) translateY(-2px)', borderRadius: '50% 50% 50% 50% / 70% 70% 30% 30%' },
        },
        flameGlow: {
          '0%': { opacity: '0.4', transform: 'scale(1)' },
          '100%': { opacity: '0.7', transform: 'scale(1.3)' },
        },
        sway: {
          '0%, 100%': { transform: 'translateX(0) rotate(0deg)' },
          '25%': { transform: 'translateX(8px) rotate(2deg)' },
          '75%': { transform: 'translateX(-8px) rotate(-2deg)' },
        },
        floatConfetti: {
          '0%': { transform: 'translateY(-10vh) rotate(0deg)', opacity: '1' },
          '100%': { transform: 'translateY(110vh) rotate(720deg)', opacity: '0.3' },
        },
        driftLeft: {
          '0%': { transform: 'translate(100vw, -10vh) rotate(0deg)' },
          '100%': { transform: 'translate(-20vw, 110vh) rotate(360deg)' },
        },
        driftRight: {
          '0%': { transform: 'translate(-20vw, -10vh) rotate(0deg)' },
          '100%': { transform: 'translate(100vw, 110vh) rotate(-360deg)' },
        },
      },
    },
  },
  plugins: [],
};
