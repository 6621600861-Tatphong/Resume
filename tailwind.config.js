/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryBg: "#0a0f1e",
        primaryBase: "#94a3b8",
        primaryTitle: "#60a5fa",
        primaryAccent: "#93c5fd",
        primarySubcontent: "#1e3a5f",
        primaryCard: "#0f1f3d",
        primaryBorder: "#1e40af",
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'],
        display: ['"Space Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
