/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF6F0',
        alabaster: '#F3ECE2',
        champagne: '#C59B5F',
        'champagne-light': '#DFC394',
        'rose-quartz': '#D49A9A',
        'rose-blush': '#EEDAD6',
        velvet: '#2C161D',
        'velvet-deep': '#1B0D12',
        espresso: '#2A2124',
        taupe: '#6E5D62',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Great Vibes"', 'cursive'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        editorial: '0 24px 60px -15px rgba(44, 22, 29, 0.12)',
        'editorial-lg': '0 32px 80px -20px rgba(44, 22, 29, 0.2)',
        gold: '0 12px 32px -8px rgba(197, 155, 95, 0.3)',
      },
    },
  },
  plugins: [],
};
