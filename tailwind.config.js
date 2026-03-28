/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#B5174E',
        'primary-light': '#D4517A',
        'primary-dark': '#8B1040',
        gold: '#D4AF7A',
        'gold-dark': '#B8973E',
        'gold-light': '#E8D4A8',
        surface: '#FFF0F5',
        background: '#FFF8FA',
        dark: '#1A1A1A',
        'dark-soft': '#2D2D2D',
        muted: '#777777',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['"Nunito"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest: '0.25em',
        ultra: '0.35em',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #D4AF7A 0%, #B8973E 50%, #D4AF7A 100%)',
        'rose-gradient': 'linear-gradient(135deg, #B5174E 0%, #8B1040 100%)',
        'hero-gradient': 'linear-gradient(to right, rgba(26,26,26,0.85) 40%, rgba(26,26,26,0.3) 100%)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'marquee': 'marquee 30s linear infinite',
        'marquee2': 'marquee2 30s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marquee2: {
          '0%': { transform: 'translateX(50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
      },
    },
  },
  plugins: [],
}
