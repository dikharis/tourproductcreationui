import React from 'react';
import { Icons } from './Icons';

interface PlaceholderStepProps {
  title: string;
  description: string;
}

const PlaceholderStep: React.FC<PlaceholderStepProps> = ({ title, description }) => {
  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">{title}</h1>
        <p className="text-gray-600 mb-8">{description}</p>
        
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 flex flex-col items-center justify-center text-center gap-4 py-12">
            <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600">
                <Icons.Sparkles className="w-6 h-6" />
            </div>
            <div>
                <h3 className="font-semibold text-amber-900 text-lg">Coming Soon</h3>
                <p className="text-amber-700 max-w-sm mt-1">
                    This step is currently under development. You can proceed to the next step or save your progress.
                </p>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PlaceholderStep;