import chroma from 'chroma-js';
import { SemanticColor } from '../types';

/**
 * The "Brain" of the operation.
 * Converts language into a visual phenomenon deterministically.
 */

// DJB2 Hash function for good distribution
const hashString = (str: string): number => {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  return Math.abs(hash);
};

// Logic: Cold Morandi
// Morandi colors are characterized by low saturation and subtle hue shifts.
// We use OKLCH for perceptually uniform generation.
export const generateSemanticColor = (input: string): SemanticColor => {
  if (!input.trim()) {
    // Default state: The Void (Deep Zinc)
    const voidColor = chroma('#18181b'); // zinc-950
    return {
      hex: voidColor.hex(),
      hsl: voidColor.css('hsl'),
      oklch: 'oklch(0.15 0.02 240)', // Manual approx
      contrastText: '#e4e4e7', // zinc-200
      accent: '#3f3f46', // zinc-700
    };
  }

  const hash = hashString(input.toLowerCase().trim());
  
  // 1. Hue: 0-360 derived from hash
  const hue = hash % 360;

  // 2. Lightness: Restricted to 0.3 (Deep) to 0.85 (Mist)
  // We avoid absolute black or white to maintain the "painterly" feel.
  const lightness = 0.3 + (hash % 55) / 100;

  // 3. Chroma (Saturation): Very low for Morandi effect.
  // Range 0.01 (Grey) to 0.10 (Muted Color). NEVER Neon.
  const chromaValue = 0.01 + (hash % 9) / 100;

  const color = chroma.oklch(lightness, chromaValue, hue);
  
  // Desaturate slightly more if the resulting RGB is too punchy (failsafe)
  const finalColor = color.desaturate(0.5);

  // Determine contrast text based on luminance
  // If background is dark, text is zinc-100; if light, text is zinc-900.
  const contrastText = finalColor.luminance() > 0.4 ? '#18181b' : '#f4f4f5';

  // Generate an accent color (slightly lighter/darker variation)
  const accent = finalColor.luminance() > 0.4 
    ? finalColor.darken(1.5) 
    : finalColor.brighten(1.5);

  return {
    hex: finalColor.hex(),
    hsl: finalColor.css('hsl'),
    oklch: `oklch(${lightness.toFixed(3)} ${chromaValue.toFixed(3)} ${hue.toFixed(1)})`,
    contrastText,
    accent: accent.hex(),
  };
};