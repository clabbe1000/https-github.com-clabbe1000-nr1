import React, { useRef } from 'react';
import { IconUpload } from './Icons';

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  image: string | null;
  title: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload, image, title }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={`bg-gray-800 border-2 border-dashed border-gray-600 rounded-xl p-6 text-center transition-all duration-300 hover:border-indigo-500 hover:bg-gray-800/50 cursor-pointer ${image ? '' : 'col-span-1 md:col-span-2'}`} onClick={handleClick}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/png, image/jpeg, image/webp"
      />
      {image ? (
        <div className="relative group">
            <img src={image} alt="Uppladdad bild" className="w-full max-h-96 object-contain rounded-lg shadow-lg" />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                <span className="text-white text-lg font-semibold">Klicka för att byta</span>
            </div>
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center space-y-4 h-64">
          <IconUpload className="w-12 h-12 text-gray-500" />
          <h3 className="text-xl font-semibold text-white">{title}</h3>
          <p className="text-gray-400">Dra och släpp eller klicka här</p>
          <p className="text-xs text-gray-500">PNG, JPG, WEBP</p>
        </div>
      )}
    </div>
  );
};