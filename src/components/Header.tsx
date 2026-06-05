import React, { useState } from 'react';
import Logo from './Logo';
import { TabType, Product } from '../types';

interface HeaderProps {
  currentTab: TabType;
  setCurrentTab: (tab: TabType) => void;
  cartCount: number;
  onCartClick: () => void;
  wishlistCount: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  products: Product[];
  onProductClick: (product: Product) => void;
  selectedCategory?: string;
  setSelectedCategory?: (category: string) => void;
}

export default function Header({
  currentTab,
  setCurrentTab,
  cartCount,
  onCartClick,
  wishlistCount,
  searchQuery,
  setSearchQuery,
  products,
  onProductClick,
  selectedCategory,
  setSelectedCategory
}: HeaderProps) {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  // Filter search results for instant suggestion dropdown
  const filteredSuggestions = searchQuery.trim() 
    ? products.filter(p => p.name.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 5)
    : [];

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-40 shadow-xs">
      {/* 1. TOP BAR WITH SCROLLING MARQUEE TO THE LEFT (GAUCHE) */}
      <div className="w-full bg-brand-orange text-white text-[13px] font-medium py-2 px-4 sm:px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-3 overflow-hidden">
        <div className="flex items-center gap-3 w-full md:max-w-xl overflow-hidden relative">
          <span className="bg-white text-brand-orange px-2.5 py-0.5 rounded font-black font-display shrink-0 z-10 shadow-sm text-xs">RDC</span>
          <div className="flex-1 overflow-hidden relative h-5 flex items-center bg-brand-orange select-none">
            <div className="animate-marquee-left flex gap-12 text-white/95 font-sans whitespace-nowrap">
              <span>Épicerie de Qualité Livrée Directement à Votre Porte <i className="fa-solid fa-truck-fast ml-2"></i></span>
              <span>Épicerie de Qualité Livrée Directement à Votre Porte <i className="fa-solid fa-box ml-2"></i></span>
              <span>Épicerie de Qualité Livrée Directement à Votre Porte <i className="fa-solid fa-plane-arrival ml-2"></i></span>
              <span>Épicerie de Qualité Livrée Directement à Votre Porte <i className="fa-solid fa-truck-fast ml-2"></i></span>
              <span>Épicerie de Qualité Livrée Directement à Votre Porte <i className="fa-solid fa-box ml-2"></i></span>
              <span>Épicerie de Qualité Livrée Directement à Votre Porte <i className="fa-solid fa-plane-arrival ml-2"></i></span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4 sm:gap-6 divide-x divide-white/20 shrink-0 z-10">
          <div className="flex items-center gap-3">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-amber-200 transition-colors">
              <i className="fa-brands fa-facebook text-[15px]"></i>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-amber-200 transition-colors">
              <i className="fa-brands fa-instagram text-[15px]"></i>
            </a>
          </div>
          
          <div className="flex items-center gap-4 pl-4 font-sans text-xs select-all text-white/90">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <i className="fa-solid fa-envelope text-[12px]"></i>
              contact@lacongolaisefoods.com
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors pl-2">
              <i className="fa-solid fa-phone text-[12px]"></i>
              +243831700110
            </span>
          </div>
        </div>
      </div>

      {/* 2. MAIN HEADER */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between gap-4">
        {/* Logo */}
        <div onClick={() => setCurrentTab('home')} className="cursor-pointer">
          <Logo />
        </div>

        {/* Improved Interactive Search Bar */}
        <div className="flex-1 max-w-2xl relative hidden md:block">
          <div className={`flex items-center bg-gray-100 rounded-full border px-4 py-2.5 transition-all duration-200 ${isSearchFocused ? 'border-brand-orange bg-white shadow-md ring-2 ring-brand-orange/10' : 'border-gray-200'}`}>
            <i className="fa-solid fa-magnifying-glass text-gray-400 mr-2.5 shrink-0 text-[14px]"></i>
            <input
              type="text"
              placeholder="Que recherchez-vous aujourd'hui ?"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
              className="w-full bg-transparent focus:outline-none text-gray-800 text-sm font-sans placeholder-gray-400"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="p-1 hover:bg-gray-200 rounded-full text-gray-400 hover:text-gray-600 transition-colors"
               >
                <i className="fa-solid fa-xmark text-[12px]"></i>
              </button>
            )}
          </div>

          {/* Instant Search Suggestions Box */}
          {isSearchFocused && filteredSuggestions.length > 0 && (
            <div className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-gray-100 py-2.5 z-55 divide-y divide-gray-50 max-h-80 overflow-y-auto animate-in fade-in duration-200">
              <p className="px-4 py-1.5 text-xs font-semibold text-gray-400 uppercase tracking-wider font-sans">Produits Associés</p>
              {filteredSuggestions.map((product) => (
                <div 
                  key={product.id}
                  onClick={() => {
                    onProductClick(product);
                    setSearchQuery('');
                  }}
                  className="flex items-center gap-3 px-4 py-2 hover:bg-orange-50 cursor-pointer transition-colors"
                >
                  <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded-md" />
                  <div>
                    <p className="text-sm font-medium text-gray-800 line-clamp-1">{product.name}</p>
                    <p className="text-xs text-brand-orange font-semibold">${product.price.toFixed(2)} / {product.weight}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* User / Cart widgets (Desktop Only) */}
        <div className="hidden md:flex items-center gap-5 shrink-0">
          {/* User Account Button (Simulated Login) */}
          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 hover:text-brand-orange transition-colors text-gray-700 py-1"
            >
              <div className="p-2 bg-amber-50 rounded-full text-brand-orange w-10 h-10 flex items-center justify-center">
                <i className="fa-solid fa-user text-base"></i>
              </div>
              <div className="text-left leading-none hidden sm:block">
                <p className="text-[11px] text-gray-400 font-sans">Espace Client</p>
                <p className="text-sm font-semibold text-gray-800 font-sans">Connexion / Inscription</p>
              </div>
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 mt-3 w-72 bg-white rounded-2xl shadow-xl border border-gray-100 p-5 z-50 animate-in fade-in slide-in-from-top-3 duration-200">
                <div className="flex items-center justify-between mb-3 border-b border-gray-50 pb-3">
                  <h3 className="font-bold text-gray-800 font-display text-base">Mon Compte</h3>
                  <button onClick={() => setShowProfileMenu(false)} className="text-gray-400 hover:text-gray-600">
                    <i className="fa-solid fa-xmark text-[14px]"></i>
                  </button>
                </div>
                <p className="text-xs text-gray-500 mb-4 font-sans leading-relaxed">Rejoignez le club LA CONGOLAISE pour profiter de promotions exclusives et commander en un clic !</p>
                <div className="space-y-2.5">
                  <button className="w-full bg-brand-orange text-white text-sm font-semibold py-2.5 rounded-xl hover:bg-brand-orange/95 transition-all shadow-sm">
                    Se connecter
                  </button>
                  <button className="w-full bg-gray-55 border border-gray-200 text-gray-700 text-sm font-semibold py-2.5 rounded-xl hover:bg-gray-100 transition-all">
                    Créer un compte
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Cart Button */}
          <button
            onClick={onCartClick}
            className="relative flex items-center justify-center p-2.5 bg-brand-orange text-white rounded-full hover:bg-brand-orange/95 hover:scale-105 active:scale-95 transition-all shadow-md shadow-brand-orange/20 w-11 h-11"
          >
            <i className="fa-solid fa-basket-shopping text-base"></i>
            {cartCount > 0 ? (
              <span className="absolute -top-1.5 -right-1.5 bg-m-green text-white text-[11px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white animate-pulse font-sans">
                {cartCount}
              </span>
            ) : (
              <span className="absolute -top-1.5 -right-1.5 bg-m-green text-white text-[11px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white font-sans">
                0
              </span>
            )}
          </button>
        </div>

        {/* Mobile Right Icons (Matches Screenshot details exactly!) */}
        <div className="flex md:hidden items-center gap-3 shrink-0">
          {/* Mobile Search Input Toggler */}
          <button 
            onClick={() => {
              setShowMobileSearch(!showMobileSearch);
              if (mobileMenuOpen) setMobileMenuOpen(false);
            }}
            className={`p-1.5 text-gray-500 hover:text-brand-orange transition-colors duration-150 ${showMobileSearch ? 'text-brand-orange' : ''}`}
            aria-label="Search items"
          >
            <i className="fa-solid fa-magnifying-glass text-[20px]"></i>
          </button>

          {/* Mobile Cart Button with transparent backgrounds and green badges */}
          <button
            onClick={onCartClick}
            className="relative flex items-center justify-center p-1.5 text-brand-orange hover:scale-105 transition-all"
            aria-label="Open Cart"
          >
            <i className="fa-solid fa-basket-shopping text-[24px]"></i>
            <span className="absolute -top-1 -right-1.5 bg-[#00A551] text-white text-[10px] font-black w-[17px] h-[17px] flex items-center justify-center rounded-full border-2 border-white font-sans select-none">
              {cartCount}
            </span>
          </button>

          {/* Hamburger Menu Toggle */}
          <button
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
              if (showMobileSearch) setShowMobileSearch(false);
            }}
            className="p-1.5 text-gray-600 hover:text-brand-orange transition-colors"
            aria-label="Toggle menu"
          >
            <i className="fa-solid fa-bars text-[24px]"></i>
          </button>
        </div>
      </div>

      {/* Mobile Search input (Toggled dynamically) */}
      {showMobileSearch && (
        <div className="px-4 pb-4 md:hidden animate-in fade-in slide-in-from-top-1.5 duration-150">
          <div className="flex items-center bg-gray-50 rounded-full border border-gray-200 px-4 py-2 bg-slate-50">
            <i className="fa-solid fa-magnifying-glass text-gray-400 mr-2 shrink-0 text-[13px]"></i>
            <input
              type="text"
              placeholder="Rechercher des produits..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent focus:outline-none text-gray-800 text-xs font-sans placeholder-gray-400"
              autoFocus
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="text-gray-450 hover:text-gray-700 ml-1.5">
                <i className="fa-solid fa-xmark text-xs"></i>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Full-width Hamburger Mobile Menu Panel (Displays when menu is opened) */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white py-4 px-4 space-y-4 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150 select-none">
          {/* Main Tab Links */}
          <div className="flex flex-col gap-1">
            <p className="px-3 py-1 text-[10px] font-extrabold text-brand-orange uppercase tracking-wider font-sans">Navigation principale</p>
            {[
              { id: 'home', label: 'Accueil', icon: 'fa-house' },
              { id: 'offers', label: 'Offres Spéciales', icon: 'fa-tag' },
              { id: 'blogs', label: 'Actualités', icon: 'fa-newspaper' },
              { id: 'about', label: 'À Propos', icon: 'fa-circle-info' },
              { id: 'contact', label: 'Contact', icon: 'fa-envelope' },
              { id: 'wishlist', label: 'Favoris', icon: 'fa-heart' },
            ].map((tab) => {
              const isActive = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => {
                    setCurrentTab(tab.id as TabType);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2.5 rounded-xl font-bold font-display uppercase tracking-wider text-xs flex items-center justify-between transition-colors ${isActive ? 'text-brand-orange bg-brand-orange/5' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <span className="flex items-center gap-2.5">
                    <i className={`fa-solid ${tab.icon} text-sm ${isActive ? 'text-brand-orange' : 'text-gray-400'}`}></i>
                    {tab.label}
                  </span>
                  {tab.id === 'wishlist' && wishlistCount > 0 && (
                    <span className="bg-m-red text-white text-[10px] px-2 py-0.5 rounded-full font-black font-sans">{wishlistCount}</span>
                  )}
                  <i className="fa-solid fa-chevron-right text-[10px] text-gray-300"></i>
                </button>
              );
            })}
          </div>

          {/* Categories for Mobile */}
          <div className="border-t border-gray-100 pt-3 flex flex-col gap-1">
            <p className="px-3 py-1 text-[10px] font-extrabold text-brand-orange uppercase tracking-wider font-sans">Catégories de Produits</p>
            <button 
              onClick={() => { setCurrentTab('home'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-xl text-xs text-gray-700 hover:bg-brand-orange/5 font-medium transition-colors flex items-center gap-2.5"
            >
              <i className="fa-solid fa-leaf text-m-green text-xs"></i> Légumes Chauds & Herbes
            </button>
            <button 
              onClick={() => { setCurrentTab('home'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-xl text-xs text-gray-700 hover:bg-brand-orange/5 font-medium transition-colors flex items-center gap-2.5"
            >
              <i className="fa-solid fa-lemon text-brand-orange text-xs"></i> Fruits Exotiques Frais
            </button>
            <button 
              onClick={() => { setCurrentTab('home'); setMobileMenuOpen(false); }}
              className="w-full text-left px-3 py-2 rounded-xl text-xs text-gray-700 hover:bg-brand-orange/5 font-medium transition-colors flex items-center gap-2.5"
            >
              <i className="fa-solid fa-pepper-hot text-brand-orange text-xs"></i> Currys, Épices & Pâtes
            </button>
          </div>

          {/* Account/Registration hooks */}
          <div className="border-t border-gray-100 pt-3">
            <p className="px-3 py-1 text-[10px] font-extrabold text-brand-orange uppercase tracking-wider font-sans mb-1.5">Espace Client</p>
            <div className="bg-gray-50 rounded-xl p-3 flex flex-col gap-2">
              <p className="text-[11px] text-gray-500 leading-relaxed font-sans">Rejoignez le club LA CONGOLAISE pour des réductions exclusives et des commandes express.</p>
              <div className="grid grid-cols-2 gap-2 mt-1">
                <button className="bg-brand-orange text-white text-xs font-bold py-2 rounded-lg hover:bg-brand-orange/95 transition-all text-center">
                  Connexion
                </button>
                <button className="bg-white border border-gray-200 text-gray-700 text-xs font-bold py-2 rounded-lg hover:bg-gray-100 transition-all text-center">
                  S'inscrire
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. CATEGORY NAVIGATION BAR */}
      <div className="border-t border-gray-100 bg-white shadow-inner hidden md:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-3 py-1">
          {/* Categories Megamenu Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setCategoryDropdownOpen(!categoryDropdownOpen)}
              className="flex items-center gap-3 bg-brand-orange/5 hover:bg-brand-orange/10 text-brand-orange px-5 py-3 rounded-t-xl md:rounded-xl font-bold text-sm tracking-wide transition-all border border-brand-orange/10 w-full md:w-auto"
            >
              <i className="fa-solid fa-bars text-[14px]"></i>
              <span className="font-display uppercase">Toutes les catégories</span>
              <i className={`fa-solid fa-chevron-down text-[12px] ml-1 transition-transform duration-300 ${categoryDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {categoryDropdownOpen && (
              <div className="absolute left-0 mt-1 md:mt-2 w-64 bg-white rounded-2xl shadow-xl border border-gray-100 py-3 z-50 divide-y divide-gray-50 transition-all animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider font-sans">Produits Frais</div>
                <button 
                  onClick={() => { setCurrentTab('home'); setSelectedCategory?.('vegetables'); setCategoryDropdownOpen(false); }}
                  className="w-full text-left px-5 py-2.5 text-sm text-gray-700 hover:bg-brand-orange/5 hover:text-brand-orange font-medium transition-colors flex items-center gap-2"
                >
                  <i className="fa-solid fa-leaf text-m-green text-[10px]"></i> Légumes Chauds & Herbes Fraîches
                </button>
                <button 
                  onClick={() => { setCurrentTab('home'); setSelectedCategory?.('fruits'); setCategoryDropdownOpen(false); }}
                  className="w-full text-left px-5 py-2.5 text-sm text-gray-700 hover:bg-brand-orange/5 hover:text-brand-orange font-medium transition-colors flex items-center gap-2"
                >
                  <i className="fa-solid fa-lemon text-brand-orange text-[10px]"></i> Fruits Exotiques Frais
                </button>
                <div className="px-4 py-2 text-xs font-bold text-gray-400 uppercase tracking-wider font-sans">Épicerie & Snacks</div>
                <button 
                  onClick={() => { setCurrentTab('home'); setSelectedCategory?.('spices'); setCategoryDropdownOpen(false); }}
                  className="w-full text-left px-5 py-2.5 text-sm text-gray-700 hover:bg-brand-orange/5 hover:text-brand-orange font-medium transition-colors flex items-center gap-2"
                >
                  <i className="fa-solid fa-pepper-hot text-brand-orange text-[10px]"></i> Épices, Pili-Pili & Huiles de Palme
                </button>
                <button 
                  onClick={() => { setCurrentTab('home'); setSelectedCategory?.('beverages'); setCategoryDropdownOpen(false); }}
                  className="w-full text-left px-5 py-2.5 text-sm text-gray-700 hover:bg-brand-orange/5 hover:text-brand-orange font-medium transition-colors flex items-center gap-2"
                >
                  <i className="fa-solid fa-mug-hot text-brand-orange text-[10px]"></i> Grands Cafés Biologiques du Kivu
                </button>
                <button 
                  onClick={() => { setCurrentTab('home'); setSelectedCategory?.('snacks'); setCategoryDropdownOpen(false); }}
                  className="w-full text-left px-5 py-2.5 text-sm text-gray-700 hover:bg-brand-orange/5 hover:text-brand-orange font-medium transition-colors flex items-center gap-2"
                >
                  <i className="fa-solid fa-bowl-food text-brand-orange text-[10px]"></i> Beignets Mikate & Grillades Kamundele
                </button>
              </div>
            )}
          </div>

          {/* Central Tabs Navigation */}
          <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto py-1 scrollbar-none">
            {[
              { id: 'home', label: 'Accueil' },
              { id: 'offers', label: 'Offres' },
              { id: 'blogs', label: 'Recettes & Blog' },
              { id: 'about', label: 'Qui Sommes-Nous' },
              { id: 'contact', label: 'Contact' },
              { id: 'wishlist', label: 'Favoris' },
            ].map((tab) => {
              const isActive = currentTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setCurrentTab(tab.id as TabType)}
                  className={`px-4 py-2.5 text-[13px] font-bold tracking-wider rounded-lg transition-all shrink-0 font-display uppercase flex items-center gap-1.5 ${isActive ? 'text-brand-orange bg-brand-orange/5 shadow-xs' : 'text-gray-500 hover:text-brand-orange hover:bg-orange-50/40'}`}
                >
                  {tab.id === 'offers' && <i className="fa-solid fa-tag text-brand-orange text-[11px]" />}
                  {tab.id === 'wishlist' && (
                    <i className={`fa-heart ${wishlistCount > 0 ? 'fa-solid text-m-red' : 'fa-regular'} text-[11px]`} />
                  )}
                  {tab.label}
                  {tab.id === 'wishlist' && wishlistCount > 0 && (
                    <span className="bg-m-red text-white text-[10px] px-1.5 py-0.5 rounded-full font-black font-sans leading-none">{wishlistCount}</span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Trust Rating reviews */}
          <div className="flex items-center gap-2 text-xs py-2 md:py-0 text-gray-600 font-sans border-t border-dashed border-gray-150 md:border-none">
            <span className="font-extrabold text-gray-800 text-sm">4.3</span>
            <div className="flex items-center text-m-green gap-0.5">
              <i className="fa-solid fa-star text-[11px]"></i>
              <i className="fa-solid fa-star text-[11px]"></i>
              <i className="fa-solid fa-star text-[11px]"></i>
              <i className="fa-solid fa-star text-[11px]"></i>
              <i className="fa-regular fa-star text-[11px] text-gray-300"></i>
            </div>
            <span className="text-gray-500 font-medium font-sans">avis vérifiés</span>
          </div>
        </div>
      </div>
    </header>
  );
}
