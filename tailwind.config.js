/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        teal: {
          600: '#0e8791',
          700: '#0c6b73',
        },
      },
    },
  },
  plugins: [],
};
