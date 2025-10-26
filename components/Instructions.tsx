import React from 'react';
import { IconPhotoEdit, IconSparkles, IconCut } from './Icons';

export const Instructions: React.FC = () => {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 text-center space-y-6">
      <h2 className="text-2xl font-bold text-indigo-300">Välkommen till AI Foto Magiker!</h2>
      <p className="text-gray-300 max-w-2xl mx-auto">
        Förvandla dina foton med kraften av AI. Följ dessa enkla steg för att komma igång:
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left pt-4">
        
        {/* Step 1 */}
        <div className="bg-gray-800 p-4 rounded-lg flex items-start gap-4">
          <div className="flex-shrink-0 bg-indigo-600/30 text-indigo-300 rounded-full h-10 w-10 flex items-center justify-center font-bold text-lg">
            1
          </div>
          <div>
            <h3 className="font-semibold text-white mb-1">Ladda upp en bild</h3>
            <p className="text-sm text-gray-400">
              Klicka på rutan nedan för att välja en bild från din dator eller telefon.
            </p>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-gray-800 p-4 rounded-lg flex items-start gap-4">
          <div className="flex-shrink-0 bg-indigo-600/30 text-indigo-300 rounded-full h-10 w-10 flex items-center justify-center font-bold text-lg">
            2
          </div>
          <div>
            <h3 className="font-semibold text-white mb-1">Välj redigering</h3>
            <p className="text-sm text-gray-400">
              Välj vad du vill ändra, t.ex. <span className="text-indigo-400">Frisyr</span> eller <span className="text-indigo-400">Bakgrund</span>.
            </p>
          </div>
        </div>
        
        {/* Step 3 */}
        <div className="bg-gray-800 p-4 rounded-lg flex items-start gap-4">
          <div className="flex-shrink-0 bg-indigo-600/30 text-indigo-300 rounded-full h-10 w-10 flex items-center justify-center font-bold text-lg">
            3
          </div>
          <div>
            <h3 className="font-semibold text-white mb-1">Beskriv & Generera</h3>
            <p className="text-sm text-gray-400">
              Skriv en kort text, t.ex. <span className="font-mono text-indigo-400">"black ponytail"</span>, och tryck sedan på "Skapa magi"-knappen.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
