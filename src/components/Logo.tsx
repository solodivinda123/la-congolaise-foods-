import React from 'react';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center select-none shrink-0 ${className}`}>
      <img 
        src="https://royal-peach-5zjzcoia.edgeone.app/logo%20la%20congolese%20foods%201.png" 
        alt="La Congolaise Foods Enligne Logo" 
        className="h-[72px] md:h-[100px] w-auto object-contain drop-shadow-sm hover:scale-105 transition-transform"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
