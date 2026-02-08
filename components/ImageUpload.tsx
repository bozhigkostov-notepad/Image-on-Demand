
import React, { useRef } from 'react';

interface ImageUploadProps {
  onImageSelected: (base64: string) => void;
  currentImage: string | null;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ onImageSelected, currentImage }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelected(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="w-full flex flex-col items-center gap-4 p-6 glass rounded-2xl border-dashed border-2 border-slate-600 hover:border-indigo-500 transition-all cursor-pointer"
         onClick={() => fileInputRef.current?.click()}>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />
      
      {currentImage ? (
        <div className="relative group w-full h-48 sm:h-64 rounded-xl overflow-hidden shadow-2xl">
          <img src={currentImage} alt="Product Source" className="w-full h-full object-contain bg-slate-900" />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
            <span className="text-white font-medium">Click to Change Product Photo</span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col items-center py-10 text-slate-400">
          <svg className="w-12 h-12 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          <p className="text-lg font-semibold text-slate-200">Upload Product Image</p>
          <p className="text-sm">Drag and drop or click to browse</p>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
