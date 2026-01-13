import React from 'react';

interface DescriptionStepProps {
  shortDescription: string;
  fullDescription: string;
  highlights: string;
  onUpdate: (field: string, value: string) => void;
}

const DescriptionStep: React.FC<DescriptionStepProps> = ({ shortDescription, fullDescription, highlights, onUpdate }) => {
  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Descriptions & highlights</h1>
        <p className="text-gray-600">Tell customers what they'll experience.</p>
      </div>

      <div className="space-y-8">
        <div>
          <label className="block font-semibold text-gray-900 mb-1">
            Short description
          </label>
          <p className="text-sm text-gray-500 mb-3">
            Give the customer a taste of what they’ll do in 2 or 3 sentences. This will be the first thing customers read after the title, and will inspire them to continue.
          </p>
          <textarea
            value={shortDescription}
            onChange={(e) => onUpdate('shortDescription', e.target.value)}
            rows={3}
            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3"
          />
        </div>

        <div>
          <label className="block font-semibold text-gray-900 mb-1">
            Full description
          </label>
          <p className="text-sm text-gray-500 mb-3">
            Provide all the details about what the customer will see and experience during the activity, in the correct order. Bring the activity to life and write at least 500 characters.
          </p>
          <textarea
            value={fullDescription}
            onChange={(e) => onUpdate('fullDescription', e.target.value)}
            rows={8}
            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3"
          />
          <div className="text-right text-xs text-gray-400 mt-1">
            {fullDescription.length} characters
          </div>
        </div>

        <div>
          <label className="block font-semibold text-gray-900 mb-1">
            Highlights
          </label>
          <p className="text-sm text-gray-500 mb-3">
            Write 3-5 sentences explaining what makes your activity special and stand out from the competition. Customers will use these to compare between different activities.
          </p>
          <textarea
            value={highlights}
            onChange={(e) => onUpdate('highlights', e.target.value)}
            rows={4}
            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3"
          />
        </div>
      </div>
    </div>
  );
};

export default DescriptionStep;