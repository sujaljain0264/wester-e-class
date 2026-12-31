'use client';

import { Check, User, Home, Video, MapPin, Star } from 'lucide-react';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

const stepConfig = [
  { id: 1, title: 'KYC Verification', icon: User },
  { id: 2, title: 'Property Details', icon: Home },
  { id: 3, title: 'Video Upload', icon: Video },
  { id: 4, title: 'Facilities', icon: MapPin },
  { id: 5, title: 'Review & Pay', icon: Star },
];

export function ProgressIndicator({ currentStep, totalSteps }: ProgressIndicatorProps) {
  return (
    <div className="bg-navy/5 border border-slate-200 py-8 px-4 rounded-b-2xl shadow-sm animate-fade-in">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center text-navy">Property Listing Process</h2>

        <div className="flex items-center justify-between mb-6">
          {stepConfig.map((step, index) => {
            const isCompleted = step.id < currentStep;
            const isActive = step.id === currentStep;

            return (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center animate-slide-up" style={{ animationDelay: `${index * 100}ms` }}>
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-md ${
                      isCompleted
                        ? 'bg-gold text-navy'
                        : isActive
                        ? 'bg-gold text-navy ring-4 ring-gold/30'
                        : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="w-6 h-6" />
                    ) : (
                      <step.icon className="w-5 h-5" />
                    )}
                  </div>
                  <span className={`text-xs mt-2 font-medium transition-all duration-300 ${
                    isCompleted
                      ? 'text-gold'
                      : isActive
                      ? 'text-navy'
                      : 'text-slate-400'
                  }`}>
                    {step.title}
                  </span>
                </div>

                {step.id < totalSteps && (
                  <div
                    className={`flex-1 h-1 mx-4 rounded-full transition-all duration-300 ${
                      isCompleted ? 'bg-gold' : 'bg-slate-200'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center text-slate-500 text-sm">
          Step {currentStep} of {totalSteps}
        </div>
      </div>
    </div>
  );
}