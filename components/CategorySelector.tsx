import React, { useState } from 'react';
import { ProductCategory, CATEGORIES } from '../types';
import { Icons } from './Icons';
import { suggestCategory } from '../services/geminiService';

interface CategorySelectorProps {
  selectedCategory: ProductCategory | null;
  onSelect: (category: ProductCategory) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ selectedCategory, onSelect }) => {
  const [showAiHelper, setShowAiHelper] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState<ProductCategory | null>(null);

  const handleAiSuggest = async () => {
    if (!aiInput.trim()) return;
    setIsSuggesting(true);
    setAiSuggestion(null);
    try {
      const suggestion = await suggestCategory(aiInput);
      if (suggestion) {
        setAiSuggestion(suggestion);
        onSelect(suggestion);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSuggesting(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Product Category</h1>
          <p className="text-lg text-gray-600 mb-2">
            Which of these best describes your activity?
          </p>
          <p className="text-sm text-gray-500">
            This helps us categorize your product so customers can find it easily.
          </p>
        </div>
        
        <button 
          onClick={() => setShowAiHelper(!showAiHelper)}
          className={`
            flex items-center gap-2 text-sm px-5 py-2.5 rounded-full transition-all font-medium border shadow-sm
            ${showAiHelper 
              ? 'bg-purple-600 text-white border-purple-600 hover:bg-purple-700' 
              : 'bg-white text-gray-700 border-gray-200 hover:border-purple-300 hover:text-purple-700'
            }
          `}
        >
          <Icons.Sparkles className={`w-4 h-4 ${showAiHelper ? 'text-white' : 'text-purple-600'}`} />
          {showAiHelper ? 'Close Assistant' : 'AI Assistant'}
        </button>
      </div>

      {/* AI Helper Section */}
      {showAiHelper && (
        <div className="mb-8 p-6 bg-gradient-to-r from-purple-50 via-white to-blue-50 rounded-2xl border border-purple-100 animate-fadeIn shadow-sm">
          <label className="block text-base font-semibold text-gray-800 mb-3">
            Describe your activity and AI will suggest a category:
          </label>
          <div className="flex gap-3">
            <input 
              type="text" 
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              placeholder="e.g. A 3-hour guided boat tour around the canals with dinner..."
              className="flex-1 rounded-xl border-gray-300 border px-4 py-3 text-base focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none shadow-sm"
              onKeyDown={(e) => e.key === 'Enter' && handleAiSuggest()}
            />
            <button 
              onClick={handleAiSuggest}
              disabled={isSuggesting || !aiInput.trim()}
              className="bg-purple-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg active:scale-95"
            >
              {isSuggesting ? 'Thinking...' : 'Suggest'}
            </button>
          </div>
          {aiSuggestion && (
            <div className="mt-4 p-3 bg-white/80 rounded-xl border border-purple-200 inline-flex items-center gap-2 text-purple-900 animate-fadeIn shadow-sm">
              <div className="w-6 h-6 rounded-full bg-purple-100 flex items-center justify-center">
                <Icons.Sparkles className="w-3.5 h-3.5 text-purple-600" />
              </div>
              <span>We suggest: <strong className="font-bold">{aiSuggestion}</strong></span>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 pb-4">
        {CATEGORIES.map((category) => {
          const Icon = Icons[category.iconName];
          const isSelected = selectedCategory === category.id;

          return (
            <div
              key={category.id}
              onClick={() => onSelect(category.id)}
              className={`
                relative p-5 rounded-2xl border-2 cursor-pointer transition-all duration-200
                flex flex-col gap-4 group hover:shadow-md
                ${isSelected 
                  ? 'border-blue-600 bg-blue-50/50 ring-0 z-10' 
                  : 'border-gray-100 hover:border-blue-300 bg-white'
                }
              `}
            >
              <div className="flex justify-between items-start">
                <div className={`p-3 rounded-xl transition-colors ${isSelected ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-100 text-gray-500 group-hover:text-blue-600 group-hover:bg-blue-50'}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${isSelected ? 'border-blue-600 bg-white' : 'border-gray-200 bg-transparent'}`}>
                  {isSelected && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                </div>
              </div>

              <div>
                <h3 className={`font-bold text-lg mb-2 ${isSelected ? 'text-blue-900' : 'text-gray-900'}`}>
                  {category.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-600">
                  {category.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategorySelector;