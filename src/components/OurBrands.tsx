import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function OurBrands() {
  const [scrollIndex, setScrollIndex] = useState(0);

  const BRANDS = [
    {
      id: 'brand-1',
      name: "Coca-Cola",
      cardBg: "bg-white",
      logoElement: (
        <div className="bg-[#F40009] px-4 py-2 w-full h-full rounded-lg flex items-center justify-center select-none shadow-sm">
          <span className="text-white font-serif italic text-2xl tracking-tight">Coca-Cola</span>
        </div>
      )
    },
    {
      id: 'brand-2',
      name: "Lay's",
      cardBg: "bg-white",
      logoElement: (
        <div className="bg-[#FCEB00] px-4 py-2 w-full h-full rounded-lg flex items-center justify-center select-none shadow-sm relative overflow-hidden">
          <div className="bg-[#E31837] px-3 py-1 rounded-full transform -rotate-6 z-10 border-2 border-white shadow-sm">
            <span className="text-white font-bold text-xl italic tracking-wider font-sans">Lay's</span>
          </div>
        </div>
      )
    },
    {
      id: 'brand-3',
      name: "Heinz",
      cardBg: "bg-white",
      logoElement: (
        <div className="bg-[#EE1C25] px-4 py-2 w-full h-full rounded-lg flex items-center justify-center select-none shadow-sm">
          <div className="bg-white px-3 py-1 border-2 border-[#1E6746] flex items-center justify-center rounded-sm">
            <span className="text-[#1E6746] font-bold text-xl font-sans tracking-tight">HEINZ</span>
          </div>
        </div>
      )
    },
    {
      id: 'brand-4',
      name: "Oreo",
      cardBg: "bg-white",
      logoElement: (
        <div className="bg-[#00A1DF] px-4 py-2 w-full h-full rounded-lg flex items-center justify-center select-none shadow-sm">
          <span className="text-white font-black text-2xl tracking-widest font-sans drop-shadow-md">OREO</span>
        </div>
      )
    },
    {
      id: 'brand-5',
      name: "Nutella",
      cardBg: "bg-white",
      logoElement: (
        <div className="bg-white px-4 py-2 w-full h-full rounded-lg flex items-center justify-center select-none border border-gray-100 shadow-sm">
          <span className="font-bold text-2xl tracking-tighter">
            <span className="text-black">n</span><span className="text-[#E21F26]">utella</span>
          </span>
        </div>
      )
    },
    {
      id: 'brand-6',
      name: "Red Bull",
      cardBg: "bg-white",
      logoElement: (
        <div className="bg-gradient-to-br from-[#0F204C] to-[#1C3672] px-4 py-2 w-full h-full rounded-lg flex flex-col items-center justify-center select-none shadow-sm">
          <span className="text-[#E7002B] font-black text-xl italic font-sans drop-shadow-[0_0_2px_rgba(255,255,255,1)] leading-none">Red Bull</span>
          <span className="text-[#FFD500] font-bold text-[8px] uppercase tracking-widest mt-0.5">Energy Drink</span>
        </div>
      )
    }
  ];

  const handleNext = () => {
    setScrollIndex((prev) => (prev + 1) % BRANDS.length);
  };

  const handlePrev = () => {
    setScrollIndex((prev) => (prev - 1 + BRANDS.length) % BRANDS.length);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setScrollIndex((prev) => (prev + 1) % BRANDS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [scrollIndex, BRANDS.length]);

  return (
    <div className="w-full relative py-16 px-4 sm:px-6 lg:px-8 border-y border-neutral-850 overflow-hidden animate-in fade-in duration-300 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1543353071-10c8ba85a904?auto=format&fit=crop&w=1600&q=80')` }}>
      {/* Dark premium overlay for readability & elegance */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/70 to-black/85 backdrop-blur-[3px] z-0"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Title */}
        <h2 className="text-base sm:text-lg font-black text-white tracking-widest uppercase font-display text-left mb-8 px-2 flex items-center gap-2 drop-shadow">
          <span className="w-2 h-4 bg-brand-orange rounded-full animate-pulse"></span>
          OUR BRANDS
        </h2>

        {/* Brand carousel layout */}
        <div className="relative flex items-center justify-between gap-1 sm:gap-4">
          
          {/* Action trigger Left */}
          <button 
            onClick={handlePrev}
            className="p-2 sm:p-3 bg-white/10 hover:bg-white text-white hover:text-gray-900 border border-white/20 hover:border-white hover:scale-105 active:scale-95 shadow-lg backdrop-blur-md rounded-full transition-all shrink-0 z-10"
            aria-label="Previous Brand"
          >
            <ChevronLeft size={18} strokeWidth={2.5} />
          </button>

          {/* Cards wrapper */}
          <div className="flex-1 overflow-hidden mx-2">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 py-2 transition-transform duration-500 ease-in-out">
              {BRANDS.map((brand, idx) => {
                // simple cycle visual order manipulation
                const displayIndex = (idx + scrollIndex) % BRANDS.length;
                const activeBrand = BRANDS[displayIndex];

                return (
                  <div 
                    key={`${activeBrand.id}-${idx}`}
                    className={`h-28 ${activeBrand.cardBg} border border-white/10 hover:border-brand-orange/80 rounded-2xl shadow-xl hover:shadow-orange-950/20 transition-all duration-300 flex items-center justify-center p-4 hover:scale-105 transform select-none`}
                  >
                    <div className="w-full h-full flex items-center justify-center">
                      {activeBrand.logoElement}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action trigger Right */}
          <button 
            onClick={handleNext}
            className="p-2.5 sm:p-3 bg-white/10 hover:bg-white text-white hover:text-gray-900 border border-white/20 hover:border-white hover:scale-105 active:scale-95 shadow-lg backdrop-blur-md rounded-full transition-all shrink-0 z-10"
            aria-label="Next Brand"
          >
            <ChevronRight size={18} strokeWidth={2.5} />
          </button>

        </div>

      </div>
    </div>
  );
}
