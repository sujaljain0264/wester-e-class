'use client';

import { useState } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Step1KYC } from '@/components/seller/Step1KYC';
import { Step2PropertyDetails } from '@/components/seller/Step2PropertyDetails';
import { Step3VideoUpload } from '@/components/seller/Step3VideoUpload';
import { Step4Facilities } from '@/components/seller/Step4Facilities';
import { Step5Review } from '@/components/seller/Step5Review';
import { ProgressIndicator } from '@/components/seller/ProgressIndicator';
import { sellerKYCSchema, propertyDetailsSchema } from '@/lib/validation';
import { dataStore } from '@/lib/data';
import { v4 as uuidv4 } from 'uuid';
import { PropertyStatus, Property, SizeUnit, VideoCategory, FacilityType, AdBoostOrder, AdBoostPackage } from '@/types';
import { toast } from 'react-hot-toast';

type Step = 1 | 2 | 3 | 4 | 5;

export default function SellerPortalPage() {
  const [currentStep, setCurrentStep] = useState<Step>(1);
  const [formData, setFormData] = useState({
    kyc: {} as any,
    property: {} as any,
    videos: {} as Record<string, { url: string; thumbnail: string }>,
    facilities: {} as any,
    adBoost: null as { packageName: string; price: number } | null,
  });

  const methods1 = useForm({
    resolver: zodResolver(sellerKYCSchema),
    defaultValues: {
      declarationAccepted: false,
    },
  });

  const methods2 = useForm({
    resolver: zodResolver(propertyDetailsSchema),
  });

  const goNext = () => setCurrentStep(prev => Math.min(prev + 1, 5) as Step);
  const goBack = () => setCurrentStep(prev => Math.max(prev - 1, 1) as Step);

  const onSubmitStep1 = (data: any) => {
    setFormData(prev => ({ ...prev, kyc: data }));
    goNext();
  };

  const onSubmitStep2 = (data: any) => {
    setFormData(prev => ({ ...prev, property: data }));
    goNext();
  };

  const onSubmitStep3 = (videos: Record<string, { url: string; thumbnail: string }>) => {
    setFormData(prev => ({ ...prev, videos }));
    goNext();
  };

  const onSubmitStep4 = (data: any) => {
    setFormData(prev => ({ ...prev, facilities: data }));
    goNext();
  };

  const onSubmitComplete = (data: {
    adBoost: { packageName: string; price: number } | null;
    videos: Record<string, { url: string; thumbnail: string; duration?: number }>;
  }) => {
    const propertyId = uuidv4();

    const property: Property = {
      id: propertyId,
      sellerId: 'seller_1',
      title: formData.property.title,
      address: formData.property.fullAddress,
      city: formData.property.city,
      state: formData.property.state,
      pincode: formData.property.pincode,
      sizeValue: formData.property.sizeValue,
      sizeUnit: formData.property.sizeUnit as SizeUnit,
      price: formData.property.expectedPrice,
      bedrooms: formData.property.bedrooms,
      bathrooms: formData.property.bathrooms,
      hasParking: formData.property.hasParking,
      status: PropertyStatus.PENDING_VERIFICATION,
      kycVerified: false,
      createdAt: new Date(),
      updatedAt: new Date(),
      targetSaleDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
    };

    dataStore.createProperty(property);

    // Create media for each uploaded video
    Object.entries(data.videos).forEach(([key, video]) => {
      let category: any;
      switch (key) {
        case 'FRONT': category = 'FRONT'; break;
        case 'BACKSIDE': category = 'BACKSIDE'; break;
        case 'PARKING': category = 'PARKING'; break;
        case 'BEDROOM': category = 'BEDROOM'; break;
        case 'KITCHEN': category = 'KITCHEN'; break;
        case 'TOILET': category = 'TOILET'; break;
        case 'GALLERY': category = 'GALLERY'; break;
        default: category = key;
      }
      dataStore.createMedia({
        id: `media_${propertyId}_${key}`,
        propertyId,
        category,
        videoUrl: video.url,
        thumbnail: video.thumbnail,
        duration: video.duration,
        createdAt: new Date(),
      });
    });

    // Create ad boost order if selected
    if (data.adBoost) {
      const boost: AdBoostOrder = {
        id: `boost_${propertyId}`,
        propertyId,
        packageName: data.adBoost.packageName as any,
        amount: data.adBoost.price,
        paymentStatus: 'PENDING',
        active: true,
        createdAt: new Date(),
      };
      dataStore.createAdBoost(boost);
    }

    toast.success('Property submitted successfully!');
    setCurrentStep(1);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <ProgressIndicator currentStep={currentStep} totalSteps={5} />

      {currentStep === 1 && (
        <FormProvider {...methods1}>
          <form onSubmit={methods1.handleSubmit(onSubmitStep1)} >
            <Step1KYC onNext={goNext} />
          </form>
        </FormProvider>
      )}

      {currentStep === 2 && (
        <FormProvider {...methods2}>
          <form onSubmit={methods2.handleSubmit(onSubmitStep2)}>
            <Step2PropertyDetails onNext={goNext} onBack={goBack} />
          </form>
        </FormProvider>
      )}

      {currentStep === 3 && (
        <Step3VideoUpload onNext={onSubmitStep3} onBack={goBack} bedrooms={formData.property.bedrooms || 1} />
      )}

      {currentStep === 4 && (
        <Step4Facilities onNext={goNext} onBack={goBack} />
      )}

      {currentStep === 5 && (
        <Step5Review
          onNext={onSubmitComplete}
          onBack={goBack}
          kycData={formData.kyc}
          propertyData={formData.property}
          videoData={formData.videos}
          facilityData={formData.facilities}
        />
      )}
    </div>
  );
}