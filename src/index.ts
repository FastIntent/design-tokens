/**
 * 💎 FASTITENT DESIGN TOKENS (Single Source of Truth)
 * 
 * Este archivo centraliza los valores atómicos de la marca. 
 * ¡Cualquier cambio aquí se refleja en todo el ecosistema!
 */

export const colors = {
  primary: {
    base: "#4f46e5", // Indigo 600
    hover: "#4338ca",
    text: "#ffffff"
  },
  secondary: {
    base: "#10b981", // Emerald 500
    hover: "#059669",
    text: "#ffffff"
  },
  danger: {
    base: "#ef4444", // Red 500
    hover: "#dc2626"
  },
  background: {
    light: "#ffffff",
    dark: "#09090b", // Zinc 950
    subtle: "#18181b" // Zinc 900
  },
  text: {
    heading: "#ffffff",
    body: "#a1a1aa", // Zinc 400
    inverse: "#09090b"
  },
  accents: {
    orange: "#f97316",
    blue: "#3b82f6",
    pink: "#ec4899"
  }
};

export const spacing = {
  none: "0px",
  xs: "4px",
  sm: "8px",
  md: "16px",
  lg: "32px",
  xl: "64px",
  "2xl": "128px"
};

export const radii = {
  none: "0px",
  sm: "4px",
  md: "8px",
  lg: "16px",
  xl: "32px",
  full: "9999px"
};

export const typography = {
  fonts: {
    sans: "'Inter', sans-serif",
    mono: "'JetBrains Mono', monospace"
  },
  sizes: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem"
  },
  weights: {
    light: 300,
    normal: 400,
    medium: 500,
    bold: 700,
    black: 900
  }
};
