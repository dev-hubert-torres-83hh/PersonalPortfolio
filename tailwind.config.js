/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      colors: {
        // Shared neutrals (Eleguix + Resguix)
        ink: '#1A1A1A',
        paper: '#F6F4F0',
        line: '#E4E0D8',
        muted: '#6E6558',
        // Resguix accent
        petrol: {
          DEFAULT: '#1B4F5E',
          dark: '#143E4A',
          mid: '#2B6B7C',
          tint: '#EEF4F6',
          light: '#7FB5C4',
        },
        // Eleguix accent
        crimson: {
          DEFAULT: '#8C1D2B',
          soft: '#B8394A',
        },
        // Marks AI content in both brands
        bronze: {
          DEFAULT: '#B08D57',
          text: '#8A6B3A',
          tint: '#FAF6EF',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
}
