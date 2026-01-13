import React from 'react';
import { Icons } from './Icons';

interface ExtraInfoStepProps {
  formData: any;
  updateField: (field: string, value: any) => void;
}

const ExtraInfoStep: React.FC<ExtraInfoStepProps> = ({ formData, updateField }) => {
  
  const handleArrayToggle = (field: string, item: string) => {
    const current = formData[field] as string[];
    if (current.includes(item)) {
      updateField(field, current.filter(i => i !== item));
    } else {
      updateField(field, [...current, item]);
    }
  };

  return (
    <div className="max-w-3xl space-y-10">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Extra information</h1>
        <p className="text-gray-600">Help customers prepare for their trip.</p>
      </div>

      {/* Not Suitable For */}
      <div>
        <label className="block font-semibold text-gray-900 mb-1">Who is this activity not suitable for? (optional)</label>
        <p className="text-sm text-gray-500 mb-3">Add the types of travelers who should not join this activity.</p>
        <div className="flex flex-wrap gap-2">
            {['Pregnant women', 'Wheelchair users', 'People with back problems', 'People with heart problems'].map(item => (
                <button
                    key={item}
                    onClick={() => handleArrayToggle('notSuitableFor', item)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${formData.notSuitableFor.includes(item) ? 'bg-red-50 text-red-700 border-red-200' : 'bg-white border-gray-300 hover:border-gray-400'}`}
                >
                    {item}
                </button>
            ))}
        </div>
      </div>

      {/* Pet Policy */}
      <div>
        <label className="block font-semibold text-gray-900 mb-1">What is the pet policy? (optional)</label>
        <textarea
            value={formData.petPolicy}
            onChange={(e) => updateField('petPolicy', e.target.value)}
            className="w-full rounded-xl border-gray-300 shadow-sm p-3 mt-2"
            rows={2}
            placeholder="e.g. Service animals only..."
        />
      </div>

      {/* Mandatory Items */}
      <div>
        <label className="block font-semibold text-gray-900 mb-1">What mandatory items must the customer bring? (optional)</label>
        <div className="flex flex-wrap gap-2 mt-2">
            {['Camera', 'Swimwear', 'Sunscreen', 'Comfortable shoes', 'Passport', 'Towel'].map(item => (
                <button
                    key={item}
                    onClick={() => handleArrayToggle('mandatoryItems', item)}
                    className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${formData.mandatoryItems.includes(item) ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-white border-gray-300 hover:border-gray-400'}`}
                >
                    {item}
                </button>
            ))}
        </div>
      </div>

      {/* Know before you go */}
      <div>
        <label className="block font-semibold text-gray-900 mb-1">Know before you go (optional)</label>
        <p className="text-sm text-gray-500 mb-3">Add anything else that customers should know before making a booking.</p>
        <div className="relative">
            <textarea
                value={formData.knowBeforeYouGo}
                onChange={(e) => updateField('knowBeforeYouGo', e.target.value)}
                rows={4}
                maxLength={1000}
                className="w-full rounded-xl border-gray-300 shadow-sm p-3"
            />
            <span className="absolute right-3 bottom-3 text-xs text-gray-400">{formData.knowBeforeYouGo.length} / 1000</span>
        </div>
      </div>

      {/* Emergency Contact */}
      <div>
        <label className="block font-semibold text-gray-900 mb-1">How can customers contact you in case of an emergency?</label>
        <input
            type="text"
            value={formData.emergencyContact}
            onChange={(e) => updateField('emergencyContact', e.target.value)}
            className="w-full rounded-xl border-gray-300 shadow-sm p-3"
            placeholder="+1 234 567 890"
        />
      </div>
    </div>
  );
};

export default ExtraInfoStep;