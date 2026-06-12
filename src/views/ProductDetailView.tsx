/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductImage } from '../components/ProductImage';
import { Star, Heart, ShoppingBag, CheckCircle, ArrowLeft, Send, Sparkles, MessageSquare } from 'lucide-react';

export const ProductDetailView: React.FC = () => {
  const {
    products,
    selectedProductId,
    setSelectedProductId,
    setCurrentView,
    addToCart,
    toggleWishlist,
    wishlist,
    updateProduct
  } = useStore();

  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [zoomOrigin, setZoomOrigin] = useState('center');
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);

  const product = useMemo(() => {
    return products.find((p) => p.id === selectedProductId) || products[0];
  }, [products, selectedProductId]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products.filter((p) => p.id !== product.id).slice(0, 3);
  }, [products, product]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold">Product not found</h2>
        <button onClick={() => setCurrentView('shop')} className="mt-4 bg-emerald-800 text-white rounded-full px-6 py-2">
          Back to Shop
        </button>
      </div>
    );
  }

  const isAddedToWish = wishlist.includes(product.id);

  // Mouse move zoom coordinates calculation
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewName.trim() || !reviewComment.trim()) return;

    const newReview = {
      id: `rev-${Date.now()}`,
      userName: reviewName.trim(),
      rating: reviewRating,
      comment: reviewComment.trim(),
      date: new Date().toISOString().split('T')[0]
    };

    const nextReviews = [newReview, ...product.reviews];
    
    // Recalculate average rating
    const avgRating = parseFloat(
      (nextReviews.reduce((sum, r) => sum + r.rating, 0) / nextReviews.length).toFixed(1)
    );

    updateProduct(product.id, {
      reviews: nextReviews,
      rating: avgRating
    });

    setReviewName('');
    setReviewComment('');
    setReviewRating(5);
    setReviewSubmitted(true);
    setTimeout(() => setReviewSubmitted(false), 4000);
  };

  const currentActiveImage = product.images[activeImageIndex] || product.images[0] || 'default-hair-oil';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in pb-16">
      
      {/* Back button */}
      <button
        onClick={() => setCurrentView('shop')}
        className="flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-stone-900 mb-8 cursor-pointer group focus:outline-none"
      >
        <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" /> BACK TO BROWSE CATALOG
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* LEFT COLUMN: IMAGE VIEWER GALLERY & EXPERT ZOOM */}
        <div className="space-y-4">
          <div className="relative border border-stone-200 bg-white rounded-2xl overflow-hidden aspect-square shadow-sm select-none">
            
            {/* Interactive Zoom Wrapper */}
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={() => setZoomOrigin('center')}
              className="w-full h-full"
            >
              <div
                style={{
                  transformOrigin: zoomOrigin,
                }}
                className="w-full h-full transition-transform duration-100 hover:scale-[1.8] cursor-zoom-in"
              >
                <ProductImage
                  imageKey={currentActiveImage}
                  alt={product.name}
                  className="w-full h-full object-contain p-6"
                />
              </div>
            </div>

            <span className="absolute bottom-3 right-3 bg-stone-900/45 backdrop-blur-md px-2.5 py-1 rounded text-[10px] text-white font-mono uppercase tracking-wider">
              🔍 Hover to Magnify
            </span>
          </div>

          {/* Multiple photos thumbnail list support */}
          {product.images.length > 1 && (
            <div className="flex gap-2 justify-start overflow-x-auto py-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-16 h-16 rounded-xl border p-1 bg-white cursor-pointer transition-all ${
                    activeImageIndex === idx ? 'border-emerald-700 ring-2 ring-emerald-50' : 'border-stone-200 hover:border-stone-400'
                  }`}
                >
                  <ProductImage imageKey={img} alt={`${product.name} Thumb ${idx}`} className="w-full h-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: CORE META & DETAILS VIEW */}
        <div className="text-left space-y-6">
          
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-50 border border-emerald-200/50 text-emerald-800 text-[10px] uppercase px-3 py-1 rounded font-bold tracking-wider font-mono">
                {product.category}
              </span>
              {product.stock > 0 ? (
                <span className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider bg-emerald-500/10 px-2 py-1 rounded">
                  In Stock ({product.stock} units)
                </span>
              ) : (
                <span className="text-[10px] text-rose-600 font-bold uppercase tracking-wider bg-rose-50 px-2 py-1 rounded">
                  Sold Out
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-stone-900 uppercase tracking-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4">
              <div className="flex items-center text-amber-500 font-bold text-sm bg-amber-50 px-2 py-0.5 rounded border border-amber-100">
                <Star className="w-4 h-4 fill-amber-500 mr-1" />
                <span>{product.rating}</span>
              </div>
              <span className="text-xs text-stone-400 font-medium">({product.reviews.length} Verified Customer Reviews)</span>
            </div>
          </div>

          {/* Pricing */}
          <div className="py-4 border-y border-stone-100 flex items-center justify-between">
            <span className="text-3xl font-black text-stone-950 font-mono">Rs. {product.price}</span>
            <span className="text-xs text-stone-400 font-medium font-mono">Complimentary Standard Delivery</span>
          </div>

          <p className="text-stone-600 text-sm leading-relaxed font-sans">{product.description}</p>

          {/* Quantity and Checkout Add Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <div className="flex items-center border border-stone-200 rounded-full bg-stone-50 select-none">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-2 font-black text-stone-500 hover:text-stone-950 cursor-pointer focus:outline-none"
              >
                -
              </button>
              <span className="font-bold text-stone-800 w-8 text-center text-sm">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2 font-black text-stone-500 hover:text-stone-950 cursor-pointer focus:outline-none"
              >
                +
              </button>
            </div>

            <button
              onClick={() => {
                addToCart(product, quantity);
                alert(`Added ${quantity} unit(s) of ${product.name} to your Shopping Cart!`);
              }}
              className="flex-1 min-w-[200px] flex items-center justify-center gap-2 bg-stone-900 hover:bg-emerald-800 text-white rounded-full py-3.5 px-6 font-bold text-sm tracking-wider uppercase transition-colors shadow-md hover:shadow-lg cursor-pointer"
            >
              <ShoppingBag className="w-4.5 h-4.5" /> Add to Shopping Cart
            </button>

            <button
              onClick={() => toggleWishlist(product.id)}
              className={`p-3 border rounded-full transition-colors cursor-pointer focus:outline-none ${
                isAddedToWish
                  ? 'border-rose-200 bg-rose-50 text-rose-600'
                  : 'border-stone-200 text-stone-400 hover:text-rose-600 hover:bg-stone-50'
              }`}
            >
              <Heart className={`w-5 h-5 ${isAddedToWish ? 'fill-rose-600' : ''}`} />
            </button>
          </div>

          {/* Tabs/Structured botanical records details */}
          <div className="space-y-6 pt-4 border-t border-stone-100">
            
            <div className="space-y-2">
              <h4 className="text-sm font-bold text-stone-900 uppercase tracking-widest flex items-center gap-1.5 font-mono">
                🌿 Botanical Benefits
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-stone-500">
                {product.benefits.map((ben, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                    <span>{ben}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold text-stone-900 uppercase tracking-widest flex items-center gap-1.5 font-mono">
                🧪 Active Ingredients
              </h4>
              <p className="text-xs text-stone-500 leading-relaxed font-sans">
                {product.ingredients.join(', ')}.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-bold text-stone-900 uppercase tracking-widest flex items-center gap-1.5 font-mono">
                📖 Usage Instructions
              </h4>
              <p className="text-xs text-stone-500 leading-relaxed bg-[#FAF9F6] border border-stone-150 p-3 rounded-xl italic">
                "{product.usageInstructions}"
              </p>
            </div>

          </div>

        </div>
      </div>

      {/* 2. CUSTOMER REVIEWS PORTAL */}
      <section className="mt-16 pt-12 border-t border-stone-100 text-left">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Review form */}
          <div className="bg-stone-50 rounded-2xl p-6 sm:p-8 border border-stone-150 space-y-4 h-fit">
            <h3 className="font-bold text-stone-900 text-lg uppercase flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-emerald-800" /> Write A Review
            </h3>
            <p className="text-stone-500 text-xsleading-relaxed">Shared hair experiences strengthen the Herbal Elegance lineage. Submit your stars.</p>

            <form onSubmit={handleReviewSubmit} className="space-y-4 font-sans text-xs">
              {reviewSubmitted && (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-3 rounded-lg font-bold animate-fade-in">
                  ✓ Review submitted! Grateful for your honest feedback.
                </div>
              )}

              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="Amna Shah"
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  className="w-full px-4 py-2 bg-white border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-700"
                />
              </div>

              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Star Rating</label>
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((stars) => (
                    <button
                      type="button"
                      key={stars}
                      onClick={() => setReviewRating(stars)}
                      className="p-1 focus:outline-none cursor-pointer"
                    >
                      <Star className={`w-6 h-6 ${stars <= reviewRating ? 'text-amber-500 fill-amber-500' : 'text-stone-200'}`} />
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Feedback Comment</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Share details on scent, absorption, follicle feel, texture, or styling hold..."
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full px-4 py-2 bg-white border border-stone-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-emerald-700 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-stone-900 text-white py-2.5 rounded-full font-bold hover:bg-stone-800 transition-colors cursor-pointer flex items-center justify-center gap-1 uppercase"
              >
                Submit Review <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

          {/* Review list */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-black text-stone-900 text-xl uppercase tracking-tight">Verified Customer Logs</h3>
            {product.reviews.length === 0 ? (
              <div className="py-12 text-center text-stone-400 bg-white border border-dashed border-stone-200 rounded-2xl">
                <span>No user reviews yet. Be the first to catalog your hair care journey!</span>
              </div>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 scrollbar-thin">
                {product.reviews.map((r) => (
                  <div key={r.id} className="bg-white border border-stone-150 p-5 rounded-2xl shadow-xs space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="font-bold text-stone-950 text-sm">{r.userName}</h4>
                        <span className="text-[10px] text-stone-400 font-mono font-medium">{r.date} • Verified Purchase</span>
                      </div>
                      <div className="flex text-amber-500 bg-amber-50 px-1.5 py-0.5 rounded text-xs items-center font-bold">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                        ))}
                      </div>
                    </div>
                    <p className="text-xs text-stone-600 italic font-sans leading-relaxed">
                      "{r.comment}"
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 3. RELATED PRODUCTS SECTION */}
      <section className="mt-20 pt-12 border-t border-stone-100 text-left">
        <h3 className="font-black text-stone-900 text-xl uppercase tracking-tight mb-8">Related Remedies</h3>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {relatedProducts.map((prod) => (
            <div
              key={prod.id}
              onClick={() => {
                setSelectedProductId(prod.id);
                setActiveImageIndex(0);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white border border-stone-150 p-4 rounded-2xl shadow-xs hover:shadow-lg transition-all flex items-center gap-4 cursor-pointer group"
            >
              <div className="w-16 h-16 bg-stone-50 rounded-xl overflow-hidden shrink-0 border border-stone-100 p-1">
                <ProductImage imageKey={prod.images[0]} alt={prod.name} className="w-full h-full object-contain" />
              </div>
              <div className="min-w-0">
                <h4 className="font-bold text-stone-850 group-hover:text-emerald-700 text-xs sm:text-sm line-clamp-1 truncate">
                  {prod.name}
                </h4>
                <p className="text-emerald-800 font-mono text-xs font-semibold mt-1">Rs. {prod.price}</p>
                <span className="text-[9px] text-stone-400 font-mono uppercase">{prod.category}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
