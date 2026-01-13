import React from 'react';
import { Icons } from './Icons';

interface FoodStepProps {
  isFoodIncluded: boolean;
  dietaryOptions: string[];
  onToggleFood: (val: boolean) => void;
  onUpdateDietary: (options: string[]) => void;
}

const DIETARY_LIST = [
  'Diabetic', 'Egg-free', 'Gluten-free', 'Halal', 'Keto', 'Kosher',
  'Lactose-free', 'Low-carb', 'Nut-free', 'Pescatarian', 'Seafood/fish-free', 'Vegan'
];

const FoodStep: React.FC<FoodStepProps> = ({ isFoodIncluded, dietaryOptions, onToggleFood, onUpdateDietary }) => {
  
  const toggleDietary = (option: string) => {
    if (dietaryOptions.includes(option)) {
      onUpdateDietary(dietaryOptions.filter(o => o !== option));
    } else {
      onUpdateDietary([...dietaryOptions, option]);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Food & drinks</h1>
        <p className="text-gray-600">Customizable</p>
      </div>

      <div className="mb-8">
        <label className="block font-semibold text-gray-900 mb-4">
          Is food included in your activity?
        </label>
        <div className="flex gap-4">
          <button 
            onClick={() => onToggleFood(false)}
            className={`px-6 py-3 rounded-xl border-2 font-medium transition-all w-32 ${!isFoodIncluded ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-300'}`}
          >
            No
          </button>
          <button 
             onClick={() => onToggleFood(true)}
             className={`px-6 py-3 rounded-xl border-2 font-medium transition-all w-32 ${isFoodIncluded ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-300'}`}
          >
            Yes
          </button>
        </div>
      </div>

      {isFoodIncluded && (
        <div className="animate-fadeIn space-y-8">
          <div className="bg-white p-6 rounded-xl border border-gray-200">
             <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
               <Icons.Utensils className="w-4 h-4" />
               Meal details
             </h3>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Type of meal</label>
                  <select className="w-full rounded-lg border-gray-300 p-2.5">
                    <option>Meal</option>
                    <option>Snack</option>
                    <option>Tasting</option>
                  </select>
               </div>
               <div>
                  <label className="text-sm font-medium text-gray-700 block mb-2">Format</label>
                  <select className="w-full rounded-lg border-gray-300 p-2.5">
                    <option>Buffet</option>
                    <option>Set menu</option>
                    <option>A la carte</option>
                  </select>
               </div>
             </div>
             <div className="mt-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 rounded text-blue-600 border-gray-300 focus:ring-blue-500" />
                  <span className="text-gray-700">Drinks are included</span>
                </label>
             </div>
          </div>

          <div>
            <h3 className="font-semibold text-gray-900 mb-4">
              Which dietary restrictions can you accommodate?
            </h3>
            <p className="text-sm text-gray-500 mb-4">Please select all that are relevant</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {DIETARY_LIST.map(opt => (
                <label key={opt} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                  <input 
                    type="checkbox"
                    checked={dietaryOptions.includes(opt)}
                    onChange={() => toggleDietary(opt)}
                    className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500" 
                  />
                  <span className="text-sm text-gray-700">{opt}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FoodStep;