import React, { useState } from 'react';
import { ProductCategory, ProductLanguage, LocationItem, ProductFormData } from './types';
import LanguageSelector from './components/LanguageSelector';
import CategorySelector from './components/CategorySelector';
import AiContentCreator from './components/AiContentCreator';
import TitleStep from './components/TitleStep';
import DescriptionStep from './components/DescriptionStep';
import LocationStep from './components/LocationStep';
import KeywordsStep from './components/KeywordsStep';
import InclusionsStep from './components/InclusionsStep';
import GuideStep from './components/GuideStep';
import FoodStep from './components/FoodStep';
import TransportationStep from './components/TransportationStep';
import ExtraInfoStep from './components/ExtraInfoStep';
import PhotosStep from './components/PhotosStep';
import OptionsStep from './components/OptionsStep';
import ReviewStep from './components/ReviewStep';
import PlaceholderStep from './components/PlaceholderStep';
import { Icons } from './components/Icons';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<ProductFormData>({
    language: null,
    category: null,
    aiContent: '',
    title: '',
    referenceCode: '',
    shortDescription: '',
    fullDescription: '',
    highlights: '',
    locations: [],
    keywords: [],
    inclusions: '',
    exclusions: '',
    guideType: null,
    isFoodIncluded: false,
    foodDietaryOptions: [],
    isTransportIncluded: false,
    transportTypes: [],
    isInterCityTravel: null,
    notSuitableFor: [],
    notAllowed: [],
    petPolicy: '',
    mandatoryItems: [],
    knowBeforeYouGo: '',
    emergencyContact: '',
    voucherInfo: '',
    photos: [],
    // Step 14 defaults
    optionReferenceCode: '',
    maxGroupSize: 10,
    optionLanguages: ['English'],
    isPrivateActivity: false,
    skipLine: false,
    isWheelchairAccessible: false,
    durationType: 'Duration',
    meetingPointType: 'StartPoint',
    pickupType: 'AnyAddress',
    pickupAreas: [],
    pickupDescription: '',
    dropOffType: 'Same',
    hasConnectivity: false,
    availabilityType: 'TimeSlots',
    pricingType: 'PerPerson',
    schedules: [],
    cutOffTime: 24,
    enableLastMinute: false,
    perSlotCutOff: false
  });

  const steps = [
    { id: 1, title: 'Product Language', description: 'Choose content language' },
    { id: 2, title: 'Product Category', description: 'Select activity type' },
    { id: 3, title: 'AI Content Creator', description: 'Generate content' },
    { id: 4, title: 'Title', description: 'Name your product' },
    { id: 5, title: 'Descriptions', description: 'Details & highlights' },
    { id: 6, title: 'Locations', description: 'Where to visit' },
    { id: 7, title: 'Keywords', description: 'Search terms' },
    { id: 8, title: 'Inclusions', description: 'What is provided' },
    { id: 9, title: 'Guide info', description: 'Guide details' },
    { id: 10, title: 'Food', description: 'Meals & drinks' },
    { id: 11, title: 'Transportation', description: 'Logistics' },
    { id: 12, title: 'Extra info', description: 'Additional details' },
    { id: 13, title: 'Photos', description: 'Upload images' },
    { id: 14, title: 'Options', description: 'Pricing & Availability' },
    { id: 15, title: 'Review', description: 'Submit product' },
  ];

  const updateField = (field: keyof ProductFormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const isStepValid = (stepId: number) => {
    switch (stepId) {
      case 1: return formData.language !== null;
      case 2: return formData.category !== null;
      // Other steps can be added here
      default: return true; 
    }
  };

  const handleStepClick = (stepId: number) => {
    if (stepId > 1 && !formData.language) return;
    setCurrentStep(stepId);
  };

  const handleContinue = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    } else {
      console.log('Form Submitted', formData);
      alert('Product created! Check console for full data.');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <LanguageSelector selectedLanguage={formData.language} onSelect={(val) => updateField('language', val)} />;
      case 2:
        return <CategorySelector selectedCategory={formData.category} onSelect={(val) => updateField('category', val)} />;
      case 3:
        return <AiContentCreator value={formData.aiContent} onChange={(val) => updateField('aiContent', val)} />;
      case 4:
        return <TitleStep 
                  title={formData.title} 
                  referenceCode={formData.referenceCode} 
                  onTitleChange={(val) => updateField('title', val)}
                  onCodeChange={(val) => updateField('referenceCode', val)}
                />;
      case 5:
        return <DescriptionStep 
                  shortDescription={formData.shortDescription}
                  fullDescription={formData.fullDescription}
                  highlights={formData.highlights}
                  onUpdate={updateField}
                />;
      case 6:
        return <LocationStep 
                  locations={formData.locations}
                  onUpdateLocations={(val) => updateField('locations', val)}
                />;
      case 7:
        return <KeywordsStep keywords={formData.keywords} onUpdate={(val) => updateField('keywords', val)} />;
      case 8:
        return <InclusionsStep 
                  inclusions={formData.inclusions} 
                  exclusions={formData.exclusions} 
                  onUpdate={updateField} 
                />;
      case 9:
        return <GuideStep guideType={formData.guideType} onUpdate={(val) => updateField('guideType', val)} />;
      case 10:
        return <FoodStep 
                  isFoodIncluded={formData.isFoodIncluded} 
                  dietaryOptions={formData.foodDietaryOptions} 
                  onToggleFood={(val) => updateField('isFoodIncluded', val)}
                  onUpdateDietary={(val) => updateField('foodDietaryOptions', val)}
                />;
      case 11:
        return <TransportationStep 
                  isTransportIncluded={formData.isTransportIncluded}
                  transportTypes={formData.transportTypes}
                  isInterCityTravel={formData.isInterCityTravel}
                  onToggleTransport={(val) => updateField('isTransportIncluded', val)}
                  onUpdateTypes={(val) => updateField('transportTypes', val)}
                  onToggleInterCity={(val) => updateField('isInterCityTravel', val)}
                />;
      case 12:
        return <ExtraInfoStep formData={formData} updateField={updateField} />;
      case 13:
        return <PhotosStep photos={formData.photos} onUpdate={(val) => updateField('photos', val)} />;
      case 14:
        return <OptionsStep formData={formData} updateField={updateField} />;
      case 15:
        return <ReviewStep formData={formData} />;
      default:
        const currentStepData = steps.find(s => s.id === currentStep);
        return <PlaceholderStep title={currentStepData?.title || ''} description={currentStepData?.description || ''} />;
    }
  };

  return (
    <div className="h-screen bg-gray-50 text-gray-900 font-sans flex overflow-hidden">
      
      {/* Sidebar Wizard Navigation */}
      <aside className="w-80 bg-slate-900 text-white flex-shrink-0 flex flex-col hidden md:flex z-20 overflow-y-auto custom-scrollbar">
        <div className="h-16 flex items-center gap-3 px-6 border-b border-slate-800 flex-shrink-0 sticky top-0 bg-slate-900 z-30">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            T
          </div>
          <span className="font-semibold text-lg tracking-tight">TourCreator</span>
        </div>

        <div className="p-6">
          <div className="flex flex-col gap-6 relative">
            {/* Continuous Vertical Line Background */}
            <div className="absolute left-[15px] top-4 bottom-4 w-0.5 bg-slate-800 z-0" />

            {steps.map((step) => {
              const isActive = currentStep === step.id;
              const isCompleted = step.id < currentStep && isStepValid(step.id);
              const isClickable = step.id <= currentStep + 1 && (step.id === 1 || isStepValid(1));

              return (
                <div 
                  key={step.id}
                  onClick={() => isClickable && handleStepClick(step.id)}
                  className={`
                    group flex items-start gap-4 cursor-pointer transition-all duration-200 relative z-10
                    ${isClickable ? 'opacity-100' : 'opacity-40 pointer-events-none'}
                  `}
                >
                  {/* Step Indicator */}
                  <div className="relative flex flex-col items-center">
                    <div className={`
                      w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold border-2 transition-colors z-10 flex-shrink-0
                      ${isActive 
                        ? 'bg-blue-600 border-blue-600 text-white shadow-[0_0_0_4px_rgba(255,255,255,0.1)]' 
                        : isCompleted 
                          ? 'bg-green-500 border-green-500 text-white'
                          : 'bg-slate-900 border-slate-600 text-slate-400 group-hover:border-slate-400'
                      }
                    `}>
                      {isCompleted && !isActive ? <Icons.CheckCircle className="w-5 h-5" /> : step.id}
                    </div>
                  </div>

                  {/* Text */}
                  <div className={`pt-1 ${isActive ? 'translate-x-1' : ''} transition-transform duration-200`}>
                    <h3 className={`font-medium leading-none mb-1 ${isActive ? 'text-white' : 'text-slate-400'}`}>
                      {step.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-6 border-t border-slate-800 mt-auto sticky bottom-0 bg-slate-900 z-30">
          <div className="bg-slate-800 rounded-xl p-4 flex gap-3">
             <div className="p-2 bg-slate-700 rounded-lg text-slate-300">
                <Icons.HelpCircle className="w-5 h-5" />
             </div>
             <div>
               <p className="text-sm font-medium text-slate-200">Need help?</p>
               <p className="text-xs text-slate-400 mt-0.5">Check our guide.</p>
             </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        
        {/* Mobile Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-4 md:hidden flex-shrink-0 z-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">T</div>
            <span className="font-semibold text-lg text-gray-900">TourCreator</span>
          </div>
          <span className="text-sm font-medium text-gray-500">Step {currentStep} of {steps.length}</span>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12 scroll-smooth">
          <div className="max-w-5xl mx-auto h-full flex flex-col">
            <div className="flex-1 animate-fadeIn pb-20">
              {renderStepContent()}
            </div>
          </div>
        </main>

        {/* Footer Actions */}
        <footer className="bg-white border-t border-gray-200 p-4 sm:px-8 flex-shrink-0 z-10">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <button 
              onClick={handleBack}
              disabled={currentStep === 1}
              className={`
                px-4 py-2 font-medium rounded-lg transition-colors
                ${currentStep === 1 
                  ? 'text-gray-300 cursor-not-allowed' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                }
              `}
            >
              Back
            </button>

            <div className="flex items-center gap-3">
              <button 
                className="hidden sm:block text-gray-500 font-medium hover:text-gray-900 px-4 py-2 transition-colors"
              >
                Save Draft
              </button>
              {currentStep !== 15 && (
                <button
                  onClick={handleContinue}
                  disabled={!isStepValid(currentStep)}
                  className={`
                    flex items-center gap-2 px-8 py-3 rounded-xl font-semibold text-white transition-all duration-200 shadow-sm
                    ${isStepValid(currentStep)
                      ? 'bg-blue-600 hover:bg-blue-700 hover:shadow-md hover:-translate-y-0.5' 
                      : 'bg-gray-300 cursor-not-allowed'
                    }
                  `}
                >
                  Continue
                  <Icons.ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
};

export default App;