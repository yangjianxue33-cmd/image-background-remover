'use client';

import { useState, useRef, ChangeEvent, DragEvent } from 'react';

export default function Home() {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file.type.match('image.*')) {
      setError('Please upload an image file (JPG/PNG)');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string);
      setResultUrl(null);
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const removeBackground = async () => {
    if (!previewUrl) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/remove', {
        method: 'POST',
        body: new FormData(document.getElementById('uploadForm') as HTMLFormElement)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
        throw new Error(errorData.error || 'Failed to process image');
      }

      const blob = await response.blob();
      const imageUrl = URL.createObjectURL(blob);
      setResultUrl(imageUrl);
      setPreviewUrl(null);

      // Auto-download
      const a = document.createElement('a');
      a.href = imageUrl;
      a.download = 'no-bg.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (err: any) {
      setError(err.message || 'Network error. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 md:p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-2">
          🖼️ Remove Background
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-8">
          Upload an image to remove its background instantly
        </p>

        <form id="uploadForm" className="space-y-6">
          <div 
            className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center cursor-pointer hover:border-blue-500 transition-colors"
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            onClick={handleClick}
          >
            <p className="text-gray-600 dark:text-gray-300">
              Drag & drop your image here<br />
              or click to browse
            </p>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
              name="image"
            />
          </div>

          {previewUrl && (
            <div className="flex justify-center">
              <img 
                src={previewUrl} 
                alt="Preview" 
                className="max-h-64 object-contain rounded"
              />
            </div>
          )}

          {resultUrl && (
            <div className="flex justify-center">
              <img 
                src={resultUrl} 
                alt="Result" 
                className="max-h-64 object-contain rounded"
              />
            </div>
          )}

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={removeBackground}
              disabled={!previewUrl || isLoading}
              className={`px-6 py-3 rounded-lg font-medium ${
                !previewUrl || isLoading
                  ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700 text-white'
              }`}
            >
              {isLoading ? 'Processing... ⏳' : 'Remove Background'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}