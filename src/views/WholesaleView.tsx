/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sprout, FileText, Send, Building, Truck, Check, HelpCircle } from 'lucide-react';

export const WholesaleView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'register' | 'bulk' | 'distribute'>('register');
  const [submitted, setSubmitted] = useState(false);

  // Form states
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('Sindh');
  const [volume, setVolume] = useState('100-500');
  const [details, setDetails] = useState('');

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!companyName || !contactPerson || !businessEmail || !phone) {
      alert("Please fill in all mandatory business parameters.");
      return;
    }

    setSubmitted(true);
    // Reset fields
    setCompanyName('');
    setContactPerson('');
    setBusinessEmail('');
    setPhone('');
    setDetails('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in space-y-12 pb-16">
      
      {/* Page Header */}
      <div className="text-left border-b border-stone-105 pb-6">
        <span className="text-xs text-emerald-800 font-mono font-bold uppercase tracking-widest block mb-1">Corporate & B2B</span>
        <h1 className="text-3xl font-black text-stone-900 uppercase">Wholesale Portal</h1>
        <p className="text-stone-500 text-xs sm:text-sm mt-1">
          Apply to distribute or purchase Herbal Elegance products in large quantities. Retain salon pricing, custom labeling, or state franchises.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        
        {/* LEFT COLUMN: GUIDELINES & SPECIFICATIONS */}
        <div className="lg:col-span-1 space-y-6 text-left">
          <div className="bg-[#1E251D] text-white p-6 sm:p-8 rounded-3xl space-y-6">
            <h3 className="text-base font-bold uppercase tracking-widest text-emerald-400 font-mono">B2B Specifications</h3>
            
            <div className="space-y-4 text-xs">
              <div className="flex items-start gap-2.5">
                <div className="p-1 bg-emerald-900 rounded text-emerald-400">✓</div>
                <div>
                  <h4 className="font-bold text-stone-200">Minimum Order Volume</h4>
                  <p className="text-stone-400 mt-0.5">Wholesale rates trigger at a minimum of 50 units per individual formula.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-1 bg-emerald-900 rounded text-emerald-400">✓</div>
                <div>
                  <h4 className="font-bold text-stone-200">Express Freight</h4>
                  <p className="text-stone-400 mt-0.5">Complimentary door-to-door bulk shipping into commercial zoning across major cities.</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <div className="p-1 bg-emerald-900 rounded text-emerald-400">✓</div>
                <div>
                  <h4 className="font-bold text-stone-200">Cosmetic Compliance</h4>
                  <p className="text-stone-400 mt-0.5">All shipments are dispatched with certified test sheets, batch references, and ingredient lists.</p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-stone-800 text-stone-400 text-[11px] leading-relaxed">
              *All submissions are evaluated by our commercial directors. Typical vetting and custom price schedules require 2 business days.
            </div>
          </div>

          <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 text-left space-y-3">
            <h4 className="font-bold text-stone-900 text-sm flex items-center gap-1"><HelpCircle className="w-4 h-4 text-emerald-800" /> Need Instant Quotes?</h4>
            <p className="text-stone-500 text-xs">If you are facing urgent distribution demands or salon styling setups, skip this form and connect immediately with our director on WhatsApp.</p>
            <a
              href="https://wa.me/923001234567?text=Hello%20Herbal%20Elegance%2C%20I%20am%20seeking%20urgent%20B2B%20wholesale%20rates."
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-emerald-800 hover:text-emerald-950 text-xs underline cursor-pointer block"
            >
              Direct WhatsApp Corporate Link →
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: SWITCHABLE B2B FORMS */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* TAB FLYOUT BAR */}
          <div className="flex flex-wrap border-b border-stone-200 gap-2">
            {[
              { id: 'register', label: 'Wholesale Registration', icon: Building },
              { id: 'bulk', label: 'Bulk Order Inquiry', icon: FileText },
              { id: 'distribute', label: 'Distributor Request', icon: Truck },
            ].map((tab) => {
              const TabIcon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id as any); setSubmitted(false); }}
                  className={`flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold border-b-2 cursor-pointer transition-all ${
                    activeTab === tab.id
                      ? 'border-emerald-700 text-emerald-800 bg-emerald-50/50 rounded-t-xl'
                      : 'border-transparent text-stone-400 hover:text-stone-600'
                  }`}
                >
                  <TabIcon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* DYNAMIC FORM VIEWPORT */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 text-left shadow-xs">
            <h3 className="font-bold text-stone-950 text-lg uppercase mb-2">
              {activeTab === 'register' ? 'Wholesale Account Application' : activeTab === 'bulk' ? 'Bulk Sourcing Request' : 'Territorial distributor application'}
            </h3>
            <p className="text-stone-500 text-xs sm:text-sm mb-6 leading-relaxed">
              {activeTab === 'register' && 'Register your cosmetic salon, beauty outlet, or retail boutique for discounted B2B prices.'}
              {activeTab === 'bulk' && 'Seeking a one-time high-quantity shipment with custom branding for hotel, spa, or private corporate gifting?'}
              {activeTab === 'distribute' && 'Apply to secure territorial packaging, logistics, and resale franchise priority inside specific territories.'}
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-4 text-xs font-sans">
              {submitted && (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-4 rounded-xl font-bold flex items-center gap-2 animate-fade-in">
                  <Check className="w-5 h-5 shrink-0 text-emerald-700" />
                  <span>B2B {activeTab === 'register' ? 'Registration' : activeTab === 'bulk' ? 'Bulk Inquiry' : 'Application'} logged successfully! Under review of Herbal Elegance Directors.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Company / Business Name *</label>
                  <input
                    type="text"
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="e.g. Elegance Salon Spa"
                    className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Contact Person *</label>
                  <input
                    type="text"
                    required
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="e.g. Parmeet Dembra"
                    className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Corporate Email Address *</label>
                  <input
                    type="email"
                    required
                    value={businessEmail}
                    onChange={(e) => setBusinessEmail(e.target.value)}
                    placeholder="b2b@elegance.com"
                    className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  />
                </div>
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Phone / WhatsApp Number *</label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 03001234567"
                    className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Operational Region</label>
                  <select
                    value={region}
                    onChange={(e) => setRegion(e.target.value)}
                    className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  >
                    <option value="Sindh">Sindh (Karachi, Hyderabad)</option>
                    <option value="Punjab">Punjab (Lahore, Rawalpindi)</option>
                    <option value="Islamabad Capital">Islamabad Capital</option>
                    <option value="KPK">KPK (Peshawar)</option>
                    <option value="Balochistan">Balochistan (Quetta)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Expected Monthly Volume (units)</label>
                  <select
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                  >
                    <option value="50-100">50 - 100 bottles</option>
                    <option value="100-500">100 - 500 bottles</option>
                    <option value="500-2000">500 - 2,000 bottles</option>
                    <option value="2000+">More than 2,000 bottles</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Specific Sourcing Details or Requirements</label>
                <textarea
                  rows={4}
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us about your salon's daily footfall, distribution storage setups, or specific packaging customization requests..."
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none focus:ring-1 focus:ring-emerald-700 resize-none font-sans"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full bg-stone-900 hover:bg-stone-800 text-white font-bold py-3.5 rounded-full text-xs tracking-wider uppercase transition-all shadow cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Send className="w-4.5 h-4.5 text-emerald-400" /> Dispatch Corporate File
                </button>
              </div>

            </form>
          </div>

        </div>

      </div>

    </div>
  );
};
