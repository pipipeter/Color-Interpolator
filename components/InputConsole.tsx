import React, { useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity } from 'lucide-react';

interface InputConsoleProps {
  value: string;
  onChange: (val: string) => void;
  contrastColor: string;
  isThinking: boolean;
}

export const InputConsole: React.FC<InputConsoleProps> = ({ 
  value, 
  onChange, 
  contrastColor,
  isThinking 
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Focus on mount for immediate immersion
    inputRef.current?.focus();
  }, []);

  return (
    <div className="relative z-10 flex flex-col items-center justify-center w-full max-w-2xl px-6">
      
      {/* Philosophical Prompt */}
      <motion.label 
        htmlFor="semantic-input"
        className="font-serif italic text-sm mb-4 tracking-wide opacity-60"
        style={{ color: contrastColor }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ delay: 0.5 }}
      >
        "The meaning of a word is its use in the language."
      </motion.label>

      {/* The Input Field */}
      <div className="relative w-full group">
        <input
          ref={inputRef}
          id="semantic-input"
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Define a feeling..."
          className="w-full bg-transparent border-b-2 border-white/20 text-center font-serif text-4xl md:text-6xl py-4 focus:outline-none focus:border-white/40 transition-colors placeholder:text-white/10 placeholder:font-light"
          style={{ 
            color: contrastColor, 
            borderColor: `${contrastColor}33` // 20% opacity hex
          }}
          autoComplete="off"
          spellCheck="false"
        />
        
        {/* Subtle Activity Indicator */}
        <AnimatePresence>
          {isThinking && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8"
            >
              <Activity 
                size={20} 
                className="animate-pulse opacity-50" 
                style={{ color: contrastColor }} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative logic lines */}
      <div className="w-px h-16 bg-gradient-to-b from-white/20 to-transparent mt-8" style={{ backgroundColor: `${contrastColor}20` }} />
    </div>
  );
};