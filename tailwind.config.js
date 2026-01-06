/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'hurry-up': '#22d3ee',
        'please': '#f472b6',
        'be-perfect': '#fbbf24',
        'be-strong': '#a855f7',
        'try-hard': '#b45309',
      },
    },
  },
  plugins: [],
}

