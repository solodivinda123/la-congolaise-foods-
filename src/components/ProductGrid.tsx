import React from 'react';
import { Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ProductGridProps {
  products: Product[];
  selectedCategory: string;
  setSelectedCategory: (category: string) => void;
  onAddToCart: (product: Product) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistedIds: string[];
  onProductClick: (product: Product) => void;
}

export default function ProductGrid({
  products,
  selectedCategory,
  setSelectedCategory,
  onAddToCart,
  onToggleWishlist,
  wishlistedIds,
  onProductClick
}: ProductGridProps) {
  // Let's filter fresh produce for this section or general view
  const displayProducts = products.filter(p => {
    if (selectedCategory === 'all') {
      return p.category === 'vegetables' || p.category === 'fruits' || p.category === 'spices';
    }
    return p.category === selectedCategory;
  });

  return (
    <div className="w-full py-12 bg-white select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-gray-150 pb-5 mb-8 gap-4">
          <h2 className="text-2xl font-black text-gray-800 tracking-tight uppercase font-display flex items-center gap-2.5">
            <span className="flex gap-1 shrink-0">
              <span className="w-1.5 h-6 bg-brand-orange rounded-full"></span>
              <span className="w-1.5 h-6 bg-[#00A551] rounded-full"></span>
            </span>
            FRUITS, LÉGUMES & ÉPICES
          </h2>

          {/* Dynamic Tabs matching image style */}
          <div className="flex items-center gap-6 text-sm font-bold tracking-wider font-display shrink-0 overflow-x-auto scrollbar-none pb-1 sm:pb-0">
            {[
              { id: 'all', label: 'TOUS LES PRODUITS' },
              { id: 'vegetables', label: 'LÉGUMES' },
              { id: 'fruits', label: 'FRUITS' },
              { id: 'spices', label: 'ÉPICES' }
            ].map((tab) => {
              const isActive = selectedCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setSelectedCategory(tab.id)}
                  className={`relative py-1 cursor-pointer transition-colors ${isActive ? 'text-brand-orange' : 'text-gray-400 hover:text-gray-600'}`}
                  id={`tab-${tab.id}`}
                >
                  {tab.label}
                  {isActive && (
                    <motion.div 
                      layoutId="activeUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-brand-orange"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Grid Panel */}
        {displayProducts.length === 0 ? (
          <div className="text-center py-16 bg-gray-55 rounded-2xl border border-dashed border-gray-250">
            <i className="fa-solid fa-basket-shopping text-5xl text-gray-300 mb-3 block"></i>
            <p className="text-gray-500 font-medium text-sm">Aucun produit disponible dans cette catégorie pour le moment !</p>
          </div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {displayProducts.map((product) => {
                const isWishlisted = wishlistedIds.includes(product.id);
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    key={product.id}
                    className="group bg-white rounded-3xl border border-gray-100 hover:border-emerald-200/85 p-4 flex flex-col justify-between relative product-card shadow-xs cursor-pointer hover:shadow-xl transition-all overflow-hidden"
                  >
                    
                    {/* Background food watermark image covering the card at exactly 50% opacity */}
                    {/* Grayscale, high-brightness, high-contrast filters keeps it faint, elegant, and readable while meeting the exact 50% opacity instruction! */}
                    <div 
                      className="absolute inset-0 z-0 bg-cover bg-center opacity-50 pointer-events-none transition-all duration-300 filter grayscale contrast-[0.06] brightness-[1.85] group-hover:scale-105" 
                      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1543083505-590d22e47853?w=350&auto=format&fit=crop&q=40')` }}
                    />

                    {/* Badge top elements */}
                    <div className="absolute top-4 left-4 z-10 flex flex-col gap-1">
                      {product.isNew && (
                        <span className="bg-m-green text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
                          NOUVEAU
                        </span>
                      )}
                      {product.originalPrice && (
                        <span className="bg-m-red text-white text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
                          PROMO ESPÈCE
                        </span>
                      )}
                    </div>

                    {/* Interaction Hearts Overlay */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product);
                      }}
                      className="absolute top-4 right-4 z-10 p-2 bg-white/95 text-gray-400 hover:text-m-red hover:scale-110 rounded-full shadow-md backdrop-blur-md transition-all active:scale-90 w-8 h-8 flex items-center justify-center animate-none"
                      id={`wishlist-btn-${product.id}`}
                    >
                      <i className={`fa-heart ${isWishlisted ? 'fa-solid text-m-red' : 'fa-regular text-gray-400'} text-xs`} />
                    </button>

                    {/* Image Area */}
                    <div 
                      onClick={() => onProductClick(product)}
                      className="relative w-full aspect-square bg-gray-55 rounded-2xl overflow-hidden mb-4 group-hover:scale-[1.01] transition-transform z-10"
                    >
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      
                      {/* Hover Overlay Button */}
                      <div className="absolute inset-0 bg-black/15 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                        <span className="bg-white text-gray-800 text-xs font-bold px-4 py-2 rounded-full shadow-xl flex items-center gap-1.5 hover:bg-brand-orange hover:text-white transition-colors">
                          <i className="fa-solid fa-eye text-xs"></i> Voir plus
                        </span>
                      </div>
                    </div>

                    {/* Content Details */}
                    <div className="flex-1 flex flex-col text-left z-10">
                      <span className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-1 font-sans">{product.weight}</span>
                      
                      <h3 
                        onClick={() => onProductClick(product)}
                        className="text-[14px] font-extrabold text-gray-800 line-clamp-2 hover:text-brand-orange transition-colors font-display mb-2 leading-tight flex-1"
                      >
                        {product.name}
                      </h3>

                      {/* Ratings stars */}
                      <div className="flex items-center gap-1.5 mb-3.5">
                        <div className="flex items-center text-amber-500">
                          <i className="fa-solid fa-star text-[10px]" />
                        </div>
                        <span className="text-xs font-extrabold text-gray-700">{product.rating.toFixed(1)}</span>
                        <span className="text-xs text-gray-400">({product.reviewsCount})</span>
                      </div>

                      {/* Bottom Footer Price & Add */}
                      <div className="flex items-center justify-between mt-auto pt-2.5 border-t border-dashed border-gray-100 group-hover:border-emerald-200 transition-colors duration-300">
                        <div className="flex flex-col">
                          {product.originalPrice && (
                            <span className="text-xs text-gray-400 line-through leading-none mb-1">${product.originalPrice.toFixed(2)}</span>
                          )}
                          <span className="text-lg font-black text-gray-950 group-hover:text-[#00A551] leading-none font-display transition-colors duration-300">
                            ${product.price.toFixed(2)}
                          </span>
                        </div>

                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onAddToCart(product);
                          }}
                          className="bg-[#00A551] hover:scale-110 text-white rounded-2xl shadow-sm hover:shadow-md transition-all active:scale-95 duration-300 shrink-0 w-10 h-10 flex items-center justify-center relative overflow-hidden group/btn"
                          id={`add-btn-${product.id}`}
                        >
                          {/* Creative gradient shine overlay on button hover */}
                          <span className="absolute inset-0 bg-gradient-to-tr from-[#00A551] to-emerald-400 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300 z-0" />
                          <i className="fa-solid fa-plus text-sm relative z-10 transition-transform duration-300 group-hover/btn:rotate-90"></i>
                        </button>
                      </div>

                    </div>

                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

      </div>
    </div>
  );
}
