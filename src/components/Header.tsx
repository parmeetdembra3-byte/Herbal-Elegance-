/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Heart, Search, User, LogOut, ShieldAlert, X, Sparkles, Trash2 } from 'lucide-react';

export const Header: React.FC = () => {
  const {
    cart,
    wishlist,
    currentView,
    setCurrentView,
    searchQuery,
    setSearchQuery,
    currentUser,
    logout,
    login,
    updateCartQuantity,
    removeFromCart,
    clearCart
  } = useStore();

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login');
  
  // Auth Form Data
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentView('shop');
  };

  const handleAuthAction = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!email) {
      setAuthError('Email is required');
      return;
    }

    if (authMode === 'login') {
      const res = login(email, undefined, email.includes('admin') ? 'admin' : 'customer');
      if (res) {
        setAuthSuccess('Logged in successfully!');
        setTimeout(() => {
          setIsAuthOpen(false);
          setEmail('');
          setAuthSuccess('');
        }, 1200);
      } else {
        setAuthError('Login failed.');
      }
    } else if (authMode === 'register') {
      if (!name || !phone) {
        setAuthError('All fields are required');
        return;
      }
      login(email, name, 'customer');
      setAuthSuccess('Account registered and logged in!');
      setTimeout(() => {
        setIsAuthOpen(false);
        setEmail('');
        setName('');
        setPhone('');
        setAuthSuccess('');
      }, 1200);
    } else {
      // Forgot password
      setAuthSuccess('A recovery link has been simulated to your email.');
      setTimeout(() => {
        setAuthMode('login');
        setAuthSuccess('');
      }, 3000);
    }
  };

  const handleQuickAdminLogin = () => {
    login('admin@herbal.com', 'Store Manager', 'admin');
    setAuthSuccess('Admin session initialized!');
    setCurrentView('admin');
    setTimeout(() => {
      setIsAuthOpen(false);
      setAuthSuccess('');
    }, 1000);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-100 shadow-sm transition-all">
        {/* Top bar with promo or quick simulation triggers */}
        <div className="bg-stone-900 text-white text-xs py-2 px-4 flex justify-between items-center select-none">
          <div className="flex items-center gap-1 sm:gap-2">
            <span className="bg-emerald-700 text-[10px] uppercase px-1.5 py-0.5 rounded font-black tracking-wider text-emerald-100 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-white" /> Live Beta
            </span>
            <span className="hidden sm:inline text-stone-300">Free Cash on Delivery & Fast shipping across Pakistan!</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleQuickAdminLogin()}
              className="text-stone-300 hover:text-emerald-400 font-medium transition-colors cursor-pointer text-[11px] flex items-center gap-1 bg-emerald-950 px-2 py-0.5 rounded-full border border-emerald-800"
            >
              <ShieldAlert className="w-3.5 h-3.5" /> Initialize Admin View
            </button>
            {currentUser?.role === 'admin' && (
              <span className="text-emerald-400 font-bold text-[10px] uppercase animate-pulse">● Admin Mode Live</span>
            )}
          </div>
        </div>

        {/* Main Header navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          
          {/* Logo & Brand Info */}
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentView('home')}
              className="text-left group cursor-pointer focus:outline-none"
              id="header-logo-btn"
            >
              <span className="text-2xl font-black tracking-tight text-stone-900 block group-hover:text-emerald-800 transition-colors">
                HERBAL <span className="text-emerald-700 font-medium">ELEGANCE</span>
              </span>
              <span className="text-[10px] tracking-widest text-emerald-800/80 uppercase font-mono block">
                Nature's Touch for Beautiful Hair
              </span>
            </button>
            
            {/* Quick Action Buttons on Mobile right corner */}
            <div className="flex items-center gap-2 md:hidden">
              <button
                onClick={() => setCurrentView('account')}
                className="p-2 text-stone-600 hover:text-emerald-800 relative cursor-pointer"
              >
                <User className="w-5 h-5" />
              </button>
              <button
                onClick={() => setIsCartOpen(true)}
                className="p-2 text-stone-600 hover:text-emerald-800 relative cursor-pointer"
              >
                <ShoppingBag className="w-5 h-5" />
                {cartItemsCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-emerald-700 text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
                    {cartItemsCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center justify-center sm:justify-start gap-1 sm:gap-4 overflow-x-auto py-1 scrollbar-none border-t border-stone-50 md:border-t-0 -mx-4 px-4 md:mx-0 md:px-0">
            {[
              { id: 'home', label: 'Home' },
              { id: 'shop', label: 'Shop' },
              { id: 'about', label: 'About Us' },
              { id: 'contact', label: 'Contact' },
              { id: 'wholesale', label: 'Wholesale' }
            ].map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setCurrentView(link.id);
                  if (link.id !== 'shop') setSearchQuery('');
                }}
                className={`px-3 py-1.5 text-sm font-medium rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  currentView === link.id
                    ? 'bg-emerald-50 text-emerald-800'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-50'
                }`}
              >
                {link.label}
              </button>
            ))}
            {currentUser?.role === 'admin' && (
              <button
                onClick={() => setCurrentView('admin')}
                className={`px-3 py-1.5 text-sm font-bold rounded-full transition-all cursor-pointer whitespace-nowrap bg-amber-500/10 text-amber-800 border border-amber-300/30 font-mono hover:bg-amber-500/15`}
              >
                ⚙️ Admin Panel
              </button>
            )}
          </nav>

          {/* Search, Wishlist, Cart & Account Triggers */}
          <div className="flex items-center gap-4 w-full md:w-auto">
            <form onSubmit={handleSearchSubmit} className="relative flex-1 md:w-64 max-w-sm">
              <input
                type="text"
                placeholder="Search herbal formula..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 rounded-full py-1.5 pl-4 pr-10 text-sm placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 focus:bg-white transition-all text-stone-800"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-emerald-700 cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>
            </form>

            <button
              onClick={() => {
                setCurrentView('account');
              }}
              title="My Wishlist"
              className="hidden md:flex p-2 text-stone-600 hover:text-emerald-800 rounded-full hover:bg-stone-50 transition-colors relative cursor-pointer"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setIsAuthOpen(true)}
              className="p-2 text-stone-600 hover:text-emerald-800 rounded-full hover:bg-stone-50 transition-colors relative cursor-pointer"
              title={currentUser ? `Logged in as ${currentUser.name}` : "Login/Register Customer"}
            >
              <User className={`w-5 h-5 ${currentUser ? 'text-emerald-700 fill-emerald-50' : ''}`} />
              {currentUser && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-600 rounded-full animate-ping"></span>
              )}
            </button>

            <button
              onClick={() => setIsCartOpen(true)}
              className="hidden md:flex items-center gap-1.5 bg-stone-900 hover:bg-stone-800 text-white px-4 py-2 rounded-full text-sm font-semibold transition-all shadow-md hover:shadow-lg cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 text-emerald-400" />
              <span>Cart</span>
              <span className="bg-emerald-600 text-[10px] px-2 py-0.5 rounded-full font-bold ml-1">
                {cartItemsCount}
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* Slide-out Shopping Cart Drawer */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
          <div className="absolute inset-0 overflow-hidden">
            {/* Background overlay */}
            <div
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-stone-900/50 backdrop-blur-xs transition-opacity cursor-pointer animate-fade-in"
            ></div>

            <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
              <div className="pointer-events-auto w-screen max-w-md bg-white shadow-2xl flex flex-col animate-slide-left">
                <div className="flex-1 overflow-y-auto py-6 px-4 sm:px-6">
                  <div className="flex items-start justify-between border-b border-stone-100 pb-4">
                    <h2 className="text-lg font-bold text-stone-900 flex items-center gap-2">
                      <ShoppingBag className="text-emerald-700 w-5 h-5" /> Shopping Cart ({cartItemsCount})
                    </h2>
                    <button
                      onClick={() => setIsCartOpen(false)}
                      className="text-stone-400 hover:text-stone-500 p-1 rounded-full hover:bg-stone-100 transition-colors cursor-pointer"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  {cart.length === 0 ? (
                    <div className="mt-20 flex flex-col items-center text-center">
                      <ShoppingBag className="w-16 h-16 text-stone-200 mb-4" />
                      <h3 className="font-semibold text-stone-800">Your cart is empty</h3>
                      <p className="text-stone-500 text-sm mt-1 max-w-xs">Looks like you haven't added any of our herbal formulations yet.</p>
                      <button
                        onClick={() => {
                          setIsCartOpen(false);
                          setCurrentView('shop');
                        }}
                        className="mt-6 bg-emerald-800 text-white rounded-full px-6 py-2 text-sm font-semibold hover:bg-emerald-900 transition-colors cursor-pointer"
                      >
                        Shop Our Products
                      </button>
                    </div>
                  ) : (
                    <div className="mt-8">
                      <div className="flow-root">
                        <ul className="-my-6 divide-y divide-stone-100">
                          {cart.map((item) => (
                            <li key={item.product.id} className="flex py-6">
                              <div className="h-20 w-16 flex-shrink-0 overflow-hidden rounded-lg border border-stone-100 bg-stone-50">
                                {/* Small Thumbnail mockup */}
                                <div className="w-full h-full p-1">
                                  {item.product.images[0].startsWith('default-') ? (
                                    <div className="w-full h-full bg-emerald-50 rounded flex items-center justify-center text-[8px] font-bold text-emerald-900 text-center uppercase p-1 leading-none shadow-xs">
                                      {item.product.name.replace("Herbal ", "")}
                                    </div>
                                  ) : (
                                    <img
                                      src={item.product.images[0]}
                                      alt={item.product.name}
                                      className="h-full w-full object-cover rounded"
                                    />
                                  )}
                                </div>
                              </div>

                              <div className="ml-4 flex flex-1 flex-col">
                                <div>
                                  <div className="flex justify-between text-sm font-bold text-stone-900">
                                    <h4 className="hover:text-emerald-700 cursor-pointer text-xs sm:text-sm line-clamp-1" onClick={() => { setSelectedProductId(item.product.id); setCurrentView('product-detail'); setIsCartOpen(false); }}>
                                      {item.product.name}
                                    </h4>
                                    <p className="ml-2 font-mono text-emerald-800">Rs. {item.product.price * item.quantity}</p>
                                  </div>
                                  <p className="mt-1 text-xs text-stone-400 capitalize">Category: {item.product.category}</p>
                                </div>
                                <div className="flex flex-1 items-end justify-between text-xs">
                                  <div className="flex items-center gap-2 border border-stone-200 rounded-full px-2 py-1 bg-stone-50 select-none">
                                    <button
                                      onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                                      className="text-stone-500 hover:text-stone-900 font-bold px-1.5 cursor-pointer focus:outline-none"
                                    >
                                      -
                                    </button>
                                    <span className="font-bold text-stone-800 w-4 text-center text-xs">{item.quantity}</span>
                                    <button
                                      onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                                      className="text-stone-500 hover:text-stone-900 font-bold px-1.5 cursor-pointer focus:outline-none"
                                    >
                                      +
                                    </button>
                                  </div>

                                  <button
                                    onClick={() => removeFromCart(item.product.id)}
                                    className="font-medium text-rose-600 hover:text-rose-800 flex items-center gap-1 cursor-pointer"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" /> Remove
                                  </button>
                                </div>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>

                {cart.length > 0 && (
                  <div className="border-t border-stone-100 py-6 px-4 sm:px-6 bg-stone-50/50">
                    <div className="flex justify-between text-base font-bold text-stone-900">
                      <p>Subtotal</p>
                      <p className="font-mono text-emerald-800 text-lg">Rs. {cartTotal}</p>
                    </div>
                    <p className="mt-0.5 text-xs text-stone-500">Shipping, taxes, and transaction fees are fully complimentary.</p>
                    
                    <div className="mt-6 flex flex-col gap-2">
                      <button
                        onClick={() => {
                          setIsCartOpen(false);
                          setCurrentView('checkout_view');
                        }}
                        className="w-full flex items-center justify-center rounded-full bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-stone-800 transition-all cursor-pointer"
                      >
                        Proceed to Secure Checkout
                      </button>
                      <button
                        onClick={clearCart}
                        className="w-full text-center text-xs text-stone-500 hover:text-stone-700 py-2 cursor-pointer font-medium"
                      >
                        Clear All Cart Items
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Authentic Account login modal */}
      {isAuthOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsAuthOpen(false)} className="absolute inset-0 bg-stone-900/50 backdrop-blur-xs cursor-pointer"></div>
          
          <div className="relative bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 sm:p-8 animate-slide-up z-10 border border-stone-100">
            <button
              onClick={() => setIsAuthOpen(false)}
              className="absolute top-4 right-4 text-stone-400 hover:text-stone-500 p-1 rounded-full hover:bg-stone-50 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Quick Switch */}
            <div className="flex border-b border-stone-100 pb-2 mb-6">
              <button
                onClick={() => { setAuthMode('login'); setAuthError(''); setAuthSuccess(''); }}
                className={`flex-1 text-center pb-2 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                  authMode === 'login' ? 'border-emerald-700 text-emerald-800' : 'border-transparent text-stone-400 hover:text-stone-600'
                }`}
              >
                Sign In
              </button>
              <button
                onClick={() => { setAuthMode('register'); setAuthError(''); setAuthSuccess(''); }}
                className={`flex-1 text-center pb-2 text-sm font-bold border-b-2 transition-colors cursor-pointer ${
                  authMode === 'register' ? 'border-emerald-700 text-emerald-800' : 'border-transparent text-stone-400 hover:text-stone-600'
                }`}
              >
                Create Account
              </button>
            </div>

            <div className="text-center mb-6">
              <h2 className="text-xl font-bold text-stone-900">
                {authMode === 'login' ? 'Welcome back!' : authMode === 'register' ? 'Join Herbal Elegance' : 'Reset Password'}
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                {authMode === 'login' ? 'Access your checkout preferences and order history.' : authMode === 'register' ? 'Track order history and save products to your wishlist.' : 'Enter your email to receive a recovery prompt.'}
              </p>
            </div>

            {currentUser && (
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-center mb-6">
                <p className="text-xs text-emerald-800 font-medium">Currently logged in as:</p>
                <p className="font-bold text-emerald-950 text-sm mt-0.5">{currentUser.name} ({currentUser.email})</p>
                <div className="flex gap-2 justify-center mt-3">
                  <button
                    onClick={() => { setCurrentView('account'); setIsAuthOpen(false); }}
                    className="bg-emerald-800 hover:bg-emerald-950 text-white rounded-full px-4 py-1 text-xs font-semibold cursor-pointer transition-colors"
                  >
                    View Account
                  </button>
                  <button
                    onClick={() => { logout(); setAuthSuccess('Logged out successfully.'); }}
                    className="border border-emerald-800 text-emerald-800 rounded-full px-4 py-1 text-xs font-semibold cursor-pointer hover:bg-stone-50 transition-colors"
                  >
                    Logout
                  </button>
                </div>
              </div>
            )}

            <form onSubmit={handleAuthAction} className="space-y-4">
              {authError && (
                <div className="bg-rose-50 border border-rose-100 text-rose-800 p-3 rounded-lg text-xs font-medium">
                  {authError}
                </div>
              )}
              {authSuccess && (
                <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-3 rounded-lg text-xs font-medium">
                  {authSuccess}
                </div>
              )}

              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700 text-stone-800"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700 text-stone-800"
                />
              </div>

              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">WhatsApp/Phone Number</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 03001234567"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-2 bg-stone-50 border border-stone-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700 text-stone-800"
                  />
                </div>
              )}

              {authMode === 'login' && (
                <div className="text-right">
                  <button
                    type="button"
                    onClick={() => setAuthMode('forgot')}
                    className="text-xs text-stone-500 hover:text-emerald-700 font-medium cursor-pointer"
                  >
                    Forgot Password?
                  </button>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-stone-900 text-white rounded-full py-2.5 text-sm font-semibold hover:bg-stone-800 transition-all cursor-pointer shadow"
              >
                {authMode === 'login' ? 'Sign In Safely' : authMode === 'register' ? 'Register Account' : 'Verify Email'}
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-stone-100 text-center">
              <span className="text-xs text-stone-400 block mb-3">Or check out the capabilities instantly:</span>
              <button
                onClick={handleQuickAdminLogin}
                className="w-full py-2 px-4 border border-dashed border-emerald-600 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold hover:bg-emerald-100 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4 text-emerald-700" /> Instant Admin Simulation LogIn
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
