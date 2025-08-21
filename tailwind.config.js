/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF4500', // Deep Orange for Seblak
        secondary: '#FFD700', // Gold for accent
        dark: '#2C3E50', // Dark blue-grey for text/background
        light: '#ECF0F1', // Light grey for background
        accent: '#E74C3C', // Red for spicy feel
        textDark: '#34495E',
        textLight: '#FDFEFE',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Montserrat', 'sans-serif'], // A more prominent font for headings
      },
      keyframes: {
        'fade-in-up': {
          '0%': {
            opacity: '0',
            transform: 'translateY(20px)',
          },
          '100%': {
            opacity: '1',
            transform: 'translateY(0)',
          },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out forwards',
      },
    },
  },
  plugins: [],
}