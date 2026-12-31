'use client';

import { Upload, Check, X, Home, Bath, Utensils, Car, Image as Gallery } from 'lucide-react';
import { useState, ChangeEvent } from 'react';

type VideoCategory = 'FRONT' | 'BACKSIDE' | 'PARKING' | 'BEDROOM' | 'KITCHEN' | 'TOILET' | 'GALLERY';

const videoCategories: { key: VideoCategory; label: string; required: boolean; icon: typeof Upload }[] = [
  { key: 'FRONT', label: 'Outside Front View', required: true, icon: Upload },
  { key: 'BACKSIDE', label: 'Backside View', required: false, icon: Upload },
  { key: 'PARKING', label: 'Parking Area', required: false, icon: Car },
  { key: 'BEDROOM', label: 'Bedroom(s)', required: true, icon: Home },
  { key: 'KITCHEN', label: 'Kitchen', required: true, icon: Utensils },
  { key: 'TOILET', label: 'Toilet / Bathroom', required: true, icon: Bath },
  { key: 'GALLERY', label: 'Living Area / Balcony', required: true, icon: Gallery },
];

interface UploadedVideo {
  url: string;
  thumbnail: string;
  duration?: number;
}

interface VideoUploadProps {
  onNext: (videos: Record<string, UploadedVideo>) => void;
  onBack: () => void;
  bedrooms: number;
}

export function Step3VideoUpload({ onNext, onBack, bedrooms }: VideoUploadProps) {
  const [uploadedVideos, setUploadedVideos] = useState<Record<string, { url: string; thumbnail: string }>>({});
  const [uploadProgress, setUploadProgress] = useState<Record<string, number>>({});

  const getCategoryLabel = (key: VideoCategory, index: number) => {
    if (key === 'BEDROOM') {
      return bedrooms === 1 ? 'Bedroom' : `Bedroom ${index + 1}`;
    }
    return videoCategories.find(v => v.key === key)?.label || key;
  };

  const handleVideoUpload = (category: VideoCategory) => (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const videoFile = file;
    const reader = new FileReader();

    reader.onprogress = (event) => {
      if (event.lengthComputable) {
        const progress = Math.round((event.loaded / event.total) * 100);
        setUploadProgress(prev => ({ ...prev, [category]: progress }));
      }
    };

    reader.onload = () => {
      const videoUrl = reader.result as string;
      const thumbnail = videoUrl; // In real app, generate actual thumbnail

      setUploadedVideos(prev => ({
        ...prev,
        [category]: { url: videoUrl, thumbnail }
      }));
      setUploadProgress(prev => ({ ...prev, [category]: 100 }));
    };

    reader.readAsDataURL(videoFile);
  };

  const isAllRequiredUploaded = () => {
    const requiredCategories = videoCategories.filter(v => v.required);
    return requiredCategories.every(v => uploadedVideos[v.key]);
  };

  const handleNext = () => {
    if (!isAllRequiredUploaded()) {
      alert('Please upload all mandatory videos');
      return;
    }
    onNext(uploadedVideos);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-8 max-w-2xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <Utensils className="w-8 h-8 text-gold" />
        <h2 className="text-3xl font-bold text-navy">Step 3: Mandatory HD Video Walkthrough Uploads</h2>
      </div>

      <p className="text-slate-600 mb-8">
        Capture every corner of your property. These videos help buyers visualize the space.
        <span className="block text-sm text-red-500 mt-2">₹20,000 brokerage applies when property sells within 30 days.</span>
      </p>

      <div className="space-y-6">
        {videoCategories.map((category, index) => {
          const Icon = category.icon;
          const uploaded = uploadedVideos[category.key];
          const isRequired = category.required;

          return (
            <div key={category.key} className="border border-slate-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-navy">
                  {getCategoryLabel(category.key, index)}{isRequired && <span className="text-red-500"> *</span>}
                </h4>
                {uploaded && <Check className="w-5 h-5 text-green-500" />}
              </div>

              <div className="bg-slate-50 rounded-md p-4">
                {uploaded ? (
                  <div className="flex items-center gap-4">
                    <div className="relative w-24 h-24 rounded overflow-hidden border-2 border-slate-300">
                      <img
                        src={uploaded.thumbnail}
                        alt={`${category.key} thumbnail`}
                        className="w-full h-full object-cover"
                      />
                      {uploadProgress[category.key] < 100 && (
                        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                          <div className="text-xs text-white">{uploadProgress[category.key]}%</div>
                        </div>
                      )}
                      <button
                        onClick={() => setUploadedVideos(prev => {
                          const newVideos = { ...prev };
                          delete newVideos[category.key as VideoCategory];
                          return newVideos;
                        })}
                        className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center"
                      >
                        <X className="w-3 h-3 text-white" />
                      </button>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">Uploaded ✓</p>
                      <p className="text-xs text-slate-500">
                        {category.label} - {isRequired ? 'Mandatory' : 'Optional'}
                      </p>
                    </div>
                  </div>
                ) : (
                  <label className="border-2 border-dashed border-slate-300 rounded-md p-6 text-center cursor-pointer hover:border-gold transition">
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleVideoUpload(category.key)}
                      className="hidden"
                    />
                    <Icon className="w-12 h-12 mx-auto text-slate-400 mb-2" />
                    <p className="text-slate-600 mb-1">
                      {isRequired ? 'Upload Required Video' : 'Upload Optional Video'}
                    </p>
                    <p className="text-xs text-slate-500">
                      {category.label} {isRequired && <span className="text-red-400">(Required)</span>}
                    </p>
                  </label>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Upload Progress Summary */}
      <div className="bg-slate-50 rounded-lg p-4 mb-6">
        <h4 className="font-medium text-navy mb-3">Upload Status</h4>
        <div className="grid grid-cols-7 gap-2 text-xs">
          {videoCategories.map((v, i) => (
            <div key={v.key} className="text-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mx-auto ${
                uploadedVideos[v.key] ? 'bg-green-100' : 'bg-slate-200'
              }`}>
                {uploadedVideos[v.key] ? <Check className="w-4 h-4 text-green-600" /> : i + 1}
              </div>
              <span className="block mt-1 truncate">{getCategoryLabel(v.key, i)}</span>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-2">
          All required videos (marked with *) must be uploaded before proceeding.
        </p>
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
          onClick={handleNext}
          disabled={!isAllRequiredUploaded()}
          className={`flex-1 py-3 px-6 rounded-md font-semibold transition ${
            isAllRequiredUploaded()
              ? 'bg-gold text-navy hover:bg-amber'
              : 'bg-slate-300 text-slate-500 cursor-not-allowed'
          }`}
        >
          Next: Nearby Facilities
        </button>
      </div>
    </div>
  );
}