import React, { useState } from 'react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
}

export default function ProductDetailModal({
  product,
  onClose,
  onAddToCart,
  onToggleWishlist,
  isWishlisted
}: ProductDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 1500);
  };

  // Generate some cute Congolese culinary suggestions based on the category in French
  const getRecipeTip = (p: Product) => {
    if (p.category === 'vegetables') {
      return "Astuce Pondu (Saka Saka) : Faites mijoter longuement avec du poireau émincé, des oignons frais et liez le tout à l'huile de palme rouge et à la pâte d'arachide. Un délice légendaire de la RDC !";
    }
    if (p.category === 'fruits') {
      return "Astuce Makemba (Plantains) : Découpez en rondelles d'environ 1cm d'épaisseur et faites-les frire dans une huile bien chaude jusqu'à obtenir une belle couleur dorée croustillante !";
    }
    if (p.category === 'beverages') {
      return "Astuce Dégustation : Le jus Tangawisi au gingembre se boit très frais pour un effet dynamisant garanti. Idéal pour accompagner vos grillades Kamundele de l'après-midi !";
    }
    if (p.category === 'snacks') {
      return "Astuce Cuisine de Rue : Dégustez vos brochettes de bœuf Kamundele bien chaudes à la sortie du barbecue, rehaussées d'un zeste de pili-pili fort et accompagnées de chicwangue.";
    }
    return "Astuce Cuisine : Un ingrédient de terroir indispensable pour donner de l'onctuosité et du caractère à vos sauces congolaises traditionnelles.";
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-xs select-none">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="bg-white rounded-[32px] max-w-2xl w-full overflow-hidden shadow-2xl border border-gray-100 relative max-h-[90vh] flex flex-col font-sans"
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-5 right-5 p-2 bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 rounded-full transition-all z-10 w-9 h-9 flex items-center justify-center"
          id="close-modal-btn"
        >
          <i className="fa-solid fa-xmark text-sm"></i>
        </button>

        <div className="overflow-y-auto p-6 md:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            
            {/* Left Image visual */}
            <div className="relative aspect-square rounded-2xl bg-gray-50 overflow-hidden border border-gray-100 flex items-center justify-center">
              <img 
                src={product.image} 
                alt={product.name} 
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              
              {/* Wishlist item banner */}
              <button
                onClick={() => onToggleWishlist(product)}
                className="absolute top-4 right-4 p-2 bg-white/95 text-gray-400 hover:text-m-red hover:scale-105 rounded-full shadow-md backdrop-blur-md transition-all active:scale-95 w-9 h-9 flex items-center justify-center"
              >
                <i className={`${isWishlisted ? 'fa-solid text-m-red' : 'fa-regular'} fa-heart text-base`}></i>
              </button>
            </div>

            {/* Right details content */}
            <div className="flex flex-col text-left justify-between">
              <div>
                <span className="bg-orange-50 text-brand-orange text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-widest font-sans inline-block mb-3">
                  Import Direct • {product.weight}
                </span>

                <h2 className="text-xl sm:text-2xl font-black text-gray-800 tracking-tight font-display leading-tight mb-2">
                  {product.name}
                </h2>

                {/* Rating details */}
                <div className="flex items-center gap-1.5 mb-4">
                  <div className="flex text-amber-500 gap-0.5">
                    <i className="fa-solid fa-star text-xs"></i>
                  </div>
                  <span className="text-xs font-bold text-gray-700">{product.rating.toFixed(1)} / 5</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-xs text-gray-400 font-medium">{product.reviewsCount} avis clients</span>
                </div>

                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-2xl font-black text-gray-950 font-display">${product.price.toFixed(2)}</span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                  )}
                  <span className="text-xs text-m-green font-semibold bg-green-50 px-2 py-0.5 rounded uppercase">En Stock</span>
                </div>

                <p className="text-gray-500 text-[13px] leading-relaxed mb-5 font-sans">
                  {product.description}
                </p>

                {/* Chef Tip banner */}
                <div className="bg-amber-50/70 border-l-4 border-amber-400 rounded-r-xl p-3 mb-5">
                  <p className="text-xs font-bold text-amber-800 uppercase tracking-widest font-display mb-1 flex items-center gap-1.5">
                    <i className="fa-solid fa-lightbulb text-amber-500"></i> Astuce de Chef RDC
                  </p>
                  <p className="text-xs text-amber-900 font-sans leading-relaxed italic">{getRecipeTip(product)}</p>
                </div>
              </div>

              {/* Action and counters */}
              <div className="space-y-4 pt-4 border-t border-dashed border-gray-150">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider font-sans">Quantité</span>
                  <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-gray-55 shrink-0">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-3 py-1.5 font-black hover:bg-gray-200 text-gray-500 text-sm active:scale-90"
                    >
                      -
                    </button>
                    <span className="px-3 py-1.5 text-xs font-extrabold text-gray-800 font-sans min-w-8 text-center">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-3 py-1.5 font-black hover:bg-gray-200 text-gray-500 text-sm active:scale-90"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Total pricing */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-500">Sous-total :</span>
                  <span className="text-lg font-black text-gray-800 font-display">${(product.price * quantity).toFixed(2)}</span>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={handleAdd}
                    className={`flex-1 flex items-center justify-center gap-2 text-white font-bold py-3 px-6 rounded-2xl transition-all shadow-md active:scale-95 ${added ? 'bg-m-green shadow-m-green/20' : 'bg-brand-orange shadow-brand-orange/20 hover:bg-brand-orange/95'}`}
                  >
                    {added ? (
                      <>
                        <i className="fa-solid fa-check text-sm animate-bounce"></i> Ajouté au panier !
                      </>
                    ) : (
                      <>
                        <i className="fa-solid fa-basket-shopping text-sm"></i> Ajouter au panier
                      </>
                    )}
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>
      </motion.div>
    </div>
  );
}
