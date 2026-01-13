import React from 'react';
import { Icons } from './Icons';

interface TransportationStepProps {
  isTransportIncluded: boolean;
  transportTypes: string[];
  isInterCityTravel: boolean | null;
  onToggleTransport: (val: boolean) => void;
  onUpdateTypes: (types: string[]) => void;
  onToggleInterCity: (val: boolean) => void;
}

const TRANSPORT_ITEMS = [
  'Bike', 'Segway', 'Electric bike', 'Mountain bike', 'Motorcycle', 'Scooter', 
  'Car', 'Limousine', 'Jeep / SUV', 'Van', 'Bus / coach', 'Electric car', 
  'Vintage car', 'Black cab', 'Sailboat', 'Ferry', 'Gondola', 'Duck boat', 
  'Sightseeing cruise', 'Water taxi', 'Jetski', 'Riverboat', 'Kayak', 'Raft', 
  'Catamaran', 'Speedboat', 'Yacht', 'Canoe', 'Paddleboard', 'Surfboard', 
  'Submarine', 'Train', 'Tram', 'Subway', 'Helicopter', 'Airplane', 'Balloon', 
  'Glider', 'Cable car', 'Quad ATV', 'Horse', 'Camel'
];

const TransportationStep: React.FC<TransportationStepProps> = ({ 
  isTransportIncluded, 
  transportTypes, 
  isInterCityTravel, 
  onToggleTransport, 
  onUpdateTypes,
  onToggleInterCity
}) => {
  
  const toggleType = (type: string) => {
    if (transportTypes.includes(type)) {
      onUpdateTypes(transportTypes.filter(t => t !== type));
    } else {
      onUpdateTypes([...transportTypes, type]);
    }
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Is transportation used during this activity?</h1>
        <p className="text-gray-600">
          Provide the main transportation type(s) that customers use during the experience, like a Segway or bike. Transportation used for pickup and drop-off will be added later.
        </p>
      </div>

      <div className="mb-8">
        <div className="flex gap-4">
          <button 
            onClick={() => onToggleTransport(false)}
            className={`px-6 py-3 rounded-xl border-2 font-medium transition-all w-32 ${!isTransportIncluded ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-300'}`}
          >
            No
          </button>
          <button 
             onClick={() => onToggleTransport(true)}
             className={`px-6 py-3 rounded-xl border-2 font-medium transition-all w-32 ${isTransportIncluded ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 hover:border-gray-300'}`}
          >
            Yes
          </button>
        </div>
      </div>

      {isTransportIncluded && (
        <div className="animate-fadeIn space-y-8">
          <div>
            <label className="block font-semibold text-gray-900 mb-3">Search for items</label>
            <div className="h-64 overflow-y-auto border border-gray-200 rounded-xl p-4 grid grid-cols-2 md:grid-cols-3 gap-2 custom-scrollbar">
              {TRANSPORT_ITEMS.map(item => (
                <label key={item} className={`flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors ${transportTypes.includes(item) ? 'bg-blue-50 border-blue-200' : 'hover:bg-gray-50'}`}>
                  <input 
                    type="checkbox"
                    checked={transportTypes.includes(item)}
                    onChange={() => toggleType(item)}
                    className="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-blue-500" 
                  />
                  <span className="text-sm text-gray-700">{item}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-xl">
             <h3 className="font-semibold text-gray-900 mb-3">
               Do customers travel to a different city/town during the activity?
             </h3>
             <div className="space-y-3">
               <label className="flex items-start gap-3 cursor-pointer">
                  <input 
                    type="radio" 
                    name="intercity" 
                    checked={isInterCityTravel === true}
                    onChange={() => onToggleInterCity(true)}
                    className="mt-1 text-blue-600 border-gray-300 focus:ring-blue-500" 
                  />
                  <div>
                    <span className="block font-medium text-gray-900">Yes</span>
                    <span className="text-sm text-gray-500">Example: going from Paris to Versailles</span>
                  </div>
               </label>
               <label className="flex items-start gap-3 cursor-pointer">
                  <input 
                    type="radio" 
                    name="intercity" 
                    checked={isInterCityTravel === false}
                    onChange={() => onToggleInterCity(false)}
                    className="mt-1 text-blue-600 border-gray-300 focus:ring-blue-500" 
                  />
                  <div>
                    <span className="block font-medium text-gray-900">No</span>
                    <span className="text-sm text-gray-500">Example: going from one part of Paris to another part of Paris</span>
                  </div>
               </label>
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransportationStep;