/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, ChevronRight, Lock, Check, Gift, ArrowLeft } from 'lucide-react';

export const CheckoutView: React.FC = () => {
  const {
    cart,
    currentUser,
    clearCart,
    addOrder,
    setCurrentView
  } = useStore();

  // Redirect to home if cart is empty
  useEffect(() => {
    if (cart.length === 0) {
      setCurrentView('shop');
    }
  }, [cart, setCurrentView]);

  const [customerName, setCustomerName] = useState(currentUser?.name || '');
  const [customerEmail, setCustomerEmail] = useState(currentUser?.email || '');
  const [customerPhone, setCustomerPhone] = useState('03001234567');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');

  // Simulated billing states
  const [transactionId, setTransactionId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [accountNumber, setAccountNumber] = useState('');

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !customerPhone || !shippingAddress) {
      alert("Please complete all shipping address fields.");
      return;
    }

    // Prepare simulated pay details
    let payDetails: any = {};
    if (paymentMethod === 'bank_transfer') {
      if (!transactionId) { alert("Please input Transaction ID to verify your transfer."); return; }
      payDetails = { transactionId };
    } else if (paymentMethod === 'easypaisa' || paymentMethod === 'jazzcash') {
      if (!transactionId || !accountNumber) { alert("Please input wallet number & transaction ID."); return; }
      payDetails = { accountNumber, transactionId };
    } else if (paymentMethod === 'card') {
      if (!cardNumber || !cardExpiry || !cardCvv) { alert("Please fill in secure card parameters."); return; }
      payDetails = { accountNumber: cardNumber.slice(-4) }; // safe slice
    }

    const orderItems = cart.map((item) => ({
      productId: item.product.id,
      productName: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    }));

    const finalOrder = addOrder({
      customerName,
      customerEmail,
      customerPhone,
      shippingAddress,
      paymentMethod: paymentMethod.toUpperCase().replace('_', ' '),
      paymentDetails: payDetails,
      items: orderItems,
      totalAmount: cartTotal
    });

    clearCart();
    alert(`🎉 Order ${finalOrder.id} successfully created!\n\nThank you for choosing Herbal Elegance. You will receive an SMS confirmation on ${customerPhone}.`);
    setCurrentView('account');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in pb-16">
      
      {/* Back to shop */}
      <button
        onClick={() => setCurrentView('shop')}
        className="flex items-center gap-1.5 text-xs font-bold text-stone-500 hover:text-stone-900 mb-8 cursor-pointer focus:outline-none"
      >
        <ArrowLeft className="w-4 h-4" /> RETURN TO CART
      </button>

      <div className="text-left border-b border-stone-100 pb-4 mb-8">
        <h1 className="text-2xl sm:text-3xl font-black text-stone-900 uppercase">Secure Checkout Portal</h1>
        <p className="text-stone-500 text-xs sm:text-sm mt-1">Provide your physical delivery details and choose your authorized payment mechanism.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* LEFT COLUMN: SHIPPING AND METHOD CONFIGURATION */}
        <form onSubmit={handleCheckoutSubmit} className="lg:col-span-7 space-y-8 text-left">
          
          {/* Shipping Form Card */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <h3 className="font-bold text-stone-900 text-base uppercase border-b border-stone-50 pb-2 flex items-center gap-2">
              <span className="bg-emerald-800 text-white font-mono text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">1</span> Physical Shipping Address
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Customer / Recipient Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Parmeet Dembra"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-stone-50 border border-stone-250 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800"
                />
              </div>
              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">WhatsApp Phone / SMS Mobile *</label>
                <input
                  type="tel"
                  required
                  placeholder="e.g. 03001234567"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-stone-50 border border-stone-250 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800"
                />
              </div>
            </div>

            <div className="text-xs">
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Email Address *</label>
              <input
                type="email"
                required
                placeholder="name@gmail.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-250 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800"
              />
            </div>

            <div className="text-xs">
              <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Detailed Shipment Address (House/Shop, Street, Sector, City) *</label>
              <textarea
                required
                rows={4}
                placeholder="e.g. House 44-B, Lane 4, Phase 6, DHA, Karachi, PK"
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="w-full px-4 py-2.5 bg-stone-50 border border-stone-250 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800 resize-none font-sans"
              />
            </div>
          </div>

          {/* Payment Method Selections */}
          <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xs">
            <h3 className="font-bold text-stone-900 text-base uppercase border-b border-stone-50 pb-2 flex items-center gap-2">
              <span className="bg-emerald-800 text-white font-mono text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">2</span> Authorized Payment Mechanism
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { id: 'cod', label: 'Cash on Delivery' },
                { id: 'bank_transfer', label: 'Bank Transfer' },
                { id: 'easypaisa', label: 'EasyPaisa Wallet' },
                { id: 'jazzcash', label: 'JazzCash Wallet' },
                { id: 'card', label: 'Debit/Credit Card' }
              ].map((method) => (
                <button
                  type="button"
                  key={method.id}
                  onClick={() => {
                    setPaymentMethod(method.id);
                    setTransactionId('');
                    setAccountNumber('');
                  }}
                  className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition-all text-center cursor-pointer ${
                    paymentMethod === method.id
                      ? 'bg-emerald-50 border-emerald-800 text-emerald-800 font-extrabold ring-1 ring-emerald-800'
                      : 'bg-white border-stone-200 text-stone-600 hover:border-stone-400'
                  }`}
                >
                  {method.label}
                </button>
              ))}
            </div>

            {/* Simulated interactive guides for payment processes */}
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-5 text-xs text-stone-600 leading-relaxed font-sans mt-4">
              
              {paymentMethod === 'cod' && (
                <div className="space-y-1">
                  <h4 className="font-bold text-stone-900">COD Instructions:</h4>
                  <p>Pay with cash on delivery at your doorstep when the logistics partner delivers your parcel. Please keep the exact change of <strong className="text-stone-950 font-mono font-bold">Rs. {cartTotal}</strong> ready.</p>
                </div>
              )}

              {paymentMethod === 'bank_transfer' && (
                <div className="space-y-3 text-left">
                  <h4 className="font-bold text-stone-900 border-b pb-1">Primary corporate Bank Details:</h4>
                  <div className="grid grid-cols-2 gap-y-1 font-mono text-[11px]">
                    <span className="text-stone-400">Bank Code:</span> <span className="text-stone-950 font-bold">Standard Chartered Pakistan Ltd</span>
                    <span className="text-stone-400">Account Name:</span> <span className="text-stone-950 font-bold">Herbal Elegance Ltd</span>
                    <span className="text-stone-400">IBAN / Number:</span> <span className="text-stone-950 font-bold">PK34 SCB 1088 2940 2209 99</span>
                  </div>
                  <div className="pt-2 space-y-1">
                    <label className="block font-bold text-stone-700 uppercase tracking-widest text-[10px]">Verify Transaction ID *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. SCBL-48029402"
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      className="w-full px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none focus:ring-1 focus:ring-emerald-700"
                    />
                  </div>
                </div>
              )}

              {(paymentMethod === 'easypaisa' || paymentMethod === 'jazzcash') && (
                <div className="space-y-3 text-left">
                  <h4 className="font-bold text-stone-900 border-b pb-1 uppercase tracking-tight">Active {paymentMethod.toUpperCase()} parameters:</h4>
                  <div className="grid grid-cols-2 gap-y-1 font-mono text-[11px]">
                    <span className="text-stone-400">Wallet Name:</span> <span className="text-stone-950 font-bold">Parmeet Dembra</span>
                    <span className="text-stone-400">Mobile Code:</span> <span className="text-stone-950 font-bold">0300 1234567</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <div className="space-y-1">
                      <label className="block font-bold text-stone-700 uppercase tracking-widest text-[10px]">Your Wallet Phone *</label>
                      <input
                        type="tel"
                        required
                        placeholder="03129876543"
                        value={accountNumber}
                        onChange={(e) => setAccountNumber(e.target.value)}
                        className="w-full px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block font-bold text-stone-700 uppercase tracking-widest text-[10px]">TRX Transaction ID *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. TRX-90382901-PK"
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value)}
                        className="w-full px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="space-y-3">
                  <h4 className="font-bold text-stone-900 flex items-center gap-1">🔒 Secure debit/credit Card Form</h4>
                  <div className="space-y-2.5">
                    <div>
                      <label className="block font-bold text-stone-700 uppercase tracking-widest text-[10px] mb-0.5">Card Number</label>
                      <input
                        type="text"
                        required
                        maxLength={19}
                        placeholder="4204 •••• •••• 9028"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        className="w-full px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block font-bold text-stone-700 uppercase tracking-widest text-[10px] mb-0.5">Expiry date</label>
                        <input
                          type="text"
                          required
                          placeholder="MM/YY"
                          maxLength={5}
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          className="w-full px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block font-bold text-stone-700 uppercase tracking-widest text-[10px] mb-0.5">CVV Code</label>
                        <input
                          type="password"
                          required
                          maxLength={3}
                          placeholder="•••"
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          className="w-full px-4 py-2 bg-white border border-stone-200 rounded-lg text-sm text-stone-850 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-stone-900 hover:bg-emerald-800 text-white font-bold py-4 rounded-full text-xs sm:text-sm tracking-wider uppercase transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-1.5"
          >
            <Lock className="w-4 h-4 text-emerald-400" /> Complete Secure Purchase Log
          </button>

        </form>

        {/* RIGHT COLUMN: REPLACEMENT LIST SUMMARY */}
        <div className="lg:col-span-5 space-y-6 text-left">
          <div className="bg-stone-50 border border-stone-200 rounded-3xl p-6 space-y-6">
            <h3 className="font-bold text-stone-950 text-base uppercase border-b border-stone-200 pb-2">Purchase Sourcing Summary</h3>
            
            <ul className="divide-y divide-stone-200 max-h-[300px] overflow-y-auto pr-1">
              {cart.map((item) => (
                <li key={item.product.id} className="flex py-3.5 justify-between">
                  <div>
                    <h5 className="font-bold text-stone-900 text-xs line-clamp-1">{item.product.name}</h5>
                    <span className="text-[10px] text-stone-400 font-mono font-medium">{item.quantity}x @ Rs. {item.product.price} each</span>
                  </div>
                  <span className="font-mono text-stone-900 text-xs font-bold pl-2">Rs. {item.product.price * item.quantity}</span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 border-t border-stone-200 pt-4 text-xs font-medium">
              <div className="flex justify-between">
                <span className="text-stone-400">Subtotal Sourcing:</span>
                <span className="font-mono text-stone-900 font-bold">Rs. {cartTotal}</span>
              </div>
              <div className="flex justify-between text-xs text-emerald-800 font-bold">
                <span>Freight / Delivery:</span>
                <span>Complimentary (Rs. 0)</span>
              </div>
              
              <div className="flex justify-between border-t border-stone-200 pt-4 text-base font-black text-stone-950">
                <span>Grand Total Code:</span>
                <span className="font-mono text-emerald-850">Rs. {cartTotal}</span>
              </div>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 text-[11px] leading-relaxed text-emerald-800">
              <div className="flex items-center gap-2 font-bold mb-1">
                <Gift className="w-4 h-4 text-emerald-700" /> Compliment Active
              </div>
              <span>Your organic wellness comb package contains complimentary botanical styling testers. Ships securely packed within 24 hours.</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};
