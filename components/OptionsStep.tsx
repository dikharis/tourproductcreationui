import React, { useState } from 'react';
import { Icons } from './Icons';

interface OptionsStepProps {
  formData: any;
  updateField: (field: string, value: any) => void;
}

const OptionsStep: React.FC<OptionsStepProps> = ({ formData, updateField }) => {
  const [pickupInput, setPickupInput] = useState('');

  const addPickupArea = () => {
    if (pickupInput.trim()) {
      updateField('pickupAreas', [...formData.pickupAreas, pickupInput.trim()]);
      setPickupInput('');
    }
  };

  const addMockSchedule = () => {
    const newSchedule = {
      id: Date.now(),
      dateRange: 'Jan 13, 2026 - No end date',
      participants: '1 - 12',
      pricing: 'IDR 150,000.00 - IDR 800,000.00 per Person',
      days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      times: ['08:00', '09:00']
    };
    updateField('schedules', [...formData.schedules, newSchedule]);
  };

  return (
    <div className="max-w-4xl space-y-16">
      
      {/* 1. Option Setup */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Option setup</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block font-semibold text-gray-900 mb-1">Option reference code (optional)</label>
            <input 
              type="text" 
              value={formData.optionReferenceCode}
              onChange={(e) => updateField('optionReferenceCode', e.target.value)}
              placeholder="default"
              className="w-full rounded-xl border-gray-300 shadow-sm p-3"
            />
          </div>
          <div>
            <label className="block font-semibold text-gray-900 mb-1">Maximum group size</label>
            <input 
              type="number" 
              value={formData.maxGroupSize}
              onChange={(e) => updateField('maxGroupSize', Number(e.target.value))}
              className="w-full rounded-xl border-gray-300 shadow-sm p-3"
            />
          </div>
        </div>

        <div>
            <label className="block font-semibold text-gray-900 mb-2">What languages is the activity offered in?</label>
            <div className="flex flex-wrap gap-2">
                {['English', 'Spanish', 'French', 'German'].map(lang => (
                    <button
                        key={lang}
                        onClick={() => {
                            const langs = formData.optionLanguages.includes(lang)
                                ? formData.optionLanguages.filter((l: string) => l !== lang)
                                : [...formData.optionLanguages, lang];
                            updateField('optionLanguages', langs);
                        }}
                        className={`px-3 py-1.5 rounded-full text-sm border transition-colors ${formData.optionLanguages.includes(lang) ? 'bg-blue-50 text-blue-700 border-blue-200' : 'bg-white border-gray-300'}`}
                    >
                        {lang}
                    </button>
                ))}
            </div>
        </div>

        <div className="space-y-4 bg-gray-50 p-6 rounded-xl">
           <div className="flex items-center justify-between">
              <span className="font-medium">Is this a private activity?</span>
              <div className="flex bg-white rounded-lg p-1 border">
                  <button onClick={() => updateField('isPrivateActivity', false)} className={`px-4 py-1 rounded-md text-sm ${!formData.isPrivateActivity ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500'}`}>No</button>
                  <button onClick={() => updateField('isPrivateActivity', true)} className={`px-4 py-1 rounded-md text-sm ${formData.isPrivateActivity ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500'}`}>Yes</button>
              </div>
           </div>
           <div className="flex items-center justify-between">
              <span className="font-medium">Will the customer skip the line?</span>
              <div className="flex bg-white rounded-lg p-1 border">
                  <button onClick={() => updateField('skipLine', false)} className={`px-4 py-1 rounded-md text-sm ${!formData.skipLine ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500'}`}>No</button>
                  <button onClick={() => updateField('skipLine', true)} className={`px-4 py-1 rounded-md text-sm ${formData.skipLine ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500'}`}>Yes</button>
              </div>
           </div>
           <div className="flex items-center justify-between">
              <span className="font-medium">Is wheelchair accessible?</span>
              <div className="flex bg-white rounded-lg p-1 border">
                  <button onClick={() => updateField('isWheelchairAccessible', false)} className={`px-4 py-1 rounded-md text-sm ${!formData.isWheelchairAccessible ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500'}`}>No</button>
                  <button onClick={() => updateField('isWheelchairAccessible', true)} className={`px-4 py-1 rounded-md text-sm ${formData.isWheelchairAccessible ? 'bg-blue-100 text-blue-700 font-bold' : 'text-gray-500'}`}>Yes</button>
              </div>
           </div>
        </div>

        <div>
            <label className="block font-semibold text-gray-900 mb-3">Duration or validity</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <label className={`p-4 border-2 rounded-xl cursor-pointer flex gap-3 items-start ${formData.durationType === 'Duration' ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}`}>
                    <input type="radio" name="dur" checked={formData.durationType === 'Duration'} onChange={() => updateField('durationType', 'Duration')} className="mt-1 text-blue-600" />
                    <div>
                        <span className="block font-bold text-gray-900">Duration</span>
                        <span className="text-sm text-gray-500">Lasts for a specific amount of time.</span>
                    </div>
                </label>
                <label className={`p-4 border-2 rounded-xl cursor-pointer flex gap-3 items-start ${formData.durationType === 'Validity' ? 'border-blue-600 bg-blue-50' : 'border-gray-200'}`}>
                    <input type="radio" name="dur" checked={formData.durationType === 'Validity'} onChange={() => updateField('durationType', 'Validity')} className="mt-1 text-blue-600" />
                    <div>
                        <span className="block font-bold text-gray-900">Validity</span>
                        <span className="text-sm text-gray-500">Valid anytime during a period.</span>
                    </div>
                </label>
            </div>
        </div>
      </section>

      {/* 2. Meeting point or pickup */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Meeting point or pickup</h2>
        
        <div>
            <label className="block font-semibold text-gray-900 mb-3">How do customers get to the activity?</label>
            <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 border rounded-xl hover:bg-gray-50 cursor-pointer">
                    <input type="radio" name="meeting" checked={formData.meetingPointType === 'StartPoint'} onChange={() => updateField('meetingPointType', 'StartPoint')} className="w-5 h-5 text-blue-600" />
                    <span>They go to the starting point (e.g. meeting point, entrance)</span>
                </label>
                <label className="flex items-center gap-3 p-3 border rounded-xl hover:bg-gray-50 cursor-pointer">
                    <input type="radio" name="meeting" checked={formData.meetingPointType === 'Pickup'} onChange={() => updateField('meetingPointType', 'Pickup')} className="w-5 h-5 text-blue-600" />
                    <span>They get picked up (by bus, car, etc.)</span>
                </label>
            </div>
        </div>

        {formData.meetingPointType === 'Pickup' && (
            <div className="pl-6 border-l-2 border-blue-100 space-y-6 animate-fadeIn">
                <div>
                   <label className="block font-semibold text-gray-900 mb-2">Where will you pick up your customers?</label>
                   <div className="flex gap-4">
                       <label className="flex items-center gap-2"><input type="radio" name="pickupLoc" className="text-blue-600" checked={formData.pickupType === 'AnyAddress'} onChange={() => updateField('pickupType', 'AnyAddress')} /> From any address</label>
                       <label className="flex items-center gap-2"><input type="radio" name="pickupLoc" className="text-blue-600" checked={formData.pickupType === 'List'} onChange={() => updateField('pickupType', 'List')} /> From defined list</label>
                   </div>
                </div>

                <div>
                    <label className="block font-semibold text-gray-900 mb-2">Add the areas you offer your pickup service</label>
                    <div className="flex gap-2 mb-2">
                        <input 
                            type="text" 
                            value={pickupInput}
                            onChange={(e) => setPickupInput(e.target.value)}
                            placeholder="e.g. Ubud" 
                            className="flex-1 rounded-xl border-gray-300 shadow-sm p-2"
                        />
                        <button onClick={addPickupArea} className="bg-blue-600 text-white px-4 rounded-xl hover:bg-blue-700">Add</button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {formData.pickupAreas.map((area: string, idx: number) => (
                            <span key={idx} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm flex items-center gap-1">
                                <Icons.MapPin className="w-3 h-3" /> {area}
                                <button onClick={() => updateField('pickupAreas', formData.pickupAreas.filter((_: any, i: number) => i !== idx))}><Icons.X className="w-3 h-3 hover:text-red-500" /></button>
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        )}
      </section>

      {/* 3. Connectivity */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Connectivity Settings</h2>
        <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl flex items-start gap-4">
            <Icons.Globe className="w-6 h-6 text-indigo-600 flex-shrink-0 mt-1" />
            <div>
                <p className="text-sm text-indigo-900 mb-2">GetYourGuide supports API integrations with industry-leading channel managers.</p>
                <div className="flex gap-4 mt-2">
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="connectivity" checked={!formData.hasConnectivity} onChange={() => updateField('hasConnectivity', false)} className="text-indigo-600" />
                        <span className="text-sm font-medium">No, I don't use a reservation system</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                        <input type="radio" name="connectivity" checked={formData.hasConnectivity} onChange={() => updateField('hasConnectivity', true)} className="text-indigo-600" />
                        <span className="text-sm font-medium">Yes, I use a reservation system</span>
                    </label>
                </div>
            </div>
        </div>
      </section>

      {/* 4. Availability & Pricing */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Availability & Pricing</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block font-semibold mb-2">How do you set your availability?</label>
                <select className="w-full rounded-xl border-gray-300 p-2.5" value={formData.availabilityType} onChange={(e) => updateField('availabilityType', e.target.value)}>
                    <option value="TimeSlots">Time slots</option>
                    <option value="OpeningHours">Opening hours</option>
                </select>
            </div>
            <div>
                <label className="block font-semibold mb-2">How do you set your prices?</label>
                <select className="w-full rounded-xl border-gray-300 p-2.5" value={formData.pricingType} onChange={(e) => updateField('pricingType', e.target.value)}>
                    <option value="PerPerson">Price per person</option>
                    <option value="PerGroup">Price per group/vehicle</option>
                </select>
            </div>
        </div>

        {/* Mock Schedule List */}
        <div className="space-y-4">
            {formData.schedules.map((schedule: any) => (
                <div key={schedule.id} className="border border-gray-200 rounded-xl p-5 shadow-sm bg-white hover:border-blue-300 transition-colors">
                    <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-2 text-gray-900 font-semibold">
                            <Icons.Calendar className="w-5 h-5 text-blue-600" />
                            {schedule.dateRange}
                        </div>
                        <button className="text-red-500 hover:bg-red-50 p-1 rounded"><Icons.Trash2 className="w-4 h-4" /></button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                        <div>
                            <span className="block text-gray-400 text-xs uppercase font-bold mb-1">Participants</span>
                            {schedule.participants}
                        </div>
                        <div>
                            <span className="block text-gray-400 text-xs uppercase font-bold mb-1">Pricing</span>
                            {schedule.pricing}
                        </div>
                        <div>
                            <span className="block text-gray-400 text-xs uppercase font-bold mb-1">Schedule</span>
                            <div className="flex flex-wrap gap-1">
                                {schedule.days.map((d: string) => (
                                    <span key={d} className="bg-gray-100 px-1.5 rounded text-xs">{d}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            
            <button onClick={addMockSchedule} className="w-full py-4 border-2 border-dashed border-gray-300 rounded-xl text-gray-500 hover:border-blue-400 hover:text-blue-600 font-medium flex items-center justify-center gap-2 transition-all">
                <Icons.Plus className="w-5 h-5" /> Add new pricing schedule
            </button>
        </div>
      </section>

      {/* 5. Cut-off */}
      <section className="space-y-6">
         <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Set your cut-off time</h2>
         <div className="flex items-center gap-4">
             <div className="flex-1">
                 <label className="block font-semibold mb-1">Default cut-off time (hours)</label>
                 <input type="number" value={formData.cutOffTime} onChange={(e) => updateField('cutOffTime', Number(e.target.value))} className="w-full rounded-xl border-gray-300 p-2.5" />
             </div>
             <div className="flex-1 pt-6">
                <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={formData.enableLastMinute} onChange={(e) => updateField('enableLastMinute', e.target.checked)} className="rounded text-blue-600 w-4 h-4" />
                    <span className="text-sm font-medium">Enable last-minute bookings</span>
                </label>
             </div>
         </div>
      </section>

    </div>
  );
};

export default OptionsStep;