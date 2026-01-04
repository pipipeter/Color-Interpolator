import React, { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generatePhilosophy } from '../utils/philosophyLogic';

interface Props {
  text: string;
  colorHex: string;
  contrastColor: string;
}

export const ColorPhilosophyExplanation: React.FC<Props> = ({ text, colorHex, contrastColor }) => {
  const philosophy = useMemo(() => generatePhilosophy(colorHex, text), [colorHex, text]);

  if (!text || !philosophy) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={philosophy} // Remount animation when message changes
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 0.6, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        transition={{ 
          delay: 0.8, // Delayed realization
          duration: 1.2, 
          ease: "easeOut" 
        }}
        className="mt-10 font-serif italic text-sm text-center max-w-md px-6 pointer-events-none select-none z-10"
        style={{ color: contrastColor }}
      >
        {philosophy}
      </motion.div>
    </AnimatePresence>
  );
};