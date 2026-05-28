/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        darkBg: "#030712",
        cardBg: "rgba(17, 24, 39, 0.7)",
        primary: {
          DEFAULT: "#7C3AED",
          hover: "#6D28D9",
        },
        secondary: {
          DEFAULT: "#06B6D4",
          hover: "#0891B2",
        },
        accent: {
          DEFAULT: "#10B981",
          hover: "#059669",
        },
        alert: {
          DEFAULT: "#F43F5E",
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        outfit: ["Outfit", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      boxShadow: {
        neonViolet: "0 0 20px rgba(124, 58, 237, 0.15)",
        neonCyan: "0 0 20px rgba(6, 182, 212, 0.15)",
        neonGreen: "0 0 20px rgba(16, 185, 129, 0.15)",
      }
    },
  },
  plugins: [],
}
