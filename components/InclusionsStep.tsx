import React from 'react';

interface InclusionsStepProps {
  inclusions: string;
  exclusions: string;
  onUpdate: (field: string, value: string) => void;
}

const InclusionsStep: React.FC<InclusionsStepProps> = ({ inclusions, exclusions, onUpdate }) => {
  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Inclusions & exclusions</h1>
        <p className="text-gray-600">Customizable</p>
      </div>

      <div className="space-y-8">
        <div>
          <label className="block font-semibold text-gray-900 mb-1">
            What's included?
          </label>
          <p className="text-sm text-gray-500 mb-3">
            List everything that's included in the price. Start a new line for each one. Ensure it's consistent with your descriptions and highlights.
          </p>
          <textarea
            value={inclusions}
            onChange={(e) => onUpdate('inclusions', e.target.value)}
            rows={6}
            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3"
            placeholder="e.g. Hotel pickup&#10;Lunch&#10;Entry tickets"
          />
        </div>

        <div>
          <label className="block font-semibold text-gray-900 mb-1">
            What's not included? (optional)
          </label>
          <p className="text-sm text-gray-500 mb-3">
            Name any optional fees or charges that customers may encounter during the activity. This allows customers to know what to expect.
          </p>
          <textarea
            value={exclusions}
            onChange={(e) => onUpdate('exclusions', e.target.value)}
            rows={4}
            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3"
            placeholder="e.g. Gratuities&#10;Alcoholic beverages"
          />
        </div>
      </div>
    </div>
  );
};

export default InclusionsStep;