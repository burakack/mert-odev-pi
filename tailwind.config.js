/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        neon: {
          green: '#39FF14',
          pink: '#FF10F0',
        }
      },
      boxShadow: {
        'neon': '0 0 10px rgba(57, 255, 20, 0.5)',
        'neon-pink': '0 0 10px rgba(255, 16, 240, 0.5)',
      }
    },
  },
  plugins: [],
}
