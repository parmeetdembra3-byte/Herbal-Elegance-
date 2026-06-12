/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductImage } from '../components/ProductImage';
import { Heart, User, Calendar, ShoppingBag, Eye, LogOut, CheckCircle, Clock } from 'lucide-react';

export const AccountView: React.FC = () => {
  const {
    currentUser,
    orders,
    wishlist,
    products,
    logout,
    login,
    toggleWishlist,
    addToCart,
    setCurrentView,
    setSelectedProductId
  } = useStore();

  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist'>('orders');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [registerMode, setRegisterMode] = useState(false);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    if (registerMode) {
      if (!name || !phone) {
        alert("Please complete name and phone fields to register.");
        return;
      }
      login(email, name, 'customer');
    } else {
      login(email, undefined, email.includes('admin') ? 'admin' : 'customer');
    }
  };

  // Filter products currently in customer's wishlist
  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  // Filter orders corresponding to this customer's email
  const customerOrders = orders.filter(
    (o) => o.customerEmail.toLowerCase().trim() === (currentUser?.email || '').toLowerCase().trim()
  );

  const handleInspectProduct = (id: string) => {
    setSelectedProductId(id);
    setCurrentView('product-detail');
  };

  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 animate-fade-in text-left">
        <div className="bg-white border border-stone-250 rounded-3xl p-6 sm:p-8 shadow-md">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-black text-stone-900 uppercase">
              {registerMode ? 'Create Account' : 'Customer Account Login'}
            </h2>
            <p className="text-stone-500 text-xs mt-1">
              {registerMode
                ? 'Join our circle to save custom products and log checkout parameters in Pakistan.'
                : 'Log in using your registered email to track shipment codes and write reviews.'}
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-xs font-sans">
            {registerMode && (
              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-widest mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Parmeet Dembra"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700"
                />
              </div>
            )}

            <div>
              <label className="block font-bold text-stone-700 uppercase tracking-widest mb-1">Email Address</label>
              <input
                type="email"
                required
                placeholder="name@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700"
              />
            </div>

            {registerMode && (
              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-widest mb-1">WhatsApp Phone Number</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 03001234567"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-stone-900 hover:bg-stone-850 text-white rounded-full py-2.5 font-bold uppercase transition-colors tracking-wider pointer-events-auto cursor-pointer"
            >
              {registerMode ? 'Register New Profile' : 'Authenticate Profile'}
            </button>
          </form>

          <div className="text-center mt-6 pt-6 border-t border-stone-100 text-xs">
            <button
              onClick={() => {
                setRegisterMode(!registerMode);
                setEmail('');
              }}
              className="text-emerald-850 hover:underline font-bold cursor-pointer"
            >
              {registerMode ? 'Already registered? Log in here' : "First purchase? Create an account here"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in space-y-8 pb-16">
      
      {/* 1. CUSTOMER SUMMARY HEADER CARD */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-left">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-800 rounded-full flex items-center justify-center border border-emerald-100 uppercase font-black text-2xl select-none">
            {currentUser.name.charAt(0)}
          </div>
          <div>
            <h1 className="text-2xl font-black text-stone-950 uppercase">{currentUser.name}</h1>
            <div className="flex flex-wrap gap-y-1 gap-x-4 text-xs text-stone-500 font-sans mt-0.5">
              <span className="flex items-center gap-1"><User className="w-4 h-4" /> Role: {currentUser.role === 'admin' ? 'Store Administrator' : 'Loyal Customer'}</span>
              <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> Email: {currentUser.email}</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2">
          {currentUser.role === 'admin' && (
            <button
              onClick={() => setCurrentView('admin')}
              className="bg-amber-500 text-stone-950 px-5 py-2 rounded-full text-xs font-bold hover:bg-amber-400 transition-colors cursor-pointer"
            >
              ⚙️ Open Owner Admin
            </button>
          )}
          <button
            onClick={() => {
              logout();
              setCurrentView('home');
            }}
            className="flex items-center gap-1.5 border border-stone-200 text-stone-600 hover:text-stone-900 bg-stone-50 hover:bg-stone-100 px-5 py-2 rounded-full text-xs font-bold cursor-pointer transition-all"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </div>

      {/* 2. DYNAMIC ACCOUNT TABS */}
      <div className="flex border-b border-stone-200 gap-2">
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'orders' ? 'border-emerald-700 text-emerald-800 font-extrabold' : 'border-transparent text-stone-400 hover:text-stone-600'
          }`}
        >
          My Orders History ({customerOrders.length})
        </button>
        <button
          onClick={() => setActiveTab('wishlist')}
          className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-b-2 transition-all cursor-pointer ${
            activeTab === 'wishlist' ? 'border-emerald-700 text-emerald-800 font-extrabold' : 'border-transparent text-stone-400 hover:text-stone-600'
          }`}
        >
          My Curated Wishlist ({wishlistProducts.length})
        </button>
      </div>

      {/* 3. VIEWPORTS */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 text-left shadow-xs">
        
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <h3 className="font-bold text-stone-950 text-base uppercase mb-4">Your Purchased Orders</h3>

            {customerOrders.length === 0 ? (
              <div className="py-12 text-center text-stone-400 border border-dashed border-stone-200 rounded-2xl flex flex-col items-center">
                <ShoppingBag className="w-12 h-12 text-stone-200 mb-3" />
                <span>You have not initiated any shopping logs yet in this session.</span>
                <button
                  onClick={() => setCurrentView('shop')}
                  className="mt-4 bg-emerald-800 text-white rounded-full px-5 py-2 text-xs font-bold hover:bg-emerald-900 cursor-pointer"
                >
                  Shop Now
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-stone-200 text-stone-400 font-bold uppercase tracking-wider">
                      <th className="pb-3 text-stone-700">Order ID</th>
                      <th className="pb-3 text-stone-700">Date Logged</th>
                      <th className="pb-3 text-stone-700">Products Sourced</th>
                      <th className="pb-3 text-stone-700">Mailing Address</th>
                      <th className="pb-3 text-stone-700">Payment</th>
                      <th className="pb-3 text-stone-700 text-right">Total sum</th>
                      <th className="pb-3 text-stone-700 text-center">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {customerOrders.map((ord) => (
                      <tr key={ord.id} className="hover:bg-stone-50/50">
                        <td className="py-4 font-bold font-mono text-stone-900">{ord.id}</td>
                        <td className="py-4 text-stone-500 whitespace-nowrap">{ord.date}</td>
                        <td className="py-4 max-w-xs">
                          <ul className="space-y-1">
                            {ord.items.map((item, idx) => (
                              <li key={idx} className="truncate text-stone-855 font-medium">
                                - {item.productName} <span className="text-[10px] text-stone-400">({item.quantity}x)</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                        <td className="py-4 max-w-[150px] truncate text-stone-500" title={ord.shippingAddress}>{ord.shippingAddress}</td>
                        <td className="py-4 text-stone-500 whitespace-nowrap uppercase tracking-tight">{ord.paymentMethod}</td>
                        <td className="py-4 text-right font-bold text-emerald-800 font-mono text-xs sm:text-sm whitespace-nowrap">Rs. {ord.totalAmount}</td>
                        <td className="py-4 text-center">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              ord.status === 'Pending' && 'bg-amber-100 text-amber-800'
                            } ${ord.status === 'Confirmed' && 'bg-blue-100 text-blue-800'} ${
                              ord.status === 'Shipped' && 'bg-indigo-100 text-indigo-800'
                            } ${ord.status === 'Delivered' && 'bg-emerald-100 text-emerald-800'} ${
                              ord.status === 'Cancelled' && 'bg-rose-100 text-rose-800'
                            }`}
                          >
                            {ord.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'wishlist' && (
          <div className="space-y-4">
            <h3 className="font-bold text-stone-905 text-base uppercase mb-4">Your Saved Formulations</h3>

            {wishlistProducts.length === 0 ? (
              <div className="py-12 text-center text-stone-400 border border-dashed border-stone-200 rounded-2xl flex flex-col items-center">
                <Heart className="w-12 h-12 text-stone-200 mb-3" />
                <span>No saved products. Click on heart symbols across featured items to curate!</span>
                <button
                  onClick={() => setCurrentView('shop')}
                  className="mt-4 bg-emerald-800 text-white rounded-full px-5 py-2 text-xs font-bold hover:bg-emerald-900 cursor-pointer"
                >
                  Shop Now
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlistProducts.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white border border-stone-150 p-4 rounded-2xl flex flex-col justify-between group shadow-xs hover:shadow-md transition-all"
                  >
                    <div className="relative">
                      <button
                        onClick={() => toggleWishlist(p.id)}
                        className="absolute top-2 right-2 z-10 p-1.5 bg-white rounded-full text-rose-600 shadow-xs cursor-pointer focus:outline-none"
                      >
                        <Heart className="w-4 h-4 fill-rose-600" />
                      </button>

                      <div onClick={() => handleInspectProduct(p.id)} className="h-44 overflow-hidden rounded-xl cursor-pointer">
                        <ProductImage imageKey={p.images[0]} alt={p.name} className="w-full h-full object-contain p-2" />
                      </div>
                    </div>

                    <div className="mt-4 text-left">
                      <h4 onClick={() => handleInspectProduct(p.id)} className="font-bold text-stone-900 hover:text-emerald-800 text-sm cursor-pointer line-clamp-1">
                        {p.name}
                      </h4>
                      <p className="text-[10px] text-stone-400 uppercase font-mono">{p.category}</p>
                      
                      <div className="mt-4 flex items-center justify-between">
                        <span className="font-bold text-stone-950 font-mono text-sm">Rs. {p.price}</span>
                        <div className="flex gap-1">
                          <button
                            onClick={() => handleInspectProduct(p.id)}
                            className="p-1.5 border border-stone-200 text-stone-700 hover:text-stone-900 hover:bg-stone-50 rounded-full text-[10px] font-bold transition-all cursor-pointer"
                          >
                            Details
                          </button>
                          <button
                            onClick={() => {
                              addToCart(p, 1);
                              alert(`Added ${p.name} to your Shopping Cart!`);
                            }}
                            className="px-3 py-1.5 bg-stone-900 hover:bg-emerald-800 text-white rounded-full text-[10px] font-bold transition-all cursor-pointer uppercase font-mono"
                          >
                            Buy
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
};
