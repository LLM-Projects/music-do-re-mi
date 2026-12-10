// tailwind.config.ts
// Tailwind CSS settings: which files to scan for class names, the theme colours,
// and the custom animations used around the site (float, wave, fade-in,
// slide-up, bounce-in). No fixes were needed in this file.
import type { Config } from "tailwindcss"

const config = {
  // Dark mode is switched by the "dark" class on <html> (see components/theme-provider.tsx)
  darkMode: ["class"],
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
    "./src/**/*.{ts,tsx}",
    "*.{js,ts,jsx,tsx,mdx}",
  ],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // Theme colour names; hsl(var(--x)) reads the variables defined in app/globals.css
      colors: {
        // The site's pink/rose colour. Values come from the accent chosen in
        // data/theme.ts (see lib/accent.ts), so changing it recolours every
        // `rose-*` class on the site. <alpha-value> keeps things like `bg-rose-50/20` working.
        rose: Object.fromEntries(
          ["50","100","200","300","400","500","600","700","800","900","950"].map((s) => [
            s,
            `rgb(var(--accent-${s}) / <alpha-value>)`,
          ])
        ),
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      // keyframes = the steps of each animation; "animation" below sets duration/easing
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        float: {
          "0%": { transform: "translateY(0) rotate(0deg)", opacity: "0" },
          "10%": { opacity: "0.5" },
          "90%": { opacity: "0.5" },
          "100%": { transform: "translateY(-100vh) rotate(720deg)", opacity: "0" },
        },
        "float-slow": {
          "0%": { transform: "translateY(0) scale(1)", opacity: "0.2" },
          "50%": { transform: "translateY(-40vh) scale(1.5)", opacity: "0.5" },
          "100%": { transform: "translateY(-80vh) scale(1)", opacity: "0" },
        },
        wave: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-5px)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "bounce-in": {
          "0%": { opacity: "0", transform: "scale(0.8)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        float: "float linear infinite",
        "float-slow": "float-slow 20s ease-in-out infinite",
        wave: "wave 2s ease-in-out infinite",
        "fade-in": "fade-in 1s ease-out forwards",
        "slide-up": "slide-up 1s ease-out forwards",
        "bounce-in": "bounce-in 1s ease-out forwards",
      },
    },
  },
  plugins: [require("tailwindcss-animate")], // powers the open/close animations of the shadcn/ui components
} satisfies Config

export default config
