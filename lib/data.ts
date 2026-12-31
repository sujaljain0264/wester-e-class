import { User, DealerProfile, Property, SellerKYC, PropertyMedia, NearbyFacility, AdBoostOrder, BuyerLead, Role, PropertyStatus, VerificationStatus, VideoCategory, FacilityType } from '@/types';
import { MOCK_PINCODES, MOCK_USERS, MOCK_DEALERS, MOCK_SELLER_KYC, MOCK_PROPERTIES } from '@/data/mockData';
import { mockMedia, mockFacilities } from './seedHelpers';

export class DataStore {
  private static instance: DataStore;
  private users: Map<string, User>;
  private dealers: Map<string, DealerProfile>;
  private properties: Map<string, Property>;
  private kycRecords: Map<string, SellerKYC>;
  private media: Map<string, PropertyMedia>;
  private facilities: Map<string, NearbyFacility>;
  private adBoosts: Map<string, AdBoostOrder>;
  private buyerLeads: Map<string, BuyerLead>;

  private constructor() {
    this.users = new Map();
    this.dealers = new Map();
    this.properties = new Map();
    this.kycRecords = new Map();
    this.media = new Map();
    this.facilities = new Map();
    this.adBoosts = new Map();
    this.buyerLeads = new Map();
    this.initializeFromMockData();
  }

  static getInstance(): DataStore {
    if (!DataStore.instance) {
      DataStore.instance = new DataStore();
    }
    return DataStore.instance;
  }

  private initializeFromMockData(): void {
    MOCK_USERS.forEach(user => this.users.set(user.id, user));
    MOCK_DEALERS.forEach(dealer => {
      this.dealers.set(dealer.id, dealer);
    });
    MOCK_SELLER_KYC.forEach(kyc => this.kycRecords.set(kyc.id, kyc));
    MOCK_PROPERTIES.forEach(prop => {
      this.properties.set(prop.id, prop);
    });

    MOCK_PROPERTIES.forEach(prop => {
      mockMedia(prop.id).forEach(m => this.media.set(m.id, m));
      mockFacilities(prop.id).forEach(f => this.facilities.set(f.id, f));
    });
  }

  // User operations
  getUser(id: string): User | undefined {
    return this.users.get(id);
  }

  getUserByEmail(email: string): User | undefined {
    return Array.from(this.users.values()).find(u => u.email === email);
  }

  getUsersByRole(role: Role): User[] {
    return Array.from(this.users.values()).filter(u => u.role === role);
  }

  createUser(user: User): User {
    this.users.set(user.id, user);
    return user;
  }

  // Dealer operations
  getDealer(id: string): DealerProfile | undefined {
    return this.dealers.get(id);
  }

  getDealersByPincode(pincode: string): DealerProfile[] {
    return Array.from(this.dealers.values()).filter(
      d => d.assignedPincodes.includes(pincode) && d.isVerified
    );
  }

  getAllDealers(): DealerProfile[] {
    return Array.from(this.dealers.values());
  }

  createDealer(dealer: DealerProfile): DealerProfile {
    this.dealers.set(dealer.id, dealer);
    return dealer;
  }

  updateDealer(id: string, updates: Partial<DealerProfile>): DealerProfile | undefined {
    const dealer = this.dealers.get(id);
    if (!dealer) return undefined;
    const updated = { ...dealer, ...updates };
    this.dealers.set(id, updated);
    return updated;
  }

  // Property operations
  getProperty(id: string): Property | undefined {
    return this.properties.get(id);
  }

  getPropertiesByPincode(pincode: string): Property[] {
    return Array.from(this.properties.values()).filter(p => p.pincode === pincode);
  }

  getPropertiesByStatus(status: PropertyStatus): Property[] {
    return Array.from(this.properties.values()).filter(p => p.status === status);
  }

  getPropertiesForDealer(dealerId: string): Property[] {
    const dealer = this.dealers.get(dealerId);
    if (!dealer) return [];

    const dealerPincodes = dealer.assignedPincodes;
    const boostedProperties = Array.from(this.properties.values())
      .filter(p => this.hasActiveBoost(p.id));

    return Array.from(this.properties.values()).filter(p =>
      dealerPincodes.includes(p.pincode) || boostedProperties.some(bp => bp.id === p.id)
    );
  }

