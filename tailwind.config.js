/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#0a0e17',
        'bg-card': '#111827',
        'bg-elevated': '#1a2234',
        accent: {
          DEFAULT: '#3b82f6',
          hover: '#2563eb',
          soft: 'rgba(59, 130, 246, 0.15)',
        },
        'text': '#f1f5f9',
        'text-muted': '#94a3b8',
        border: '#1e293b',
        success: '#22c55e',
      },
      fontFamily: {
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        heading: ['Space Grotesk', 'sans-serif'],
      },
      borderRadius: {
        'card': '12px',
        'card-lg': '20px',
      },
      boxShadow: {
        'card': '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
        'accent': '0 12px 24px -8px rgba(59, 130, 246, 0.5)',
      },
      transitionDuration: {
        'smooth': '300ms',
      },
      transitionTimingFunction: {
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
