import React, { useState } from 'react';
import { IconDownload, IconArrowRight } from './Icons';
import { AdjustmentControls } from './AdjustmentControls';


interface ImageViewerProps {
  originalImage: string | null;
  editedImage: string | null;
}

export const ImageViewer: React.FC<ImageViewerProps> = ({ originalImage, editedImage }) => {
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);

  if (!editedImage) return null;

  const resetAdjustments = () => {
    setBrightness(100);
    setContrast(100);
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 space-y-6 shadow-2xl">
        <h2 className="text-2xl font-bold text-center text-indigo-300">Resultat</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            <div className="flex flex-col items-center gap-2">
                <h3 className="font-semibold text-gray-400">Före</h3>
                {originalImage && <img src={originalImage} alt="Original" className="w-full rounded-lg shadow-md" />}
            </div>

            <div className="hidden md:flex justify-center">
                <IconArrowRight className="w-12 h-12 text-indigo-500" />
            </div>

            <div className="flex flex-col items-center gap-4">
                <h3 className="font-semibold text-indigo-400">Efter</h3>
                <img 
                    src={editedImage} 
                    alt="Redigerad" 
                    className="w-full rounded-lg shadow-lg border-2 border-indigo-500 transition-all duration-200"
                    style={{ filter: `brightness(${brightness}%) contrast(${contrast}%)` }}
                />
                <AdjustmentControls
                    brightness={brightness}
                    contrast={contrast}
                    onBrightnessChange={setBrightness}
                    onContrastChange={setContrast}
                    onReset={resetAdjustments}
                />
            </div>

        </div>
        <div className="mt-6 flex justify-center">
            <a
            href={editedImage}
            download="edited-image.png"
            className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded-lg transition-colors"
            >
                <IconDownload className="w-5 h-5"/>
                Ladda ner
            </a>
        </div>
    </div>
  );
};