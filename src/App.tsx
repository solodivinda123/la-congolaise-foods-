import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PromoBanner from './components/PromoBanner';
import ProductGrid from './components/ProductGrid';
import ProductDetailModal from './components/ProductDetailModal';
import CartDrawer from './components/CartDrawer';
import SpecialOffers from './components/SpecialOffers';
import AboutUs from './components/AboutUs';
import Blogs from './components/Blogs';
import Contact from './components/Contact';
import Wishlist from './components/Wishlist';
import Footer from './components/Footer';
import OurBrands from './components/OurBrands';
import { PRODUCTS } from './data';
import { Product, CartItem, TabType } from './types';
import { ShoppingBag, ArrowRight, Heart, Sparkles, Star, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabType>('home');
  const [selectedProduceCategory, setSelectedProduceCategory] = useState<string>('all');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistedIds, setWishlistedIds] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeProductDetail, setActiveProductDetail] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  // Load cart and wishlist from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('mfo_cart');
      if (savedCart) setCartItems(JSON.parse(savedCart));

      const savedWishlist = localStorage.getItem('mfo_wishlist');
      if (savedWishlist) setWishlistedIds(JSON.parse(savedWishlist));
    } catch (e) {
      console.error("Failed to load cache metrics", e);
    }
  }, []);

  // Save cart changes to localStorage
  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    localStorage.setItem('mfo_cart', JSON.stringify(items));
  };

  // Save wishlist changes to localStorage
  const saveWishlist = (ids: string[]) => {
    setWishlistedIds(ids);
    localStorage.setItem('mfo_wishlist', JSON.stringify(ids));
  };

  // Shopping cart operations
  const handleAddToCart = (product: Product, quantity = 1) => {
    const existingIndex = cartItems.findIndex(item => item.product.id === product.id);
    let updatedCart: CartItem[] = [];

    if (existingIndex >= 0) {
      updatedCart = [...cartItems];
      updatedCart[existingIndex].quantity += quantity;
    } else {
      updatedCart = [...cartItems, { product, quantity }];
    }
    saveCart(updatedCart);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveItem(productId);
      return;
    }
    const updated = cartItems.map(item => 
      item.product.id === productId ? { ...item, quantity } : item
    );
    saveCart(updated);
  };

  const handleRemoveItem = (id: string) => {
    const filtered = cartItems.filter(item => item.product.id !== id);
    saveCart(filtered);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  // Wishlist favorite toggles
  const handleToggleWishlist = (product: Product) => {
    let updatedIds: string[] = [];
    if (wishlistedIds.includes(product.id)) {
      updatedIds = wishlistedIds.filter(id => id !== product.id);
    } else {
      updatedIds = [...wishlistedIds, product.id];
    }
    saveWishlist(updatedIds);
  };

  // Gather list of wishlisted products
  const wishlistedProducts = PRODUCTS.filter(p => wishlistedIds.includes(p.id));

  // Category subsets for additional visual sections
  const snacksAndSpices = PRODUCTS.filter(p => p.category === 'snacks' || p.category === 'spices' || p.category === 'beverages');

  // Interactive instant filtered products for search queries
  const searchedProducts = searchQuery.trim()
    ? PRODUCTS.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase()))
    : [];

  return (
    <div className="min-h-screen bg-[#FCFBFA] flex flex-col justify-between selection:bg-brand-orange selection:text-white font-sans text-gray-800">
      
      {/* HEADER WIDGET */}
      <Header
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          // Auto scroll to content on switch to highlight action
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={cartItems.reduce((acc, curr) => acc + curr.quantity, 0)}
        onCartClick={() => setIsCartOpen(true)}
        wishlistCount={wishlistedIds.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        products={PRODUCTS}
        onProductClick={(product) => setActiveProductDetail(product)}
        selectedCategory={selectedProduceCategory}
        setSelectedCategory={setSelectedProduceCategory}
      />

      {/* SEARCH OVERLAY PANEL (IF TYPING ACTIVE) */}
      <AnimatePresence>
        {searchQuery.trim() !== '' && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 text-left w-full flex-1"
          >
            <div className="flex items-center justify-between border-b pb-4 mb-8">
              <h2 className="text-xl font-bold font-display text-gray-800">
                Résultats de recherche pour "{searchQuery}" ({searchedProducts.length})
              </h2>
              <button 
                onClick={() => setSearchQuery('')}
                className="text-xs font-bold text-brand-orange hover:underline uppercase tracking-widest"
              >
                Effacer la recherche
              </button>
            </div>

            {searchedProducts.length === 0 ? (
              <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-gray-150">
                <p className="text-gray-500 font-medium">Aucun produit ne correspond à votre recherche. Vérifiez l'orthographe, ou essayez de chercher "Pondu", "Makemba", "Fumbwa", "Café" ou "Pili-Pili" !</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {searchedProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => setActiveProductDetail(product)}
                    className="group bg-white rounded-3xl border border-gray-100 hover:border-orange-100 p-4 flex flex-col justify-between relative product-card shadow-xs cursor-pointer"
                  >
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleWishlist(product);
                      }}
                      className="absolute top-4 right-4 z-10 p-2 bg-white/95 text-gray-400 hover:text-m-red hover:scale-110 rounded-full shadow-md backdrop-blur-md transition-all active:scale-90"
                    >
                      <Heart size={15} className={wishlistedIds.includes(product.id) ? 'fill-m-red text-m-red' : ''} />
                    </button>

                    <div className="w-full aspect-square rounded-2xl bg-gray-50 overflow-hidden mb-4">
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-103 transition-transform" />
                    </div>

                    <div className="text-left flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-black text-gray-405 uppercase tracking-widest">{product.weight}</span>
                        <h3 className="text-sm font-extrabold text-gray-800 line-clamp-1 font-display mt-0.5">{product.name}</h3>
                      </div>
                      <div className="flex items-center justify-between border-t border-dashed border-gray-100 pt-3 mt-4">
                        <span className="text-base font-black text-gray-950 font-display">${product.price.toFixed(2)}</span>
                        <button 
                          onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                          className="bg-brand-orange p-2 text-white rounded-xl shadow hover:scale-105 active:scale-95 transition-all"
                        >
                          Ajouter
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN VIEW CONTROLLER (ONLY RENDER IF SEARCH TAB NOT ACTIVE) */}
      {searchQuery.trim() === '' && (
        <main className="flex-1">
          {currentTab === 'home' && (
            <div className="animate-in fade-in duration-300">
              
              {/* HERO CAROUSEL BANNER */}
              <PromoBanner />

              {/* CORE VEGETABLES & FRUITS TAB GRID */}
              <ProductGrid
                products={PRODUCTS}
                selectedCategory={selectedProduceCategory}
                setSelectedCategory={setSelectedProduceCategory}
                onAddToCart={(p) => handleAddToCart(p, 1)}
                onToggleWishlist={handleToggleWishlist}
                wishlistedIds={wishlistedIds}
                onProductClick={(p) => setActiveProductDetail(p)}
              />

              {/* BRAND TRUST PARAMETERS FEATURE STRIP */}
              <div className="bg-brand-light-orange border-y border-orange-100 py-10 text-left">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-2xl shadow-xs text-brand-orange shrink-0">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-gray-850 text-sm font-display uppercase tracking-wider">Fraîcheur Absolue Garantie</h4>
                      <p className="text-xs text-gray-500 leading-relaxed font-sans mt-1">
                        Nos feuilles de manioc pilonnées, herbes sauvages maraîchères et légumes frais sont conservés sous atmosphère protectrice pour assurer leur verdeur.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-2xl shadow-xs text-brand-orange shrink-0">
                      <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="text-brand-orange">
                        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-extrabold text-gray-850 text-sm font-display uppercase tracking-wider">Emballage de Sécurité Certifié</h4>
                      <p className="text-xs text-gray-500 leading-relaxed font-sans mt-1">
                        Nos sachets scellés doubles cannelures résistent à la chaleur, préservant nos précieuses huiles de palme aromatiques de toute oxydation.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-white rounded-2xl shadow-xs text-brand-orange shrink-0">
                      <Sparkles size={24} />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-gray-850 text-sm font-display uppercase tracking-wider">Acheminement Direct Régulier</h4>
                      <p className="text-xs text-gray-500 leading-relaxed font-sans mt-1">
                        Les safous, chikwangues fraîches et bananes plantains sont sourcés directement du bassin du Congo et livrés chaque semaine chez vous.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* OUR BRANDS BRAND CAROUSEL SECTION */}
              <OurBrands />

              {/* RECIPE NEWSLETTER BANNER SPOTLIGHT */}
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="bg-gradient-to-r from-[#1A2060] to-[#0F1440] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 text-left border-b-8 border-m-red">
                  
                  {/* Flag Ribbon decor */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/10 blur-3xl rounded-full"></div>
                  
                  <div className="space-y-3 max-w-lg z-10">
                    <span className="bg-m-red text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider">Le Club des Recettes</span>
                    <h2 className="text-2xl sm:text-3xl font-black font-display tracking-tight leading-tight">
                      Maîtrisez les Secrets des Gâteaux Piments Authentiques
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-sans">
                      Notre dernier article de blog vous révèle les proportions exactes et les secrets de friture pour de délicieux gâteaux piments croustillants à la maison.
                    </p>
                  </div>

                  <button
                    onClick={() => setCurrentTab('blogs')}
                    className="bg-[#EA102C] hover:bg-red-600 text-white font-extrabold text-xs sm:text-xs tracking-wider uppercase font-display bg-m-red px-6 py-3.5 rounded-2xl shadow-md shrink-0 hover:scale-102 flex items-center gap-1.5 transition-transform"
                  >
                    Consulter les Recettes <ArrowRight size={14} />
                  </button>
                </div>
              </section>

            </div>
          )}

          {currentTab === 'offers' && (
            <SpecialOffers onAddToCart={handleAddToCart} />
          )}

          {currentTab === 'blogs' && (
            <Blogs />
          )}

          {currentTab === 'about' && (
            <AboutUs />
          )}

          {currentTab === 'contact' && (
            <Contact />
          )}

          {currentTab === 'wishlist' && (
            <Wishlist
              wishlistedProducts={wishlistedProducts}
              onRemoveFromWishlist={handleToggleWishlist}
              onAddToCart={(p) => handleAddToCart(p, 1)}
              onExploreProducts={() => setCurrentTab('home')}
            />
          )}
        </main>
      )}

      {/* FOOTER */}
      <Footer setCurrentTab={setCurrentTab} />

      {/* QUICK VIEW DETAIL MODAL WIDGET */}
      <AnimatePresence>
        {activeProductDetail && (
          <ProductDetailModal
            product={activeProductDetail}
            onClose={() => setActiveProductDetail(null)}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            isWishlisted={wishlistedIds.includes(activeProductDetail.id)}
          />
        )}
      </AnimatePresence>

      {/* SHOPPING CART DRAWER WIDGET */}
      <AnimatePresence>
        {isCartOpen && (
          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            cartItems={cartItems}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
