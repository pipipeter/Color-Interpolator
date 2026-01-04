import chroma from 'chroma-js';

/**
 * Generates a Wang Kar-wai style philosophical explanation 
 * based on the intersection of language and color.
 */
export const generatePhilosophy = (hex: string, text: string): string => {
  if (!text.trim()) return "";
  
  const color = chroma(hex);
  const hue = color.get('hsl.h'); // 0-360
  const sat = color.get('hsl.s'); // 0-1
  
  const lowerText = text.toLowerCase();
  // Rudimentary keyword check for "Happy" vibe in English and Chinese
  const happyKeywords = ['happy', 'joy', 'love', 'fun', 'smile', '开心', '快乐', '幸福'];
  const isHappy = happyKeywords.some(keyword => lowerText.includes(keyword));

  // Case 1: Rational Joy Paradox (Cool Colors + Happy Text)
  // Hue 200 (Cyan-Blue) to 260 (Blue-Purple)
  if (isHappy && hue >= 200 && hue <= 260) {
    return "真正的快乐不是喧嚣的金色，而是风暴过后的宁静之蓝。它是理性的回甘。";
  }

  // Case 2: The Structure (Low Saturation)
  // Purely structural, devoid of heat.
  if (sat < 0.2) {
    return "在这个维度里，情绪被剥离了燥热，只剩下像岩石一样永恒的骨架。";
  }

  // Case 3: The Memory (Warm/Earth Colors)
  // Hue 0-60 (Red->Yellow) or 330-360 (Pink->Red)
  if (!Number.isNaN(hue) && (hue < 60 || hue > 330)) {
    return "记忆的温度，就像冬日里最后一杯冷却的咖啡。";
  }

  // Default
  return "颜色是语言的影子。";
};