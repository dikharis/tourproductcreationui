import React from 'react';
import { GuideType } from '../types';
import { Icons } from './Icons';

interface GuideStepProps {
  guideType: GuideType | null;
  onUpdate: (type: GuideType) => void;
}

const GUIDE_OPTIONS = [
  { 
    id: GuideType.SelfGuided, 
    label: 'Self-Guided', 
    desc: 'The activity does not include a guide or similar; travellers will navigate the activity or attraction independently.',
    icon: 'MapPin'
  },
  { 
    id: GuideType.TourGuide, 
    label: 'Tour guide', 
    desc: 'Leads a group of customers through a tour and explains things about the destination or attraction.',
    icon: 'User'
  },
  { 
    id: GuideType.Host, 
    label: 'Host or greeter', 
    desc: 'Provides an introduction, purchases a ticket, or waits in line with customers, but doesn\'t provide a full tour.',
    icon: 'CheckCircle'
  },
  { 
    id: GuideType.Instructor, 
    label: 'Instructor', 
    desc: 'Shows customers how to use equipment or teaches them how to do something.',
    icon: 'Sparkles'
  },
  { 
    id: GuideType.Driver, 
    label: 'Driver', 
    desc: 'Drives the customer somewhere but doesn’t explain anything along the way.',
    icon: 'Car'
  },
];

const GuideStep: React.FC<GuideStepProps> = ({ guideType, onUpdate }) => {
  return (
    <div className="max-w-3xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Who will guide the customers?</h1>
      </div>

      <div className="space-y-3">
        {GUIDE_OPTIONS.map((option) => {
          const Icon = Icons[option.icon];
          const isSelected = guideType === option.id;

          return (
            <div 
              key={option.id}
              onClick={() => onUpdate(option.id)}
              className={`
                p-4 rounded-xl border-2 cursor-pointer transition-all flex items-start gap-4
                ${isSelected ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600' : 'border-gray-200 hover:border-gray-300 bg-white'}
              `}
            >
              <div className={`mt-1 p-2 rounded-full ${isSelected ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-500'}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className={`font-semibold text-lg ${isSelected ? 'text-blue-900' : 'text-gray-900'}`}>
                    {option.label}
                  </h3>
                  {option.id === GuideType.TourGuide && (
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full font-medium">Customizable language</span>
                  )}
                </div>
                <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                  {option.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default GuideStep;