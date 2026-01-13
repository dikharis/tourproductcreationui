import React from 'react';
import { Icons } from './Icons';

interface TitleStepProps {
  title: string;
  referenceCode: string;
  onTitleChange: (val: string) => void;
  onCodeChange: (val: string) => void;
}

const TitleStep: React.FC<TitleStepProps> = ({ title, referenceCode, onTitleChange, onCodeChange }) => {
  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Title</h1>
        <p className="text-gray-600">Give your product a clear and attractive name.</p>
      </div>

      <div className="space-y-8">
        <div>
          <label className="block font-semibold text-gray-900 mb-1">
            What's the title that customers will see?
          </label>
          <p className="text-sm text-gray-500 mb-3">
            Provide a location followed by a colon (:), and include the activity type e.g. Tour or Entry Ticket, and the important inclusions and unique selling points. Use title case.
          </p>
          <div className="relative">
            <input
              type="text"
              value={title}
              onChange={(e) => onTitleChange(e.target.value)}
              maxLength={60}
              placeholder="e.g. Bali: Tibumana, Tukad Cepung & Tegenungan Waterfalls Tour"
              className="w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3 pr-16"
            />
            <span className={`absolute right-3 top-3 text-sm ${title.length > 50 ? 'text-amber-600' : 'text-gray-400'}`}>
              {title.length} / 60
            </span>
          </div>
        </div>

        <div>
          <label className="block font-semibold text-gray-900 mb-1">
            Create a product reference code (optional)
          </label>
          <p className="text-sm text-gray-500 mb-3">
            To help you keep track of your products on GetYourGuide, you can add your internal code. If you don't add one, we'll assign one automatically.
          </p>
          <div className="relative max-w-md">
            <input
              type="text"
              value={referenceCode}
              onChange={(e) => onCodeChange(e.target.value)}
              maxLength={20}
              placeholder="e.g. T-1190187"
              className="w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3 pr-16"
            />
            <span className="absolute right-3 top-3 text-sm text-gray-400">
              {referenceCode.length} / 20
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TitleStep;