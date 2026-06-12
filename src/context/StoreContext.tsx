/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, Customer, Banners, SEOConfig, Review } from '../types';

interface StoreContextType {
  products: Product[];
  cart: CartItem[];
  orders: Order[];
  customers: Customer[];
  banners: Banners;
  seo: SEOConfig;
  currentView: string;
  searchQuery: string;
  selectedProductId: string | null;
  currentUser: { email: string; name: string; role: 'admin' | 'customer' } | null;
  wishlist: string[]; // Product IDs
  activeFilter: { priceRange: [number, number]; sortBy: string };
  setSearchQuery: (query: string) => void;
  setCurrentView: (view: string) => void;
  setSelectedProductId: (id: string | null) => void;
  addToCart: (product: Product, quantity?: number) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  login: (email: string, name?: string, role?: 'admin' | 'customer') => boolean;
  logout: () => void;
  registerCustomer: (name: string, email: string, phone: string) => void;
  addOrder: (orderData: Omit<Order, 'id' | 'date' | 'status'>) => Order;
  // Admin functions
  addProduct: (product: Omit<Product, 'id' | 'rating' | 'reviews'>) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  updateProductImage: (id: string, imageBase64: string, index?: number) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  updateBanner: (type: 'hero' | 'marketing' | 'gallery', value: string, index?: number) => void;
  addGalleryImage: (imageBase64: string) => void;
  removeGalleryImage: (index: number) => void;
  updateSEO: (seo: Partial<SEOConfig>) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod-hair-oil',
    name: "Herbal Hair Fall Control Oil",
    price: 850,
    shortDescription: "100% natural formula enriched with rosemary, amla, and bhringraj to stop hair fall and stimulate roots.",
    description: "Nature Meets Care. Formulated from premium quality organic extracts, our Herbal Hair Fall Control Oil provides profound nourishment directly to your hair follicles. It effectively limits rapid shedding, balances scalp oils, combat dandruff, and triggers healthy, dense hair regrowth without dry styling build-up. Completely free of mineral oil, silicones, and synthetic parabens.",
    benefits: [
      "Visibly reduces hair fall within 14 days of regular use",
      "Strengthens hair from follicle roots to fragile ends",
      "Provides relief from itchy, dry scalps and dandruff flaking",
      "Enhances natural hair texture, shine, and thickness"
    ],
    ingredients: [
      "Pure Rosemary Essential Oil",
      "Amla (Indian Gooseberry) Infusion",
      "Organic Bhringraj Extract",
      "Cold-pressed Virgin Coconut Oil",
      "Pure Sesame Seed Oil",
      "Organic Tea Tree Oil",
      "Vitamin E (Tocopherol)"
    ],
    usageInstructions: "Apply a generous amount of oil to your dry scalp & hair strands. Gently massage with your fingertips in soothing circular motions for 5-10 minutes. Leave it on for at least one hour or overnight before rinsing with Herbal Noir Botanical Shampoo.",
    images: ['default-hair-oil'],
    category: "Hair Treatment",
    stock: 45,
    rating: 4.8,
    reviews: [
      { id: 'rev-1', userName: "Amina Khan", rating: 5, comment: "This oil is a lifesaver! My severe hair fall has stopped completely in two weeks. Smell is very herbal and fresh.", date: "2026-05-15" },
      { id: 'rev-2', userName: "Bilal Ahmed", rating: 4, comment: "Excellent oil. Keeps scalp moisturized and non-sticky if washed properly. Highly recommended.", date: "2026-06-01" }
    ],
    isBestSeller: true,
    isNew: false
  },
  {
    id: 'prod-styling-gel',
    name: "Herbal Hair Styling Gel",
    price: 650,
    shortDescription: "Firm all-day hold and organic wet-look shine with cooling Aloe Vera extract and absolutely no alcohol.",
    description: "Keep your hairstyle flawlessly structured without standard stiffness. Enriched with botanical proteins and fresh aloe juice, our Herbal Hair Styling Gel is chemical-free, ensuring your scalp stays clear and flake-free. This unisex formulation moisturizes hair strands, offering a protective barrier against environmental dust while holding styles proudly through demanding days.",
    benefits: [
      "Firm, reliable styling grip without synthetic dry stiffness",
      "100% flake-free formulation that doesn't clog follicles",
      "Enriched with nourishing vitamins to feed daily hair structure",
      "Cleanses out effortlessly with standard warm water"
    ],
    ingredients: [
      "Purified Aloe Vera Gel",
      "Organic Flaxseed Mucilage",
      "Hydrolyzed Soy & Wheat Proteins",
      "Natural Vegetable Glycerin",
      "Chamomile Extract",
      "Natural Herbal Botanical Fragrance"
    ],
    usageInstructions: "Work a dime-sized amount of styling gel completely between your palms. Apply evenly through damp or dry hair, then style with fingers or a styling comb for your desired look.",
    images: ['default-styling-gel'],
    category: "Styling",
    stock: 32,
    rating: 4.6,
    reviews: [
      { id: 'rev-3', userName: "Hamza Malik", rating: 5, comment: "Best gel ever! Doesn't dry out my hair or leave white flakes. My curls stay perfectly in place.", date: "2026-05-28" }
    ],
    isBestSeller: false,
    isNew: true
  },
  {
    id: 'prod-shampoo',
    name: "Herbal Noir Botanical Hair Shampoo",
    price: 450,
    shortDescription: "Gentle daily sulfate-free wash packed with black seed and traditional botanicals for a brilliant dark luster.",
    description: "Revive and purify with our signature Herbal Noir Botanical Hair Shampoo. This luxurious sulfate-free surfactant system relies on traditional botanical extracts like Kalonji (Black Seed), Shikakai, and Reetha. It lifts grease, styling residues, and pollutants safely without stripping your hair's essential protective oils, restoring a deep, natural, healthy dark gloss.",
    benefits: [
      "Sulfate-free, paraben-free and cruelty-free formulation",
      "Infused with black seed nutrients to enrich deep dark hues",
      "Mild cleansing base suitable for sensitive skin and raw scalps",
      "Restores volume, bounciness, and silky movement"
    ],
    ingredients: [
      "Kalonji (Black Seed) Extract",
      "Natural Reetha & Shikakai Pods",
      "Organic Argan Oil",
      "Purified Plant Biotin",
      "Rosemary Leaf Extract",
      "Coco-Glucoside (Natural surfactant)"
    ],
    usageInstructions: "Pump shampoo onto wet hair. Gently massage your scalp in circular pathways to whip up a rich creamy lather. Work down your strands, then rinse away completely with lukewarm water.",
    images: ['default-shampoo'],
    category: "Hair Cleanse",
    stock: 60,
    rating: 4.9,
    reviews: [
      { id: 'rev-4', userName: "Sarah J.", rating: 5, comment: "I am absolutely in love with the Herbal Noir shampoo! My hair feels so clean, soft, and has this amazing rich shine. Smells heavenly.", date: "2026-06-08" },
      { id: 'rev-5', userName: "Zainab Tariq", rating: 5, comment: "Sulfate free is key. It didn't dry my high-porosity hair. Highly recommend getting the larger size if available!", date: "2026-06-11" }
    ],
    isBestSeller: true,
    isNew: false
  },
  {
    id: 'prod-hair-serum',
    name: "Niacinamide 10% + Zinc 1% Hair Serum",
    price: 1200,
    shortDescription: "Scientific scalp therapy concentrated with Niacinamide and Zinc PCA to regulate sebum and bolster hair density.",
    description: "Science meets nature in this advanced scalp therapy. Formulated specifically to optimize the dermal health of your hair, our 10% Niacinamide and 1% Zinc PCA compound deeply fortifies the skin barrier of your head. It reduces excess sebum production, keeps follicle pathways clean, curbs inflammatory responses, and supports a denser, stronger hair shaft environment from the offset.",
    benefits: [
      "Regulates oily scalps and controls greasy buildup",
      "Soothes itchy skin, irritation, and redness around follicles",
      "Clinically structured to strengthen hair flexibility and durability",
      "Increases visible body, depth, and overall volume of hair"
    ],
    ingredients: [
      "Niacinamide (Vitamin B3) 10%",
      "Zinc PCA 1%",
      "Panthenol (Pro-Vitamin B5)",
      "Organic Green Tea Extract",
      "Fresh Aloe Barbadensis Leaf Juice",
      "Vegetable Humectant Glycerin",
      "Pure Aqua Base"
    ],
    usageInstructions: "Shake gently before use. Apply 4-6 drops of premium serum once daily across clean, dry or towel-dried scalp sections. Thoroughly massage in until standard absorption completes. Rest assured, there is no need to rinse this lightweight, water-based serum.",
    images: ['default-hair-serum'],
    category: "Hair Treatment",
    stock: 25,
    rating: 4.7,
    reviews: [
      { id: 'rev-6', userName: "Mariam Sohail", rating: 5, comment: "Amazing scientific formulation! My scalp used to get greasy within a day, now it stays fresh and my hair feels thicker already.", date: "2026-06-05" }
    ],
    isBestSeller: true,
    isNew: true
  }
];

