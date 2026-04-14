import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#04040f",
          secondary: "#08081c",
          card: "rgba(255,255,255,0.03)",
        },
        accent: {
          indigo: "#818cf8",
          cyan: "#22d3ee",
          purple: "#c084fc",
          gold: "#fbbf24",
          pink: "#f472b6",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-fira-code)", "monospace"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-delay": "float 6s ease-in-out infinite 2s",
        "float-slow": "float 8s ease-in-out infinite 1s",
        "pulse-glow": "pulseGlow 2s ease-in-out infinite",
        "spin-slow": "spin 20s linear infinite",
        "border-spin": "borderSpin 4s linear infinite",
        "shimmer": "shimmer 2.5s linear infinite",
        "gradient-x": "gradientX 4s ease infinite",
        "text-flicker": "textFlicker 0.15s infinite",
        "scan-line": "scanLine 3s linear infinite",
        "orbit": "orbit 8s linear infinite",
        "orbit-reverse": "orbit 12s linear infinite reverse",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        pulseGlow: {
          "0%, 100%": { boxShadow: "0 0 20px rgba(129,140,248,0.4)" },
          "50%": { boxShadow: "0 0 40px rgba(129,140,248,0.8), 0 0 80px rgba(129,140,248,0.3)" },
        },
        borderSpin: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        gradientX: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        textFlicker: {
          "0%": { opacity: "1" },
          "50%": { opacity: "0.8" },
          "100%": { opacity: "1" },
        },
        scanLine: {
          "0%": { top: "0%" },
          "100%": { top: "100%" },
        },
        orbit: {
          "0%": { transform: "rotate(0deg) translateX(120px) rotate(0deg)" },
          "100%": { transform: "rotate(360deg) translateX(120px) rotate(-360deg)" },
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "noise": "url('/noise.svg')",
      },
      backdropBlur: {
        xs: "2px",
      },
      boxShadow: {
        "glow-indigo": "0 0 30px rgba(129,140,248,0.3)",
        "glow-cyan": "0 0 30px rgba(34,211,238,0.3)",
        "glow-purple": "0 0 30px rgba(192,132,252,0.3)",
        "glow-gold": "0 0 30px rgba(251,191,36,0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
