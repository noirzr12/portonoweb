/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        retro: {
          cream: '#F5F0E1',
          beige: '#E8DFD4',
          brown: '#8B7355',
          darkBrown: '#5D4E37',
          orange: '#D47A2A',
          lightOrange: '#E8A87C',
          teal: '#2A9D8F',
          darkTeal: '#1E7A6E',
          yellow: '#F4D35E',
          red: '#E76F51',
          black: '#2D2D2D',
          white: '#FFFFFF',
        },
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'cursive'],
        retro: ['"Space Mono"', 'monospace'],
        fun: ['"Nunito"', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'slide-infinite',
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'bounce-gentle': 'bounceGentle 2s ease-in-out infinite',
        'rotate-slow': 'rotateSlow 20s linear infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
        'scanline': 'scanline 8s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(40px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        rotateSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
        scanline: {
          '0%': { transform: 'translateY(-100%)' },
          '100%': { transform: 'translateY(100%)' },
        },
      },
      boxShadow: {
        'retro': '4px 4px 0px 0px #5D4E37',
        'retro-lg': '8px 8px 0px 0px #5D4E37',
        'retro-sm': '2px 2px 0px 0px #5D4E37',
        'inner-retro': 'inset 2px 2px 0px 0px #5D4E37, inset -2px -2px 0px 0px #F5F0E1',
      },
      backgroundImage: {
        'retro-grid': 'linear-gradient(rgba(93,78,55,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(93,78,55,0.1) 1px, transparent 1px)',
        'retro-dots': 'radial-gradient(rgba(93,78,55,0.15) 1px, transparent 1px)',
      },
    },
  },
  plugins: [],
}