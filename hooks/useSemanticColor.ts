import { useState, useEffect, useMemo } from 'react';
import { generateSemanticColor } from '../utils/colorLogic';
import { SemanticColor } from '../types';

/**
 * Orchestrates the translation of language to color.
 * Handles the "Thinking" state and race conditions.
 */
export const useSemanticColor = (input: string) => {
  // Initialize with the "Void" state
  const [color, setColor] = useState<SemanticColor>(generateSemanticColor(""));
  const [isComputing, setIsComputing] = useState(false);

  useEffect(() => {
    // If input is empty, revert immediately to void without heavy processing
    if (!input) {
      setColor(generateSemanticColor(""));
      setIsComputing(false);
      return;
    }

    setIsComputing(true);
    
    // Simulate the "heaviness" of semantic processing, or just
    // ensure the UI has a moment to breathe.
    // In a real app with expensive math, this would be a web worker.
    // Here we use a microtask-like delay to ensure smooth main thread.
    const timer = setTimeout(() => {
      const newColor = generateSemanticColor(input);
      setColor(newColor);
      setIsComputing(false);
    }, 50); // Small buffer for "buttery" feeling logic

    return () => clearTimeout(timer);
  }, [input]);

  return { color, isComputing };
};