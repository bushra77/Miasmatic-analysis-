import { useState, useCallback } from 'react';
import { Upload, X, FileImage } from 'lucide-react';

export function ImageUploader({ onImagesChange }: { onImagesChange: (files: File[]) => void }) {
  const [images, setImages] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files) return;
    const newFiles = Array.from(files).filter(f => f.type.startsWith('image/'));
    const newPreviews = newFiles.map(f => URL.createObjectURL(f));
    
    const updatedFiles = [...images, ...newFiles];
    setImages(updatedFiles);
    setPreviews(prev => [...prev, ...newPreviews]);
    onImagesChange(updatedFiles);
  }, [images, onImagesChange]);

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);
    setImages(newImages);
    setPreviews(newPreviews);
    onImagesChange(newImages);
  };

  return (
    <div className="space-y-4">
      <div 
        className="border-2 border-dashed border-[#252f50] rounded-xl p-8 bg-[#0a0a12] text-center cursor-pointer hover:border-purple-500 transition-colors relative"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); handleFiles(e.dataTransfer.files); }}
      >
        <input 
          type="file" 
          multiple 
          accept="image/*" 
          className="absolute inset-0 opacity-0 cursor-pointer"
          onChange={(e) => handleFiles(e.target.files)}
        />
        <Upload className="mx-auto text-slate-500 mb-2" size={32} />
        <div className="text-sm text-slate-300 font-bold">Drop Case Images</div>
        <div className="text-xs text-slate-500">JPG, PNG, WEBP (Max 8)</div>
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-4 gap-2">
          {previews.map((preview, index) => (
            <div key={index} className="relative aspect-square rounded-lg overflow-hidden border border-[#252f50]">
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
              <button 
                onClick={() => removeImage(index)}
                className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-0.5 hover:bg-red-500 transition-colors"
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
