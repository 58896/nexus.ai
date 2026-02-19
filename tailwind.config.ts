import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#0B0F19",
        "bg-secondary": "#0F1422",
        "bg-card": "#111827",
        "bg-card-hover": "#1a2236",
        primary: "#2563EB",
        "primary-light": "#3B82F6",
        accent: "#7C3AED",
        "accent-light": "#8B5CF6",
        border: "#1E2A3B",
        "border-light": "#2D3A4F",
        gray: {
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        arabic: ["var(--font-almarai)", "sans-serif"],
        display: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(135deg, #2563EB 0%, #7C3AED 100%)",
        "gradient-glow": "radial-gradient(ellipse at center, rgba(37, 99, 235, 0.15) 0%, transparent 70%)",
        "gradient-hero": "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(124, 58, 237, 0.3) 0%, transparent 60%)",
        "gradient-card": "linear-gradient(135deg, rgba(37, 99, 235, 0.1) 0%, rgba(124, 58, 237, 0.05) 100%)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "float": "float 6s ease-in-out infinite",
        "glow": "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        glow: {
          from: { boxShadow: "0 0 20px rgba(37, 99, 235, 0.3)" },
          to: { boxShadow: "0 0 40px rgba(124, 58, 237, 0.5)" },
        },
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
        "128": "32rem",
      },
    },
  },
  plugins: [],
};

export default config;
