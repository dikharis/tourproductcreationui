import React, { useState } from 'react';
import { Icons } from './Icons';

interface KeywordsStepProps {
  keywords: string[];
  onUpdate: (keywords: string[]) => void;
}

const SUGGESTIONS = ['Jungle', 'Nature', 'Waterfalls', 'Photography', 'Scenic', 'Hidden Gems', 'Relaxation', 'Local Guides'];

const KeywordsStep: React.FC<KeywordsStepProps> = ({ keywords, onUpdate }) => {
  const [inputValue, setInputValue] = useState('');

  const addKeyword = (word: string) => {
    if (keywords.length >= 15) return;
    if (!keywords.includes(word)) {
      onUpdate([...keywords, word]);
    }
    setInputValue('');
  };

  const removeKeyword = (word: string) => {
    onUpdate(keywords.filter(k => k !== word));
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Add keywords to your product (optional)</h1>
        <p className="text-gray-600">
          Keywords work as tags for your product and help customers find it when they search by a theme or their interests. Try to use all 15 for maximum reach.
        </p>
      </div>

      <div className="mb-6">
        <label className="block font-semibold text-gray-900 mb-2">
          Search keywords
        </label>
        <div className="relative">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && inputValue.trim()) {
                addKeyword(inputValue.trim());
              }
            }}
            placeholder="Search or type custom keyword..."
            className="w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-3 pr-16"
          />
          <span className={`absolute right-3 top-3.5 text-sm font-medium ${keywords.length >= 15 ? 'text-red-500' : 'text-gray-400'}`}>
            {keywords.length} / 15
          </span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        {keywords.map(word => (
          <span key={word} className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-medium border border-blue-100">
            {word}
            <button onClick={() => removeKeyword(word)} className="hover:text-blue-900">
              <Icons.X className="w-3.5 h-3.5" />
            </button>
          </span>
        ))}
      </div>

      <div className="mb-8">
        <h3 className="text-sm font-bold text-gray-900 mb-3 uppercase tracking-wide">Suggestions</h3>
        <div className="flex flex-wrap gap-2">
          {SUGGESTIONS.map(sug => (
            <button
              key={sug}
              onClick={() => addKeyword(sug)}
              disabled={keywords.includes(sug)}
              className="px-3 py-1.5 border border-gray-200 rounded-lg text-sm hover:bg-gray-50 text-gray-700 disabled:opacity-50 disabled:bg-gray-100"
            >
              <div className="flex items-center gap-1">
                <Icons.Plus className="w-3 h-3" />
                {sug}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-200 pt-6">
        <p className="text-sm text-gray-500">
          If you can’t find a keyword that describes your experience please <a href="#" className="text-blue-600 hover:underline">request a new keyword</a>.
        </p>
      </div>
    </div>
  );
};

export default KeywordsStep;