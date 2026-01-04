export interface SemanticColor {
  hex: string;
  hsl: string;
  oklch: string;
  contrastText: string;
  // A muted accent color derived from the primary
  accent: string;
}

export interface ProcessingState {
  isThinking: boolean;
  lastInput: string;
}
