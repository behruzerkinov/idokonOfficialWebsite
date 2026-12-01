/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Onest, self-hosted (see index.css).
      fontFamily: { sans: ['var(--font)'] },
    },
  },
  plugins: [],
};
