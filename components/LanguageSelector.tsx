import React from 'react';
import { ProductLanguage } from '../types';
import { Icons } from './Icons';

interface LanguageSelectorProps {
  selectedLanguage: ProductLanguage | null;
  onSelect: (lang: ProductLanguage) => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selectedLanguage, onSelect }) => {
  const languages = Object.values(ProductLanguage);

  return (
    <div className="flex flex-col h-full">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Product Language</h1>
        <p className="text-lg text-gray-600">
          What language will you use to write your activity?
        </p>
        <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl inline-flex items-start gap-3 max-w-2xl">
          <Icons.Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-blue-900 leading-relaxed">
            Choose from 8 languages to write your content - we'll take care of the translations. Make sure everything you add matches the language you choose here.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {languages.map((lang) => (
          <button
            key={lang}
            onClick={() => onSelect(lang)}
            className={`
              relative px-6 py-5 rounded-2xl text-left transition-all duration-200 border-2
              flex flex-col gap-3 group hover:shadow-md
              ${selectedLanguage === lang 
                ? 'border-blue-600 bg-blue-50 ring-0' 
                : 'border-gray-100 hover:border-blue-200 bg-white'
              }
            `}
          >
            <div className="flex justify-between items-start w-full">
              <span className={`text-lg font-semibold ${selectedLanguage === lang ? 'text-blue-900' : 'text-gray-900'}`}>
                {lang}
              </span>
              {selectedLanguage === lang && (
                <Icons.CheckCircle className="w-6 h-6 text-blue-600" />
              )}
            </div>
            <div className={`h-1 w-8 rounded-full ${selectedLanguage === lang ? 'bg-blue-200' : 'bg-gray-100 group-hover:bg-blue-100'}`} />
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSelector;