'use client';

import Link from 'next/link';
import { Calculator, Shield, Clock, Award, Users, MapPin, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const propertyValues = [2000000, 5000000, 8000000, 10000000, 15000000];

export default function HomePage() {
  const [propertyValue, setPropertyValue] = useState(8000000);

  const calculateBrokerage = (value: number) => {
    const traditional = value * 0.01;
    const westerEclass = 20000;
    const savings = traditional - westerEclass;
    const percentage = (savings / traditional) * 100;
    return { traditional, westerEclass, savings, percentage };
  };

  const brokerage = calculateBrokerage(propertyValue);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-navy text-white">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold">Wester E-class</h1>
            <div className="flex gap-4">
              <Link href="/seller" className="px-4 py-2 bg-gold text-navy font-semibold rounded hover:bg-amber transition">
                Seller Login
              </Link>
              <Link href="/dealer" className="px-4 py-2 border border-white rounded hover:bg-white hover:text-navy transition">
                Dealer Login
              </Link>
              <Link href="/admin" className="px-4 py-2 border border-white rounded hover:bg-white hover:text-navy transition">
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-navy to-slate text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold mb-6">
            Elite Property Solutions
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            We connect verified property sellers with hyper-local dealer networks for a flat ₹20,000 brokerage
          </p>

          <div className="bg-white rounded-lg p-8 max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl font-bold text-navy mb-4">Brokerage Savings Calculator</h3>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate mb-2">Property Value (₹)</label>
              <select
                value={propertyValue}
                onChange={(e) => setPropertyValue(Number(e.target.value))}
                className="w-full px-4 py-3 border border-slate rounded-md focus:ring-gold"
              >
                {propertyValues.map(val => (
                  <option key={val} value={val}>
                    ₹{val.toLocaleString('en-IN')}
                  </option>
                ))}
                <option value={propertyValue}>₹{propertyValue.toLocaleString('en-IN')} (Custom)</option>
              </select>
            </div>

            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-slate-50 p-4 rounded">
                <p className="text-sm text-slate-600">Traditional 1%</p>
                <p className="text-lg font-bold text-navy">₹{brokerage.traditional.toLocaleString('en-IN')}</p>
              </div>
              <div className="bg-gold-50 p-4 rounded border-2 border-gold">
                <p className="text-sm text-slate-600">Wester E-class</p>
                <p className="text-lg font-bold text-gold">₹{brokerage.westerEclass.toLocaleString('en-IN')}</p>
              </div>
              <div className="bg-green-50 p-4 rounded">
                <p className="text-sm text-slate-600">Your Savings</p>
                <p className="text-lg font-bold text-green-600">₹{brokerage.savings.toLocaleString('en-IN')}</p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-2xl font-bold text-gold">
                You save <span className="text-3xl">{brokerage.percentage.toFixed(0)}%</span>
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-6 mt-12">
            {[
              { icon: Shield, title: 'Verified', text: 'Genuine sellers only' },
              { icon: Users, title: 'Hyper-local', text: 'Pincode-based dealer network' },
              { icon: Clock, title: '30-Day Guarantee', text: 'Fast property sale' },
              { icon: Award, title: '₹20k Flat', text: 'vs 1% traditional' },
            ].map((item, i) => (
              <div key={i} className="bg-white bg-opacity-10 rounded-lg p-4">
                <item.icon className="w-8 h-8 mx-auto mb-2" />
                <h4 className="font-semibold">{item.title}</h4>
                <p className="text-sm opacity-90">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-navy mb-12">How It Works</h3>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: 1,
                title: 'Seller Verification',
                description: 'Submit property details with KYC verification. Get matched with local dealers.',
              },
              {
                step: 2,
                title: 'Property Showcase',
                description: 'Upload HD videos and property details. Verified by our experts.',
              },
              {
                step: 3,
                title: 'Deal Closure',
                description: 'Connect with verified buyers. Flat ₹20,000 brokerage, 30-day guarantee.',
              },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-16 h-16 bg-gold rounded-full flex items-center justify-center mx-auto mb-4 text-navy font-bold text-2xl">
                  {item.step}
                </div>
                <h4 className="text-xl font-bold mb-3">{item.title}</h4>
                <p className="text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portal Navigation */}
      <section className="bg-navy text-white py-16">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center mb-12">Access Your Portal</h3>

          <div className="grid md:grid-cols-3 gap-8">
            <Link
              href="/seller"
              className="bg-slate-800 rounded-lg p-8 text-center hover:bg-slate-700 transition"
            >
              <MapPin className="w-12 h-12 mx-auto mb-4 text-gold" />
              <h4 className="text-2xl font-bold mb-3">Seller Portal</h4>
              <p className="text-slate-300 mb-4">List your property with verified dealers</p>
              <ArrowRight className="w-6 h-6 ml-auto" />
            </Link>

            <Link
              href="/dealer"
              className="bg-slate-800 rounded-lg p-8 text-center hover:bg-slate-700 transition"
            >
              <Users className="w-12 h-12 mx-auto mb-4 text-gold" />
              <h4 className="text-2xl font-bold mb-3">Dealer Portal</h4>
              <p className="text-slate-300 mb-4">Access verified property leads in your area</p>
              <ArrowRight className="w-6 h-6 ml-auto" />
            </Link>

            <Link
              href="/admin"
              className="bg-slate-800 rounded-lg p-8 text-center hover:bg-slate-700 transition"
            >
              <Shield className="w-12 h-12 mx-auto mb-4 text-gold" />
              <h4 className="text-2xl font-bold mb-3">Admin Portal</h4>
              <p className="text-slate-300 mb-4">Manage sellers, dealers, and deals</p>
              <ArrowRight className="w-6 h-6 ml-auto" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Wester E-class. All rights reserved.</p>
          <p className="text-sm mt-2">Flat ₹20,000 brokerage | 30-day sale guarantee | Verified dealer network</p>
        </div>
      </footer>
    </div>
  );
}