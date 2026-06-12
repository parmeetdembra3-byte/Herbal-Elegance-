/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductImage } from '../components/ProductImage';
import { Star, Heart, SlidersHorizontal, Info, RefreshCw, Filter, ArrowUpDown } from 'lucide-react';

export const ShopView: React.FC = () => {
  const {
    products,
    addToCart,
    toggleWishlist,
    wishlist,
    setCurrentView,
    setSelectedProductId,
    searchQuery,
    setSearchQuery
  } = useStore();

  const [priceRange, setPriceRange] = useState<number>(1500);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [currentSort, setCurrentSort] = useState<string>('default');

  // Categories lists
  const categories = useMemo(() => {
    return ['All', ...Array.from(new Set(products.map(p => p.category)))];
  }, [products]);

  // Derived filtered & sorted products
  const processedProducts = useMemo(() => {
    let result = [...products];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        p => p.name.toLowerCase().includes(q) || p.shortDescription.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price filter (products <= max price)
    result = result.filter(p => p.price <= priceRange);

    // Sorting
    if (currentSort === 'newest') {
      // items with isNew go first, or default sequence
      result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
    } else if (currentSort === 'bestselling') {
      result.sort((a, b) => (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0));
    } else if (currentSort === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, searchQuery, selectedCategory, priceRange, currentSort]);

  const handleProductDetails = (id: string) => {
    setSelectedProductId(id);
    setCurrentView('product-detail');
  };

  const handleResetFilters = () => {
    setPriceRange(1500);
    setSelectedCategory('All');
    setCurrentSort('default');
    setSearchQuery('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in pb-16">
      
      {/* Visual Header */}
      <div className="text-left border-b border-stone-100 pb-6 mb-8">
        <h1 className="text-3xl font-black text-stone-900 uppercase">Botanical Catalog</h1>
        <p className="text-stone-500 text-xs sm:text-sm mt-1">
          Explore our range of premium organic remedies. Filter by raw categories, custom price parameters, or sort formulas.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* FILTERS COLUMN */}
        <aside className="w-full lg:w-1/4 space-y-6">
          <div className="bg-white border border-stone-200 rounded-2xl p-6 space-y-6 shrink-0 text-left shadow-xs">
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <h3 className="font-bold text-stone-900 text-sm flex items-center gap-1.5 uppercase">
                <SlidersHorizontal className="w-4.5 h-4.5 text-emerald-800" /> Filter Options
              </h3>
              <button
                onClick={handleResetFilters}
                className="text-[11px] text-emerald-800 hover:text-emerald-950 font-bold hover:underline cursor-pointer flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3 text-emerald-700 hover:rotate-45 transition-transform" /> Clear All
              </button>
            </div>

            {/* Price parameter filter */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                Max Price: <span className="font-mono text-emerald-800 font-black">Rs. {priceRange}</span>
              </label>
              <input
                type="range"
                min="400"
                max="2000"
                step="50"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full h-1.5 bg-stone-105 rounded-lg appearance-none cursor-pointer accent-emerald-800"
              />
              <div className="flex justify-between text-[10px] text-stone-400 font-mono">
                <span>Rs. 400</span>
                <span>Rs. 2000</span>
              </div>
            </div>

            {/* Category selection */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Category
              </label>
              <div className="flex flex-col gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer capitalize ${
                      selectedCategory === cat
                        ? 'bg-emerald-50 text-emerald-800 font-bold'
                        : 'text-stone-600 hover:bg-stone-50 hover:text-stone-900'
                    }`}
                  >
                    {cat === 'All' ? 'All Active Ranges' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Sorting */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5" /> Quick Sort
              </label>
              <select
                value={currentSort}
                onChange={(e) => setCurrentSort(e.target.value)}
                className="w-full bg-stone-50 border border-stone-250 rounded-lg py-1.5 px-3 text-xs text-stone-850 focus:outline-none focus:ring-1 focus:ring-emerald-700 font-medium"
              >
                <option value="default">Standard Order</option>
                <option value="newest">Newest Formulation</option>
                <option value="bestselling">Best Sellers List</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          <div className="bg-emerald-950 text-emerald-200 rounded-2xl p-5 text-left border border-emerald-900 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-700/10 rounded-full filter blur-xl"></div>
            <h4 className="font-bold text-white text-sm">Need Styling Advice?</h4>
            <p className="text-[11px] text-emerald-300 mt-2 leading-relaxed">
              Contact our certified botanical consults on WhatsApp to match the precise herbal sequence for your scalp structure.
            </p>
            <button
              onClick={() => setCurrentView('contact')}
              className="mt-4 w-full bg-white text-emerald-950 py-1.5 rounded-full text-xs font-bold hover:bg-emerald-50 transition-colors cursor-pointer tracking-wider uppercase text-center"
            >
              Consult Stylist
            </button>
          </div>
        </aside>

        {/* PRODUCTS LIST GRID COLUMN */}
        <div className="flex-1 space-y-6">
          
          {searchQuery && (
            <div className="bg-stone-50 border border-stone-200 rounded-xl py-3 px-4 text-xs text-stone-600 text-left flex items-center justify-between">
              <span>Showing search records for: <strong className="text-stone-900 font-bold font-mono">"{searchQuery}"</strong></span>
              <button onClick={() => setSearchQuery('')} className="text-emerald-800 hover:underline hover:text-emerald-950 font-bold cursor-pointer">Clear Search</button>
            </div>
          )}

          {processedProducts.length === 0 ? (
            <div className="bg-white border border-stone-150 rounded-2xl p-16 text-center shadow-xs">
              <Info className="w-12 h-12 text-stone-300 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-stone-800">No formulations found</h3>
              <p className="text-stone-500 text-xs mt-1">We couldn't locate any active products matching your custom filter configuration.</p>
              <button
                onClick={handleResetFilters}
                className="mt-6 bg-emerald-800 text-white rounded-full px-6 py-2 text-xs font-bold hover:bg-emerald-900 transition-colors cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {processedProducts.map((prod) => {
                const isAddedToWish = wishlist.includes(prod.id);
                return (
                  <div
                    key={prod.id}
                    className="bg-white border border-stone-150 rounded-2xl p-4 flex flex-col justify-between group shadow-xs hover:shadow-lg transition-all"
                  >
                    <div className="relative">
                      {prod.isBestSeller && (
                        <span className="absolute top-2 left-2 z-10 bg-emerald-800 text-white text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-xs">
                          Best Seller
                        </span>
                      )}
                      {prod.isNew && (
                        <span className="absolute top-2 left-2 z-10 bg-amber-500 text-stone-900 text-[9px] font-black uppercase px-2.5 py-0.5 rounded-full shadow-xs">
                          New Active
                        </span>
                      )}

                      <button
                        onClick={() => toggleWishlist(prod.id)}
                        className="absolute top-2 right-2 z-10 p-1.5 bg-white/95 hover:bg-white rounded-full text-stone-400 hover:text-rose-600 shadow-xs transition-colors cursor-pointer"
                      >
                        <Heart className={`w-4 h-4 ${isAddedToWish ? 'text-rose-600 fill-rose-600' : ''}`} />
                      </button>

                      <div
                        onClick={() => handleProductDetails(prod.id)}
                        className="h-60 rounded-xl overflow-hidden cursor-pointer"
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
                            onClick={() => handleProductDetails(prod.id)}
                            className="font-bold text-stone-900 hover:text-emerald-800 text-sm sm:text-base cursor-pointer line-clamp-1 text-left"
                          >
                            {prod.name}
                          </h3>
                          <div className="flex items-center text-amber-500 text-xs whitespace-nowrap bg-amber-50 px-1.5 py-0.5 rounded font-bold">
                            <Star className="w-3.5 h-3.5 fill-amber-500 mr-0.5" />
                            <span>{prod.rating}</span>
                          </div>
                        </div>
                        <p className="text-stone-400 text-[10px] uppercase font-mono mt-0.5 text-left">{prod.category}</p>
                        <p className="text-stone-500 text-xs mt-2 line-clamp-2 text-left leading-relaxed">
                          {prod.shortDescription}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-stone-50 flex items-center justify-between">
                        <span className="text-stone-900 font-mono font-black text-base">Rs. {prod.price}</span>
                        <div className="flex gap-1.5">
                          <button
                            onClick={() => handleProductDetails(prod.id)}
                            className="px-3 py-1.5 border border-stone-200 text-stone-700 hover:text-stone-900 hover:bg-stone-50 rounded-full text-xs font-bold transition-all cursor-pointer"
                          >
                            Details
                          </button>
                          <button
                            onClick={() => addToCart(prod, 1)}
                            className="px-4.5 py-1.5 bg-stone-900 hover:bg-emerald-800 text-white rounded-full text-xs font-bold transition-all shadow-xs cursor-pointer uppercase tracking-wider"
                          >
                            Buy
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
