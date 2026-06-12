/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { useStore } from '../context/StoreContext';
import { Sprout, Award, Users, HeartHandshake, Eye, Target } from 'lucide-react';

export const AboutView: React.FC = () => {
  const { setCurrentView } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in space-y-16 pb-16">
      
      {/* 1. BRAND STORY / MISSION TITLE */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="text-left space-y-6">
          <span className="text-xs text-emerald-800 font-mono font-bold uppercase tracking-widest block">Our Heritage</span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 leading-tight uppercase">
            Nature's Touch For Beautiful Hair
          </h1>
          <p className="text-stone-600 text-sm leading-relaxed font-sans">
            Founded with a basic, persistent motive—bridging the gap between ancient botanical intelligence and rigorous laboratory science. Herbal Elegance began inside a modest local lab in Pakistan, refining remedies that eliminate dry chemical damage from commercial foaming soaps and toxic preservatives.
          </p>
          <p className="text-stone-600 text-sm leading-relaxed font-sans">
            Our specialized team meticulously processes concentrated amla fruits, active rosemary oils, natural black seed fractions (Kalonji), flaxseeds, and dermatological agents like Niacinamide and Zinc. The outcome is luxurious, fast-acting formulas that respect delicate head tissues, stop extreme follicle shedding, and foster robust density for a beautiful shine.
          </p>

          <button
            onClick={() => setCurrentView('shop')}
            className="px-6 py-3 bg-stone-900 text-white rounded-full text-xs font-bold hover:bg-emerald-800 transition-colors uppercase tracking-wider cursor-pointer shadow"
          >
            Explore Organic Formulations
          </button>
        </div>

        {/* Brand visual badge illustration */}
        <div className="bg-[#FAF9F6] border border-stone-200 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden flex flex-col justify-center items-center shadow-xs min-h-[300px]">
          <div className="absolute top-0 right-0 w-44 h-44 bg-emerald-500/5 rounded-full filter blur-2xl"></div>
          
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center border border-emerald-100 mb-6">
            <Sprout className="w-8 h-8 text-emerald-800" />
          </div>

          <h3 className="text-xl font-bold text-stone-950 uppercase">Formulated With Integrity</h3>
          <p className="text-stone-400 text-[10px] uppercase font-mono tracking-widest mb-4 mt-1">Herbal Elegance Certification</p>
          <p className="text-xs text-stone-500 max-w-sm leading-relaxed">
            Every bottle is batched inside sterile climate-neutral chambers. We bypass cheap synthetic coloring agents, petroleum oils, phthalates, and formaldehyde structures entirely.
          </p>
          
          <div className="grid grid-cols-3 gap-6 w-full mt-8 pt-6 border-t border-stone-100 text-center text-xs">
            <div>
              <span className="block font-black text-stone-900 text-lg font-mono">100%</span>
              <span className="text-stone-400 text-[10px]">Active Botanical</span>
            </div>
            <div>
              <span className="block font-black text-stone-900 text-lg font-mono">Zero</span>
              <span className="text-stone-400 text-[10px]">Sulfates/Parabens</span>
            </div>
            <div>
              <span className="block font-black text-stone-900 text-lg font-mono">Cruelty</span>
              <span className="text-stone-400 text-[10px]">Free Testing</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VISION AND MISSION CONTAINER */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-stone-50 border border-stone-200 p-8 sm:p-12 rounded-3xl">
        <div className="text-left space-y-4">
          <div className="p-3 bg-white border border-stone-200 rounded-xl text-emerald-800 w-fit">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-stone-900 uppercase">Core Mission</h3>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
            To deliver highly effective, pure, botanical remedies that feed, protect, and style locks, restoring everyday confidence without jeopardizing long-term dermal health. We strive to present clean cosmetic choices at reachable rates inside Pakistan.
          </p>
        </div>

        <div className="text-left space-y-4">
          <div className="p-3 bg-white border border-stone-200 rounded-xl text-emerald-800 w-fit">
            <Eye className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-black text-stone-900 uppercase">Core Vision</h3>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
            To become the premier organic hair wellness reference across South Asia, praised for our chemical transparency, scientific-botanical synergies, and standard of trust.
          </p>
        </div>
      </section>

      {/* 3. CORE VALUES GRID */}
      <section className="space-y-8">
        <div className="text-center max-w-md mx-auto">
          <span className="text-xs text-emerald-800 font-mono font-bold uppercase tracking-widest block">Foundational Rules</span>
          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 uppercase">Our Core Beliefs</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: Award,
              title: "Scientific Rigor",
              desc: "We do not merely mix oils; we analyze structural properties. Each element is carefully paired for specific head follicle benefits."
            },
            {
              icon: Users,
              title: "Dermal Inclusivity",
              desc: "Formulations are optimized specifically for varied South Asian climates, addressing intense UV rays, humidity, and hard-water buildup."
            },
            {
              icon: HeartHandshake,
              title: "Radical Transparency",
              desc: "No fine-prints. Every extract, surfactant, and emulsifier is fully itemized and documented on our packages."
            }
          ].map((val, idx) => {
            const IconComp = val.icon;
            return (
              <div key={idx} className="bg-white border border-stone-150 rounded-2xl p-6 text-left space-y-3">
                <div className="p-2.5 bg-emerald-50 text-emerald-800 rounded-lg border border-emerald-100 w-fit">
                  <IconComp className="w-5 h-5 flex-shrink-0" />
                </div>
                <h4 className="font-bold text-stone-900 text-base">{val.title}</h4>
                <p className="text-stone-500 text-xs leading-relaxed">{val.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
