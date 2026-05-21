/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#000000",
          pure: "#000000",
          noise: "#080808",
        },
        presence: {
          DEFAULT: "#e5e5e5",
          silver: "#c0c0c0",
          chrome: "#d3d3d3",
        },
        desire: {
          DEFAULT: "#d4af37",
          amber: "#ffbf00",
          gold: "#d4af37",
        },
        excess: {
          DEFAULT: "#8b0000",
          blood: "#800000",
          crimson: "#dc143c",
        },
      },
      fontFamily: {
        oracle: ["var(--font-oracle)", "Georgia", "serif"],
        architect: ["var(--font-architect)", "sans-serif"],
        whisper: ["var(--font-whisper)", "sans-serif"],
      },
      animation: {
        "subtle-breath": "breath 15s ease-in-out infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "tremor": "tremor 0.5s ease-in-out infinite",
      },
      keyframes: {
        breath: {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.03)" },
        },
        tremor: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "20%": { transform: "translate(-1px, 1px)" },
          "40%": { transform: "translate(1px, -1px)" },
          "60%": { transform: "translate(-1px, -1px)" },
          "80%": { transform: "translate(1px, 1px)" },
        }
      },
    },
  },
  plugins: [],
};
