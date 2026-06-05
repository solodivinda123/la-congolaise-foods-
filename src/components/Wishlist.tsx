import React from 'react';
import { Heart, Plus, Trash2 } from 'lucide-react';
import { Product } from '../types';

interface WishlistProps {
  wishlistedProducts: Product[];
  onRemoveFromWishlist: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onExploreProducts: () => void;
}

export default function Wishlist({
  wishlistedProducts,
  onRemoveFromWishlist,
  onAddToCart,
  onExploreProducts
}: WishlistProps) {
  return (
    <div className="bg-white py-12 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        
        <h1 className="text-2xl font-black text-gray-800 tracking-tight uppercase font-display mb-2 flex items-center gap-2">
          <Heart size={21} className="text-m-red fill-m-red" />
          MES PRODUITS FAVORIS ({wishlistedProducts.length})
        </h1>
        <p className="text-sm text-gray-450 mb-8 font-sans">
          Mettez de côté les saveurs tropicales que vous adorez pour les commander facilement en un clic lors de votre prochaine visite !
        </p>

        {wishlistedProducts.length === 0 ? (
          <div className="text-center py-20 bg-gray-55 rounded-3xl border border-dashed border-gray-100 flex flex-col items-center">
            <div className="p-5 bg-red-50 text-m-red rounded-full mb-4">
              <Heart size={36} />
            </div>
            <h3 className="text-lg font-bold text-gray-700 font-display">Votre Liste de Favoris est Vide</h3>
            <p className="text-gray-400 text-sm max-w-sm mt-1 mb-6 leading-relaxed font-sans">
              Parcourez notre Pondu frais pilé, nos bananes plantains Makemba et nos grands cafés bio de Kivu pour composer un délicieux panier !
            </p>
            <button
              onClick={onExploreProducts}
              className="bg-brand-orange hover:bg-brand-orange/95 text-white font-bold px-6 py-2.5 rounded-xl text-xs sm:text-sm shadow"
            >
              Découvrir nos Produits
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlistedProducts.map((product) => (
              <div 
                key={product.id}
                className="flex items-center gap-4 p-4 rounded-2xl border border-gray-150 bg-white hover:border-emerald-200 transition-colors"
                id={`wishlist-card-${product.id}`}
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-20 h-20 object-cover rounded-xl border border-gray-50 shrink-0" 
                />

                <div className="flex-1 min-w-0">
                  <span className="text-[10px] text-gray-400 font-black uppercase tracking-widest block mb-0.5">{product.weight}</span>
                  <h3 className="text-sm font-extrabold text-gray-800 line-clamp-1 font-display leading-tight">{product.name}</h3>
                  <p className="text-sm font-black text-gray-900 mt-1 mb-2">${product.price.toFixed(2)}</p>

                  <div className="flex items-center gap-2">
                    {/* Add to basket */}
                    <button
                      onClick={() => onAddToCart(product)}
                      className="flex-1 bg-brand-orange/10 hover:bg-brand-orange text-brand-orange hover:text-white px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 shrink-0"
                    >
                      <Plus size={13} strokeWidth={3} /> Ajouter
                    </button>

                    {/* Delete item */}
                    <button
                      onClick={() => onRemoveFromWishlist(product)}
                      className="p-1.5 border border-gray-200 text-gray-400 hover:text-m-red hover:bg-red-50 rounded-xl transition-colors shrink-0"
                      title="Supprimer"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
