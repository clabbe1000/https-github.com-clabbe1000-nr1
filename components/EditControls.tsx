
import React from 'react';
import type { EditMode } from '../types';
import { IconFaceId, IconShirt, IconPalette, IconCut, IconLandscape, IconSparkles } from './Icons';

interface EditControlsProps {
  editMode: EditMode;
  setEditMode: (mode: EditMode) => void;
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

const editOptions: { mode: NonNullable<EditMode>; label: string; icon: React.ReactNode }[] = [
  { mode: 'faceSwap', label: 'Byt Ansikte', icon: <IconFaceId className="w-6 h-6" /> },
  { mode: 'hairstyle', label: 'Frisyr', icon: <IconCut className="w-6 h-6" /> },
  { mode: 'eyeColor', label: 'Ögonfärg', icon: <IconPalette className="w-6 h-6" /> },
  { mode: 'clothes', label: 'Kläder', icon: <IconShirt className="w-6 h-6" /> },
  { mode: 'background', label: 'Bakgrund', icon: <IconLandscape className="w-6 h-6" /> },
];

export const EditControls: React.FC<EditControlsProps> = ({ editMode, setEditMode, prompt, setPrompt, onGenerate, isLoading }) => {
  return (
    <div className="bg-gray-800 rounded-xl p-6 space-y-6 shadow-2xl">
      <div>
        <h3 className="text-lg font-semibold mb-3 text-indigo-300">1. Välj redigeringsläge</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {editOptions.map((option) => (
            <button
              key={option.mode}
              onClick={() => setEditMode(option.mode)}
              className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg border-2 transition-all duration-200 ${
                editMode === option.mode
                  ? 'bg-indigo-600 border-indigo-500 text-white scale-105 shadow-lg'
                  : 'bg-gray-700 border-gray-600 hover:bg-gray-600 hover:border-gray-500'
              }`}
            >
              {option.icon}
              <span className="text-sm font-medium">{option.label}</span>
            </button>
          ))}
        </div>
      </div>
      
      {editMode && editMode !== 'faceSwap' && (
        <div>
          <h3 className="text-lg font-semibold mb-3 text-indigo-300">2. Beskriv din ändring</h3>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder={`t.ex. "blont lockigt hår" eller "en sandstrand i solnedgången"`}
            className="w-full h-24 p-3 bg-gray-900 border border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
            disabled={isLoading}
          />
        </div>
      )}

      {editMode && (
          <div>
              <h3 className="text-lg font-semibold mb-3 text-indigo-300">{editMode !== 'faceSwap' ? '3. Generera!' : '2. Generera!'}</h3>
            <button
              onClick={onGenerate}
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-4 rounded-lg transition-all duration-200 disabled:bg-indigo-900 disabled:cursor-not-allowed disabled:text-gray-400"
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Genererar...
                </>
              ) : (
                <>
                  <IconSparkles className="w-6 h-6"/>
                  Skapa magi
                </>
              )}
            </button>
          </div>
      )}
    </div>
  );
};
