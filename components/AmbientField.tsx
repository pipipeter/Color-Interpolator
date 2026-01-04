import React from 'react';
import { motion } from 'framer-motion';
import { SemanticColor } from '../types';

interface AmbientFieldProps {
  color: SemanticColor;
  children: React.ReactNode;
}

export const AmbientField: React.FC<AmbientFieldProps> = ({ color, children }) => {
  return (
    <motion.div
      className="relative w-screen h-screen flex flex-col items-center justify-center overflow-hidden"
      animate={{
        backgroundColor: color.hex,
      }}
      transition={{
        // Spring physics for "buttery smooth" organic feel
        // Stiffness/Damping calibrated for a heavy liquid feel
        type: "spring",
        stiffness: 40,
        damping: 20,
        mass: 1.5,
      }}
    >
      {/* Noise Texture for Industrial/Natural feel */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
        style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }} 
      />
      
      {/* Inner vignette using radial gradient */}
      <div className="absolute inset-0 bg-radial-gradient from-transparent to-black/10 pointer-events-none" />

      {children}
    </motion.div>
  );
};
