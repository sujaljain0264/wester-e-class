export enum Role {
  SELLER = 'SELLER',
  DEALER = 'DEALER',
  ADMIN = 'ADMIN',
}

export enum SizeUnit {
  SQFT = 'SQFT',
  GAJ = 'GAJ',
}

export enum PropertyStatus {
  PENDING_VERIFICATION = 'PENDING_VERIFICATION',
  VERIFIED = 'VERIFIED',
  NEW_ASSIGNED = 'NEW_ASSIGNED',
  CLIENT_INTERESTED = 'CLIENT_INTERESTED',
  VISIT_SCHEDULED = 'VISIT_SCHEDULED',
  NEGOTIATION = 'NEGOTIATION',
  SOLD = 'SOLD',
  REJECTED = 'REJECTED',
}

export enum VerificationStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum VideoCategory {
  FRONT = 'FRONT',
  BACKSIDE = 'BACKSIDE',
  PARKING = 'PARKING',
  BEDROOM = 'BEDROOM',
  KITCHEN = 'KITCHEN',
  TOILET = 'TOILET',
  GALLERY = 'GALLERY',
}

export enum FacilityType {
  MEDICAL_STORE = 'MEDICAL_STORE',
  HOSPITAL = 'HOSPITAL',
  PARKING = 'PARKING',
  SCHOOL = 'SCHOOL',
  MARKET = 'MARKET',
  METRO = 'METRO',
  BUS_STOP = 'BUS_STOP',
  CUSTOM = 'CUSTOM',
}

export enum AdBoostPackage {
  NEARBY_3_PINCODES = 'NEARBY_3_PINCODES',
  WHOLE_CITY = 'WHOLE_CITY',
}

export interface User {
  id: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}

export interface DealerProfile {
  id: string;
  userId: string;
  agencyName: string;
  assignedPincodes: string[];
  isVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Property {
  id: string;
  title: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  sizeValue: number;
  sizeUnit: SizeUnit;
  price: number;
  bedrooms: number;
  bathrooms: number;
  hasParking: boolean;
  status: PropertyStatus;
  kycVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
  targetSaleDate: Date;
  sellerId: string;

  media?: PropertyMedia[];
  facilities?: NearbyFacility[];
  adBoosts?: AdBoostOrder[];
}

export interface SellerKYC {
  id: string;
  panNumber: string;
  aadhaarNumber: string;
  panDocUrl?: string | null;
  aadhaarDocUrlFront?: string | null;
  aadhaarDocUrlBack?: string | null;
  declarationAccepted: boolean;
  declarationTimestamp: Date;
  verificationStatus: VerificationStatus;
  rejectedReason?: string | null;
  createdAt: Date;
  updatedAt: Date;
  sellerId: string;
}

export interface PropertyMedia {
  id: string;
  propertyId: string;
  category: VideoCategory;
  label?: string | null;
  videoUrl?: string | null;
  thumbnail?: string | null;
  duration?: number | null;
  createdAt: Date;
}

export interface NearbyFacility {
  id: string;
  propertyId: string;
  type: FacilityType;
  name?: string | null;
  distance: number;
}

export interface AdBoostOrder {
  id: string;
  propertyId: string;
  packageName: AdBoostPackage;
  amount: number;
  paymentStatus: string;
  active: boolean;
  createdAt: Date;
}

export interface BuyerLead {
  id: string;
  propertyId: string;
  dealerId: string;
  buyerName: string;
  buyerPhone: string;
  isVerifiedClient: boolean;
  status: string;
  notes?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface SellerPropertyWithDetails {
  property: Property;
  kyc: SellerKYC;
  mediaCount: number;
  adBoosts: AdBoostOrder[];
  daysToSell: number;
}

export interface DealerPropertyWithDetails {
  property: Property;
  facilities: NearbyFacility[];
  media: PropertyMedia[];
  adBoostApplied: boolean;
}

export interface AdminPropertySummary {
  id: string;
  title: string;
  pincode: string;
  status: PropertyStatus;
  createdAt: Date;
  kycVerified: boolean;
  hasAdBoost: boolean;
}