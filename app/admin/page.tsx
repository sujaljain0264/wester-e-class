'use client';

import { useState } from 'react';
import {
  ShieldCheck,
  Users,
  Home,
  TrendingUp,
  CheckCircle,
  XCircle,
  MapPin,
  DollarSign,
  AlertTriangle,
  Eye,
  Filter
} from 'lucide-react';
import { dataStore } from '@/lib/data';
import { PropertyStatus, VerificationStatus, Role, Property, DealerProfile, SellerKYC } from '@/types';

export default function AdminPortalPage() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'kyc' | 'dealers' | 'properties'>('dashboard');
  const [selectedKyc, setSelectedKyc] = useState<SellerKYC | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [showRejectModal, setShowRejectModal] = useState(false);

  const stats = dataStore.getStats();
  const allProperties = dataStore.getAllProperties();
  const allDealers = dataStore.getAllDealers();
  const pendingKyc = dataStore.getUsersByRole(Role.SELLER)
    .map(u => dataStore.getKYCBySellerId(u.id))
    .filter((k): k is SellerKYC => !!k && k.verificationStatus === VerificationStatus.PENDING);

  const handleApproveKyc = (kycId: string) => {
    dataStore.updateKYCVerification(kycId, VerificationStatus.APPROVED);
    // Auto-verify property if kyc is approved
    const kyc = pendingKyc.find(k => k.id === kycId);
    if (kyc) {
      const sellerProperties = allProperties.filter(p => p.sellerId === kyc.sellerId);
      sellerProperties.forEach(p => {
        dataStore.updateProperty(p.id, { kycVerified: true, status: PropertyStatus.VERIFIED });
      });
    }
    setSelectedKyc(null);
  };

  const handleRejectKyc = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedKyc) return;
    dataStore.updateKYCVerification(selectedKyc.id, VerificationStatus.REJECTED, rejectionReason);
    setShowRejectModal(false);
    setSelectedKyc(null);
    setRejectionReason('');
  };

  const toggleDealerVerification = (dealerId: string, currentStatus: boolean) => {
    dataStore.updateDealer(dealerId, { isVerified: !currentStatus });
  };

  const NavItem = ({ id, label, icon: Icon }: { id: typeof activeTab; label: string; icon: any }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg font-bold transition ${activeTab === id ? 'bg-gold text-navy shadow-md' : 'text-slate-400 hover:text-white hover:bg-white/10'}`}
    >
      <Icon className="w-5 h-5" />
      {label}
    </button>
  );

  const DashboardCard = ({ title, value, subtext, icon: Icon, color }: { title: string; value: string | number; subtext?: string; icon: any; color: string }) => (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
        {subtext && <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{subtext}</span>}
      </div>
      <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-bold text-navy">{value}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar / Header */}
      <div className="bg-navy text-white p-4 sticky top-0 z-40 shadow-lg">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-gold p-2 rounded">
              <ShieldCheck className="w-6 h-6 text-navy" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Wester E-class <span className="text-gold">Admin</span></h1>
              <p className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">Platform Oversight</p>
            </div>
          </div>

          <nav className="flex flex-wrap gap-2">
            <NavItem id="dashboard" label="Dashboard" icon={TrendingUp} />
            <NavItem id="kyc" label="KYC Requests" icon={ShieldCheck} />
            <NavItem id="dealers" label="Dealers" icon={Users} />
            <NavItem id="properties" label="Properties" icon={Home} />
          </nav>
        </div>
      </div>

      <main className="max-w-7xl mx-auto p-6">
        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <DashboardCard title="Total Revenue" value={`₹${(stats.totalBrokerageRevenue + stats.boostRevenue).toLocaleString()}`} subtext="Total Earnings" icon={DollarSign} color="bg-green-600" />
              <DashboardCard title="Flat Brokerage" value={`₹${stats.totalBrokerageRevenue.toLocaleString()}`} subtext="₹20k Per Sale" icon={CheckCircle} color="bg-navy" />
              <DashboardCard title="Ad Boost Rev" value={`₹${stats.boostRevenue.toLocaleString()}`} subtext="Premium Visibility" icon={TrendingUp} color="bg-gold" />
              <DashboardCard title="Total Properties" value={stats.totalProperties} subtext="Platform Inventory" icon={Home} color="bg-blue-600" />
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="font-bold text-navy">Pending KYC Actions</h3>
                  <button onClick={() => setActiveTab('kyc')} className="text-xs font-bold text-gold hover:underline">View All</button>
                </div>
                <div className="p-0">
                  {pendingKyc.length === 0 ? (
                    <p className="p-8 text-center text-slate-400">No pending KYC requests.</p>
                  ) : (
                    <table className="w-full text-left">
                      <thead className="text-[10px] uppercase text-slate-400 bg-slate-50/50">
                        <tr>
                          <th className="px-4 py-2">Seller ID</th>
                          <th className="px-4 py-2">PAN</th>
                          <th className="px-4 py-2">Submitted</th>
                          <th className="px-4 py-2 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {pendingKyc.slice(0, 5).map(kyc => (
                          <tr key={kyc.id} className="text-sm hover:bg-slate-50 transition">
                            <td className="px-4 py-3 font-medium text-navy">{kyc.sellerId}</td>
                            <td className="px-4 py-3 text-slate-600">XXXXXX{kyc.panNumber.slice(-4)}</td>
                            <td className="px-4 py-3 text-slate-500">{new Date(kyc.createdAt).toLocaleDateString()}</td>
                            <td className="px-4 py-3 text-right">
                              <button onClick={() => {setSelectedKyc(kyc); setActiveTab('kyc');}} className="p-1 hover:bg-navy/5 rounded text-navy">
                                <Eye className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
                  <h3 className="font-bold text-navy">Platform Health</h3>
                  <span className="bg-green-100 text-green-700 text-[10px] font-bold px-2 py-0.5 rounded-full">ACTIVE</span>
                </div>
                <div className="p-6 grid grid-cols-2 gap-4">
                  <div className="border border-slate-100 rounded-lg p-4">
                    <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Active Dealers</p>
                    <p className="text-xl font-bold text-navy">{stats.activeDealers} / {stats.totalDealers}</p>
                  </div>
                  <div className="border border-slate-100 rounded-lg p-4">
                    <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Boost Adoption</p>
                    <p className="text-xl font-bold text-navy">{Math.round((stats.activeBoosts / stats.totalProperties) * 100) || 0}%</p>
                  </div>
                  <div className="border border-slate-100 rounded-lg p-4">
                    <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Sold Conversion</p>
                    <p className="text-xl font-bold text-navy">{Math.round((stats.soldProperties / stats.totalProperties) * 100) || 0}%</p>
                  </div>
                  <div className="border border-slate-100 rounded-lg p-4">
                    <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Pending Properties</p>
                    <p className="text-xl font-bold text-navy">{stats.pendingVerifications}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'kyc' && (
          <div className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-navy">Seller KYC Verifications</h2>
              <p className="text-slate-500 text-sm">Review documents and approve sellers for listing</p>
            </div>

            <div className="p-0">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[11px] uppercase font-bold text-slate-400 tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Seller Information</th>
                    <th className="px-6 py-4">PAN Details</th>
                    <th className="px-6 py-4">Aadhaar Status</th>
                    <th className="px-6 py-4">Submitted At</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {pendingKyc.map(kyc => (
                    <tr key={kyc.id} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-navy/10 rounded-full flex items-center justify-center text-navy font-bold">
                            {kyc.sellerId.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-bold text-navy">{kyc.sellerId}</p>
                            <p className="text-xs text-slate-400">ID: {kyc.id.slice(0, 8)}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-mono text-slate-700">{kyc.panNumber}</p>
                        <span className="text-[10px] text-blue-600 font-bold cursor-pointer hover:underline">View Document</span>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-mono text-slate-700">XXXX-XXXX-{kyc.aadhaarNumber.slice(-4)}</p>
                        <span className="text-[10px] text-blue-600 font-bold cursor-pointer hover:underline">View Uploads</span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">
                        {new Date(kyc.createdAt).toLocaleString()}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex justify-end gap-2">
                          <button
                            onClick={() => handleApproveKyc(kyc.id)}
                            className="bg-green-100 text-green-700 p-2 rounded-lg hover:bg-green-200 transition"
                            title="Approve"
                          >
                            <CheckCircle className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => {setSelectedKyc(kyc); setShowRejectModal(true);}}
                            className="bg-red-100 text-red-700 p-2 rounded-lg hover:bg-red-200 transition"
                            title="Reject"
                          >
                            <XCircle className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {pendingKyc.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">
                        All KYC requests have been processed.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'dealers' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-navy">Dealer Network Management</h2>
              <button className="bg-gold text-navy px-4 py-2 rounded-lg font-bold hover:bg-amber transition shadow-md">
                + Onboard New Dealer
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allDealers.map(dealer => (
                <div key={dealer.id} className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                        <div className="bg-navy p-2 rounded-lg">
                          <Users className="w-5 h-5 text-gold" />
                        </div>
                        <div>
                          <h3 className="font-bold text-navy">{dealer.agencyName}</h3>
                          <p className="text-xs text-slate-400">ID: {dealer.id}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${dealer.isVerified ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {dealer.isVerified ? 'VERIFIED' : 'PENDING'}
                      </span>
                    </div>

                    <div className="space-y-3 mb-6">
                      <div>
                        <p className="text-[10px] text-slate-400 uppercase font-bold mb-1">Assigned Pincodes</p>
                        <div className="flex flex-wrap gap-1">
                          {dealer.assignedPincodes.map(pc => (
                            <span key={pc} className="bg-slate-50 border border-slate-100 text-xs text-navy px-2 py-0.5 rounded">{pc}</span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => toggleDealerVerification(dealer.id, dealer.isVerified)}
                        className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${dealer.isVerified ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-navy text-white hover:bg-slate'}`}
                      >
                        {dealer.isVerified ? 'Revoke Access' : 'Approve Dealer'}
                      </button>
                      <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition">
                        <Filter className="w-4 h-4 text-slate-400" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'properties' && (
          <div className="bg-white rounded-xl shadow-md border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-navy">Global Inventory</h2>
                <p className="text-slate-500 text-sm">Monitor all listings and their market progression</p>
              </div>
              <div className="flex gap-2">
                <div className="relative">
                  <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-white outline-none focus:ring-2 focus:ring-gold appearance-none">
                    <option>All Statuses</option>
                    <option>Pending</option>
                    <option>Verified</option>
                    <option>Interested</option>
                    <option>Sold</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="p-0">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[11px] uppercase font-bold text-slate-400 tracking-wider">
                  <tr>
                    <th className="px-6 py-4">Property</th>
                    <th className="px-6 py-4">Location</th>
                    <th className="px-6 py-4">Pricing</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Ad Boost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {allProperties.map(prop => (
                    <tr key={prop.id} className="hover:bg-slate-50 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-slate-100 rounded flex items-center justify-center">
                            <Home className="w-4 h-4 text-navy" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-navy">{prop.title}</p>
                            <p className="text-[10px] text-slate-400">{prop.sizeValue} {prop.sizeUnit} • {prop.bedrooms}BHK</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        <p>{prop.city}</p>
                        <p className="text-xs text-slate-400">{prop.pincode}</p>
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-bold text-navy">₹{prop.price?.toLocaleString()}</p>
                        <p className="text-[10px] text-green-600 font-bold">SAVING: ₹{(prop.price * 0.01 - 20000).toLocaleString()}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold text-white uppercase
                          ${prop.status === PropertyStatus.SOLD ? 'bg-green-500' :
                            prop.status === PropertyStatus.PENDING_VERIFICATION ? 'bg-amber-500' : 'bg-navy'}
                        `}>
                          {prop.status.replace(/_/g, ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {dataStore.hasActiveBoost(prop.id) ? (
                          <div className="flex items-center gap-1 text-gold">
                            <TrendingUp className="w-4 h-4" />
                            <span className="text-[10px] font-black uppercase">Active</span>
                          </div>
                        ) : (
                          <span className="text-[10px] text-slate-300 font-bold uppercase">None</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Rejection Reason Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-navy/90 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="bg-red-600 p-6 flex justify-between items-center">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <AlertTriangle className="text-white" /> Reject KYC Request
              </h2>
              <button onClick={() => setShowRejectModal(false)} className="text-red-200 hover:text-white transition">
                <XCircle className="w-6 h-6" />
              </button>
            </div>
            <form onSubmit={handleRejectKyc} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-navy mb-1">Reason for Rejection</label>
                <textarea
                  required
                  value={rejectionReason}
                  onChange={e => setRejectionReason(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-red-600 outline-none"
                  rows={4}
                  placeholder="e.g. Document image is blurry, or PAN number does not match name."
                />
              </div>
              <p className="text-xs text-slate-500 italic">This reason will be shown to the seller. They can re-upload documents once rejected.</p>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setShowRejectModal(false)} className="flex-1 py-3 border border-slate-200 text-slate-600 font-bold rounded-lg hover:bg-slate-50 transition">
                  Cancel
                </button>
                <button type="submit" className="flex-1 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition shadow-lg">
                  Confirm Rejection
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}