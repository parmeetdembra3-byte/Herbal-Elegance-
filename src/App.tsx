/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useLayoutEffect } from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';

// Core structural views
import { HomeView } from './views/HomeView';
import { ShopView } from './views/ShopView';
import { ProductDetailView } from './views/ProductDetailView';
import { AboutView } from './views/AboutView';
import { ContactView } from './views/ContactView';
import { WholesaleView } from './views/WholesaleView';
import { AccountView } from './views/AccountView';
import { CheckoutView } from './views/CheckoutView';
import { AdminPanel } from './views/AdminPanel';

const LayoutViewWrapper: React.FC = () => {
  const { currentView, seo } = useStore();

  // Dynamically update document title upon routing switches
  useLayoutEffect(() => {
    document.title = seo.title || 'HERBAL ELEGANCE - Nature\'s Touch for Beautiful Hair';
    
    // Add meta description update if elements exist
    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) {
      descEl.setAttribute('content', seo.metaDescription || '');
    }

    // Scroll to top immediately upon switching views for native page navigation
    window.scrollTo({ top: 0, behavior: 'instant' as any });
  }, [currentView, seo.title, seo.metaDescription]);

  const renderActiveScreen = () => {
    switch (currentView) {
      case 'home':
        return <HomeView />;
      case 'shop':
        return <ShopView />;
      case 'product-detail':
        return <ProductDetailView />;
      case 'about':
        return <AboutView />;
      case 'contact':
        return <ContactView />;
      case 'wholesale':
        return <WholesaleView />;
      case 'account':
        return <AccountView />;
      case 'checkout':
        return <CheckoutView />;
      case 'admin':
        return <AdminPanel />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div id="app-viewport-root" className="min-h-screen bg-[#FCFAF7] text-stone-900 font-sans flex flex-col justify-between">
      
      {/* 1. BRAND GLOBAL NAVIGATION HEADER */}
      <Header />

      {/* 2. DYNAMIC SCROLL CONTAINER VIEWPORT */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-0 sm:px-4 lg:px-6">
        {renderActiveScreen()}
      </main>

      {/* 3. COHESIVE SECURE FOOTER BANNER */}
      <Footer />

    </div>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <LayoutViewWrapper />
    </StoreProvider>
  );
}
