import { colors, spacing, radii, typography } from "./index";
import * as fs from "fs";
import * as path from "path";

// Helper para convertir HEX a RGB
function hexToRgbTuple(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return "0, 0, 0";
  return `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`;
}

// Convertidor específico para HSL (Shadcn UI Standard)
function hexToHslTuple(hex: string): string {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return "0 0% 0%";
  let r = parseInt(result[1], 16) / 255;
  let g = parseInt(result[2], 16) / 255;
  let b = parseInt(result[3], 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0, l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
}

function generateCSS() {
  let cssVariables = ":root {\n";

  // 1. Mapeo para Shadcn Compatibility (HSL)
  cssVariables += `  /* Core Shadcn HSL Variables */\n`;
  cssVariables += `  --background: ${hexToHslTuple(colors.background.light)};\n`;
  cssVariables += `  --foreground: ${hexToHslTuple(colors.text.inverse)};\n`;
  cssVariables += `  --primary: ${hexToHslTuple(colors.primary.base)};\n`;
  cssVariables += `  --primary-foreground: ${hexToHslTuple(colors.primary.text)};\n`;
  cssVariables += `  --secondary: ${hexToHslTuple(colors.secondary.base)};\n`;
  cssVariables += `  --secondary-foreground: ${hexToHslTuple(colors.secondary.text)};\n`;
  cssVariables += `  --destructive: ${hexToHslTuple(colors.danger.base)};\n`;
  cssVariables += `  --destructive-foreground: ${hexToHslTuple("#ffffff")};\n`;
  cssVariables += `  --muted: ${hexToHslTuple(colors.background.subtle)};\n`;
  cssVariables += `  --muted-foreground: ${hexToHslTuple(colors.text.body)};\n`;
  cssVariables += `  --accent: ${hexToHslTuple(colors.background.subtle)};\n`;
  cssVariables += `  --accent-foreground: ${hexToHslTuple(colors.text.heading)};\n`;
  cssVariables += `  --border: ${hexToHslTuple(colors.background.subtle)};\n`;
  cssVariables += `  --input: ${hexToHslTuple(colors.background.subtle)};\n`;
  cssVariables += `  --ring: ${hexToHslTuple(colors.primary.base)};\n`;
  cssVariables += `  --radius: ${radii.md};\n\n`;

  // 2. Mapeo puro exportado (FastIntent Standard)
  cssVariables += `  /* FastIntent Native Variables */\n`;
  for (const [key, value] of Object.entries(colors.accents)) {
    cssVariables += `  --fastintent-accent-${key}: ${value};\n`;
  }
  for (const [key, value] of Object.entries(spacing)) {
    cssVariables += `  --fastintent-space-${key}: ${value};\n`;
  }
  for (const [key, value] of Object.entries(typography.fonts)) {
    cssVariables += `  --fastintent-font-${key}: ${value};\n`;
  }

  cssVariables += `}\n\n`;
  
  // Dark Mode support
  cssVariables += `.dark {\n`;
  cssVariables += `  --background: ${hexToHslTuple(colors.background.dark)};\n`;
  cssVariables += `  --foreground: ${hexToHslTuple(colors.text.heading)};\n`;
  cssVariables += `  --border: ${hexToHslTuple("#27272a")};\n`; 
  cssVariables += `  --input: ${hexToHslTuple("#27272a")};\n`;
  cssVariables += `}\n`;

  const distPath = path.resolve(__dirname, "../dist");
  if (!fs.existsSync(distPath)) fs.mkdirSync(distPath);

  fs.writeFileSync(path.join(distPath, "theme.css"), cssVariables, "utf-8");
  console.log("✅ CSS Variables compiladas con éxito (Shadcn + FastIntent compatibles).");
}

generateCSS();
