/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: { extend: {
    colors: { ink: "#081426", navy: "#0D1D35", orange: "#FF8738", sky: "#55B7FF" },
    boxShadow: { glow: "0 0 45px rgba(255,135,56,.18)" }
  }},
  plugins: []
};