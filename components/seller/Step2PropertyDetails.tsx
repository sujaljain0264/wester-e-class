'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { propertyDetailsSchema } from '@/lib/validation';
import { Home, MapPin, Ruler, Bed, Bath, ParkingCircle, AlertCircle } from 'lucide-react';
import { useState } from 'react';

type FormValues = {
  title: string;
  fullAddress: string;
  city: string;
  state: string;
  pincode: string;
  propertyType: 'Flat' | 'Independent House' | 'Plot' | 'Commercial';
  sizeValue: number;
  sizeUnit: 'SQFT' | 'GAJ';
  expectedPrice: number;
  bedrooms: number;
  bathrooms: number;
  hasParking: boolean;
};

const propertyTypes = [
  { value: 'Flat', icon: Home, description: 'Apartment / Flat' },
  { value: 'Independent House', icon: Home, description: 'Standalone house' },
  { value: 'Plot', icon: MapPin, description: 'Land plot' },
  { value: 'Commercial', icon: Home, description: 'Office / Shop' },
];

export function Step2PropertyDetails({ onNext, onBack }: { onNext: () => void; onBack: () => void }) {
  const methods = useForm<FormValues>({
    resolver: zodResolver(propertyDetailsSchema),
    defaultValues: {
      sizeUnit: 'SQFT',
      hasParking: false,
    },
  });

  const { register, handleSubmit, watch, formState: { errors } } = methods;

  const [selectedPropertyTypes, setSelectedPropertyTypes] = useState<'Flat' | 'Independent House' | 'Plot' | 'Commercial'>('Flat');

  const sizeValue = watch('sizeValue', 0);
  const sizeUnit = watch('sizeUnit', 'SQFT');
  const expectedPrice = watch('expectedPrice', 0);

  const convertGajToSqft = (gaj: number) => gaj * 9;

  const getSizeInSqft = () => {
    return sizeUnit === 'GAJ' ? convertGajToSqft(sizeValue) : sizeValue;
  };

  const onSubmit = async (data: FormValues) => {
    console.log('Property Details:', data);
    onNext();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <AlertCircle className="w-8 h-8 text-gold" />
        <h2 className="text-3xl font-bold text-navy">Step 2: Property Details & Location</h2>
      </div>

      <p className="text-slate-600 mb-8">
        Please provide complete details. Your pincode will automatically route your property to verified local dealers.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Property Title */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Property Title *
          </label>
          <input
            {...register('title')}
            type="text"
            placeholder="e.g., Luxury 2BHK Apartment in Convenient Location"
            className={`w-full px-4 py-3 border rounded-md focus:ring-gold ${errors.title ? 'border-red-500' : 'border-slate-300'}`}
          />
          {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
        </div>

        {/* Property Type */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Property Type *
          </label>
          <div className="grid md:grid-cols-2 gap-3">
            {propertyTypes.map((type) => {
              const Icon = type.icon;
              const selected = selectedPropertyTypes === type.value;
              return (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => setSelectedPropertyTypes(type.value as any)}
                  className={`p-4 border rounded-md text-left transition ${
                    selected
                      ? 'border-gold bg-gold-50'
                      : 'border-slate-300 hover:border-slate-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5" />
                    <div>
                      <div className="font-medium">{type.value}</div>
                      <div className="text-xs text-slate-500">{type.description}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
          <input type="hidden" {...register('propertyType')} value={selectedPropertyTypes} />
        </div>

        {/* Location Details */}
        <div>
          <h3 className="text-lg font-semibold text-navy mb-4">Location Details</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Address *
              </label>
              <textarea
                {...register('fullAddress')}
                placeholder="Complete address with landmark"
                rows={2}
                className={`w-full px-4 py-3 border rounded-md focus:ring-gold resize-none ${errors.fullAddress ? 'border-red-500' : 'border-slate-300'}`}
              />
              {errors.fullAddress && <p className="text-red-500 text-sm mt-1">{errors.fullAddress.message}</p>}
            </div>

            <div className="grid md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  City *
                </label>
                <input
                  {...register('city')}
                  type="text"
                  className={`w-full px-4 py-3 border rounded-md focus:ring-gold ${errors.city ? 'border-red-500' : 'border-slate-300'}`}
                />
                {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  State *
                </label>
                <input
                  {...register('state')}
                  type="text"
                  className={`w-full px-4 py-3 border rounded-md focus:ring-gold ${errors.state ? 'border-red-500' : 'border-slate-300'}`}
                />
                {errors.state && <p className="text-red-500 text-sm mt-1">{errors.state.message}</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Pincode *
                </label>
                <input
                  {...register('pincode')}
                  type="text"
                  maxLength={6}
                  placeholder="6 digit code"
                  className={`w-full px-4 py-3 border rounded-md focus:ring-gold font-mono tracking-wider ${errors.pincode ? 'border-red-500' : 'border-slate-300'}`}
                />
                {errors.pincode && <p className="text-red-500 text-sm mt-1">{errors.pincode.message}</p>}
                <p className="text-xs text-slate-500 mt-1">
                  Pincode routes to local verified dealers
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Size & Price */}
        <div>
          <h3 className="text-lg font-semibold text-navy mb-4">Property Size & Price</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Size *
              </label>
              <div className="grid md:grid-cols-3 gap-3">
                <div>
                  <input
                    {...register('sizeValue', { valueAsNumber: true })}
                    type="number"
                    placeholder="0"
                    min={0}
                    className={`w-full px-4 py-3 border rounded-md focus:ring-gold ${errors.sizeValue ? 'border-red-500' : 'border-slate-300'}`}
                  />
                  {errors.sizeValue && <p className="text-red-500 text-xs mt-1">{errors.sizeValue.message}</p>}
                </div>
                <div>
                  <select
                    {...register('sizeUnit')}
                    className="w-full px-4 py-3 border rounded-md focus:ring-gold bg-white"
                  >
                    <option value="SQFT">Sq. Ft.</option>
                    <option value="GAJ">Gaj</option>
                  </select>
                </div>
                <div className="bg-slate-50 p-3 rounded-md">
                  <div className="text-xs text-slate-500">Equivalent</div>
                  <div className="font-medium">
                    {sizeUnit === 'GAJ' ? getSizeInSqft().toLocaleString() : sizeValue.toLocaleString()} Sq.Ft.
                  </div>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Expected Price (₹) *
              </label>
              <input
                {...register('expectedPrice', { valueAsNumber: true })}
                type="number"
                placeholder="0"
                min={0}
                className={`w-full px-4 py-3 border rounded-md focus:ring-gold ${errors.expectedPrice ? 'border-red-500' : 'border-slate-300'}`}
              />
              {errors.expectedPrice && <p className="text-red-500 text-sm mt-1">{errors.expectedPrice.message}</p>}
            </div>
          </div>
        </div>

        {/* Bedrooms & Bathrooms */}
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Number of Bedrooms *
            </label>
            <div className="relative">
              <select
                {...register('bedrooms', { valueAsNumber: true })}
                className={`w-full px-4 py-3 border rounded-md focus:ring-gold appearance-none ${errors.bedrooms ? 'border-red-500' : 'border-slate-300'}`}
              >
                <option value={1}>1 Bedroom</option>
                <option value={2}>2 Bedrooms</option>
                <option value={3}>3 Bedrooms</option>
                <option value={4}>4 Bedrooms</option>
                <option value={5}>5+ Bedrooms</option>
              </select>
              <Bed className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            </div>
            {errors.bedrooms && <p className="text-red-500 text-sm mt-1">{errors.bedrooms.message}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">
              Number of Bathrooms *
            </label>
            <div className="relative">
              <select
                {...register('bathrooms', { valueAsNumber: true })}
                className={`w-full px-4 py-3 border rounded-md focus:ring-gold appearance-none ${errors.bathrooms ? 'border-red-500' : 'border-slate-300'}`}
              >
                <option value={1}>1 Bathroom</option>
                <option value={2}>2 Bathrooms</option>
                <option value={3}>3 Bathrooms</option>
                <option value={4}>4+ Bathrooms</option>
              </select>
              <Bath className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            </div>
            {errors.bathrooms && <p className="text-red-500 text-sm mt-1">{errors.bathrooms.message}</p>}
          </div>
        </div>

        {/* Parking */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">
            Parking Availability
          </label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register('hasParking')}
                className="w-5 h-5 rounded border-slate-300 text-gold focus:ring-gold"
                defaultChecked
              />
              <span>Yes, Available</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                {...register('hasParking')}
                className="w-5 h-5 rounded border-slate-300 text-gold focus:ring-gold"
                defaultChecked={false}
              />
              <span>No Parking</span>
            </label>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4 pt-4">
          <button
            type="button"
            onClick={onBack}
            className="px-6 py-3 border border-slate-300 rounded-md hover:bg-slate-50 transition"
          >
            Back
          </button>
          <button
            type="submit"
            className="flex-1 py-3 px-6 bg-gold text-navy rounded-md font-semibold hover:bg-amber transition"
          >
            Next: Video Walkthroughs
          </button>
        </div>
      </form>
    </div>
  );
}