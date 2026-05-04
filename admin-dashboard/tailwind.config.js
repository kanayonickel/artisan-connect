/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        'obsidian': '#0A0A0A',
        'mercury': '#1C1C1E',
        'sanfrancisco': '#007AFF',
        'silver': '#8E8E93',
      },
      backgroundColor: {
        'primary': '#0A0A0A',
        'surface': '#1C1C1E',
      },
      textColor: {
        'primary': '#FFFFFF',
        'secondary': '#8E8E93',
      },
    },
  },
  plugins: [],
}