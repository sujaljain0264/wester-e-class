'use client';

import { useState } from 'react';
import { Award, Home, TrendingUp, CheckCircle, Calendar, MapPin, Video, Info, User, Phone, X } from 'lucide-react';
import { dataStore } from '@/lib/data';
import { PropertyStatus, Property } from '@/types';

const AlertCircle = (props: any) => (
  <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M12 2a10 10 0 110 20 10 10 0 010-20z" />
  </svg>
);

export default function DealerPortalPage() {
  const [dealerId, setDealerId] = useState('dealer_1');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [newLead, setNewLead] = useState({ name: '', phone: '', notes: '' });

  const properties: Property[] = dataStore.getPropertiesForDealer(dealerId);
  const selectedProperty = selectedPropertyId ? dataStore.getProperty(selectedPropertyId) : null;
  const propertyMedia = selectedPropertyId ? dataStore.getMediaByProperty(selectedPropertyId) : [];
  const propertyFacilities = selectedPropertyId ? dataStore.getFacilitiesByProperty(selectedPropertyId) : [];
  const propertyLeads = selectedPropertyId ? dataStore.getLeadsByProperty(selectedPropertyId) : [];

  const stats = {
    totalProperties: properties.length,
    pendingVerifications: properties.filter(p => p.status === PropertyStatus.PENDING_VERIFICATION).length,
    verified: properties.filter(p => p.status === PropertyStatus.VERIFIED).length,
    interested: properties.filter(p => p.status === PropertyStatus.CLIENT_INTERESTED).length,
    scheduled: properties.filter(p => p.status === PropertyStatus.VISIT_SCHEDULED).length,
    sold: properties.filter(p => p.status === PropertyStatus.SOLD).length,
  };

  const getStatusColor = (status: PropertyStatus) => {
    switch (status) {
      case PropertyStatus.SOLD: return 'bg-green-500';
      case PropertyStatus.VERIFIED: return 'bg-blue-500';
      case PropertyStatus.CLIENT_INTERESTED: return 'bg-purple-500';
      case PropertyStatus.VISIT_SCHEDULED: return 'bg-indigo-500';
      case PropertyStatus.PENDING_VERIFICATION: return 'bg-amber-500';
      default: return 'bg-slate-500';
    }
  };

  const updatePropertyStatus = (id: string, status: PropertyStatus) => {
    dataStore.updateProperty(id, { status });
    setSelectedPropertyId(id); // Refresh view
  };

  const handleAddLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPropertyId) return;

    dataStore.createBuyerLead({
      id: `lead_${Date.now()}`,
      propertyId: selectedPropertyId,
      dealerId,
      buyerName: newLead.name,
      buyerPhone: newLead.phone,
      isVerifiedClient: true,
      status: 'INTERESTED',
      notes: newLead.notes,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    updatePropertyStatus(selectedPropertyId, PropertyStatus.CLIENT_INTERESTED);
    setNewLead({ name: '', phone: '', notes: '' });
    setShowLeadModal(false);
  };

  const StatCard = ({ title, value, icon: Icon }: { title: string; value: number; icon: any }) => (
    <div className="bg-white rounded-lg shadow-sm p-4 border border-slate-100">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-amber/10 rounded">
          <Icon className="w-5 h-5 text-gold" />
        </div>
        <div>
          <p className="text-xs text-slate-500 uppercase font-semibold tracking-wider">{title}</p>
          <p className="text-xl font-bold text-navy">{value}</p>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-navy p-2 rounded-lg">
              <Award className="w-8 h-8 text-gold" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-navy">Dealer Network</h1>
              <p className="text-slate-500">Managing properties in assigned pincodes</p>
            </div>
          </div>
          <div className="bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200 flex items-center gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-medium text-navy">Verified Dealer: {dealerId}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <StatCard title="Total" value={stats.totalProperties} icon={Home} />
          <StatCard title="Pending" value={stats.pendingVerifications} icon={AlertCircle} />
          <StatCard title="Verified" value={stats.verified} icon={CheckCircle} />
          <StatCard title="Interested" value={stats.interested} icon={TrendingUp} />
          <StatCard title="Visits" value={stats.scheduled} icon={Calendar} />
          <StatCard title="Sold" value={stats.sold} icon={Award} />
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Property List */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-4 border-b border-slate-100 bg-slate-50/50">
                <h2 className="font-bold text-navy flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  Assigned Properties ({properties.length})
                </h2>
              </div>
              <div className="divide-y divide-slate-100 max-h-[700px] overflow-y-auto">
                {properties.length === 0 ? (
                  <div className="p-8 text-center">
                    <div className="bg-slate-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Home className="w-6 h-6 text-slate-400" />
                    </div>
                    <p className="text-slate-500">No properties in your network yet.</p>
                  </div>
                ) : (
                  properties.map(property => (
                    <div
                      key={property.id}
                      onClick={() => setSelectedPropertyId(property.id)}
                      className={`p-4 cursor-pointer transition hover:bg-slate-50 ${selectedPropertyId === property.id ? 'bg-amber/5 border-l-4 border-gold' : ''}`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-navy truncate pr-2">{property.title}</h3>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold text-white uppercase ${getStatusColor(property.status)}`}>
                          {property.status.replace(/_/g, ' ')}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500 mb-2">
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{property.address}, {property.pincode}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-navy font-bold text-sm">₹{property.price?.toLocaleString()}</span>
                        <div className="flex gap-2">
                          {dataStore.hasActiveBoost(property.id) && (
                            <span className="bg-gold/10 text-gold text-[10px] font-bold px-2 py-0.5 rounded">BOOSTED</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Details View */}
          <div className="lg:col-span-7">
            {selectedProperty ? (
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-6">
                <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-bold text-navy">{selectedProperty.title}</h2>
                    <p className="text-slate-500 flex items-center gap-1">
                      <MapPin className="w-4 h-4" /> {selectedProperty.address}, {selectedProperty.city}, {selectedProperty.pincode}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-gold">₹{selectedProperty.price?.toLocaleString()}</p>
                    <p className="text-xs text-slate-400">Flat ₹20k Brokerage Model</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid grid-cols-4 gap-4 mb-8">
                    <div className="bg-slate-50 p-3 rounded-lg text-center">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Area</p>
                      <p className="font-bold text-navy">{selectedProperty.sizeValue} {selectedProperty.sizeUnit}</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg text-center">
                      <p className="text-xs text-slate-500 mb-1 font-medium">BHK</p>
                      <p className="font-bold text-navy">{selectedProperty.bedrooms} Bed</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg text-center">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Bath</p>
                      <p className="font-bold text-navy">{selectedProperty.bathrooms} Bath</p>
                    </div>
                    <div className="bg-slate-50 p-3 rounded-lg text-center">
                      <p className="text-xs text-slate-500 mb-1 font-medium">Parking</p>
                      <p className="font-bold text-navy">{selectedProperty.hasParking ? 'Yes' : 'No'}</p>
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="font-bold text-navy mb-4 flex items-center gap-2">
                      <Video className="w-5 h-5 text-gold" />
                      HD Video Walkthroughs
                    </h3>
                    <div className="grid grid-cols-3 gap-3">
                      {propertyMedia.map(m => (
                        <div key={m.id} className="relative aspect-video bg-slate-200 rounded-lg overflow-hidden group cursor-pointer">
                          <img src={m.thumbnail || ''} alt={m.category} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                            <Video className="text-white w-8 h-8" />
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 bg-black/60 p-1">
                            <p className="text-[10px] text-white text-center font-medium uppercase tracking-tighter">
                              {m.category.replace(/_/g, ' ')}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <h3 className="font-bold text-navy mb-4 flex items-center gap-2">
                      <Info className="w-5 h-5 text-gold" />
                      Nearby Essential Facilities
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {propertyFacilities.map(f => (
                        <div key={f.id} className="flex items-center gap-2 bg-slate-50 p-2 rounded border border-slate-100">
                          <div className="w-2 h-2 bg-gold rounded-full"></div>
                          <div>
                            <p className="text-[10px] text-slate-500 uppercase font-bold">{f.type.replace(/_/g, ' ')}</p>
                            <p className="text-sm font-medium text-navy">{f.distance}m away</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-6">
                    <div className="flex flex-wrap gap-3">
                      <button
                        onClick={() => setShowLeadModal(true)}
                        className="px-6 py-2.5 bg-navy text-white rounded-lg font-bold hover:bg-slate transition shadow-md flex items-center gap-2"
                      >
                        <User className="w-4 h-4" /> Add Interested Client
                      </button>

                      {selectedProperty.status === PropertyStatus.CLIENT_INTERESTED && (
                        <button
                          onClick={() => updatePropertyStatus(selectedProperty.id, PropertyStatus.VISIT_SCHEDULED)}
                          className="px-6 py-2.5 bg-gold text-navy rounded-lg font-bold hover:bg-amber transition shadow-md flex items-center gap-2"
                        >
                          <Calendar className="w-4 h-4" /> Schedule Visit
                        </button>
                      )}

                      {selectedProperty.status === PropertyStatus.VISIT_SCHEDULED && (
                        <button
                          onClick={() => updatePropertyStatus(selectedProperty.id, PropertyStatus.NEGOTIATION)}
                          className="px-6 py-2.5 bg-purple-600 text-white rounded-lg font-bold hover:bg-purple-700 transition shadow-md flex items-center gap-2"
                        >
                          <TrendingUp className="w-4 h-4" /> Start Negotiation
                        </button>
                      )}

                      {selectedProperty.status === PropertyStatus.NEGOTIATION && (
                        <button
                          onClick={() => updatePropertyStatus(selectedProperty.id, PropertyStatus.SOLD)}
                          className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition shadow-md flex items-center gap-2"
                        >
                          <CheckCircle className="w-4 h-4" /> Mark as Sold
                        </button>
                      )}
                    </div>
                  </div>

                  {propertyLeads.length > 0 && (
                    <div className="mt-8 border-t border-slate-100 pt-6">
                      <h3 className="font-bold text-navy mb-4">Lead History</h3>
                      <div className="space-y-3">
                        {propertyLeads.map(lead => (
                          <div key={lead.id} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                            <div className="flex justify-between items-center mb-2">
                              <p className="font-bold text-navy flex items-center gap-2">
                                <User className="w-4 h-4" /> {lead.buyerName}
                              </p>
                              <p className="text-xs text-slate-500">{new Date(lead.createdAt).toLocaleDateString()}</p>
                            </div>
                            <p className="text-sm text-slate-600 flex items-center gap-2 mb-2">
                              <Phone className="w-3 h-3" /> {lead.buyerPhone}
                            </p>
                            {lead.notes && <p className="text-xs text-slate-500 italic bg-white p-2 rounded">{lead.notes}</p>}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-sm border border-dashed border-slate-300 h-[600px] flex items-center justify-center text-center p-12">
                <div>
                  <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Info className="w-10 h-10 text-slate-300" />
                  </div>
                  <h2 className="text-xl font-bold text-navy mb-2">Select a Property</h2>
                  <p className="text-slate-500">Choose a property from your network to view details, watch walkthroughs, and manage lead pipeline.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add Lead Modal */}
      {showLeadModal && (
        <div className="fixed inset-0 bg-navy/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="bg-navy p-6 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <User className="text-gold" /> Add Interested Buyer
              </h2>
              <button onClick={() => setShowLeadModal(false)} className="text-slate-400 hover:text-white transition">
                <X className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleAddLead} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-navy mb-1">Buyer Name</label>
                <input
                  type="text" required
                  value={newLead.name}
                  onChange={e => setNewLead({...newLead, name: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold outline-none"
                  placeholder="e.g. Rahul Sharma"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-navy mb-1">Buyer Phone Number</label>
                <input
                  type="tel" required
                  value={newLead.phone}
                  onChange={e => setNewLead({...newLead, phone: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold outline-none"
                  placeholder="e.g. +91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-navy mb-1">Internal Notes</label>
                <textarea
                  value={newLead.notes}
                  onChange={e => setNewLead({...newLead, notes: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-gold outline-none"
                  rows={3}
                  placeholder="e.g. Interested in East facing balcony, wants to visit this Sunday."
                />
              </div>
              <div className="pt-4">
                <button type="submit" className="w-full py-3 bg-gold text-navy font-bold rounded-lg hover:bg-amber transition shadow-lg">
                  Submit Lead & Record Interest
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}