const DEFAULT_SEO: SEOConfig = {
  title: "Herbal Elegance | Nature's Touch for Beautiful Hair",
  metaDescription: "Professional organic hair care formulated to naturally heal, clean, style, and strengthen hair. Made with active botanicals, amla, and rosemary.",
  keywords: "hair oil, hair serum, organic shampoo, botanical styler, herbal elegance, hair fall control",
  ogTitle: "Herbal Elegance - Natural Botanical Hair Care",
  ogDescription: "Stunning herbal formulas designed to address hair shedding, scalp health, and modern styles without chemical damage."
};

const DEFAULT_BANNERS: Banners = {
  hero: 'default-hero',
  marketing: 'default-marketing',
  gallery: ['default-gal-1', 'default-gal-2', 'default-gal-3']
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Navigation & UI States
  const [currentView, setCurrentView] = useState<string>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  // Core Store States loaded from LocalStorage
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('he_products');
    return saved ? JSON.parse(saved) : DEFAULT_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('he_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('he_orders');
    return saved ? JSON.parse(saved) : [];
  });

  const [customers, setCustomers] = useState<Customer[]>(() => {
    const saved = localStorage.getItem('he_customers');
    return saved ? JSON.parse(saved) : [
      { id: 'cust-1', name: 'Amina Khan', email: 'amina@gmail.com', phone: '03001234567', orderCount: 1, joinDate: '2026-01-10' },
      { id: 'cust-2', name: 'Hamza Malik', email: 'hamza@gmail.com', phone: '03129876543', orderCount: 1, joinDate: '2026-02-15' },
    ];
  });

  const [banners, setBanners] = useState<Banners>(() => {
    const saved = localStorage.getItem('he_banners');
    return saved ? JSON.parse(saved) : DEFAULT_BANNERS;
  });

  const [seo, setSeo] = useState<SEOConfig>(() => {
    const saved = localStorage.getItem('he_seo');
    return saved ? JSON.parse(saved) : DEFAULT_SEO;
  });

  const [currentUser, setCurrentUser] = useState<{ email: string; name: string; role: 'admin' | 'customer' } | null>(() => {
    const saved = localStorage.getItem('he_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('he_wishlist');
    return saved ? JSON.parse(saved) : [];
  });

  const [activeFilter, setActiveFilter] = useState<{ priceRange: [number, number]; sortBy: string }>({
    priceRange: [0, 2000],
    sortBy: 'default'
  });

  // Persist to local storage
  useEffect(() => {
    localStorage.setItem('he_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('he_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('he_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('he_customers', JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem('he_banners', JSON.stringify(banners));
  }, [banners]);

  useEffect(() => {
    localStorage.setItem('he_seo', JSON.stringify(seo));
  }, [seo]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('he_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('he_current_user');
    }
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('he_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  // Actions
  const addToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existingIdx = prev.findIndex((item) => item.product.id === product.id);
      if (existingIdx > -1) {
        const nextCart = [...prev];
        nextCart[existingIdx].quantity += quantity;
        return nextCart;
      }
      return [...prev, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.product.id === productId ? { ...item, quantity } : item))
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]
    );
  };

  const login = (email: string, name?: string, role: 'admin' | 'customer' = 'customer'): boolean => {
    // Basic auto login verification
    const emailNorm = email.toLowerCase().trim();
    if (emailNorm === 'admin@herbal.com' || emailNorm === 'admin') {
      setCurrentUser({ email: 'admin@herbal.com', name: 'Store Manager', role: 'admin' });
      return true;
    }

    const matchedCust = customers.find((c) => c.email.toLowerCase().trim() === emailNorm);
    const finalName = name || (matchedCust ? matchedCust.name : 'Loyal Customer');

    if (!matchedCust && name) {
      // Auto register to customers DB
      const newCust: Customer = {
        id: `cust-${Date.now()}`,
        name: finalName,
        email: emailNorm,
        phone: '03000000000',
        orderCount: 0,
        joinDate: new Date().toISOString().split('T')[0]
      };
      setCustomers((prev) => [...prev, newCust]);
    }

    setCurrentUser({ email: emailNorm, name: finalName, role });
    return true;
  };

  const logout = () => setCurrentUser(null);

  const registerCustomer = (name: string, email: string, phone: string) => {
    const emailNorm = email.toLowerCase().trim();
    const existing = customers.find((c) => c.email.toLowerCase().trim() === emailNorm);
    if (existing) return;

    const newCust: Customer = {
      id: `cust-${Date.now()}`,
      name,
      email: emailNorm,
      phone,
      orderCount: 0,
      joinDate: new Date().toISOString().split('T')[0]
    };
    setCustomers((prev) => [...prev, newCust]);
  };

  const addOrder = (orderData: Omit<Order, 'id' | 'date' | 'status'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toISOString().split('T')[0],
      status: 'Pending'
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Update customer Order Count
    const emailNorm = orderData.customerEmail.toLowerCase().trim();
    setCustomers((prev) =>
      prev.map((c) =>
        c.email.toLowerCase().trim() === emailNorm
          ? { ...c, orderCount: c.orderCount + 1 }
          : c
      )
    );

    // Auto register if customer was unknown
    const exists = customers.some((c) => c.email.toLowerCase().trim() === emailNorm);
    if (!exists) {
      registerCustomer(orderData.customerName, orderData.customerEmail, orderData.customerPhone);
    }

    return newOrder;
  };

  // Admin Controls
  const addProduct = (newProductData: Omit<Product, 'id' | 'rating' | 'reviews'>) => {
    const newProduct: Product = {
      ...newProductData,
      id: `prod-${Date.now()}`,
      rating: 5.0,
      reviews: []
    };
    setProducts((prev) => [...prev, newProduct]);
  };

  const updateProduct = (id: string, updated: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  const updateProductImage = (id: string, imageBase64: string, index: number = 0) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === id) {
          const nextImgs = [...p.images];
          nextImgs[index] = imageBase64;
          return { ...p, images: nextImgs };
        }
        return p;
      })
    );
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === id ? { ...o, status } : o))
    );
  };

  const updateBanner = (type: 'hero' | 'marketing' | 'gallery', value: string, index?: number) => {
    setBanners((prev) => {
      const nextBanners = { ...prev };
      if (type === 'hero') {
        nextBanners.hero = value;
      } else if (type === 'marketing') {
        nextBanners.marketing = value;
      } else if (type === 'gallery' && typeof index === 'number') {
        nextBanners.gallery[index] = value;
      }
      return nextBanners;
    });
  };

  const addGalleryImage = (imageBase64: string) => {
    setBanners((prev) => ({
      ...prev,
      gallery: [...prev.gallery, imageBase64]
    }));
  };

  const removeGalleryImage = (index: number) => {
    setBanners((prev) => ({
      ...prev,
      gallery: prev.gallery.filter((_, idx) => idx !== index)
    }));
  };

  const updateSEO = (updatedSEO: Partial<SEOConfig>) => {
    setSeo((prev) => ({ ...prev, ...updatedSEO }));
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        cart,
        orders,
        customers,
        banners,
        seo,
        currentView,
        searchQuery,
        selectedProductId,
        currentUser,
        wishlist,
        activeFilter,
        setSearchQuery,
        setCurrentView,
        setSelectedProductId,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        login,
        logout,
        registerCustomer,
        addOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        updateProductImage,
        updateOrderStatus,
        updateBanner,
        addGalleryImage,
        removeGalleryImage,
        updateSEO
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};
