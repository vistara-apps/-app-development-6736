/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 50% 98%)',
        accent: 'hsl(175 50% 55%)',
        danger: 'hsl(350 70% 55%)',
        primary: 'hsl(220 70% 50%)',
        success: 'hsl(140 60% 50%)',
        surface: 'hsl(0 0% 100%)',
        warning: 'hsl(40 80% 55%)',
        textPrimary: 'hsl(220 50% 15%)',
        textSecondary: 'hsl(220 50% 40%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(220, 50%, 15%, 0.1)',
        'modal': '0 12px 32px hsla(220, 50%, 15%, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
}