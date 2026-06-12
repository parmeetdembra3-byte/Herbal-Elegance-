/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductImage } from '../components/ProductImage';
import { Star, ShieldCheck, Heart, ArrowRight, Sparkles, Sprout, Award, HelpCircle } from 'lucide-react';

export const HomeView: React.FC = () => {
  const {
    products,
    banners,
    addToCart,
    toggleWishlist,
    wishlist,
    setCurrentView,
    setSelectedProductId,
    currentUser
  } = useStore();

  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const featuredProducts = products.slice(0, 4);

  const handleProductClick = (id: string) => {
    setSelectedProductId(id);
    setCurrentView('product-detail');
  };

  const faqs = [
    {
      q: "Are Herbal Elegance products 100% natural?",
      a: "Yes. Our key formulations are crafted from premium cold-pressed plant extracts and medical-grade active compounds (like Niacinamide and Zinc). We are proud to maintain 100% chemical transparency. No parabens, no sulfates, and no silicones."
    },
    {
      q: "Does the Hair Fall Control Oil work on dry scalps?",
      a: "Absolutely! Enriched with Bhringraj, virgin coconut oil, and rosemary, it deep-conditions dry head tissues of customers, balancing oils and eradicating stress-driven shedding."
    },
    {
      q: "Can I replace the preset store banner or product images?",
      a: "Yes! As the store owner or reviewer, simply log in as an administrator (or click the 'Initialize Admin View' button in the header) and head to either the Admin Panel or hover directly over image components to drag-and-drop your custom JPG, PNG, or WEBP photos. They'll save instantly!"
    }
  ];

  return (
    <div className="animate-fade-in space-y-16 pb-16">
      
      {/* 1. HERO SECTION WITH IMAGE REPLACEMENT & SWAP SUPPORT */}
      <section className="relative overflow-hidden bg-stone-100">
        <div className="absolute inset-0">
          <ProductImage
            imageKey={banners.hero}
            alt="Herbal Elegance Banner Placeholder"
            className="w-full h-full min-h-[480px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/80 to-transparent"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 flex flex-col items-start max-w-xl md:max-w-2xl text-left">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 text-xs px-3 py-1.5 rounded-full font-bold border border-emerald-200/50 mb-6 font-mono uppercase tracking-wider animate-bounce">
            <Sprout className="w-4.5 h-4.5" /> Organic Botanical Care
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-stone-900 leading-tight tracking-tight uppercase">
            Healthy Hair <br />
            Starts With <span className="text-emerald-800 underline decoration-emerald-200 decoration-wavy">Herbal Care</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed font-sans font-normal">
            Nature's Touch for Beautiful Hair. Discover premium, science-backed botanical formulations designed specifically for everyday confidence, deep-cleansing, and natural hair density inside Pakistan.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 w-full sm:w-auto">
            <button
              onClick={() => setCurrentView('shop')}
              className="px-8 py-3.5 bg-stone-900 text-white rounded-full text-sm font-bold shadow-md hover:bg-stone-800 hover:shadow-lg transition-all flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center"
            >
              Shop Our Catalog <ArrowRight className="w-4 h-4 text-emerald-400" />
            </button>
            <button
              onClick={() => setCurrentView('about')}
              className="px-8 py-3.5 bg-white border border-stone-200 text-stone-700 hover:text-stone-900 rounded-full text-sm font-bold shadow-sm hover:bg-stone-50 transition-all cursor-pointer w-full sm:w-auto text-center"
            >
              Learn More
            </button>
          </div>
          
          {currentUser?.role === 'admin' && (
            <div className="mt-6 bg-amber-500/10 border border-amber-300 text-amber-800 rounded-lg p-2 text-xs flex items-center gap-2 font-medium">
              <span>💡 Owner Tip: Head to the <strong>Admin Panel</strong> to replace this Hero Banner with your own custom graphic.</span>
            </div>
          )}
        </div>
      </section>

      {/* 2. WHY CHOOSE US SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs text-emerald-800 font-mono font-bold uppercase tracking-widest block mb-1">Our Pillars</span>
          <h2 className="text-3xl font-black text-stone-900 uppercase">Why Choose Herbal Elegance?</h2>
          <p className="text-stone-500 text-sm mt-2">We merge traditional botanical wisdom with high-strength laboratory actives to restore your hair's raw, authentic vitality.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {[
            {
              icon: Sprout,
              title: "Quality Ingredients",
              desc: "Pure rosemary oils, Kalonji seeds, Reetha pods, amla extracts, and pure humectants. No heavy mineral fillers."
            },
            {
              icon: ShieldCheck,
              title: "Trusted Formulas",
              desc: "Our active formulas like 10% Niacinamide are double-tested for sensitive head skin and optimized follicle pathways."
            },
            {
              icon: Award,
              title: "Affordable Pricing",
              desc: "Premium grade cosmetics delivered to you at fair rates directly from our packaging units, keeping middleman fees out."
            },
            {
              icon: Sparkles,
              title: "Customer Satisfaction",
              desc: "Thousands of verified hair journeys recorded across the nation. Over 96% retention rates on monthly restocks."
            }
          ].map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div key={idx} className="bg-white border border-stone-100 rounded-2xl p-6 shadow-xs hover:shadow-md transition-shadow">
                <div className="p-3 bg-emerald-50 rounded-xl text-emerald-800 border border-emerald-100 w-fit mb-4">
                  <IconComp className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-stone-900 text-base">{item.title}</h4>
                <p className="text-stone-500 text-xs mt-2 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS SECTION */}
      <section className="bg-stone-50/50 border-y border-stone-100 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div className="text-left">
              <span className="text-xs text-emerald-800 font-mono font-bold uppercase tracking-widest block mb-1">Featured Formulas</span>
              <h2 className="text-3xl font-black text-stone-900 uppercase">Healthy Hair Selections</h2>
              <p className="text-stone-500 text-sm mt-1">Dispensing premium, clinically safe cosmetics and styling elements.</p>
            </div>
            <button
              onClick={() => setCurrentView('shop')}
              className="flex items-center gap-1.5 text-sm font-bold text-emerald-800 hover:text-emerald-900 hover:underline cursor-pointer group whitespace-nowrap self-start md:self-end"
            >
              Browse Shop Catalog <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((prod) => {
              const isAddedToWish = wishlist.includes(prod.id);
              return (
                <div
                  key={prod.id}
                  className="bg-white border border-stone-150 rounded-2xl p-4 flex flex-col justify-between group shadow-xs hover:shadow-lg transition-all"
                >
                  <div className="relative">
                    {/* Visual badges */}
                    {prod.isBestSeller && (
                      <span className="absolute top-2 left-2 z-10 bg-emerald-800 text-white text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full select-none">
                        Best Seller
                      </span>
                    )}
                    {prod.isNew && (
                      <span className="absolute top-2 left-2 z-10 bg-amber-500 text-stone-900 text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full select-none">
                        New Active
                      </span>
                    )}

                    <button
                      onClick={() => toggleWishlist(prod.id)}
                      className="absolute top-2 right-2 z-10 p-1.5 bg-white/90 hover:bg-white rounded-full text-stone-400 hover:text-rose-600 shadow-sm transition-colors cursor-pointer"
                    >
                      <Heart className={`w-4 h-4 ${isAddedToWish ? 'text-rose-600 fill-rose-600' : ''}`} />
                    </button>

                    <div
                      onClick={() => handleProductClick(prod.id)}
                      className="h-64 rounded-xl overflow-hidden cursor-pointer"
                    >
                      <ProductImage
                        imageKey={prod.images[0]}
                        alt={prod.name}
                        className="w-full h-full object-contain p-2"
                      />
                    </div>
                  </div>

                  <div className="mt-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-1">
                        <h3
                          onClick={() => handleProductClick(prod.id)}
                          className="font-bold text-stone-900 hover:text-emerald-800 text-sm sm:text-base cursor-pointer line-clamp-1 text-left"
                        >
                          {prod.name}
                        </h3>
                        <div className="flex items-center text-amber-500 text-xs whitespace-nowrap bg-amber-50 px-1.5 py-0.5 rounded font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-500 mr-0.5" />
                          <span>{prod.rating}</span>
                        </div>
                      </div>
                      <p className="text-stone-400 text-[11px] uppercase font-mono mt-0.5 text-left">{prod.category}</p>
                      <p className="text-stone-500 text-xs mt-2 line-clamp-2 text-left leading-relaxed">
                        {prod.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-stone-50 flex items-center justify-between">
                      <span className="text-stone-900 font-mono font-black text-base">Rs. {prod.price}</span>
                      <button
                        onClick={() => addToCart(prod, 1)}
                        className="px-4 py-2 bg-stone-900 hover:bg-emerald-800 text-white rounded-full text-xs font-bold transition-all shadow-xs hover:shadow cursor-pointer uppercase tracking-wider"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. REVIEWS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto">
          <span className="text-xs text-emerald-800 font-mono font-bold uppercase tracking-widest block mb-1">Testimonials</span>
          <h2 className="text-3xl font-black text-stone-900 uppercase">Trusted by Thousands Of Strands</h2>
          <p className="text-stone-500 text-sm mt-2">See what real women and men across Karachi, Lahore, and Islamabad have written about their journeys.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {[
            {
              name: "Amna Shah",
              location: "Islamabad",
              stars: 5,
              text: "The Niacinamide Hair Serum is insane! My greasy scalp issue disappeared in a week. I can go days without washing without feeling heavy.",
              item: "Niacinamide 10% + Zinc 1% Hair Serum"
            },
            {
              name: "Zain Malik",
              location: "Karachi",
              stars: 5,
              text: "The Styling Gel holds my curls perfectly, all day, without flaky residue. Absolutely thrilled with this botanical gel formulation.",
              item: "Herbal Hair Styling Gel"
            },
            {
              name: "Khadija Bibi",
              location: "Lahore",
              stars: 5,
              text: "My hair fall had me crying. This amla and rosemary hair control oil reversed it completely. I restock two bottles every month.",
              item: "Herbal Hair Fall Control Oil"
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-white border border-stone-150 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
              <div className="space-y-4 text-left">
                <div className="flex text-amber-500">
                  {Array.from({ length: item.stars }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500" />
                  ))}
                </div>
                <p className="text-stone-600 text-xs italic leading-relaxed">"{item.text}"</p>
              </div>
              <div className="mt-6 pt-4 border-t border-stone-50 text-left">
                <h5 className="font-bold text-stone-900 text-sm">{item.name}</h5>
                <div className="flex justify-between items-center text-[10px] text-stone-400 font-medium tracking-wide">
                  <span>Verified Customer • {item.location}</span>
                  <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-mono font-semibold">{item.item}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. FAQs SECTION */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <span className="text-xs text-emerald-800 font-mono font-bold uppercase tracking-widest block mb-1">Knowledge Hub</span>
          <h2 className="text-2xl font-black text-stone-900 uppercase">Frequently Queried Logs</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-white border border-stone-200 rounded-xl overflow-hidden">
              <button
                onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                className="w-full flex justify-between items-center px-5 py-4 text-left font-bold text-stone-800 text-sm sm:text-base hover:bg-stone-50 cursor-pointer focus:outline-none"
              >
                <span>{faq.q}</span>
                <HelpCircle className={`w-5 h-5 text-stone-400 transition-transform ${activeFaq === idx ? 'text-emerald-700 rotate-180' : ''}`} />
              </button>
              {activeFaq === idx && (
                <div className="px-5 pb-5 pt-1 text-xs text-stone-500 leading-relaxed border-t border-stone-100 bg-[#FAF9F6]">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
