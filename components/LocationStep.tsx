import React, { useState } from 'react';
import { TicketStatus, LocationItem } from '../types';
import { Icons } from './Icons';

interface LocationStepProps {
  locations: LocationItem[];
  onUpdateLocations: (locations: LocationItem[]) => void;
}

const LocationStep: React.FC<LocationStepProps> = ({ locations, onUpdateLocations }) => {
  const [inputValue, setInputValue] = useState('');

  const handleAddLocation = () => {
    if (!inputValue.trim()) return;
    const newLocation: LocationItem = {
      id: Date.now().toString(),
      name: inputValue,
      ticketStatus: null
    };
    onUpdateLocations([...locations, newLocation]);
    setInputValue('');
  };

  const handleRemoveLocation = (id: string) => {
    onUpdateLocations(locations.filter(l => l.id !== id));
  };

  const handleUpdateStatus = (id: string, status: TicketStatus) => {
    onUpdateLocations(locations.map(l => 
      l.id === id ? { ...l, ticketStatus: status } : l
    ));
  };

  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Locations</h1>
        <p className="text-gray-600">Where will customers visit?</p>
      </div>

      <div className="mb-8">
        <label className="block text-sm text-gray-500 mb-2">
            List all the major cities, sites, and attractions that your customers will visit during your experience. Add as many relevant locations as possible.
        </label>
        <div className="flex gap-2">
            <div className="relative flex-1">
                <Icons.MapPin className="absolute left-3 top-3 text-gray-400 w-5 h-5" />
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddLocation()}
                    placeholder="Search for a location..."
                    className="w-full rounded-xl border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2.5 pl-10"
                />
            </div>
            <button 
                onClick={handleAddLocation}
                disabled={!inputValue.trim()}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Add
            </button>
        </div>
      </div>

      <div className="space-y-4">
        {locations.map((location) => (
            <div key={location.id} className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm animate-fadeIn">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-lg text-gray-900 flex items-center gap-2">
                        <Icons.MapPin className="w-4 h-4 text-blue-500" />
                        {location.name}
                    </h3>
                    <button 
                        onClick={() => handleRemoveLocation(location.id)}
                        className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                        <span className="sr-only">Remove</span>
                        &times;
                    </button>
                </div>
                
                <div className="grid gap-2">
                    {Object.values(TicketStatus).map((status) => (
                        <label key={status} className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer border border-transparent hover:border-gray-200">
                            <input
                                type="radio"
                                name={`status-${location.id}`}
                                checked={location.ticketStatus === status}
                                onChange={() => handleUpdateStatus(location.id, status)}
                                className="mt-1 text-blue-600 focus:ring-blue-500 border-gray-300"
                            />
                            <div className="text-sm">
                                <span className="font-medium text-gray-900 block">{status.split(':')[0]}</span>
                                <span className="text-gray-500">{status.split(':')[1]}</span>
                            </div>
                        </label>
                    ))}
                </div>
            </div>
        ))}
      </div>
    </div>
  );
};

export default LocationStep;