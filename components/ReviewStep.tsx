import React, { useState } from 'react';
import { ProductFormData } from '../types';
import { Icons } from './Icons';

interface ReviewStepProps {
  formData: ProductFormData;
}

const ReviewStep: React.FC<ReviewStepProps> = ({ formData }) => {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="max-w-3xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Review your product</h1>
        <p className="text-gray-600">
          Check your content and make sure it's accurate, consistent, and has no offensive language.
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
         {/* Header */}
         <div className="bg-slate-50 p-6 border-b border-gray-200">
             <div className="flex justify-between items-start">
                 <div>
                    <span className="text-xs font-bold text-blue-600 uppercase tracking-wide bg-blue-50 px-2 py-1 rounded-md mb-2 inline-block">
                        {formData.category || 'Draft'}
                    </span>
                    <h2 className="text-2xl font-bold text-gray-900">{formData.title || 'Untitled Product'}</h2>
                    <div className="flex items-center gap-2 text-gray-500 mt-2 text-sm">
                        <Icons.MapPin className="w-4 h-4" />
                        {formData.locations.map(l => l.name).join(', ') || 'No locations set'}
                    </div>
                 </div>
                 <div className="text-right">
                    <p className="text-sm text-gray-500">Reference: {formData.referenceCode || 'N/A'}</p>
                    <p className="text-sm text-gray-500">Lang: {formData.language}</p>
                 </div>
             </div>
         </div>

         {/* Summary Grid */}
         <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase mb-3">Descriptions</h3>
                <p className="text-sm text-gray-700 line-clamp-3 italic mb-2">"{formData.shortDescription}"</p>
                <div className="flex flex-wrap gap-1">
                    {formData.keywords.map(k => (
                        <span key={k} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{k}</span>
                    ))}
                </div>
            </div>
            <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase mb-3">Logistics</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-center gap-2"><Icons.User className="w-4 h-4 text-gray-400" /> Guide: {formData.guideType}</li>
                    <li className="flex items-center gap-2"><Icons.Utensils className="w-4 h-4 text-gray-400" /> Food: {formData.isFoodIncluded ? 'Included' : 'Not included'}</li>
                    <li className="flex items-center gap-2"><Icons.Truck className="w-4 h-4 text-gray-400" /> Transport: {formData.isTransportIncluded ? 'Included' : 'Not included'}</li>
                </ul>
            </div>
             <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase mb-3">Options Config</h3>
                <ul className="space-y-2 text-sm text-gray-700">
                    <li>Max group: {formData.maxGroupSize}</li>
                    <li>Cut-off: {formData.cutOffTime} hours</li>
                    <li>Pickup: {formData.meetingPointType === 'Pickup' ? 'Yes' : 'No'}</li>
                </ul>
            </div>
            <div>
                <h3 className="text-sm font-bold text-gray-400 uppercase mb-3">Photos</h3>
                <div className="flex gap-2">
                     <div className="w-16 h-12 bg-gray-100 rounded border flex items-center justify-center text-xs text-gray-400">
                        {formData.photos.length} photos
                     </div>
                </div>
            </div>
         </div>
      </div>

      <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-3 items-start">
          <Icons.ShieldCheck className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="space-y-3">
              <p className="text-sm text-blue-900">
                 Please ensure your product meets our quality standards. Submitted products are reviewed within 24-48 hours.
              </p>
              <label className="flex items-start gap-2 cursor-pointer">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 rounded text-blue-600" />
                  <span className="text-sm text-blue-800 font-medium">I certify that all services offered comply with the applicable rules of European Union law.</span>
              </label>
          </div>
      </div>
      
      <div className="flex justify-end">
          <button 
            disabled={!agreed}
            onClick={() => alert('Product Submitted for Review!')}
            className="bg-green-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-700 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            Submit for Review
          </button>
      </div>

    </div>
  );
};

export default ReviewStep;