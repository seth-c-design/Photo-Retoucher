/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState } from 'react';
import { UploadIcon } from './icons';

interface ColorMatchPanelProps {
  onApplyColorMatch: () => void;
  onReferenceImageSelect: (file: File) => void;
  referenceImageUrl: string | null;
  isLoading: boolean;
}

const ColorMatchPanel: React.FC<ColorMatchPanelProps> = ({ 
  onApplyColorMatch, 
  onReferenceImageSelect,
  referenceImageUrl,
  isLoading 
}) => {
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onReferenceImageSelect(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      onReferenceImageSelect(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="w-full bg-gray-800/50 border border-gray-700 rounded-lg p-4 flex flex-col items-center gap-4 animate-fade-in backdrop-blur-sm">
      <h3 className="text-lg font-semibold text-gray-300">Color Match</h3>
      <p className="text-sm text-gray-400 -mt-2 text-center max-w-md">
        Upload a reference image to apply its color, lighting, and contrast style to your current image.
      </p>
      
      {!referenceImageUrl ? (
        <div 
          className={`w-full max-w-md p-6 border-2 ${isDraggingOver ? 'border-dashed border-blue-400 bg-blue-500/10' : 'border-dashed border-gray-600'} rounded-lg flex flex-col items-center justify-center gap-3 transition-colors`}
          onDragOver={(e) => { e.preventDefault(); setIsDraggingOver(true); }}
          onDragLeave={() => setIsDraggingOver(false)}
          onDrop={handleDrop}
        >
          <UploadIcon className="w-8 h-8 text-gray-400" />
          <p className="text-gray-400">Drag & drop a reference image here</p>
          <p className="text-gray-500 text-sm">or</p>
          <label htmlFor="reference-image-upload" className="bg-white/10 text-gray-200 font-semibold py-2 px-4 rounded-md cursor-pointer hover:bg-white/20 transition-colors">
            Browse Files
          </label>
          <input id="reference-image-upload" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4">
          <p className="font-semibold text-gray-300">Reference Image:</p>
          <img src={referenceImageUrl} alt="Reference" className="max-h-32 rounded-lg border-2 border-gray-600" />
          <label htmlFor="reference-image-upload-replace" className="text-sm text-blue-400 hover:underline cursor-pointer">
            Change reference
          </label>
          <input id="reference-image-upload-replace" type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
        </div>
      )}

      <button
        onClick={onApplyColorMatch}
        disabled={isLoading || !referenceImageUrl}
        className="w-full max-w-xs mt-2 bg-gradient-to-br from-blue-600 to-blue-500 text-white font-bold py-4 px-6 rounded-lg transition-all duration-300 ease-in-out shadow-lg shadow-blue-500/20 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-px active:scale-95 active:shadow-inner text-base disabled:from-blue-800 disabled:to-blue-700 disabled:shadow-none disabled:cursor-not-allowed disabled:transform-none"
      >
        Apply Color Match
      </button>
    </div>
  );
};

export default ColorMatchPanel;
