import React from 'react';
import { IconArrowCounterClockwise } from './Icons';

interface AdjustmentControlsProps {
  brightness: number;
  contrast: number;
  onBrightnessChange: (value: number) => void;
  onContrastChange: (value: number) => void;
  onReset: () => void;
}

export const AdjustmentControls: React.FC<AdjustmentControlsProps> = ({
  brightness,
  contrast,
  onBrightnessChange,
  onContrastChange,
  onReset,
}) => {
  return (
    <div className="bg-gray-700/50 rounded-lg p-4 space-y-4 w-full">
      <div className="flex justify-between items-center">
        <h4 className="font-semibold text-gray-300">Justeringar</h4>
        <button 
            onClick={onReset} 
            className="flex items-center gap-1 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
            title="Återställ justeringar"
            aria-label="Återställ ljusstyrka och kontrast"
        >
            <IconArrowCounterClockwise className="w-4 h-4" />
            Återställ
        </button>
      </div>
      <div className="space-y-3">
        {/* Brightness Slider */}
        <div>
          <label htmlFor="brightness" className="block text-sm font-medium text-gray-400 mb-1">
            Ljusstyrka: <span className="font-mono text-indigo-300">{brightness}%</span>
          </label>
          <input
            id="brightness"
            type="range"
            min="50"
            max="150"
            value={brightness}
            onChange={(e) => onBrightnessChange(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            aria-label="Ljusstyrka"
          />
        </div>

        {/* Contrast Slider */}
        <div>
          <label htmlFor="contrast" className="block text-sm font-medium text-gray-400 mb-1">
            Kontrast: <span className="font-mono text-indigo-300">{contrast}%</span>
          </label>
          <input
            id="contrast"
            type="range"
            min="50"
            max="150"
            value={contrast}
            onChange={(e) => onContrastChange(parseInt(e.target.value, 10))}
            className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            aria-label="Kontrast"
          />
        </div>
      </div>
    </div>
  );
};