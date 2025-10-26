
import React from 'react';
import { IconPhotoEdit, IconSparkles } from './Icons';

interface HeaderProps {
    onReset: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset }) => {
  return (
    <header className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <IconSparkles className="w-8 h-8 text-indigo-400" />
          <h1 className="text-2xl font-bold tracking-tight text-white">
            AI Foto <span className="text-indigo-400">Magiker</span>
          </h1>
        </div>
        <button 
            onClick={onReset}
            className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
        >
            <IconPhotoEdit className="w-5 h-5" />
            Ny redigering
        </button>
      </div>
    </header>
  );
};
