import React from 'react';
import { motion } from 'framer-motion';
import { SemanticColor } from '../types';
import { Copy } from 'lucide-react';

interface ColorManifestProps {
  color: SemanticColor;
}

export const ColorManifest: React.FC<ColorManifestProps> = ({ color }) => {
  const [copied, setCopied] = React.useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="absolute bottom-8 right-8 flex flex-col items-end space-y-4 pointer-events-none"
      initial="hidden"
      animate="visible"
      transition={{ staggerChildren: 0.1 }}
    >
      <DataRow 
        label="HEX" 
        value={color.hex} 
        contrast={color.contrastText} 
        onCopy={() => handleCopy(color.hex, 'HEX')}
        wasCopied={copied === 'HEX'}
      />
      <DataRow 
        label="OKLCH" 
        value={color.oklch} 
        contrast={color.contrastText}
        onCopy={() => handleCopy(color.oklch, 'OKLCH')}
        wasCopied={copied === 'OKLCH'}
      />
    </motion.div>
  );
};

const DataRow: React.FC<{
  label: string; 
  value: string; 
  contrast: string;
  onCopy: () => void;
  wasCopied: boolean;
}> = ({ label, value, contrast, onCopy, wasCopied }) => (
  <motion.div 
    variants={{ hidden: { opacity: 0, x: 10 }, visible: { opacity: 1, x: 0 } }}
    className="group flex items-center space-x-4 pointer-events-auto cursor-pointer"
    onClick={onCopy}
  >
    <span 
      className="font-mono text-xs tracking-widest opacity-40 transition-opacity group-hover:opacity-100"
      style={{ color: contrast }}
    >
      {wasCopied ? 'COPIED' : label}
    </span>
    <div 
      className="font-mono text-sm border-b border-transparent group-hover:border-current transition-all pb-0.5 flex items-center gap-2"
      style={{ color: contrast }}
    >
      {value.toUpperCase()}
      <Copy size={12} className="opacity-0 group-hover:opacity-50" />
    </div>
  </motion.div>
);
