'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFormContext } from 'react-hook-form';
import { sellerKYCSchema } from '@/lib/validation';
import { Upload, Check, Shield } from 'lucide-react';
import { useState, ChangeEvent } from 'react';

type FormValues = {
  fullName: string;
  mobileNumber: string;
  email: string;
  panNumber: string;
  aadhaarNumber: string;
  panDoc?: File;
  aadhaarDocFront?: File;
  aadhaarDocBack?: File;
  declarationAccepted: boolean;
};

export function Step1KYC({ onNext }: { onNext: () => void }) {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm<FormValues>({
    resolver: zodResolver(sellerKYCSchema),
    defaultValues: {
      declarationAccepted: false,
    },
  });

  const [uploadedFiles, setUploadedFiles] = useState<{
    pan?: string;
    aadhaarFront?: string;
    aadhaarBack?: string;
  }>({});

  const onSubmit = async (data: FormValues) => {
    console.log('KYC Submission:', data);
    onNext();
  };

  const panNumber = watch('panNumber', '');
  const aadhaarNumber = watch('aadhaarNumber', '');

  const maskedAadhaar = aadhaarNumber.replace(/^(\d{4})\d{8}(\d{4})/, '$1 ****** **$2');

  const handleFileUpload = (field: keyof typeof uploadedFiles) => (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedFiles(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const isFormValid = () => {
    const data = watch();
    return data.fullName &&
      data.mobileNumber &&
      data.email &&
      data.panNumber &&
      data.aadhaarNumber &&
      data.declarationAccepted &&
      uploadedFiles.pan &&
      uploadedFiles.aadhaarFront &&
      uploadedFiles.aadhaarBack;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <Shield className="w-8 h-8 text-gold" />
        <h2 className="text-3xl font-bold text-navy">Step 1: Identity Verification & Legal Declaration</h2>
      </div>

      <p className="text-slate-600 mb-8">
        Verify your identity with government documents. All data is encrypted and secure.
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Personal Information */}
        <div>
          <h3 className="text-xl font-semibold text-navy mb-4">Personal Information</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Full Name (as per Govt ID) *
              </label>
              <input
                {...register('fullName')}
                type="text"
                placeholder="Enter your full name"
                className={`w-full px-4 py-3 border rounded-md focus:ring-gold ${errors.fullName ? 'border-red-500' : 'border-slate-300'}`}
              />
              {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Mobile Number *
              </label>
              <input
                {...register('mobileNumber')}
                type="tel"
                placeholder="+91 98765 43210"
                className={`w-full px-4 py-3 border rounded-md focus:ring-gold ${errors.mobileNumber ? 'border-red-500' : 'border-slate-300'}`}
              />
              {errors.mobileNumber && <p className="text-red-500 text-sm mt-1">{errors.mobileNumber.message}</p>}
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Email Address *
          </label>
          <input
            {...register('email')}
            type="email"
            placeholder="your@email.com"
            className={`w-full px-4 py-3 border rounded-md focus:ring-gold ${errors.email ? 'border-red-500' : 'border-slate-300'}`}
          />
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
        </div>

        {/* KYC Documents */}
        <div>
          <h3 className="text-xl font-semibold text-navy mb-4">Government Documents</h3>
          <div className="space-y-6">
            {/* PAN Card */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                PAN Card Number *
              </label>
              <div className="relative">
                <input
                  {...register('panNumber')}
                  type="text"
                  placeholder="AAAAA1234F"
                  className={`w-full px-4 py-3 border rounded-md focus:ring-gold uppercase ${errors.panNumber ? 'border-red-500' : 'border-slate-300'}`}
                />
                {panNumber && (
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-sm text-slate-500">
                    {panNumber.slice(0, 5)} **** {panNumber.slice(5, 9)} {panNumber.slice(9)}
                  </div>
                )}
              </div>
              {errors.panNumber && <p className="text-red-500 text-sm mt-1">{errors.panNumber.message}</p>}

              <label className="block text-xs text-slate-500 mt-2">Upload PAN Card (Front) *</label>
              <div className="mt-2">
                <label className={`border-2 border-dashed rounded-md p-6 text-center cursor-pointer hover:border-gold ${uploadedFiles.pan ? 'border-green-300 bg-green-50' : 'border-slate-300'}`}>
                  <Upload className="w-12 h-12 mx-auto text-slate-400 mb-2" />
                  <p className="text-slate-600">
                    {uploadedFiles.pan ? 'PAN Card uploaded ✓' : 'Click to upload PAN Card'}
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    {...register('panDoc')}
                    onChange={handleFileUpload('pan')}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* Aadhaar Card */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Aadhaar Card Number (12 digits) *
              </label>
              <input
                {...register('aadhaarNumber')}
                type="text"
                placeholder="1234 5678 9012"
                maxLength={12}
                className={`w-full px-4 py-3 border rounded-md focus:ring-gold tracking-wider ${errors.aadhaarNumber ? 'border-red-500' : 'border-slate-300'}`}
              />
              {errors.aadhaarNumber && <p className="text-red-500 text-sm mt-1">{errors.aadhaarNumber.message}</p>}
              {aadhaarNumber && (
                <p className="text-sm text-slate-600 mt-1">
                  Masked: {maskedAadhaar}
                </p>
              )}

              <div className="grid md:grid-cols-2 gap-4 mt-4">
                <div>
                  <label className="block text-xs text-slate-500 mb-2">Upload Aadhaar Front *</label>
                  <label className={`border-2 border-dashed rounded-md p-4 text-center cursor-pointer hover:border-gold ${uploadedFiles.aadhaarFront ? 'border-green-300 bg-green-50' : 'border-slate-300'}`}>
                    <div className="text-center">
                      <Upload className="w-8 h-8 mx-auto text-slate-400 mb-1" />
                      <p className="text-xs text-slate-600">
                        {uploadedFiles.aadhaarFront ? 'Uploaded ✓' : 'Upload Front'}
                      </p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload('aadhaarFront')}
                      className="hidden"
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs text-slate-500 mb-2">Upload Aadhaar Back *</label>
                  <label className={`border-2 border-dashed rounded-md p-4 text-center cursor-pointer hover:border-gold ${uploadedFiles.aadhaarBack ? 'border-green-300 bg-green-50' : 'border-slate-300'}`}>
                    <div className="text-center">
                      <Upload className="w-8 h-8 mx-auto text-slate-400 mb-1" />
                      <p className="text-xs text-slate-600">
                        {uploadedFiles.aadhaarBack ? 'Uploaded ✓' : 'Upload Back'}
                      </p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload('aadhaarBack')}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Declaration Checkbox */}
        <div className="border-t pt-6">
          <label className="flex items-start gap-3 p-4 bg-slate-50 rounded-md">
            <input
              type="checkbox"
              {...register('declarationAccepted')}
              className="mt-1 w-5 h-5 rounded border-slate-300 text-gold focus:ring-gold"
            />
            <span className="text-slate-700 text-sm">
              I hereby declare that all the information and documents provided by me are true and accurate as per official Government documents.
            </span>
          </label>
          {errors.declarationAccepted && (
            <p className="text-red-500 text-sm mt-2">{errors.declarationAccepted.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isFormValid() || isSubmitting}
          className={`w-full py-4 px-6 rounded-md font-semibold transition ${
            isFormValid()
              ? 'bg-gold text-navy hover:bg-amber'
              : 'bg-slate-300 text-slate-500 cursor-not-allowed'
          }`}
        >
          {isSubmitting ? 'Submitting...' : 'Proceed to Property Details'}
        </button>
      </form>
    </div>
  );
}