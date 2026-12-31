'use client';

import { Award, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export interface VideoData {
  url: string;
  thumbnail: string;
  duration?: number;
}

interface Step5ReviewProps {
  onNext: (data: {
    adBoost: { packageName: 'NEARBY_3_PINCODES' | 'WHOLE_CITY'; price: number } | null;
    videos: Record<string, VideoData>;
  }) => void;
  onBack: () => void;
  kycData: any;
  propertyData: any;
  videoData: Record<string, VideoData>;
  facilityData: any;
}

export function Step5Review({ onNext, onBack, kycData, propertyData, videoData, facilityData }: Step5ReviewProps) {
  const [selectedBoost, setSelectedBoost] = useState<'NEARBY_3_PINCODES' | 'WHOLE_CITY' | null>(null);

  const adPackages = [
    { packageName: 'NEARBY_3_PINCODES' as const, label: 'Nearby 3 Pincodes Boost', price: 999 },
    { packageName: 'WHOLE_CITY' as const, label: 'Whole City Boost', price: 2999 },
  ];

  const handleSubmit = () => {
    const boost = selectedBoost ? adPackages.find(p => p.packageName === selectedBoost) || null : null;
    onNext({ adBoost: boost, videos: videoData });
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto animate-fade-in">
      <div className="flex items-center gap-3 mb-8">
        <Award className="w-8 h-8 text-gold animate-pulse" />
        <h2 className="text-3xl font-bold text-navy">Step 5: Review & Submit</h2>
      </div>

      <div className="bg-slate-50 p-6 rounded-xl mb-8">
        <h3 className="text-xl font-semibold text-navy mb-4">Brokerage Model</h3>
        <div className="flex justify-between items-center bg-white p-4 rounded-lg border border-gold/30">
          <div>
            <p className="font-bold text-lg text-navy">Wester E-class Flat Fee</p>
            <p className="text-slate-600">Transparent & Elite Service</p>
          </div>
          <div className="text-3xl font-bold text-gold">₹20,000</div>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-navy mb-4">Cross-Area Ad Boost (Optional)</h3>
        <p className="text-slate-600 mb-4">Promote your property beyond your local pincode to reach more verified buyers.</p>
        <div className="grid md:grid-cols-2 gap-4">
          {adPackages.map((pkg, index) => (
            <button
              key={pkg.packageName}
              onClick={() => setSelectedBoost(selectedBoost === pkg.packageName ? null : pkg.packageName)}
              className={`p-4 border rounded-xl text-left transition-all duration-300 transform hover:scale-102 ${
                selectedBoost === pkg.packageName
                  ? 'border-gold bg-gold-50'
                  : 'border-slate-300 hover:border-slate-400'
              }`}
            >
              <div className="font-semibold">{pkg.label}</div>
              <div className="text-gold font-bold">₹{pkg.price}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-4 pt-4 border-t">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-slate-300 rounded-xl hover:bg-slate-50 transition-all duration-200"
        >
          Back
        </button>
        <button
          onClick={handleSubmit}
          className="flex-1 py-3 px-6 bg-gold text-navy rounded-xl font-semibold hover:bg-amber transition-all duration-200 flex items-center justify-center gap-2"
        >
          <CheckCircle className="w-5 h-5" />
          Submit Property
        </button>
      </div>
    </div>
  );
}