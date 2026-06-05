import React, { useState } from 'react';
import { CartItem, Product } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, count: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'shipping' | 'complete'>('cart');
  const [fullName, setFullName] = useState('');
  const [ukAddress, setUkAddress] = useState('');
  const [postcode, setPostcode] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, curr) => acc + (curr.product.price * curr.quantity), 0);
  const shippingThreshold = 35; // $35 for free shipping
  const remainingForFreeShipping = shippingThreshold - subtotal;
  const shippingCost = subtotal >= shippingThreshold || subtotal === 0 ? 0 : 3.99;
  const total = subtotal + shippingCost;

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !ukAddress || !postcode) return;

    // Contruire le message WhatsApp contenant le panier complet
    const orderItemsText = cartItems
      .map(item => `• *${item.quantity}x* ${item.product.name} (${item.product.weight}) - $${(item.product.price * item.quantity).toFixed(2)}`)
      .join('\n');

    const message = `🇨🇬 *Nouvelle Commande - La Congolaise Foods*\n\n` +
      `👤 *Client :* ${fullName}\n` +
      `📍 *Adresse de livraison :* ${ukAddress}, ${postcode}\n\n` +
      `📦 *Produits commandés :*\n${orderItemsText}\n\n` +
      `💵 *Sous-total :* $${subtotal.toFixed(2)}\n` +
      `🚚 *Frais de livraison :* ${shippingCost === 0 ? 'Offerte (Gratuit)' : `$${shippingCost.toFixed(2)}`}\n` +
      `💰 *Total à payer à la livraison :* $${total.toFixed(2)}\n\n` +
      `Veuillez confirmer la préparation de mon colis. Merci !`;

    const whatsappUrl = `https://wa.me/243831700110?text=${encodeURIComponent(message)}`;

    // Redirection WhatsApp
    try {
      window.open(whatsappUrl, '_blank');
    } catch (err) {
      window.location.href = whatsappUrl;
    }

    setCheckoutStep('complete');
  };

  const resetCheckout = () => {
    setCheckoutStep('cart');
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 select-none">
      {/* Backdrop */}
      <div onClick={onClose} className="absolute inset-0 bg-black/55 backdrop-blur-xs" />

      {/* Drawer content panel */}
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col z-10 font-sans"
      >
        
        {/* Step Header */}
        <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-amber-50/45">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-brand-orange text-white rounded-lg w-8 h-8 flex items-center justify-center">
              <i className="fa-solid fa-basket-shopping text-sm"></i>
            </span>
            <span className="text-base font-black text-gray-800 tracking-tight font-display uppercase">
              {checkoutStep === 'cart' && `Mon Panier (${cartItems.length})`}
              {checkoutStep === 'shipping' && 'Adresse de Livraison'}
              {checkoutStep === 'complete' && 'Commande Confirmée !'}
            </span>
          </div>
          <button 
            onClick={onClose} 
            className="p-1.5 bg-gray-100 hover:bg-gray-200 text-gray-500 rounded-lg hover:text-gray-800 transition-colors"
            id="close-cart-drawer"
          >
            <i className="fa-solid fa-xmark text-sm"></i>
          </button>
        </div>

        {/* Dynamic Cart States */}
        <div className="flex-1 overflow-y-auto">
          {checkoutStep === 'cart' && (
            <div className="p-5 flex flex-col h-full justify-between">
              
              {/* Product Lists */}
              {cartItems.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
                  <div className="p-6 bg-brand-orange/5 rounded-full mb-4">
                    <i className="fa-solid fa-basket-shopping text-5xl text-brand-orange"></i>
                  </div>
                  <h3 className="text-lg font-bold text-gray-700 font-display">Votre Panier est Vide</h3>
                  <p className="text-gray-400 text-sm max-w-xs mt-1 mb-8">Ajoutez des délices de notre boutique, des beignets Mikate dorés ou du bon café arabica du Kivu !</p>
                  <button 
                    onClick={onClose}
                    className="bg-brand-orange hover:bg-brand-orange/95 text-white font-bold px-6 py-2.5 rounded-xl text-sm transition-all"
                  >
                    Découvrir nos rayons
                  </button>
                </div>
              ) : (
                <div className="flex-1 space-y-4 pr-1 text-left">
                  
                  {/* Dynamic Free Shipping Bar */}
                  <div className="bg-[#FFF8E7] border border-amber-200/50 rounded-2xl p-4 flex items-start gap-3">
                    <i className="fa-solid fa-gift text-brand-orange shrink-0 mt-0.5 text-lg"></i>
                    <div className="flex-1 text-left">
                      {remainingForFreeShipping > 0 ? (
                        <>
                          <p className="text-xs font-black text-amber-900 font-sans">
                            Ajoutez <span className="text-brand-orange text-sm font-black">${remainingForFreeShipping.toFixed(2)}</span> pour bénéficier de la livraison OFFERTE !
                          </p>
                          <div className="w-full bg-amber-200 h-2 rounded-full mt-2 overflow-hidden">
                            <div 
                              className="bg-brand-orange h-2 rounded-full transition-all duration-500"
                              style={{ width: `${Math.min(100, (subtotal / shippingThreshold) * 100)}%` }}
                            />
                          </div>
                        </>
                      ) : (
                        <p className="text-xs font-black text-m-green flex items-center gap-1.5 font-display">
                          <i className="fa-solid fa-wand-magic-sparkles text-sm animate-spin"></i> Félicitations ! Votre livraison en RDC est offerte !
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Scrollable list items */}
                  <div className="space-y-3.5 mt-4">
                    {cartItems.map((item) => (
                      <div 
                        key={item.product.id}
                        className="flex items-center gap-3 p-3.5 rounded-2xl border border-gray-100 bg-white shadow-xs hover:border-emerald-200 transition-colors"
                      >
                        <img 
                          src={item.product.image} 
                          alt={item.product.name} 
                          className="w-16 h-16 object-cover rounded-xl border border-gray-50 shrink-0" 
                        />
                        
                        <div className="flex-1 text-left min-w-0">
                          <span className="text-[10px] text-gray-400 uppercase font-black tracking-widest leading-none block mb-1">{item.product.weight}</span>
                          <h4 className="text-xs sm:text-sm font-extrabold text-gray-800 line-clamp-1 leading-tight mb-2 font-display">{item.product.name}</h4>
                          
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-black text-gray-900">${item.product.price.toFixed(2)}</span>
                            
                            {/* Quantity edits */}
                            <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden bg-gray-55 shrink-0 scale-95">
                              <button 
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                                className="px-2 py-1 font-bold hover:bg-gray-200 text-gray-500 text-xs"
                              >
                                -
                              </button>
                              <span className="px-2.5 py-1 text-xs font-black text-gray-800 font-sans min-w-6 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                                className="px-2 py-1 font-bold hover:bg-gray-200 text-gray-500 text-xs"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* Remove trash trigger */}
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-2 text-gray-400 hover:text-m-red hover:bg-red-50 rounded-full transition-colors self-start rotate-0 hover:rotate-6 active:scale-95 shrink-0"
                          id={`remove-cart-item-${item.product.id}`}
                        >
                          <i className="fa-solid fa-trash-can text-sm"></i>
                        </button>
                      </div>
                    ))}
                  </div>

                </div>
              )}

              {/* Total calculations block */}
              {cartItems.length > 0 && (
                <div className="border-t border-gray-150 pt-4 mt-6 bg-white space-y-3.5">
                  <div className="space-y-1.5 text-sm text-gray-500 font-sans font-medium">
                    <div className="flex justify-between">
                      <span>Sous-total du panier :</span>
                      <span className="font-bold text-gray-800">${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Frais de livraison :</span>
                      <span className="font-bold text-gray-800">
                        {shippingCost === 0 ? (
                          <span className="text-m-green uppercase tracking-wide font-black font-display text-xs">Offerte</span>
                        ) : (
                          `$${shippingCost.toFixed(2)}`
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between text-base font-black text-gray-900 border-t border-dashed border-gray-150 pt-3 font-display">
                      <span>Montant Total :</span>
                      <span>${total.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setCheckoutStep('shipping')}
                    className="w-full bg-brand-orange hover:bg-brand-orange/95 text-white font-bold py-3.5 rounded-2xl transition-all shadow-md shadow-brand-orange/20 flex items-center justify-center gap-2"
                  >
                    Valider mon panier <i className="fa-solid fa-chevron-right text-xs"></i>
                  </button>
                </div>
              )}

            </div>
          )}

          {/* SIMULATED SHIPPING ENTRY FLOW */}
          {checkoutStep === 'shipping' && (
            <div className="p-5 overflow-y-auto">
              <button 
                onClick={() => setCheckoutStep('cart')}
                className="flex items-center gap-1.5 text-xs font-bold text-brand-orange hover:underline mb-6 font-display"
              >
                <i className="fa-solid fa-arrow-left text-xs"></i> Retour au Panier
              </button>

              <h3 className="text-lg font-black text-gray-800 tracking-tight font-display mb-1 text-left uppercase">Coordonnées de Livraison</h3>
              <p className="text-xs text-gray-400 text-left mb-6 font-sans">Saisissez vos coordonnées de livraison en RDC ci-dessous.</p>

              <form onSubmit={handleCheckoutSubmit} className="space-y-4 text-left">
                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-sans">Nom Complet du Destinataire</label>
                  <input 
                    type="text" 
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Jean Pierre"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-brand-orange focus:outline-none focus:ring-1 focus:ring-brand-orange/20"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-sans">Adresse de Livraison</label>
                  <input 
                    type="text" 
                    required
                    value={ukAddress}
                    onChange={(e) => setUkAddress(e.target.value)}
                    placeholder="e.g. 15 Boulevard du 30 Juin, Commune de la Gombe"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-brand-orange focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1.5 font-sans">Ville / Commune</label>
                  <input 
                    type="text" 
                    required
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    placeholder="e.g. Kinshasa"
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-brand-orange focus:outline-none"
                  />
                </div>

                {/* Display billing overview */}
                <div className="p-4 bg-gray-55 rounded-2xl border border-gray-150 space-y-1.5 text-xs text-gray-500 mt-6 select-text">
                  <div className="flex justify-between text-gray-800 font-bold mb-1 font-display uppercase">
                    <span>Récapitulatif de Commande</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Nombre d'articles :</span>
                    <span>{cartItems.length} article(s)</span>
                  </div>
                  <div className="flex justify-between font-black text-gray-900 border-t border-gray-200 pt-2 font-display text-sm">
                    <span>Montant Total :</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-m-green hover:bg-m-green/95 text-white font-bold py-3.5 rounded-2xl transition-all shadow-md shadow-m-green/20 flex items-center justify-center gap-2 mt-8 uppercase tracking-wide font-display"
                  id="checkout-submit-btn"
                >
                  <i className="fa-solid fa-credit-card text-sm"></i> Valider mon achat (Paiement à la livraison)
                </button>
              </form>
            </div>
          )}

          {/* CHECKOUT ORDER SUCCESS CONFIRMATION SCREEN */}
          {checkoutStep === 'complete' && (
            <div className="p-6 flex flex-col items-center justify-center text-center h-full">
              <motion.div 
                initial={{ scale: 0.8, rotate: -15 }}
                animate={{ scale: [0.8, 1.1, 1], rotate: [0, 10, 0] }}
                transition={{ duration: 0.5 }}
                className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center text-m-green mb-6 shrink-0"
              >
                <i className="fa-solid fa-wand-magic-sparkles text-4xl text-emerald-600"></i>
              </motion.div>

              <h3 className="text-xl font-black text-gray-800 font-display mb-1.5 uppercase">Commande Validée avec Succès !</h3>
              <p className="text-xs text-m-green font-extrabold tracking-wider bg-green-50 px-3 py-1 rounded-full uppercase mb-4">
                COMMANDE #LCE-{(Math.random() * 95000 + 4000).toFixed(0)}
              </p>

              <div className="w-full bg-gray-55 border border-gray-150 rounded-2xl p-5 text-xs text-left text-gray-650 space-y-2 mb-8 select-text font-sans">
                <p className="font-extrabold text-gray-800 uppercase font-display border-b border-gray-200 pb-2 mb-2">Détails de Livraison</p>
                <p><span className="font-bold text-gray-500">Destinataire :</span> {fullName}</p>
                <p><span className="font-bold text-gray-500">Adresse :</span> {ukAddress}, {postcode}</p>
                <p className="border-t border-dashed border-gray-200 pt-2 mt-2 font-black text-gray-800">
                  Départ estimé du carton : Demain à partir de 08h00
                </p>
                <p className="text-[10px] text-gray-400 leading-relaxed pt-1">
                  Nous mettons un point d'honneur à emballer vos produits de façon hermétique afin de préserver intactes toutes les saveurs tropicales.
                </p>
              </div>

              <button
                onClick={resetCheckout}
                className="w-full bg-brand-orange hover:bg-brand-orange/95 text-white font-bold py-3 rounded-xl transition-all shadow-md font-display uppercase tracking-wider"
              >
                Retourner à la boutique
              </button>
            </div>
          )}
        </div>

      </motion.div>
    </div>
  );
}
