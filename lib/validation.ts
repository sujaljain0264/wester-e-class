import { z } from 'zod';

export const sellerKYCSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  mobileNumber: z.string()
    .regex(/^\+91[6-9]\d{9}$/, 'Please enter a valid Indian mobile number'),
  email: z.string().email('Please enter a valid email address'),
  panNumber: z.string()
    .regex(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/, 'Please enter a valid PAN number'),
  aadhaarNumber: z.string()
    .regex(/^\d{12}$/, 'Aadhaar number must be exactly 12 digits'),
  declarationAccepted: z.boolean().refine(val => val === true, {
    message: 'You must accept the declaration to proceed',
  }),
});

export const propertyDetailsSchema = z.object({
  title: z.string().min(5, 'Title must be at least 5 characters'),
  fullAddress: z.string().min(10, 'Please enter the full address'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State is required'),
  pincode: z.string().regex(/^\d{6}$/, 'Please enter a valid 6-digit pincode'),
  propertyType: z.enum(['Flat', 'Independent House', 'Plot', 'Commercial']),
  sizeValue: z.number().positive('Size must be a positive number'),
  sizeUnit: z.enum(['SQFT', 'GAJ']),
  expectedPrice: z.number().positive('Price must be a positive number'),
  bedrooms: z.number().int().min(1, 'At least 1 bedroom required'),
  bathrooms: z.number().int().min(1, 'At least 1 bathroom required'),
  hasParking: z.boolean(),
});

export const videoUploadSchema = z.object({
  frontView: z.string().url('Front view video URL is required'),
  backsideView: z.string().url().optional(),
  parking: z.string().url().optional(),
  bedrooms: z.array(z.string().url()).min(1, 'At least one bedroom video required'),
  kitchen: z.string().url('Kitchen video URL is required'),
  toilet: z.string().url('Toilet video URL is required'),
  gallery: z.string().url('Gallery video URL is required'),
});

export const facilitesSchema = z.object({
  medicalStore: z.object({
    exists: z.boolean(),
    distance: z.number().positive(),
  }).optional(),
  hospital: z.object({
    exists: z.boolean(),
    distance: z.number().positive(),
  }).optional(),
  parking: z.object({
    exists: z.boolean(),
    distance: z.number().positive(),
  }).optional(),
  school: z.object({
    exists: z.boolean(),
    distance: z.number().positive(),
  }).optional(),
  market: z.object({
    exists: z.boolean(),
    distance: z.number().positive(),
  }).optional(),
  metro: z.object({
    exists: z.boolean(),
    distance: z.number().positive(),
  }).optional(),
  busStop: z.object({
    exists: z.boolean(),
    distance: z.number().positive(),
  }).optional(),
  customFacilities: z.array(z.object({
    name: z.string(),
    distance: z.number().positive(),
  })).optional(),
});

export type SellerKYCFormData = z.infer<typeof sellerKYCSchema>;
export type PropertyDetailsFormData = z.infer<typeof propertyDetailsSchema>;
export type VideoUploadFormData = z.infer<typeof videoUploadSchema>;
export type FacilitiesFormData = z.infer<typeof facilitesSchema>;