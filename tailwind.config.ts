import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: "#030711",
          900: "#07101f",
          850: "#0a1428",
          800: "#0d1d35"
        },
        satellite: {
          cyan: "#38e8ff",
          amber: "#ffbf47",
          violet: "#a879ff",
          ion: "#74f7c6"
        }
      },
      boxShadow: {
        glow: "0 0 40px rgba(56, 232, 255, 0.22)",
        "glow-amber": "0 0 36px rgba(255, 191, 71, 0.22)",
        "inner-light": "inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -60px 90px rgba(56,232,255,0.04)"
      },
      backgroundImage: {
        "radial-grid":
          "radial-gradient(circle at top, rgba(56,232,255,0.16), transparent 34rem), radial-gradient(circle at 85% 20%, rgba(168,121,255,0.16), transparent 24rem), linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)"
      },
      animation: {
        "slow-spin": "spin 28s linear infinite",
        pulseGlow: "pulseGlow 4s ease-in-out infinite"
      },
      keyframes: {
        pulseGlow: {
          "0%, 100%": { opacity: "0.55", transform: "scale(1)" },
          "50%": { opacity: "0.9", transform: "scale(1.04)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
