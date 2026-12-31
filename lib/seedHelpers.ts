import { PropertyMedia, NearbyFacility, VideoCategory, FacilityType } from '@/types';

export const mockMedia = (propertyId: string): PropertyMedia[] => {
  const categories: VideoCategory[] = [
    VideoCategory.FRONT,
    VideoCategory.BACKSIDE,
    VideoCategory.PARKING,
    VideoCategory.BEDROOM,
    VideoCategory.KITCHEN,
    VideoCategory.TOILET,
    VideoCategory.GALLERY,
  ];

  return categories.map((category, index) => ({
    id: `media_${propertyId}_${category}`,
    propertyId,
    category,
    label: getCategoryLabel(category, index),
    videoUrl: `https://via.placeholder.com/640x480?text=${category}`,
    thumbnail: `https://via.placeholder.com/150?text=${category}`,
    createdAt: new Date(),
  }));
};

export const mockFacilities = (propertyId: string): NearbyFacility[] => {
  return [
    { id: `facility_${propertyId}_medical`, propertyId, type: FacilityType.MEDICAL_STORE, name: 'Medical Store', distance: 200 },
    { id: `facility_${propertyId}_hospital`, propertyId, type: FacilityType.HOSPITAL, name: 'City Hospital', distance: 800 },
    { id: `facility_${propertyId}_parking`, propertyId, type: FacilityType.PARKING, name: 'Public Parking', distance: 150 },
    { id: `facility_${propertyId}_school`, propertyId, type: FacilityType.SCHOOL, name: 'ABC School', distance: 500 },
    { id: `facility_${propertyId}_market`, propertyId, type: FacilityType.MARKET, name: 'Local Market', distance: 300 },
    { id: `facility_${propertyId}_bus`, propertyId, type: FacilityType.BUS_STOP, name: 'Bus Stand', distance: 400 },
  ];
};

const getCategoryLabel = (category: VideoCategory, index: number): string => {
  switch (category) {
    case VideoCategory.FRONT:
      return 'Outside Front View (Mandatory)';
    case VideoCategory.BACKSIDE:
      return 'Backside View (Optional)';
    case VideoCategory.PARKING:
      return 'Parking Area';
    case VideoCategory.BEDROOM:
      return index === 0 ? 'Bedroom 1' : `Bedroom ${index + 1}`;
    case VideoCategory.KITCHEN:
      return 'Kitchen';
    case VideoCategory.TOILET:
      return 'Toilet / Bathroom';
    case VideoCategory.GALLERY:
      return 'Living Area / Balcony / Gallery';
    default:
      return category;
  }
};