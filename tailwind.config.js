/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        ui: ['"Inter Tight"', '"Arial Narrow"', 'Arial', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#050D1A',
          900: '#0A192F',
          800: '#0F2540',
          700: '#163354',
          600: '#1E4A7A',
          500: '#2563A8',
        },
        cyan: {
          editorial: '#38BDF8',
          bright: '#7DD3FC',
          pale: '#BAE6FD',
        },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
        '6xl': '3rem',
      },
      letterSpacing: {
        'ultra-wide': '0.25em',
        'editorial': '0.15em',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #050D1A 0%, #0A192F 45%, #163354 75%, #1E4A7A 100%)',
        'hero-radial': 'radial-gradient(ellipse 80% 60% at 70% 50%, #1E4A7A 0%, #0A192F 50%, #050D1A 100%)',
        'fade-to-white': 'linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.15) 70%, #ffffff 100%)',
      },
    },
  },
  plugins: [],
}
