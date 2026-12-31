'use client';

import { MapPin, Hospital, ShoppingCart, Bus, Train, Award, Check, X, Car } from 'lucide-react';
import { useState } from 'react';

const facilityTypes = [
  { key: 'medicalStore', label: 'Medical Store / Pharmacy', icon: Hospital, minDistance: 50 },
  { key: 'hospital', label: 'Hospital / Clinic', icon: Hospital, minDistance: 100 },
  { key: 'parking', label: 'Public Parking', icon: Car, minDistance: 0 },
  { key: 'school', label: 'School', icon: Award, minDistance: 100 },
  { key: 'market', label: 'Market / Shopping', icon: ShoppingCart, minDistance: 200 },
  { key: 'metro', label: 'Metro Station', icon: Train, minDistance: 300 },
  { key: 'busStop', label: 'Bus Stop', icon: Bus, minDistance: 100 },
];

interface Step4FacilitiesProps {
  onNext: () => void;
  onBack: () => void;
}

export function Step4Facilities({ onNext, onBack }: Step4FacilitiesProps) {
  const [facilities, setFacilities] = useState<Record<string, { exists: boolean; distance: number }>>({});

  const toggleFacility = (key: string) => {
    setFacilities(prev => ({
      ...prev,
      [key]: {
        exists: !(prev[key]?.exists || false),
        distance: prev[key]?.distance || 0,
      }
    }));
  };

  const updateDistance = (key: string, value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue >= 0) {
      setFacilities(prev => ({
        ...prev,
        [key]: {
          exists: prev[key]?.exists || false,
          distance: numValue,
        }
      }));
    }
  };

  const handleAddCustomFacility = () => {
    const name = prompt('Enter facility name:');
    if (name) {
      const key = `custom_${Date.now()}`;
      setFacilities(prev => ({
        ...prev,
        [key]: { exists: true, distance: 0 },
        customNames: { ...(prev.customNames || {}), [key]: name }
      }));
    }
  };

  const hasAnyFacility = () => {
    return Object.values(facilities).some(f => f.exists);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <MapPin className="w-8 h-8 text-gold" />
        <h2 className="text-3xl font-bold text-navy">Step 4: Nearby Facilities & Accessibility</h2>
      </div>

      <p className="text-slate-600 mb-8">
        List nearby essentials to help buyers assess the locality. Distance in meters from property.
      </p>

      <div className="space-y-4 mb-6">
        {facilityTypes.map((facility) => {
          const Icon = facility.icon;
          const key = facility.key;
          const current = facilities[key];

          return (
            <div key={key} className="border border-slate-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Icon className="w-5 h-5 text-slate-500" />
                  <h4 className="font-medium text-navy">{facility.label}</h4>
                </div>
                <button
                  onClick={() => toggleFacility(key)}
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    current?.exists ? 'bg-green-100' : 'bg-slate-100'
                  }`}
                >
                  {current?.exists ? (
                    <Check className="w-5 h-5 text-green-600" />
                  ) : (
                    <X className="w-5 h-5 text-slate-500" />
                  )}
                </button>
              </div>

              {current?.exists && (
                <div className="ml-8">
                  <label className="block text-sm font-medium text-slate-600 mb-2">
                    Distance from property (meters)
                  </label>
                  <input
                    type="number"
                    value={current.distance || ''}
                    onChange={(e) => updateDistance(key, e.target.value)}
                    className="w-24 px-3 py-2 border rounded-md focus:ring-gold"
                    min={0}
                  />
                  <p className="text-xs text-slate-500 mt-1">Minimum {facility.minDistance}m</p>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Custom Facility */}
      <div className="border border-dashed border-slate-300 rounded-lg p-4 mb-6">
        <button
          onClick={handleAddCustomFacility}
          className="flex items-center gap-3 text-gold hover:text-gold-700 transition"
        >
          <MapPin className="w-5 h-5" />
          <span>Add custom nearby facility</span>
        </button>
      </div>

      {/* Review Summary */}
      <div className="bg-slate-50 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-navy mb-3">Nearby Facilities Summary</h4>
        {hasAnyFacility() ? (
          <div className="grid grid-cols-2 gap-3">
            {Object.entries(facilities).map(([key, value]) => {
              if (!value.exists) return null;
              const facility = facilityTypes.find(f => f.key === key);
              return (
                <div key={key} className="bg-white p-3 rounded border border-slate-200">
                  <span className="text-sm">{value.distance}m from {facility?.label || key}</span>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-slate-500 text-sm">No nearby facilities added yet</p>
        )}
      </div>

      {/* Navigation */}
      <div className="flex gap-4">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-slate-300 rounded-md hover:bg-slate-50 transition"
        >
          Back
        </button>
        <button
          onClick={onNext}
          className="flex-1 py-3 px-6 bg-gold text-navy rounded-md font-semibold hover:bg-amber transition"
        >
          Next: Review & Submit
        </button>
      </div>
    </div>
  );
}