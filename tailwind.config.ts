import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#f7faf6",
        "surface-main": "#FAFAF9",
        "surface-card": "#FFFFFF",
        "surface-container": "#ecefeb",
        "surface-container-low": "#f1f4f0",
        "surface-container-lowest": "#ffffff",
        primary: "#004532",
        "primary-container": "#065f46",
        "primary-fixed": "#a6f2d1",
        "primary-fixed-dim": "#8bd6b6",
        secondary: "#904d00",
        "secondary-container": "#fe932c",
        tertiary: "#333f39",
        "text-primary": "#1C1917",
        "text-muted": "#57534E",
        "status-transparency": "#0284C7",
        outline: "#6f7973",
        "outline-variant": "#bec9c2"
      },
      fontFamily: {
        display: ["var(--font-plus-jakarta)", "ui-sans-serif", "system-ui"],
        body: ["var(--font-inter)", "ui-sans-serif", "system-ui"]
      },
      maxWidth: {
        container: "1200px"
      },
      borderRadius: {
        sm: "0.25rem",
        DEFAULT: "0.5rem",
        md: "0.5rem",
        lg: "0.5rem",
        xl: "0.5rem"
      }
    }
  },
  plugins: []
};

export default config;
