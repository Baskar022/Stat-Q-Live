/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#f8fafc",          // slate-50
        foreground: "#0f172a",          // slate-900
        card: "#ffffff",
        border: "#e2e8f0",              // slate-200
        secondary: "#f1f5f9",           // slate-100
        primary: "#2563eb",             // blue-600
        "primary-foreground": "#ffffff",
        "muted-foreground": "#64748b",  // slate-500
        warning: "#d97706",             // amber-600
        "warning-bg": "#fef3c7",        // amber-100
        "warning-foreground": "#92400e",
        success: "#16a34a",             // green-600
        ring: "#2563eb",
      },
    },
  },
  plugins: [],
}