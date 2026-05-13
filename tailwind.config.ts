import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "#F8FAFC",
        "surface-main": "#FBFFFD",
        "surface-card": "#FFFFFF",
        "surface-container": "#CCFBF1",
        "surface-container-low": "#F0FDFA",
        "surface-container-lowest": "#ffffff",
        primary: "#14B8A6",
        "primary-container": "#0F9488",
        "primary-fixed": "#CCFBF1",
        "primary-fixed-dim": "#5EEAD4",
        secondary: "#FBBF24",
        "secondary-container": "#FBBF24",
        tertiary: "#0F172A",
        "text-primary": "#0F172A",
        "text-muted": "#475569",
        "status-transparency": "#8B5CF6",
        outline: "#5EEAD4",
        "outline-variant": "#B9EFE7"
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
