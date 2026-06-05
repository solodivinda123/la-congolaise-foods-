import React from 'react';
import Logo from './Logo';

export default function Footer({ setCurrentTab }: { setCurrentTab: (tab: any) => void }) {
  return (
    <footer className="w-full bg-slate-900 text-gray-300 font-sans border-t-8 border-brand-orange mt-auto relative selection:bg-brand-orange selection:text-white select-none">
      
      {/* Congolese National Flag Ribbon Proportions */}
      <div className="absolute top-0 left-0 right-0 h-1.5 flex align-middle">
        <div className="bg-[#00A3E0] h-full" style={{ width: '60%' }}></div>
        <div className="bg-[#FFD100] h-full" style={{ width: '10%' }}></div>
        <div className="bg-[#EA102C] h-full" style={{ width: '20%' }}></div>
        <div className="bg-[#FFD100] h-full" style={{ width: '10%' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-10 text-left">
          
          {/* Logo & Info column */}
          <div className="space-y-4">
            <div className="bg-white/95 rounded-2xl p-3 inline-block">
              <Logo className="scale-95" />
            </div>
            <p className="text-xs text-gray-400 leading-relaxed font-sans">
              LA CONGOLAISE Foods Enligne est la première vitrine de vente en ligne en RDC de spécialités culinaires mûries et de qualité, d'huiles de palme aromatiques et de savoureux cafés du Kivu livrés directement à domicile.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-m-yellow font-extrabold bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/5 w-fit">
              <i className="fa-solid fa-shield-halved"></i> Emballages Hermétiques Sécurisés Inspectés
            </div>
          </div>

          {/* Quick Categories list */}
          <div>
            <h4 className="font-extrabold text-white text-sm font-display tracking-wider uppercase mb-4 text-[13px]">Nos Rayons</h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <button onClick={() => setCurrentTab('home')} className="hover:text-brand-orange text-left transition-colors flex items-center gap-1.5">
                  <i className="fa-solid fa-leaf text-brand-orange text-[10px]"></i> Pondu, Fumbwa & Feuilles Maraîchères
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('home')} className="hover:text-brand-orange text-left transition-colors flex items-center gap-1.5">
                  <i className="fa-solid fa-lemon text-brand-orange text-[10px]"></i> Safou Sauvage & Bananes Plantains
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('home')} className="hover:text-brand-orange text-left transition-colors flex items-center gap-1.5">
                  <i className="fa-solid fa-pepper-hot text-brand-orange text-[10px]"></i> Huiles de Palme & Sauces Pili-Pili
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('home')} className="hover:text-brand-orange text-left transition-colors flex items-center gap-1.5">
                  <i className="fa-solid fa-mug-hot text-brand-orange text-[10px]"></i> Cafés du Kivu & Thés d'Altitude
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('home')} className="hover:text-brand-orange text-left transition-colors flex items-center gap-1.5">
                  <i className="fa-solid fa-bowl-food text-brand-orange text-[10px]"></i> Beignets Mikate & Brochettes Kamundele
                </button>
              </li>
            </ul>
          </div>

          {/* Customer Service tabs */}
          <div>
            <h4 className="font-extrabold text-white text-sm font-display tracking-wider uppercase mb-4 text-[13px]">Informations Clients</h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li>
                <button onClick={() => setCurrentTab('offers')} className="hover:text-brand-orange text-left transition-colors flex items-center gap-1.5">
                  <i className="fa-solid fa-tag text-brand-orange text-[10px]"></i> Offres Spéciales & Ventes Flash
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('about')} className="hover:text-brand-orange text-left transition-colors flex items-center gap-1.5">
                  <i className="fa-solid fa-book text-brand-orange text-[10px]"></i> Notre Histoire & Terrois de la RDC
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('blogs')} className="hover:text-brand-orange text-left transition-colors flex items-center gap-1.5">
                  <i className="fa-solid fa-utensils text-brand-orange text-[10px]"></i> Recettes Traditionnelles Congolaises
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('contact')} className="hover:text-brand-orange text-left transition-colors flex items-center gap-1.5">
                  <i className="fa-solid fa-truck text-brand-orange text-[10px]"></i> Acheminements, Tarifs & Service Client
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentTab('wishlist')} className="hover:text-brand-orange text-left transition-colors flex items-center gap-1.5">
                  <i className="fa-solid fa-heart text-brand-orange text-[10px]"></i> Liste des Produits Favoris ({setCurrentTab ? 'Voir' : ''})
                </button>
              </li>
            </ul>
          </div>

          {/* Distribution Center Contacts */}
          <div className="space-y-4">
            <h4 className="font-extrabold text-white text-sm font-display tracking-wider uppercase text-[13px]">Centre de Distribution</h4>
            <div className="space-y-2 text-xs text-gray-400 font-sans font-medium">
              <div className="flex items-start gap-2 text-left">
                <i className="fa-solid fa-location-dot text-brand-orange shrink-0 mt-0.5 text-[14px]"></i>
                <p className="leading-relaxed">15 Boulevard du 30 Juin, Gombe, Kinshasa, RDC</p>
              </div>
              <div className="flex items-center gap-2 text-left">
                <i className="fa-solid fa-envelope text-brand-orange shrink-0 text-[12px]"></i>
                <span className="selection:bg-brand-orange selection:text-white">contact@lacongolaisefoods.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Copy Right and separator */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-medium font-sans">
          <p>© 2026 Édition LA CONGOLAISE Foods Enligne. Tous droits réservés.</p>
          <div className="flex gap-4">
            <a href="https://google.com" target="_blank" rel="noreferrer" className="hover:text-gray-400 flex items-center gap-1">
              Confidentialité <i className="fa-solid fa-arrow-up-right-from-square text-[9px] ml-0.5"></i>
            </a>
            <span className="text-gray-700">|</span>
            <a href="https://google.com" target="_blank" rel="noreferrer" className="hover:text-gray-400 flex items-center gap-1">
              Conditions de Vente <i className="fa-solid fa-arrow-up-right-from-square text-[9px] ml-0.5"></i>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
