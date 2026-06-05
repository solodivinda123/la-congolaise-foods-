import React, { useState, useEffect } from 'react';
import { Tag, Sparkles, Clock, Copy, Check, Percent, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface SpecialOffersProps {
  onAddToCart: (product: Product, quantity?: number) => void;
}

export default function SpecialOffers({ onAddToCart }: SpecialOffersProps) {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 45, seconds: 12 });

  // Count down timer simulation
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.seconds - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 }; // reset
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 1800);
  };

  const bevProduct = PRODUCTS.find(p => p.id === 'bev-1');
  const plantainProduct = PRODUCTS.find(p => p.id === 'fruit-1');

  return (
    <div className="bg-white py-12 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        
        {/* Banner Section with Live Countdown */}
        <div className="bg-gradient-to-r from-brand-orange to-amber-600 rounded-3xl p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 mb-12 shadow-lg">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2 text-yellow-300 font-black tracking-widest text-xs uppercase">
              <Sparkles size={16} className="animate-pulse" />
              VENTES FLASH EXCLUSIVES
            </div>
            <h1 className="text-2xl sm:text-4xl font-black font-display tracking-tight leading-tight">
              Festival de Promotions de LA CONGOLAISE
            </h1>
            <p className="text-sm text-orange-50 leading-relaxed font-sans mt-2">
              Obtenez 10% de réduction supplémentaire sur toutes nos boissons artisanales, cafés du Kivu et produits maraîchers aujourd'hui. Aucun minimum de commande requis !
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20 flex flex-col items-center shrink-0 w-full sm:w-auto">
            <span className="text-xs font-bold tracking-widest text-orange-200 uppercase mb-2 flex items-center gap-1.5 font-sans">
              <Clock size={13} /> L'OFFRE EXPIRE DANS
            </span>
            <div className="flex gap-2.5 font-mono text-xl sm:text-2xl font-black text-white">
              <div className="bg-black/20 p-2.5 rounded-lg min-w-14 text-center">{String(timeLeft.hours).padStart(2, '0')}h</div>
              <span className="self-center">:</span>
              <div className="bg-black/20 p-2.5 rounded-lg min-w-14 text-center">{String(timeLeft.minutes).padStart(2, '0')}m</div>
              <span className="self-center">:</span>
              <div className="bg-black/20 p-2.5 rounded-lg min-w-14 text-center">{String(timeLeft.seconds).padStart(2, '0')}s</div>
            </div>
          </div>
        </div>

        {/* Coupon Cards row */}
        <h2 className="text-xl font-bold text-gray-800 tracking-tight font-display uppercase mb-6 flex items-center gap-2">
          <Percent size={18} className="text-brand-orange" /> CODES PROMO ACTIFS
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {[
            {
              code: "KIVUCOFFEE10",
              discount: "10% DE REMISE",
              title: "Remise Spéciale Café Kivu",
              desc: "Profitez de 10% de réduction pour toute commande de grand café de spécialité arabica."
            },
            {
              code: "PONDUVEG10",
              discount: "10% DE REMISE",
              title: "Remise Panier Pondu",
              desc: "Économisez 10% sur vos feuilles de Pondu pilé frais ou vos feuilles de Fumbwa sauvage."
            },
            {
              code: "KINSHASATRAN",
              discount: "LIVR. OFFERTE",
              title: "Livraison Locale Gombe",
              desc: "Livraison à Gombe ou Kinshasa offerte pour tout achat de Makemba plantains."
            }
          ].map((coupon) => (
            <div 
              key={coupon.code}
              className="bg-white rounded-2xl border border-gray-150 p-5 flex flex-col justify-between hover:border-orange-205 transition-colors relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-brand-orange/10 font-black text-[13px] text-brand-orange px-4 py-1.5 rounded-bl-xl font-display">
                {coupon.discount}
              </div>

              <div>
                <h3 className="font-extrabold text-gray-800 text-sm font-display mb-1">{coupon.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed font-sans mb-4 pr-16">{coupon.desc}</p>
              </div>

              <div className="flex items-center justify-between border-t border-dashed border-gray-150 pt-3.5">
                <span className="font-mono text-xs font-bold bg-gray-55 px-3 py-1.5 rounded-lg text-gray-700 border border-gray-100 select-all">
                  {coupon.code}
                </span>

                <button
                  onClick={() => handleCopy(coupon.code)}
                  className="p-2 bg-brand-orange/5 hover:bg-brand-orange text-brand-orange hover:text-white rounded-xl transition-all active:scale-95 text-xs font-bold"
                  id={`copy-${coupon.code}`}
                >
                  {copiedCode === coupon.code ? (
                    <span className="flex items-center gap-1"><Check size={14} /> Copié !</span>
                  ) : (
                    <span className="flex items-center gap-1"><Copy size={14} /> Copier</span>
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Bundle Buys section */}
        <h2 className="text-xl font-bold text-gray-800 tracking-tight font-display uppercase mb-6 flex items-center gap-2">
          <Tag size={18} className="text-brand-orange" /> PACKS & ASSORTIMENTS POPULAIRES
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Bundle 1 */}
          <div className="bg-gray-55 border border-gray-150 p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row gap-6 justify-between items-center text-left">
            <div className="space-y-2 flex-1">
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase">Meilleure vente</span>
              <h3 className="text-lg font-black font-display text-gray-800">Pack Découverte Kin-Kivu</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-sans">
                Contient 2x sachets de Café de Spécialité du Kivu (250g) et 2x bouteilles de Jus Tangawisi Artisanal. Expérience gustative d'exception !
              </p>
              <div className="flex items-baseline gap-2 pt-2">
                <span className="text-xl font-black text-gray-900">$12.50</span>
                <span className="text-xs text-gray-400 line-through">$13.80</span>
              </div>
            </div>
            {bevProduct && (
              <button
                onClick={() => {
                  onAddToCart(bevProduct, 2);
                }}
                className="bg-brand-orange hover:bg-brand-orange/95 text-white font-bold p-3.5 sm:px-5 sm:py-3 rounded-2xl shadow-md text-xs sm:text-xs tracking-wider uppercase font-display shrink-0 hover:scale-102 flex items-center gap-1.5"
                id="buy-bev-bundle"
              >
                Ajouter le pack <ArrowRight size={14} />
              </button>
            )}
          </div>

          {/* Bundle 2 */}
          <div className="bg-gray-55 border border-gray-150 p-6 sm:p-8 rounded-3xl flex flex-col sm:flex-row gap-6 justify-between items-center text-left">
            <div className="space-y-2 flex-1">
              <span className="bg-blue-105 text-blue-800 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase bg-blue-50">Assortiment Equateur</span>
              <h3 className="text-lg font-black font-display text-gray-800">Duo de Bananes Plantains (Makemba)</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-sans">
                Un assortiment de plantains mûres prêtes à être cuites et de safous sauvages d'une douceur extraordinaire !
              </p>
              <div className="flex items-baseline gap-2 pt-2">
                <span className="text-xl font-black text-gray-900">$5.50</span>
                <span className="text-xs text-gray-400 line-through">$5.98</span>
              </div>
            </div>
            {plantainProduct && (
              <button
                onClick={() => {
                  onAddToCart(plantainProduct, 2);
                }}
                className="bg-brand-orange hover:bg-brand-orange/95 text-white font-bold p-3.5 sm:px-5 sm:py-3 rounded-2xl shadow-md text-xs sm:text-xs tracking-wider uppercase font-display shrink-0 hover:scale-102 flex items-center gap-1.5"
                id="buy-plantain-bundle"
              >
                Ajouter le pack <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
