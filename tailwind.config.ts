import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        electric: "#FF2E63",
        acid: "#39FF14",
        cyber: "#D600F9",
        cyberDeep: "#A020F0",
        cyan: "#00FFF5",
        sunny: "#FFEA00",
        vibe: {
          happy: "#FFEA00",
          chill: "#00FFF5",
          energetic: "#FF2E63",
          moody: "#A020F0",
          angry: "#FF3B30",
        },
      },
      boxShadow: {
        neonPink: "0 0 40px rgba(255,46,99,0.45)",
        neonCyan: "0 0 40px rgba(0,255,245,0.45)",
        neonPurple: "0 0 40px rgba(214,0,249,0.45)",
        glass: "0 0 40px rgba(255,46,99,0.4)",
      },
      backgroundImage: {
        "vibe-radial":
          "radial-gradient(circle at 20% 20%, rgba(255,46,99,0.55), transparent 45%), radial-gradient(circle at 80% 20%, rgba(214,0,249,0.55), transparent 45%), radial-gradient(circle at 50% 80%, rgba(0,255,245,0.45), transparent 50%)",
        "vibe-conic":
          "conic-gradient(from 120deg at 50% 50%, rgba(255,46,99,0.55), rgba(214,0,249,0.55), rgba(0,255,245,0.55), rgba(255,234,0,0.55), rgba(255,46,99,0.55))",
      },
      keyframes: {
        gradientShift: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        pulseGlow: {
          "0%, 100%": { transform: "scale(1)", opacity: "0.85" },
          "50%": { transform: "scale(1.05)", opacity: "1" },
        },
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        wobble: {
          "0%": { transform: "rotate(-2deg) scale(1)" },
          "50%": { transform: "rotate(2deg) scale(1.02)" },
          "100%": { transform: "rotate(-2deg) scale(1)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        gradient: "gradientShift 16s ease-in-out infinite",
        glow: "pulseGlow 3.5s ease-in-out infinite",
        floaty: "floaty 4s ease-in-out infinite",
        wobble: "wobble 2.8s ease-in-out infinite",
        shimmer: "shimmer 1.4s linear infinite",
      },
      fontFamily: {
        display: ["'Bebas Neue'", "Impact", "sans-serif"],
        body: ["Inter", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "3xl": "1.75rem",
      },
    },
  },
  plugins: [],
};

export default config;
