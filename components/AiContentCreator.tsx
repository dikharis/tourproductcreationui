import React from 'react';
import { Icons } from './Icons';

interface AiContentCreatorProps {
  value: string;
  onChange: (value: string) => void;
}

const AiContentCreator: React.FC<AiContentCreatorProps> = ({ value, onChange }) => {
  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">AI content creator</h1>
        <div className="flex items-center gap-2 text-green-700 bg-green-50 px-3 py-1.5 rounded-full w-fit text-sm font-medium border border-green-100">
          <Icons.Sparkles className="w-4 h-4" />
          Increases conversion by up to 28%
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 mb-8 shadow-sm">
        <h3 className="font-semibold text-gray-900 mb-4">How it works</h3>
        <div className="space-y-4">
          <div className="flex gap-4">
            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm flex-shrink-0">1</div>
            <p className="text-gray-600 text-sm">Provide your content, then we'll fill out most of the sections for you</p>
          </div>
          <div className="flex gap-4">
            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm flex-shrink-0">2</div>
            <p className="text-gray-600 text-sm">Check for accuracy and make changes if necessary</p>
          </div>
          <div className="flex gap-4">
            <div className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm flex-shrink-0">3</div>
            <p className="text-gray-600 text-sm">You'll still need to upload photos and create the booking options (where pricing and availability is set up) yourself</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-700">
          Get started by copy-pasting a detailed description about your activity here.
        </label>
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={6}
          placeholder="e.g. Join us for an amazing adventure..."
          className="w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-4"
        />
        
        <div className="flex gap-4 pt-2">
           <button className="flex items-center gap-2 bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors">
             <Icons.Sparkles className="w-4 h-4" />
             Use AI
           </button>
           <button className="text-gray-600 font-medium hover:text-gray-900 px-4 py-2.5">
             Skip and create product manually
           </button>
        </div>
      </div>
    </div>
  );
};

export default AiContentCreator;