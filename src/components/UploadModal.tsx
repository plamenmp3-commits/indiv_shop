import React, { useState, useRef, useEffect } from 'react';
import { X, UploadCloud, Check, Sparkles } from 'lucide-react';
import { DESIGNS } from '../utils';

interface UploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUpload: (file: File, designStyle?: string) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ isOpen, onClose, onUpload }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [withDesign, setWithDesign] = useState(false);
  const [selectedDesign, setSelectedDesign] = useState<string>(DESIGNS[0].id);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setSelectedFile(null);
        if (previewUrl) URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
        setWithDesign(false);
        setSelectedDesign(DESIGNS[0].id);
      }, 300);
    }
  }, [isOpen]);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleConfirm = () => {
    if (selectedFile) {
      onUpload(selectedFile, withDesign ? selectedDesign : undefined);
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm p-0 sm:p-4 transition-opacity">
      <div className="bg-white w-full max-w-md rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <h2 className="text-xl font-bold text-gray-900">Загрузить принт</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto">
          {!selectedFile ? (
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-3xl p-10 flex flex-col items-center justify-center gap-4 cursor-pointer transition-colors ${
                isDragging ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center text-indigo-500">
                <UploadCloud className="w-8 h-8" />
              </div>
              <div className="text-center">
                <p className="text-base font-medium text-gray-900">Нажмите или перетащите файл</p>
                <p className="text-sm text-gray-500 mt-1">PNG, JPG до 10MB</p>
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
            </div>
          ) : (
            <div className="flex flex-col gap-6">
              <div className="w-full aspect-square bg-gray-100 rounded-2xl overflow-hidden border border-gray-200 flex items-center justify-center relative">
                <img 
                  src={previewUrl!} 
                  alt="Preview" 
                  className="max-w-full max-h-full object-contain transition-all duration-300"
                  style={{ filter: withDesign ? DESIGNS.find(d => d.id === selectedDesign)?.filter : 'none' }}
                />
                <button 
                  onClick={() => {
                    setSelectedFile(null);
                    setPreviewUrl(null);
                  }}
                  className="absolute top-2 right-2 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-600 hover:bg-white shadow-sm"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <label className="flex items-center gap-3 cursor-pointer bg-indigo-50 p-4 rounded-2xl border border-indigo-100 hover:bg-indigo-100 transition-colors">
                <input
                  type="checkbox"
                  checked={withDesign}
                  onChange={(e) => setWithDesign(e.target.checked)}
                  className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-indigo-300"
                />
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-indigo-600" />
                  <span className="font-bold text-indigo-900">+ Дизайн</span>
                </div>
              </label>

              {withDesign && (
                <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-top-2">
                  <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider">Выберите стиль</h3>
                  <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide snap-x">
                    {DESIGNS.map(d => (
                      <button
                        key={d.id}
                        onClick={() => setSelectedDesign(d.id)}
                        className={`shrink-0 snap-start flex flex-col items-center gap-2 p-2 rounded-xl border-2 transition-all w-24 ${
                          selectedDesign === d.id ? 'border-indigo-600 bg-indigo-50' : 'border-transparent hover:bg-gray-50'
                        }`}
                      >
                        <div className="w-full aspect-square rounded-lg overflow-hidden bg-gray-200 border border-gray-200">
                          <img 
                            src={previewUrl!} 
                            alt={d.name} 
                            className="w-full h-full object-cover" 
                            style={{ filter: d.filter }} 
                          />
                        </div>
                        <span className={`text-xs font-medium text-center leading-tight ${selectedDesign === d.id ? 'text-indigo-700' : 'text-gray-600'}`}>
                          {d.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={handleConfirm}
                className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-indigo-200 flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all active:scale-[0.98]"
              >
                <Check className="w-6 h-6" />
                Добавить на вещь
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
