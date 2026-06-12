/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Check, Sparkles } from 'lucide-react';

export const ContactView: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    // Simulate submission
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleWhatsAppClick = () => {
    // Standard WhatsApp sharing link format
    const whatsappNum = '923001234567';
    const text = encodeURIComponent("Hello Herbal Elegance, I would like to consult about your premium botanical hair oil and serum options.");
    window.open(`https://wa.me/${whatsappNum}?text=${text}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in space-y-12 pb-16">
      
      {/* Visual Header */}
      <div className="text-left border-b border-stone-105 pb-6">
        <span className="text-xs text-emerald-800 font-mono font-bold uppercase tracking-widest block mb-1">Inquiries</span>
        <h1 className="text-3xl font-black text-stone-900 uppercase">Contact Our Stylists</h1>
        <p className="text-stone-500 text-xs sm:text-sm mt-1">
          Have a query about retail, wholesale shipments, active formulas, or custom styling combinations? Access our channels.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        
        {/* LEFT COLUMN: LIVE CHANNELS & INTERACTIVE MAP EMBED */}
        <div className="space-y-6 text-left">
          
          <div className="bg-[#1E251D] text-white rounded-3xl p-6 sm:p-8 space-y-6 relative overflow-hidden shadow-md">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full filter blur-xl"></div>
            
            <h3 className="text-lg font-bold uppercase tracking-tight flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" /> Botanical Headquarters
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3 text-xs sm:text-sm">
                <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-200">Main Flagship Boutique</h4>
                  <p className="text-stone-400 mt-0.5">Plot 12-C, Commercial Lane 2, Phase 6, DHA, Karachi, PK.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-200">Support desk (9am to 6pm PKT)</h4>
                  <p className="text-stone-400 mt-0.5">+92 (300) 1234567</p>
                </div>
              </div>

              <div className="flex items-start gap-3 text-xs sm:text-sm">
                <Mail className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="font-bold text-stone-200">Regulatory Emails</h4>
                  <p className="text-stone-400 mt-0.5">support@herbal-elegance.com</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Integration Button */}
            <div className="pt-4 border-t border-stone-850">
              <button
                onClick={handleWhatsAppClick}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-3 px-6 rounded-full text-xs tracking-wider uppercase transition-all shadow-md hover:shadow-lg cursor-pointer"
              >
                <MessageSquare className="w-4.5 h-4.5" /> Instant WhatsApp Styling Advice
              </button>
              <span className="block text-[10px] text-stone-400 text-center mt-2 font-medium">Click to open a chat template instantly on WhatsApp</span>
            </div>
          </div>

          {/* Google Maps Integration Iframe (DHA Phase 6 Karachi) */}
          <div className="border border-stone-250 bg-stone-100 rounded-3xl overflow-hidden h-72 shadow-sm relative">
            <iframe
              title="Herbal Elegance DHA Phase 6 Google Map Embed"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14488.29177119293!2d67.06019560372863!3d24.793010461877665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33cf1b979db79%3A0xe541c9ec8d0111!2sDHA%20Phase%206%20Karachi%2C%20Pakistan!5e0!3m2!1sen!2s!4v1718228000000!5m2!1sen!2s"
              className="w-full h-full border-0"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

        </div>

        {/* RIGHT COLUMN: CONTACT FORM CONTAINER */}
        <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 text-left shadow-xs self-start">
          <h3 className="font-bold text-stone-900 text-xl uppercase tracking-tight mb-2">Send A Note</h3>
          <p className="text-stone-500 text-xs sm:text-sm mb-6 leading-relaxed">Fill in the questionnaire details and our lab support desk will address your logs within 12 hours.</p>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
            {submitted && (
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-4 rounded-xl font-bold flex items-center gap-2 animate-fade-in">
                <Check className="w-5 h-5 shrink-0 text-emerald-700" />
                <span>Message logged! Thank you for contacting Herbal Elegance support.</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Full Name</label>
              <input
                type="text"
                required
                placeholder="Amna Shah"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Email Address</label>
              <input
                type="email"
                required
                placeholder="amnashah@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Subject</label>
              <input
                type="text"
                placeholder="e.g. Price quotes for bulk distributor packaging"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Your Message</label>
              <textarea
                required
                rows={5}
                placeholder="Please describe your hair structure, styling request, or specific questions in detail..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800 text-sm resize-none"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-stone-900 hover:bg-stone-800 text-white font-bold py-3 rounded-full text-xs tracking-wider uppercase transition-all shadow cursor-pointer flex items-center justify-center gap-1"
            >
              Dispatch Message <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
