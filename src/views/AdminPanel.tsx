/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ProductImage } from '../components/ProductImage';
import { Plus, Trash2, Edit, Save, ShoppingCart, Users, Image as ImageIcon, Search, Check, RefreshCw, Settings, ShieldAlert, Sparkles, AlertCircle } from 'lucide-react';
import { Product } from '../types';

export const AdminPanel: React.FC = () => {
  const {
    products,
    orders,
    customers,
    banners,
    seo,
    addProduct,
    updateProduct,
    deleteProduct,
    updateProductImage,
    updateOrderStatus,
    updateBanner,
    updateSEO
  } = useStore();

  const [activeTab, setActiveTab] = useState<'products' | 'orders' | 'customers' | 'banners' | 'seo'>('products');
  
  // Product Edit/Add State
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [isAddingNew, setIsAddingNew] = useState(false);

  // Form Fields for Products
  const [prodName, setProdName] = useState('');
  const [prodPrice, setProdPrice] = useState(100);
  const [prodCategory, setProdCategory] = useState('Hair Treatment');
  const [prodStock, setProdStock] = useState(50);
  const [prodShortDesc, setProdShortDesc] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodBenefits, setProdBenefits] = useState('');
  const [prodIngredients, setProdIngredients] = useState('');
  const [prodUsage, setProdUsage] = useState('');

  // SEO Form Fields
  const [seoTitle, setSeoTitle] = useState(seo.title);
  const [seoMetaDesc, setSeoMetaDesc] = useState(seo.metaDescription);
  const [seoKeywords, setSeoKeywords] = useState(seo.keywords);
  const [seoOgTitle, setSeoOgTitle] = useState(seo.ogTitle);
  const [seoOgDesc, setSeoOgDesc] = useState(seo.ogDescription);
  const [seoSaved, setSeoSaved] = useState(false);

  // Filter criteria for admin tables
  const [queryProducts, setQueryProducts] = useState('');
  const [queryOrders, setQueryOrders] = useState('');

  // Settle active product editing variables
  const handleEditProductClick = (p: Product) => {
    setEditingProductId(p.id);
    setProdName(p.name);
    setProdPrice(p.price);
    setProdCategory(p.category);
    setProdStock(p.stock);
    setProdShortDesc(p.shortDescription);
    setProdDesc(p.description);
    setProdBenefits(p.benefits.join('\n'));
    setProdIngredients(p.ingredients.join('\n'));
    setProdUsage(p.usageInstructions);
    setIsAddingNew(false);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodName || prodPrice <= 0) {
      alert("Please specify a valid product description.");
      return;
    }

    const compiledData = {
      name: prodName.trim(),
      price: Number(prodPrice),
      category: prodCategory.trim(),
      stock: Number(prodStock),
      shortDescription: prodShortDesc.trim(),
      description: prodDesc.trim(),
      benefits: prodBenefits.split('\n').map(b => b.trim()).filter(Boolean),
      ingredients: prodIngredients.split('\n').map(i => i.trim()).filter(Boolean),
      usageInstructions: prodUsage.trim(),
    };

    if (isAddingNew) {
      addProduct({
        ...compiledData,
        images: ['default-hair-oil'] // default illustration is added
      });
      setIsAddingNew(false);
      alert("✅ New Botanical Formulation Sourced Successfully!");
    } else if (editingProductId) {
      updateProduct(editingProductId, compiledData);
      setEditingProductId(null);
      alert("✅ Product Details Updated!");
    }

    // Reset Form Fields
    clearForm();
  };

  const handleStartAddProduct = () => {
    clearForm();
    setIsAddingNew(true);
    setEditingProductId(null);
  };

  const clearForm = () => {
    setProdName('');
    setProdPrice(500);
    setProdCategory('Hair Treatment');
    setProdStock(30);
    setProdShortDesc('');
    setProdDesc('');
    setProdBenefits('');
    setProdIngredients('');
    setProdUsage('');
  };

  const handleSaveSEO = (e: React.FormEvent) => {
    e.preventDefault();
    updateSEO({
      title: seoTitle,
      metaDescription: seoMetaDesc,
      keywords: seoKeywords,
      ogTitle: seoOgTitle,
      ogDescription: seoOgDesc
    });
    setSeoSaved(true);
    setTimeout(() => setSeoSaved(false), 3000);
  };

  // Filtered lists
  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(queryProducts.toLowerCase()) ||
    p.category.toLowerCase().includes(queryProducts.toLowerCase())
  );

  const filteredOrders = orders.filter(o =>
    o.id.toLowerCase().includes(queryOrders.toLowerCase()) ||
    o.customerName.toLowerCase().includes(queryOrders.toLowerCase()) ||
    o.customerEmail.toLowerCase().includes(queryOrders.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in space-y-10 pb-16">
      
      {/* Visual Header */}
      <div className="bg-[#151E14] text-white p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-left shadow-md border border-emerald-950">
        <div className="space-y-1">
          <span className="text-xs text-emerald-400 font-mono uppercase tracking-widest flex items-center gap-1.5 font-bold">
            <ShieldAlert className="w-4 h-4 animate-pulse" /> Authorized Session
          </span>
          <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">E-Commerce Admin Panel</h1>
          <p className="text-stone-300 text-xs sm:text-sm">Manage inventory catalog, direct payments status, CRM customer rosters, visual banners, and organic SEO tags.</p>
        </div>
        <div className="bg-emerald-900 border border-emerald-700 px-3 py-1.5 rounded-xl text-xs font-mono font-bold text-center">
          ⚡ Store Manager
        </div>
      </div>

      {/* DASH PANEL NAVIGATION BAR */}
      <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-2">
        {[
          { id: 'products', label: 'Inventory & CRUD', icon: ShoppingCart },
          { id: 'orders', label: 'Invoices & Orders', icon: Plus },
          { id: 'customers', label: 'CRM Customer List', icon: Users },
          { id: 'banners', label: 'Banners & Media', icon: ImageIcon },
          { id: 'seo', label: 'SEO & Meta Config', icon: Settings },
        ].map((tab) => {
          const TabIcon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id as any); setEditingProductId(null); setIsAddingNew(false); }}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-500 hover:bg-stone-50 hover:text-stone-950'
              }`}
            >
              <TabIcon className="w-4 h-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* DYNAMIC SCREEN VIEWPORT */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 text-left shadow-xs">
        
        {/* 1. PRODUCTS MANAGEMENT TAB */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            
            {/* CRUD Controls top */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="relative flex-1 max-w-sm">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={queryProducts}
                  onChange={(e) => setQueryProducts(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-250 py-2 pl-4 pr-10 text-xs rounded-full text-stone-800 focus:outline-none"
                />
                <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 w-4 h-4" />
              </div>

              {!isAddingNew && !editingProductId && (
                <button
                  onClick={handleSaveProduct}
                  type="button"
                  onClickCapture={handleStartAddProduct}
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-bold py-2 px-5 rounded-full text-xs uppercase flex items-center gap-1 shadow cursor-pointer whitespace-nowrap self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" /> Add Formulation Product
                </button>
              )}
            </div>

            {/* Editing / Creating Form */}
            {(isAddingNew || editingProductId) && (
              <form onSubmit={handleSaveProduct} className="bg-stone-50 border border-stone-200 rounded-2xl p-6 space-y-6 animate-fade-in text-xs">
                <div className="flex justify-between items-center border-b pb-2">
                  <h3 className="font-bold text-stone-900 text-sm uppercase flex items-center gap-1.5">
                    <Sparkles className="w-4.5 h-4.5 text-emerald-800" />
                    {isAddingNew ? 'Add New Product Formula' : `Edit Product parameters`}
                  </h3>
                  <button
                    type="button"
                    onClick={() => { setIsAddingNew(false); setEditingProductId(null); }}
                    className="text-stone-500 hover:text-stone-800 font-bold hover:underline cursor-pointer"
                  >
                    Cancel / Discard
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Product Title *</label>
                    <input
                      type="text"
                      required
                      placeholder="Herbal Hair Styling Gel"
                      value={prodName}
                      onChange={(e) => setProdName(e.target.value)}
                      className="w-full bg-white border border-stone-200 py-2 px-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Price (Rs.) *</label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={prodPrice}
                      onChange={(e) => setProdPrice(Number(e.target.value))}
                      className="w-full bg-white border border-stone-200 py-2 px-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Stock Count *</label>
                    <input
                      type="number"
                      required
                      min={0}
                      value={prodStock}
                      onChange={(e) => setProdStock(Number(e.target.value))}
                      className="w-full bg-white border border-stone-200 py-2 px-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Category Category</label>
                    <input
                      type="text"
                      required
                      placeholder="Styling, Treatment, Cleanse"
                      value={prodCategory}
                      onChange={(e) => setProdCategory(e.target.value)}
                      className="w-full bg-white border border-stone-200 py-2 px-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Short Visual Sub-headline *</label>
                    <input
                      type="text"
                      required
                      placeholder="Nature meets care. Formulated with amla..."
                      value={prodShortDesc}
                      onChange={(e) => setProdShortDesc(e.target.value)}
                      className="w-full bg-white border border-stone-200 py-2 px-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">Full Narrative / Description</label>
                  <textarea
                    rows={4}
                    value={prodDesc}
                    onChange={(e) => setProdDesc(e.target.value)}
                    className="w-full bg-white border border-stone-200 py-2 px-3 rounded text-sm focus:outline-none focus:ring-1 focus:ring-emerald-700 text-stone-805"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-[#3B4A37] uppercase tracking-wider mb-1">Benefits (one per line) *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Reduce hair fall within 14 days&#10;Strengthens scalp tissue"
                      value={prodBenefits}
                      onChange={(e) => setProdBenefits(e.target.value)}
                      className="w-full bg-white border border-stone-200 py-2 px-3 rounded text-xs focus:outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[#3B4A37] uppercase tracking-wider mb-1">Clinical Ingredients (one per line) *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Pure Rosemary oil&#10;Amla extract"
                      value={prodIngredients}
                      onChange={(e) => setProdIngredients(e.target.value)}
                      className="w-full bg-white border border-stone-200 py-2 px-3 rounded text-xs focus:outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-[#3B4A37] uppercase tracking-wider mb-1">Usage Instructions *</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Apply a small amount to wet hair, lather..."
                      value={prodUsage}
                      onChange={(e) => setProdUsage(e.target.value)}
                      className="w-full bg-white border border-stone-200 py-2 px-3 rounded text-xs focus:outline-none font-sans"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="bg-stone-900 border border-black hover:bg-emerald-950 text-white font-bold py-3.5 px-6 rounded-full text-xs uppercase cursor-pointer transition-all shadow text-center w-full block tracking-widest font-mono"
                >
                  Confirm and Commit Changes
                </button>
              </form>
            )}

            {/* Products Inventory List */}
            <div className="overflow-x-auto border border-stone-200 rounded-2xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200 text-stone-500 font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">Photo</th>
                    <th className="py-3 px-4">Product Name</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4 text-center">Stock</th>
                    <th className="py-3 px-4 text-center">Stars</th>
                    <th className="py-3 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-stone-50/50">
                      <td className="py-3 px-4">
                        <div className="w-16 h-16 rounded border border-stone-200 bg-white p-1 relative group">
                          {/* Real-time image replacement triggers right on hover or click */}
                          <ProductImage
                            imageKey={p.images[0]}
                            alt={p.name}
                            editable={true}
                            onImageReplace={(base64) => updateProductImage(p.id, base64)}
                            className="w-full h-full object-contain"
                          />
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-bold text-stone-900 text-sm">{p.name}</div>
                        <div className="text-[10px] text-stone-400 line-clamp-1 truncate max-w-xs">{p.shortDescription}</div>
                      </td>
                      <td className="py-3 px-4 capitalize text-stone-500">{p.category}</td>
                      <td className="py-3 px-4 font-mono font-bold text-emerald-800 text-sm">Rs. {p.price}</td>
                      <td className="py-3 px-4 text-center font-mono">
                        <span className={`font-bold ${p.stock <= 5 ? 'text-red-600' : 'text-stone-700'}`}>{p.stock}</span>
                      </td>
                      <td className="py-3 px-4 text-center font-bold text-amber-500">{p.rating} ★</td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEditProductClick(p)}
                            className="p-1.5 border border-stone-200 hover:border-stone-850 hover:bg-stone-50 text-stone-700 rounded-lg cursor-pointer flex items-center gap-1"
                            title="Edit Product Fields"
                          >
                            <Edit className="w-3.5 h-3.5" /> Edit
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Do you reside to delete completely: ${p.name}?`)) {
                                deleteProduct(p.id);
                              }
                            }}
                            className="p-1.5 border border-rose-250 hover:bg-rose-50 text-rose-600 rounded-lg cursor-pointer flex items-center gap-1"
                            title="Remove Product completely"
                          >
                            <Trash2 className="w-3.5 h-3.5" /> Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl text-emerald-800 text-xs flex gap-2 leading-relaxed">
              <AlertCircle className="w-4 h-4 shrink-0 text-emerald-700 mt-0.5" />
              <span>
                <strong>💡 Interactive Image Replacement Guide:</strong> To replace or upload photos for any product directly inside this admin table, simply hover over the product thumbnail inside the <strong>Photo</strong> column and click <strong>"Drop or click to replace"</strong>. Drag in any local JPG, PNG, or WEBP file to updates. It updates instantly in the catalog view without breaking CSS alignments!
              </span>
            </div>

          </div>
        )}

        {/* 2. ORDERS MANAGEMENT TAB */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-stone-900 text-base uppercase">Manage Customer Invoices</h3>
              <div className="relative w-64">
                <input
                  type="text"
                  placeholder="Search invoices... ID, name"
                  value={queryOrders}
                  onChange={(e) => setQueryOrders(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-250 py-1.5 pl-3 pr-8 rounded text-xs focus:outline-none"
                />
                <Search className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              </div>
            </div>

            {filteredOrders.length === 0 ? (
              <div className="py-12 text-center text-stone-400 border border-dashed rounded-2xl">
                <span>No matching purchases logged currently.</span>
              </div>
            ) : (
              <div className="overflow-x-auto border border-stone-200 rounded-2xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-stone-50 border-b border-stone-200 text-stone-400 font-bold uppercase tracking-wider">
                      <th className="py-3 px-4">Order Code</th>
                      <th className="py-3 px-4">Customer Details</th>
                      <th className="py-3 px-4">Sourced Items</th>
                      <th className="py-3 px-4">Address & Whatsapp</th>
                      <th className="py-3 px-4 text-right">Sum total</th>
                      <th className="py-3 px-4 text-center">Dispatch Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {filteredOrders.map((o) => (
                      <tr key={o.id} className="hover:bg-stone-50/50">
                        <td className="py-4 px-4 font-bold font-mono text-stone-900">{o.id}</td>
                        <td className="py-4 px-4 space-y-0.5">
                          <div className="font-semibold text-stone-850">{o.customerName}</div>
                          <div className="text-[10px] text-stone-400">{o.customerEmail}</div>
                        </td>
                        <td className="py-4 px-4 whitespace-nowrap">
                          <ul className="space-y-0.5">
                            {o.items.map((item, idx) => (
                              <li key={idx}>- {item.productName} ({item.quantity}x)</li>
                            ))}
                          </ul>
                        </td>
                        <td className="py-4 px-4 max-w-xs space-y-0.5">
                          <div className="text-stone-605 truncate" title={o.shippingAddress}>{o.shippingAddress}</div>
                          <div className="text-[10px] text-emerald-800 font-bold font-mono">{o.customerPhone}</div>
                        </td>
                        <td className="py-4 px-4 text-right font-mono font-bold text-emerald-800 text-sm">Rs. {o.totalAmount}</td>
                        <td className="py-4 px-4 text-center">
                          <select
                            value={o.status}
                            onChange={(e) => updateOrderStatus(o.id, e.target.value as any)}
                            className="bg-stone-50 border border-stone-200 rounded px-2.5 py-1 text-[11px] font-bold text-stone-700 focus:ring-1 focus:ring-emerald-700"
                          >
                            <option value="Pending">🕒 Pending</option>
                            <option value="Confirmed">✓ Confirmed</option>
                            <option value="Shipped">🚚 Shipped</option>
                            <option value="Delivered">🎁 Delivered</option>
                            <option value="Cancelled">❌ Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* 3. CUSTOMER MANAGEMENT (CRM) TAB */}
        {activeTab === 'customers' && (
          <div className="space-y-6">
            <h3 className="font-bold text-stone-905 text-base uppercase">Registered CRM Directory</h3>

            <div className="overflow-x-auto border border-stone-200 rounded-2xl">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200 text-stone-400 font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">Buyer Name</th>
                    <th className="py-3 px-4">Contact Email</th>
                    <th className="py-3 px-4">WhatsApp SMS</th>
                    <th className="py-3 px-4 text-center">Purchase Orders</th>
                    <th className="py-3 px-4">Engagement Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100 text-stone-700">
                  {customers.map((c) => (
                    <tr key={c.id}>
                      <td className="py-4 px-4 font-bold text-stone-900">{c.name}</td>
                      <td className="py-4 px-4 font-mono">{c.email}</td>
                      <td className="py-4 px-4 font-mono text-emerald-850 font-bold">{c.phone}</td>
                      <td className="py-4 px-4 text-center font-bold font-mono text-stone-900">{c.orderCount}</td>
                      <td className="py-4 px-4 text-stone-400 font-mono">{c.joinDate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. BANNER MANAGEMENT MEDIA TAB */}
        {activeTab === 'banners' && (
          <div className="space-y-8">
            <div className="border-b pb-2">
              <h3 className="font-bold text-stone-900 text-base uppercase">Media & Brand Banners Manager</h3>
              <p className="text-stone-500 text-xs mt-1">Replace store background screens, promotional offer banners, or visual catalog grids. Keep layouts seamless with native crops.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Hero Banner Box */}
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-3">
                <h4 className="font-bold text-stone-900 text-xs uppercase font-mono">1. Primary Landing Hero Banner</h4>
                <div className="h-44 rounded-xl overflow-hidden bg-white border border-stone-150">
                  <ProductImage
                    imageKey={banners.hero}
                    alt="Active Hero Banner"
                    editable={true}
                    onImageReplace={(base64) => updateBanner('hero', base64)}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-[10px] text-stone-400 leading-relaxed">Recommended dimensions: 1200x480px. Drop a JPG, PNG, or WEBP. Converts and saves instantly inside Local Storage.</p>
              </div>

              {/* Promo Marketing Box */}
              <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 space-y-3">
                <h4 className="font-bold text-stone-900 text-xs uppercase font-mono">2. Landscape discount Promo Banner</h4>
                <div className="h-44 rounded-xl overflow-hidden bg-white border border-stone-150">
                  <ProductImage
                    imageKey={banners.marketing}
                    alt="Active Promo Banner"
                    editable={true}
                    onImageReplace={(base64) => updateBanner('marketing', base64)}
                    className="w-full h-full object-cover animate-fade-in"
                  />
                </div>
                <p className="text-[10px] text-stone-400 leading-relaxed">Best matching: High-contrast landscape ratios. Serves as a checkout promotional voucher banner across the home footers.</p>
              </div>
            </div>

            {/* Gallery Images uploads */}
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-6 space-y-4">
              <div className="flex justify-between items-center border-b pb-1">
                <h4 className="font-bold text-stone-900 text-xs uppercase font-mono">3. Organic Quality Sourcing Gallery (3 cards)</h4>
                <span className="text-[10px] text-stone-400">Allows replacement inside any gallery slot</span>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {banners.gallery.map((gal, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="h-44 rounded-xl overflow-hidden border border-stone-200 bg-white p-1">
                      <ProductImage
                        imageKey={gal}
                        alt={`Gallery ${idx + 1}`}
                        editable={true}
                        onImageReplace={(base64) => updateBanner('gallery', base64, idx)}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <span className="block text-center text-[10px] text-stone-400 uppercase font-mono font-bold">Gallery Slot {idx + 1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 5. SEO SETTINGS CONFIGURATOR */}
        {activeTab === 'seo' && (
          <form onSubmit={handleSaveSEO} className="space-y-6">
            <div className="border-b pb-2">
              <h3 className="font-bold text-stone-900 text-base uppercase">Search Engine Optimization (SEO)</h3>
              <p className="text-stone-500 text-xs mt-1">Control standard meta descriptions, browser page headlines (Head Title tag), and index words to improve ranking.</p>
            </div>

            {seoSaved && (
              <div className="bg-emerald-50 border border-emerald-100 text-emerald-800 p-3 rounded-lg text-xs font-bold animate-fade-in">
                ✓ SEO Metadata settings modified successfully! Saved parameters of your store are updated.
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="space-y-1.5">
                <label className="block font-bold text-stone-700 uppercase tracking-widest text-[10px]">Browser Headline Title Tag</label>
                <input
                  type="text"
                  required
                  value={seoTitle}
                  onChange={(e) => setSeoTitle(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 py-2 px-3 rounded text-stone-800 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block font-bold text-stone-700 uppercase tracking-widest text-[10px]">Index Keywords (comma separated)</label>
                <input
                  type="text"
                  value={seoKeywords}
                  onChange={(e) => setSeoKeywords(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 py-2 px-3 rounded text-stone-800 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1.5 text-xs">
              <label className="block font-bold text-stone-700 uppercase tracking-widest text-[10px]">Standard Page Meta Description</label>
              <textarea
                rows={3}
                required
                value={seoMetaDesc}
                onChange={(e) => setSeoMetaDesc(e.target.value)}
                className="w-full bg-stone-50 border border-stone-200 py-2 px-3 rounded text-stone-800 focus:outline-none font-sans"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t pt-4 text-xs">
              <div className="space-y-1.5">
                <label className="block font-bold text-stone-700 uppercase tracking-widest text-[10px]">OpenGraph Sharing Headline (og:title)</label>
                <input
                  type="text"
                  value={seoOgTitle}
                  onChange={(e) => setSeoOgTitle(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 py-2 px-3 rounded text-stone-800 focus:outline-none"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block font-bold text-stone-700 uppercase tracking-widest text-[10px]">OpenGraph Sharing Description (og:description)</label>
                <input
                  type="text"
                  value={seoOgDesc}
                  onChange={(e) => setSeoOgDesc(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 py-2 px-3 rounded text-stone-800 focus:outline-none"
                />
              </div>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="bg-stone-900 hover:bg-stone-800 text-white font-bold py-2.5 px-6 rounded-full text-xs uppercase tracking-widest font-mono cursor-pointer"
              >
                Save SEO Settings
              </button>
            </div>
          </form>
        )}

      </div>

    </div>
  );
};
