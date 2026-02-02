/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        'void-brown': '#3A2A1F',
        'void-secondary': '#6B4F3F',
        'void-accent': '#FAF6F1',
        'void-text': '#1C1C1C'
      },
      fontFamily: {
        heading: ['Syncopate', 'sans-serif'],
        body: ['Space Grotesk', 'sans-serif']
      },
      letterSpacing: {
        wide: '0.15em',
        wider: '0.2em',
        widest: '0.3em'
      }
    }
  },
  plugins: []
};
