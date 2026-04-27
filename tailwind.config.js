/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        red:    { DEFAULT: '#E63329' },
        ink:    { DEFAULT: '#111111' },
        white:  { DEFAULT: '#FFFFFF' },
        taupe:  { DEFAULT: '#C4B49A' },
        offwhite: { DEFAULT: '#F5F2EE' },
        mid:    { DEFAULT: '#E8E2D9' },
        border: { DEFAULT: '#D0CBC3' },
        muted:  { DEFAULT: '#7A7570' },
      },
      fontFamily: {
        grotesk: ['Space Grotesk', 'sans-serif'],
        mono:    ['Space Mono', 'monospace'],
      },
      fontSize: {
        '10': '10px',
        '8':  '8px',
      },
      borderWidth: {
        '0.5': '0.5px',
        '3':   '3px',
      },
      borderRadius: {
        DEFAULT: '0',
        sm: '0',
        md: '0',
        lg: '0',
        xl: '0',
        '2xl': '0',
        full: '0',
      },
    },
  },
  plugins: [],
}
