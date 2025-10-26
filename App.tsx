import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { EditControls } from './components/EditControls';
import { ImageViewer } from './components/ImageViewer';
import { Spinner } from './components/Spinner';
import { Instructions } from './components/Instructions';
import { editImage } from './services/geminiService';
import type { EditMode } from './types';
import { fileToBase64 } from './utils/fileUtils';

const App: React.FC = () => {
  const [image1, setImage1] = useState<string | null>(null);
  const [image2, setImage2] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(() => localStorage.getItem('lastEditedImage'));
  const [prompt, setPrompt] = useState('');
  const [editMode, setEditMode] = useState<EditMode>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (editedImage) {
      localStorage.setItem('lastEditedImage', editedImage);
    }
  }, [editedImage]);

  const handleImage1Upload = async (file: File) => {
    try {
      const base64 = await fileToBase64(file);
      setImage1(base64);
      setEditedImage(null);
      localStorage.removeItem('lastEditedImage');
      setError(null);
    } catch (err) {
      setError('Kunde inte ladda upp bild 1.');
    }
  };

  const handleImage2Upload = async (file: File) => {
    try {
      const base64 = await fileToBase64(file);
      setImage2(base64);
      setEditedImage(null);
      localStorage.removeItem('lastEditedImage');
      setError(null);
    } catch (err) {
      setError('Kunde inte ladda upp bild 2.');
    }
  };
  
  const constructFullPrompt = useCallback(() => {
    switch (editMode) {
      case 'faceSwap':
        return 'Byt ansiktena på personerna i dessa två bilder. Behåll resten av bilderna så lika originalen som möjligt.';
      case 'hairstyle':
        return `Byt frisyren på personen i bilden. Den nya frisyren ska vara: ${prompt}. Behåll resten av bilden så lik originalet som möjligt.`;
      case 'eyeColor':
        return `Byt ögonfärgen på personen i bilden. Den nya ögonfärgen ska vara: ${prompt}. Fokusera endast på ögonen och behåll resten av ansiktet och bilden så lik originalet som möjligt.`;
      case 'clothes':
        return `Byt kläderna på personen i bilden. De nya kläderna ska vara: ${prompt}. Behåll personen och bakgrunden så lika originalet som möjligt.`;
      case 'background':
        return `Byt ut bakgrunden i bilden. Den nya bakgrunden ska vara: ${prompt}. Behåll personen i förgrunden så lik originalet som möjligt.`;
      default:
        return prompt;
    }
  }, [editMode, prompt]);


  const handleGenerate = async () => {
    if (!editMode || !image1) {
      setError('Vänligen ladda upp en bild och välj ett redigeringsläge.');
      return;
    }
    if (editMode === 'faceSwap' && !image2) {
      setError('Vänligen ladda upp en andra bild för att byta ansikten.');
      return;
    }
    if (editMode !== 'faceSwap' && !prompt) {
      setError('Vänligen ange en beskrivning för redigeringen.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setEditedImage(null);
    localStorage.removeItem('lastEditedImage');

    try {
      const fullPrompt = constructFullPrompt();
      const images: string[] = [image1];
      if (editMode === 'faceSwap' && image2) {
        images.push(image2);
      }
      
      const result = await editImage(fullPrompt, images);
      setEditedImage(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'Ett okänt fel inträffade.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const resetState = () => {
      setImage1(null);
      setImage2(null);
      setEditedImage(null);
      setPrompt('');
      setEditMode(null);
      setError(null);
      setIsLoading(false);
      localStorage.removeItem('lastEditedImage');
  }

  return (
    <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
      <Header onReset={resetState} />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto flex flex-col gap-8">
          
          {error && (
            <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative" role="alert">
              <strong className="font-bold">Fel: </strong>
              <span className="block sm:inline">{error}</span>
            </div>
          )}

          {!image1 && <Instructions />}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <ImageUploader onImageUpload={handleImage1Upload} image={image1} title="Ladda upp bild" />
            {editMode === 'faceSwap' && <ImageUploader onImageUpload={handleImage2Upload} image={image2} title="Originalbild 2"/>}
          </div>

          {image1 && (
            <EditControls
              editMode={editMode}
              setEditMode={setEditMode}
              prompt={prompt}
              setPrompt={setPrompt}
              onGenerate={handleGenerate}
              isLoading={isLoading}
            />
          )}

          {isLoading && <Spinner />}
          
          {editedImage && (
            <ImageViewer originalImage={image1} editedImage={editedImage} />
          )}

        </div>
      </main>
    </div>
  );
};

export default App;