  getAllProperties(): Property[] {
    return Array.from(this.properties.values());
  }

  hasActiveBoost(propertyId: string): boolean {
    const boosts = Array.from(this.adBoosts.values());
    return boosts.some(b => b.propertyId === propertyId && b.active && b.paymentStatus === 'COMPLETED');
  }

  createProperty(property: Property): Property {
    this.properties.set(property.id, property);
    return property;
  }

  updateProperty(id: string, updates: Partial<Property>): Property | undefined {
    const property = this.properties.get(id);
    if (!property) return undefined;
    const updated = { ...property, ...updates };
    this.properties.set(id, updated);
    return updated;
  }

  // KYC operations
  getKYCBySellerId(sellerId: string): SellerKYC | undefined {
    return Array.from(this.kycRecords.values()).find(k => k.sellerId === sellerId);
  }

  updateKYCVerification(id: string, status: VerificationStatus, reason?: string): SellerKYC | undefined {
    const kyc = this.kycRecords.get(id);
    if (!kyc) return undefined;
    const updated = {
      ...kyc,
      verificationStatus: status,
      rejectedReason: status === VerificationStatus.REJECTED ? reason : undefined,
      updatedAt: new Date(),
    };
    this.kycRecords.set(id, updated);
    return updated;
  }

  // Media operations
  getMediaByProperty(propertyId: string): PropertyMedia[] {
    return Array.from(this.media.values()).filter(m => m.propertyId === propertyId);
  }

  getMediaByCategory(propertyId: string, category: VideoCategory): PropertyMedia | undefined {
    return this.media.get(`media_${propertyId}_${category}`);
  }

  createMedia(media: PropertyMedia): PropertyMedia {
    this.media.set(media.id, media);
    return media;
  }

  // Facility operations
  getFacilitiesByProperty(propertyId: string): NearbyFacility[] {
    return Array.from(this.facilities.values()).filter(f => f.propertyId === propertyId);
  }

  createFacility(facility: NearbyFacility): NearbyFacility {
    this.facilities.set(facility.id, facility);
    return facility;
  }

  // Ad Boost operations
  getBoostsByProperty(propertyId: string): AdBoostOrder[] {
    return Array.from(this.adBoosts.values()).filter(b => b.propertyId === propertyId);
  }

  createAdBoost(boost: AdBoostOrder): AdBoostOrder {
    this.adBoosts.set(boost.id, boost);
    return boost;
  }

  activateAdBoost(id: string): AdBoostOrder | undefined {
    const boost = this.adBoosts.get(id);
    if (!boost) return undefined;
    boost.active = true;
    boost.paymentStatus = 'COMPLETED';
    this.adBoosts.set(id, boost);
    return boost;
  }

  // Buyer Lead operations
  createBuyerLead(lead: BuyerLead): BuyerLead {
    this.buyerLeads.set(lead.id, lead);
    return lead;
  }

  getLeadsByProperty(propertyId: string): BuyerLead[] {
    return Array.from(this.buyerLeads.values()).filter(l => l.propertyId === propertyId);
  }

  getLeadsByDealer(dealerId: string): BuyerLead[] {
    return Array.from(this.buyerLeads.values()).filter(l => l.dealerId === dealerId);
  }

  // Statistics
  getStats() {
    const properties = Array.from(this.properties.values());
    const dealers = Array.from(this.dealers.values());
    const boosts = Array.from(this.adBoosts.values());

    return {
      totalProperties: properties.length,
      pendingVerifications: properties.filter(p => p.status === PropertyStatus.PENDING_VERIFICATION).length,
      verifiedProperties: properties.filter(p => p.status === PropertyStatus.VERIFIED).length,
      soldProperties: properties.filter(p => p.status === PropertyStatus.SOLD).length,
      activeDealers: dealers.filter(d => d.isVerified).length,
      totalDealers: dealers.length,
      activeBoosts: boosts.filter(b => b.active && b.paymentStatus === 'COMPLETED').length,
      boostRevenue: boosts.filter(b => b.active && b.paymentStatus === 'COMPLETED')
        .reduce((sum, b) => sum + b.amount, 0),
      totalBrokerageRevenue: properties.filter(p => p.status === PropertyStatus.SOLD).length * 20000,
    };
  }

  getPincodes() {
    return MOCK_PINCODES;
  }
}

export const dataStore = DataStore.getInstance();