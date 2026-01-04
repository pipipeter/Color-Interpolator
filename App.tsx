import React, { useState } from 'react';
import { AmbientField } from './components/AmbientField';
import { InputConsole } from './components/InputConsole';
import { ColorManifest } from './components/ColorManifest';
import { ColorPhilosophyExplanation } from './components/ColorPhilosophyExplanation';
import { useDebounce } from './hooks/useDebounce';
import { useSemanticColor } from './hooks/useSemanticColor';

const App: React.FC = () => {
  // 1. High-frequency input state (controlled component)
  const [inputValue, setInputValue] = useState("");

  // 2. Debounce the input to avoid seizure-inducing color shifts while typing
  // 600ms allows the user to finish a thought before the world changes.
  const debouncedInput = useDebounce(inputValue, 600);

  // 3. The Brain: Convert language to color
  const { color, isComputing } = useSemanticColor(debouncedInput);

  // Determine if we should show the loader on the input immediately or wait
  // We check if current input differs from the one that generated the color
  const isPending = inputValue !== debouncedInput;

  return (
    <AmbientField color={color}>
      
      {/* The Central Interface */}
      <InputConsole 
        value={inputValue}
        onChange={setInputValue}
        contrastColor={color.contrastText}
        isThinking={isPending || isComputing}
      />

      {/* The Poetic Annotation (Rendered 40px below the divider) */}
      <ColorPhilosophyExplanation 
        text={debouncedInput} 
        colorHex={color.hex} 
        contrastColor={color.contrastText} 
      />

      {/* The Data Readout */}
      {inputValue && (
        <ColorManifest color={color} />
      )}

      {/* Footer / Attribution */}
      <div 
        className="absolute bottom-6 left-8 font-serif italic text-xs opacity-30 pointer-events-none"
        style={{ color: color.contrastText }}
      >
        Ludwig v1.0 • Logic of the Void
      </div>

    </AmbientField>
  );
};

export default App;