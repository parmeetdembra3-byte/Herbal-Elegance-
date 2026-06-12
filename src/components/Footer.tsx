/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Phone, Mail, Navigation, Heart, ShieldCheck, Truck, RefreshCw, Send } from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView } = useStore();
  const [email, setEmail] = useState('');
  const [signedUp, setSignedUp] = useState(false);

  const handleNewsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSignedUp(true);
      setEmail('');
      setTimeout(() => setSignedUp(false), 4000);
    }
  };

  return (
    <footer className="bg-[#1E251D] text-stone-200 border-t border-stone-800">
      
      {/* Visual USP (Unique Selling Propositions) Banner */}
      <div className="bg-[#151A14] border-b border-stone-800 py-8 px-4 sm:px-6 lg:px-8 select-none">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="flex items-start gap-3">
            <div className="p-3 bg-emerald-950/80 rounded-xl text-emerald-400 border border-emerald-800/40">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-sm text-white">100% Active Botanicals</h5>
              <p className="text-xs text-stone-400 mt-0.5">Free from harsh mineral oils, sulfates, and synthesized parabens.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-3 bg-emerald-950/80 rounded-xl text-emerald-400 border border-emerald-800/40">
              <Truck className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-sm text-white">Nationwide Shipping</h5>
              <p className="text-xs text-stone-400 mt-0.5">Safe and prompt Cash on Delivery (COD) across Pakistan.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-3 bg-emerald-950/80 rounded-xl text-emerald-400 border border-emerald-800/40">
              <RefreshCw className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-sm text-white">Easy Refund Process</h5>
              <p className="text-xs text-stone-400 mt-0.5">7-day satisfaction trial. If it doesn't fit, retrieve details safely.</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-3 bg-emerald-950/80 rounded-xl text-emerald-400 border border-emerald-800/40">
              <Phone className="w-6 h-6" />
            </div>
            <div>
              <h5 className="font-bold text-sm text-white">Botanical Consulting</h5>
              <p className="text-xs text-stone-400 mt-0.5">Consult expert stylists via secure online WhatsApp links.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Brand & Mission Statement */}
        <div className="space-y-4">
          <h4 className="text-xl font-bold tracking-tight text-white uppercase font-sans">
            HERBAL <span className="text-emerald-400 font-medium">ELEGANCE</span>
          </h4>
          <p className="text-xs text-stone-400 leading-relaxed max-w-sm">
            Harnessing the meticulous forces of botanical science to craft premium scalp and hair styling care. Healthy hair starts with Herbal care.
          </p>
          <div className="space-y-2 text-xs text-stone-400 pt-2">
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400" />
              <span>+92 (300) 1234567</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-emerald-400" />
              <span>support@herbal-elegance.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-emerald-400" />
              <span>Phase 6, DHA, Karachi, Pakistan</span>
            </div>
          </div>
        </div>

        {/* Categories / Quick Links */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-mono">Secure Navigation</h4>
          <ul className="space-y-2 text-xs text-stone-400">
            <li><button onClick={() => setCurrentView('home')} className="hover:text-emerald-400 cursor-pointer block py-1">Home Page Overview</button></li>
            <li><button onClick={() => setCurrentView('shop')} className="hover:text-emerald-400 cursor-pointer block py-1">Browse Catalog Store</button></li>
            <li><button onClick={() => setCurrentView('about')} className="hover:text-emerald-400 cursor-pointer block py-1">Our Organic Formulation Story</button></li>
            <li><button onClick={() => setCurrentView('contact')} className="hover:text-emerald-400 cursor-pointer block py-1">Customer Support Hub</button></li>
            <li><button onClick={() => setCurrentView('wholesale')} className="hover:text-emerald-400 cursor-pointer block py-1">B2B Wholesale Request Form</button></li>
            <li><button onClick={() => setCurrentView('account')} className="hover:text-emerald-400 cursor-pointer block py-1">Account Dashboard & Wishlist</button></li>
          </ul>
        </div>

        {/* Wholesale & Certification */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-mono">B2B Distributing</h4>
          <p className="text-xs text-stone-400 leading-relaxed mb-3">
            Looking to retail Herbal Elegance in your cosmetic salon or wellness store? Head directly to our Wholesale portal to fill in bulk discount rates.
          </p>
          <button
            onClick={() => setCurrentView('wholesale')}
            className="text-xs bg-emerald-800 text-white rounded-full px-4 py-2 font-bold hover:bg-emerald-700 cursor-pointer transition-all border border-emerald-600/30 shadow"
          >
            Apply for Wholesale Rates
          </button>
        </div>

        {/* Custom Newsletter Signup */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 font-mono">Herbal Elegance Club</h4>
          <p className="text-xs text-stone-400 leading-relaxed mb-3">
            Subscribe to get direct botanical logs, early styling releases, and exclusive promotional codes.
          </p>
          <form onSubmit={handleNewsSubmit} className="flex flex-col gap-2">
            <div className="relative">
              <input
                type="email"
                required
                placeholder="Enter email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-[#273226] border border-stone-800 text-white text-xs rounded-full py-2.5 pl-4 pr-10 focus:outline-none focus:ring-1 focus:ring-emerald-400"
              />
              <button
                type="submit"
                className="absolute right-1 top-1/2 -translate-y-1/2 bg-emerald-600 hover:bg-emerald-500 rounded-full p-1.5 cursor-pointer text-white transition-all shadow"
              >
                <Send className="w-3 h-3" />
              </button>
            </div>
            {signedUp && (
              <span className="text-[10px] text-emerald-400 font-bold block animate-fade-in mt-1">
                ✓ Subscription logged! Enjoy natural hair updates of Herbal Elegance.
              </span>
            )}
          </form>
        </div>

      </div>

      {/* Payment Badges & Regulatory bottom footer */}
      <div className="bg-[#151A14] border-t border-stone-800 py-6 px-4 sm:px-6 lg:px-8 text-center text-xs text-stone-500">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <span className="font-mono text-[10px] uppercase text-stone-400 font-bold">Authorized Payments:</span>
            {['Cash on Delivery', 'Bank Transfer', 'EasyPaisa', 'JazzCash', 'Debit Card', 'Credit Card'].map((method) => (
              <span
                key={method}
                className="bg-[#242D23] border border-stone-800/85 px-2.5 py-1 rounded text-[10px] font-bold text-stone-400 tracking-tight"
              >
                {method}
              </span>
            ))}
          </div>

          <div className="text-[11px] text-stone-500">
            &copy; {new Date().getFullYear()} HERBAL ELEGANCE. Crafted with pride inside Pakistan. All rights reserved.
          </div>
        </div>
      </div>

    </footer>
  );
};
