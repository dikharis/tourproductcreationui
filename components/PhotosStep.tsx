import React from 'react';
import { Icons } from './Icons';

interface PhotosStepProps {
  photos: string[];
  onUpdate: (photos: string[]) => void;
}

const PhotosStep: React.FC<PhotosStepProps> = ({ photos, onUpdate }) => {
  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Add photos to your product</h1>
        <p className="text-gray-600">
          Images help customers visualize joining your activity. You need at least 4.
        </p>
      </div>

      <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mb-8 text-sm text-blue-800">
        <h3 className="font-bold mb-2 flex items-center gap-2">
            <Icons.Info className="w-4 h-4" /> Requirements
        </h3>
        <ul className="list-disc list-inside space-y-1 ml-1 opacity-90">
            <li>Landscape images min 1280px wide</li>
            <li>JPG, JPEG, PNG (max 7MB)</li>
            <li>No text, logos, or watermarks</li>
        </ul>
      </div>

      <div className="border-2 border-dashed border-gray-300 rounded-2xl p-12 flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer group">
        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4 group-hover:scale-110 transition-transform">
            <Icons.Upload className="w-8 h-8 text-blue-600" />
        </div>
        <p className="text-lg font-medium text-gray-900 mb-1">Drag photos here</p>
        <p className="text-gray-500 mb-4">or</p>
        <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 shadow-sm">
            Upload photos
        </button>
        <p className="text-xs text-gray-400 mt-4">Minimum 4 photos required</p>
      </div>

      <div className="mt-6 flex items-start gap-3">
         <input type="checkbox" id="copyright" className="mt-1 w-4 h-4 text-blue-600 rounded border-gray-300" />
         <label htmlFor="copyright" className="text-xs text-gray-500 leading-relaxed">
            I confirm that I own the copyright for these pictures and have obtained model release forms for any recognizable faces depicted. I affirm that I have not used any trademarks, logos, or imagery from third parties without proper authorization.
         </label>
      </div>
    </div>
  );
};

export default PhotosStep;