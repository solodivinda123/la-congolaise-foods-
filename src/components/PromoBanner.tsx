import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function PromoBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Auto-play slides every 8 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 4);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % 4);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev + 4 - 1) % 4);
  };

  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-300 py-10 md:py-16 px-4 sm:px-8 lg:px-12 border-b border-amber-200">
      
      {/* Dynamic Animated Sunray/Sunburst Background Effect */}
      <div className="absolute inset-0 opacity-15 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 w-[1600px] h-[1600px] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(circle,_transparent_30%,_#E87A00_100%)] rounded-full mix-blend-overlay"></div>
        {/* Sunbeams vectors */}
        <svg viewBox="0 0 100 100" className="absolute w-[200%] h-[200%] top-[-50%] left-[-50%] animate-spin-slow text-amber-500 fill-current">
          <path d="M50,50 L0,0 L20,0 Z M50,50 L100,0 L15,100 Z M50,50 L100,100 L80,100 Z M50,50 L0,100 L0,80 Z" />
          <path d="M50,50 L40,0 L60,0 Z M50,50 L100,40 L100,60 Z M50,55 L60,100 L40,100 Z M50,50 L0,60 L0,40 Z" />
        </svg>
      </div>

      {/* Ribbon confetti decor floaters */}
      <div className="absolute inset-0 pointer-events-none z-10">
        {/* Red ribbon */}
        <div className="absolute top-10 right-[35%] w-12 h-12 border-4 border-[#EA102C] border-b-transparent border-r-transparent rounded-full rotate-45 transform animate-bounce duration-1000"></div>
        {/* Blue spiral */}
        <div className="absolute bottom-10 left-[45%] w-10 h-10 border-4 border-[#00A3E0] border-t-transparent border-l-transparent rounded-full -rotate-12 animate-pulse"></div>
        {/* Green confetti */}
        <div className="absolute top-20 right-[15%] w-4 h-4 bg-[#00A551] rounded-full"></div>
        {/* Yellow star */}
        <div className="absolute bottom-12 right-[42%] w-6 h-6 bg-yellow-400 transform rotate-45 animate-spin"></div>
      </div>

      <div className="max-w-7xl mx-auto relative flex items-center justify-between gap-8 h-full min-h-[380px] z-25">
        
        {/* Active Slide Renderer */}
        <AnimatePresence mode="wait">
          {currentSlide === 0 ? (
            <motion.div 
              key="slide-assurance"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center w-full"
            >
              {/* Left Column: Heavy Slanted Labels & Guarantee Statements */}
              <div className="lg:col-span-6 flex flex-col items-start text-left select-none">
                
                {/* Slanted Badges Block mirroring the exact image layout */}
                <div className="flex flex-col gap-2 relative mb-6">
                  {/* MEILLEUR */}
                  <div className="inline-block transform -rotate-2 hover:scale-105 transition-transform duration-200">
                    <span className="bg-[#FF007F] text-white font-extrabold text-3xl sm:text-4xl md:text-5xl px-6 py-2 rounded-lg shadow-lg uppercase leading-none border-b-4 border-black/20 font-display italic tracking-wide">
                      EXPÉDITION
                    </span>
                  </div>
                  {/* EMBALLAGE */}
                  <div className="inline-block transform rotate-1 translate-y-1 hover:scale-105 transition-transform duration-200">
                    <span className="bg-white text-gray-800 font-extrabold text-3xl sm:text-4xl md:text-5xl px-8 py-2.5 rounded-lg shadow-xl uppercase leading-none border-b-4 border-gray-200 font-display italic tracking-wide relative">
                      EMBALLAGE
                      <span className="absolute -top-3 -right-3 w-6 h-6 bg-yellow-400 rounded-full border-2 border-white"></span>
                    </span>
                  </div>
                  {/* PARFAIT */}
                  <div className="inline-block transform -rotate-1 translate-y-2 hover:scale-105 transition-transform duration-200 mt-1">
                    <span className="bg-[#FF007F] text-white font-extrabold text-3xl sm:text-4xl md:text-5xl px-6 py-2 rounded-lg shadow-lg uppercase leading-none border-b-4 border-black/20 font-display italic tracking-wide relative">
                      GARANTI
                      <span className="absolute -right-6 top-0 text-white font-black text-4xl animate-bounce">!</span>
                    </span>
                  </div>
                </div>

                {/* Slogan Bar */}
                <div className="bg-[#FFEA00] border-l-4 border-m-red text-gray-900 font-black text-sm sm:text-base px-5 py-2.5 shadow-md mb-8 inline-block rounded-r-md uppercase tracking-wider font-sans">
                  PARCE QUE NOUS EXIGEONS UNE QUALITÉ EXPRÈS
                </div>

                {/* Bullets List with Custom Golden Chevron Vectors */}
                <div className="space-y-3.5 pl-2">
                  {[
                    "Aucun risque de fuite",
                    "Résistant aux déchirures",
                    "Acheminement sécurisé en boîte hermétique",
                    "Enveloppe isotherme pour produits frais"
                  ].map((bullet, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-gray-800 hover:text-m-blue transition-colors group cursor-default">
                      <div className="flex shrink-0 text-brand-orange group-hover:translate-x-1 transition-transform">
                        {/* Golden Arrows */}
                        <span className="font-sans font-black text-xl leading-none">≫</span>
                      </div>
                      <span className="text-base sm:text-lg font-extrabold tracking-wide drop-shadow-xs font-display">
                        {bullet}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Column: 3D Box & Overflowing Groceries Graphic */}
              <div className="lg:col-span-6 relative flex items-center justify-center pt-8 lg:pt-0">
                
                {/* Outer decorative items for tropical feel */}
                <div className="absolute w-72 h-72 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>

                {/* Glowing island aura */}
                <div className="relative w-[340px] sm:w-[420px] md:w-[460px] flex items-center justify-center">
                  
                  {/* Recreated Giant Box with Food graphics flying out */}
                  <div className="relative z-20 w-full aspect-video transition-transform hover:scale-102 flex flex-col items-center">
                    
                    {/* Floating Item 1: Bananes Plantains Mûres */}
                    <motion.img 
                      initial={{ y: 20, rotate: -15 }}
                      animate={{ y: [0, -15, 0], rotate: [-15, -10, -15] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      src="https://images.unsplash.com/photo-1564758564527-b97d79cb27c1?w=220&auto=format&fit=crop&q=85" 
                      alt="Bananes Plantains" 
                      referrerPolicy="no-referrer"
                      className="absolute -top-[50px] right-[20%] w-[100px] h-[100px] object-cover rounded-2xl shadow-xl border-4 border-white rotate-12 z-40"
                    />

                    {/* Floating Item 2: Café du Kivu Grains Nobles */}
                    <motion.div 
                      key="box-decor-tea"
                      initial={{ y: 10, rotate: 10 }}
                      animate={{ y: [0, -12, 0], rotate: [10, 15, 10] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                      className="absolute -top-[60px] left-[15%] w-[110px] bg-emerald-600 text-white rounded-2xl p-2.5 shadow-xl border-4 border-white flex flex-col items-center justify-center z-40 font-display font-bold leading-none"
                    >
                      <div className="text-[10px] uppercase text-emerald-100 tracking-widest">CAFÉ KIVU</div>
                      <div className="text-xs bg-amber-400 text-gray-900 rounded px-1.5 py-0.5 mt-1 font-bold font-sans">BIO</div>
                      <div className="text-[9px] text-emerald-250 mt-1 uppercase">GRAINS NOBLES</div>
                      <div className="w-full h-8 bg-amber-100/30 rounded mt-1.5 flex items-center justify-center text-[10px] text-emerald-100">
                        <i className="fa-solid fa-leaf text-emerald-300 mr-1"></i> 100% Arabica
                      </div>
                    </motion.div>

                    {/* Floating Item 3: Eski Pop Soda Style drink red can */}
                    <motion.img 
                      initial={{ y: 0, rotate: -5 }}
                      animate={{ y: [0, -18, 0], rotate: [-5, 5, -5] }}
                      transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                      src="https://specified-maroon-c12gmd1p.edgeone.app/567098072_793434713454565_7715705188544589741_n.jpg" 
                      alt="Eski Drink" 
                      referrerPolicy="no-referrer"
                      className="absolute top-[10px] right-[5%] w-[75px] h-[100px] object-cover rounded-xl shadow-lg border-2 border-white z-40"
                    />

                    {/* Floating Item 4: Spices Packet (Pili-Pili Rouge Fort) */}
                    <motion.div 
                      initial={{ y: 15, rotate: -25 }}
                      animate={{ y: [0, -10, 0], rotate: [-25, -20, -25] }}
                      transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                      className="absolute -top-[10px] left-[5%] w-[100px] bg-red-600 text-white rounded-xl p-2.5 shadow-xl border-4 border-white rotate-3 z-40 flex flex-col text-center"
                    >
                      <div className="text-[12px] font-black tracking-widest text-yellow-300">PILIPILI</div>
                      <p className="text-[8px] text-red-100 uppercase">PIMENT FORT</p>
                      <svg viewBox="0 0 100 100" className="w-10 h-10 mx-auto fill-yellow-300 text-yellow-300 my-1">
                        <path d="M50 15 L25 50 L50 85 L75 50 Z" />
                      </svg>
                    </motion.div>

                    {/* The Blue Deliver Box Frame from the Image */}
                    <div className="relative w-full aspect-video bg-gradient-to-t from-sky-600 to-sky-500 rounded-2xl shadow-2xl border-b-8 border-sky-700 p-6 flex flex-col justify-end items-center overflow-hidden">
                      {/* Box Front Inner shine */}
                      <div className="absolute top-0 left-0 right-0 h-1.5 bg-sky-400"></div>
                      <div className="absolute top-1/2 left-0 right-0 h-12 bg-sky-400/15 -skew-y-3"></div>
                      
                      {/* Shipping Stamp Sticker */}
                      <div className="absolute left-6 bottom-6 bg-white/95 rounded-lg p-2.5 shadow text-left flex items-center gap-2 max-w-[160px]">
                        <i className="fa-solid fa-circle-check text-2xl text-emerald-500 shrink-0"></i>
                        <div>
                          <p className="text-[10px] font-black text-gray-800 leading-none uppercase">EMBALLAGE</p>
                          <p className="text-[9px] text-gray-500 leading-none mt-0.5 font-sans">Vérifié & Scellé</p>
                        </div>
                      </div>

                      <div className="text-center z-10 mb-2">
                        <p className="text-white text-xs font-black tracking-widest uppercase mb-1 drop-shadow-sm">LA CONGOLAISE</p>
                        <span className="bg-amber-400 text-gray-900 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">IMPORT DIRECT</span>
                      </div>
                    </div>

                    {/* Floating Greens & Vegetables behind */}
                    <img 
                      src="https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=200&auto=format&fit=crop"
                      alt="Greens background"
                      referrerPolicy="no-referrer"
                      className="absolute -top-4 right-[45%] w-20 h-20 object-cover rounded-full border-2 border-white mix-blend-multiply opacity-80 z-20"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          ) : currentSlide === 1 ? (
            <motion.div 
              key="slide-tropical-fruits"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center w-full"
            >
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <span className="bg-m-green text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">Direct des Terroirs du Congo</span>
                <h2 className="text-white text-4xl sm:text-5xl font-black font-display tracking-tight leading-tight mb-4">
                  Bananes Plantains (Makemba) & <br />
                  <span className="text-yellow-300">Safous Sauvages Onctueux</span>
                </h2>
                <p className="text-gray-800 text-base md:text-lg font-medium leading-relaxed max-w-xl mb-6 font-sans">
                  Récoltés à la main en République Démocratique du Congo. Savourez l'authenticité de nos produits mûris au soleil équatorial, parfaits pour vos tablées familiales.
                </p>
                <div className="flex flex-wrap gap-3">
                  <div className="bg-white/95 rounded-xl px-4 py-2 text-xs font-bold text-gray-700 shadow-sm flex items-center">
                    <i className="fa-solid fa-utensils text-brand-orange text-sm mr-2"></i> Makemba à frire - Chair ultra mûre
                  </div>
                  <div className="bg-white/95 rounded-xl px-4 py-2 text-xs font-bold text-gray-700 shadow-sm flex items-center">
                    <i className="fa-solid fa-fire text-brand-orange text-sm mr-2"></i> Safous Sauvages prêts à rôtir
                  </div>
                  <div className="bg-white/95 rounded-xl px-4 py-2 text-xs font-bold text-gray-700 shadow-sm flex items-center">
                    <i className="fa-solid fa-mortar-pestle text-brand-orange text-sm mr-2"></i> Chikwangue fine de Mbanza-Ngungu
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center relative">
                <img 
                  src="https://energetic-apricot-n34pd2xx.edgeone.app/premium-banacol2.jpg" 
                  onError={(e) => {
                    const target = e.currentTarget;
                    if (target.src.includes('premium-banacol2.jpg')) {
                      target.src = 'https://energetic-apricot-n34pd2xx.edgeone.app/premium-banacol%202.jpg';
                    } else if (target.src.includes('premium-banacol%202.jpg')) {
                      target.src = 'https://energetic-apricot-n34pd2xx.edgeone.app/premium-[banacol2].jpg';
                    } else if (target.src.includes('premium-[banacol2].jpg')) {
                      target.src = 'https://energetic-apricot-n34pd2xx.edgeone.app/premium-banacol2.png';
                    } else if (target.src.includes('premium-banacol2.png')) {
                      target.src = 'https://energetic-apricot-n34pd2xx.edgeone.app/premium-banacol%202.png';
                    }
                  }}
                  alt="Bananes Plantains" 
                  referrerPolicy="no-referrer"
                  className="w-72 h-72 sm:w-80 sm:h-80 object-cover rounded-3xl shadow-2xl border-8 border-white transform rotate-3"
                />
              </div>
            </motion.div>
          ) : currentSlide === 2 ? (
            <motion.div 
              key="slide-vanilla-tea"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center w-full"
            >
              <div className="lg:col-span-7 flex flex-col items-start text-left">
                <span className="bg-m-blue text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">Un Moment Sacré de terroir</span>
                <h2 className="text-white text-4xl sm:text-5xl font-black font-display tracking-tight leading-tight mb-4">
                  Les Grands Cafés Bio & <br />
                  <span className="text-m-red">Thés d'Altitude du Kivu</span>
                </h2>
                <p className="text-gray-850 text-base md:text-lg font-medium leading-relaxed max-w-xl mb-6 font-sans">
                  Sentez la force sauvage de notre café arabica d'altitude cultivé sur les rives fertiles du lac Kivu, ou savourez notre thé rouge de grande réserve de la RDC.
                </p>
                <div className="bg-[#FFEA00] text-gray-900 text-xs font-black uppercase px-4 py-2 rounded shadow border border-amber-300 font-sans">
                  ⚡ OBTENEZ 10% DE RÉDUCTION POUR TOUT ACHAT DE CAFÉ EN GRAINS
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop" 
                  alt="Café du Kivu" 
                  referrerPolicy="no-referrer"
                  className="w-72 h-72 sm:w-80 sm:h-80 object-cover rounded-3xl shadow-2xl border-8 border-white transform -rotate-3"
                />
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="slide-african-identity"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center w-full"
            >
              <div className="lg:col-span-7 flex flex-col items-start text-left select-none">
                <span className="bg-[#00A551] text-white text-[10px] sm:text-xs font-black px-3.5 py-1.5 rounded-full uppercase tracking-widest mb-4 animate-pulse">
                  NOTRE IDENTITÉ & PATRIMOINE
                </span>
                
                <h2 className="text-white text-3xl sm:text-5xl font-black font-display tracking-tight leading-tight mb-4 drop-shadow-sm uppercase italic">
                  Nous, c’est l’Afrique. <br />
                  <span className="text-[#FFEA00]">Nous, c’est le goût.</span>
                </h2>

                <div className="bg-[#FFEA00] border-l-4 border-[#EA102C] text-gray-900 font-black text-sm sm:text-base px-5 py-3 shadow-md mb-6 inline-block rounded-r-xl tracking-wide font-sans leading-relaxed">
                  Né en RDC, pour toutes les tables du monde.
                </div>

                <div className="flex flex-col gap-3.5 pl-3 border-l-3 border-[#00A551]">
                  <div className="flex items-center gap-2.5 text-gray-800 transition-colors group">
                    <span className="text-[#00A551] font-black text-lg">★</span>
                    <span className="text-base sm:text-lg font-extrabold tracking-wide font-display text-gray-900 italic">
                      Chaque grain, une histoire.
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-gray-800 transition-colors group">
                    <span className="text-[#EA102C] font-black text-lg">★</span>
                    <span className="text-base sm:text-lg font-extrabold tracking-wide font-display text-gray-900 italic">
                      Chaque saveur, une fierté.
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center relative">
                <div className="absolute -inset-1 bg-gradient-to-tr from-[#EA102C] via-[#FFEA00] to-[#00A551] rounded-[2rem] blur-md opacity-25 animate-pulse"></div>
                <img 
                  src="https://specified-maroon-c12gmd1p.edgeone.app/567098072_793434713454565_7715705188544589741_n.jpg" 
                  alt="Nous c'est l'Afrique, Né en RDC" 
                  referrerPolicy="no-referrer"
                  className="relative w-72 h-72 sm:w-85 sm:h-85 md:w-96 md:h-96 object-cover rounded-[2rem] shadow-2xl border-8 border-white transform rotate-2 hover:rotate-0 transition-all duration-300"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation Arrow buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-1 md:left-4 top-1/2 -translate-y-1/2 bg-white/35 hover:bg-white text-gray-800 hover:text-brand-orange w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md backdrop-blur-md z-30"
          id="prev-slide-btn"
        >
          <i className="fa-solid fa-chevron-left text-lg"></i>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-1 md:right-4 top-1/2 -translate-y-1/2 bg-white/35 hover:bg-white text-gray-800 hover:text-brand-orange w-10 h-10 rounded-full flex items-center justify-center transition-all shadow-md backdrop-blur-md z-30"
          id="next-slide-btn"
        >
          <i className="fa-solid fa-chevron-right text-lg"></i>
        </button>

        {/* Slide Indicator Dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-30">
          {[0, 1, 2, 3].map((idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${currentSlide === idx ? 'bg-brand-orange w-6' : 'bg-gray-400/40 hover:bg-gray-500/50'}`}
              id={`slide-dot-${idx}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
