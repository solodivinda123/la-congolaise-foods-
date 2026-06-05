import React from 'react';

export default function AboutUs() {
  return (
    <div className="bg-white py-16 animate-in fade-in duration-300">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story Intro */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-m-green text-xs font-black tracking-widest uppercase bg-green-50 px-3 py-1 rounded-full">Notre Terroir et Culture</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 font-display mt-3 mb-4 leading-tight uppercase">
            La Richesse de la Gastronomie Congolaise en un Clic
          </h1>
          <p className="text-gray-500 font-sans text-sm sm:text-base leading-relaxed">
            LA CONGOLAISE Foods Enligne a été fondée avec une mission simple : valoriser le meilleur de notre terroir de la RDC et livrer des produits authentiques et d'une fraîcheur éclatante directement chez vous.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {[
            {
              icon: <i className="fa-solid fa-award text-xl text-[#EA6C00]"></i>,
              title: "Spécialités 100% Congolaises",
              desc: "Du vrai Pondu frais pilé au Fumbwa sauvage de l'Équateur, en passant par le café de spécialité du Kivu."
            },
            {
              icon: <i className="fa-solid fa-shield-halved text-xl text-m-green"></i>,
              title: "Emballage Fraîcheur Garanti",
              desc: "Nos produits maraîchers fragiles sont scellés sous atmosphère protectrice avec un soin extrême."
            },
            {
              icon: <i className="fa-solid fa-truck text-xl text-m-blue"></i>,
              title: "Livraison Rapide en RDC",
              desc: "Expéditions sécurisées régulières pour Kinshasa, Gombe, et d'autres grandes communes de la RDC."
            },
            {
              icon: <i className="fa-solid fa-seedling text-xl text-m-yellow"></i>,
              title: "Agriculture Responsable",
              desc: "En collaboration directe avec de petits agriculteurs congolais pour promouvoir le commerce équitable."
            }
          ].map((item, idx) => (
            <div key={idx} className="bg-amber-50/20 border border-gray-100 rounded-2xl p-6 text-left hover:border-orange-100 transition-colors">
              <div className="p-3 bg-white rounded-xl shadow-xs inline-block mb-4 text-gray-800">
                {item.icon}
              </div>
              <h3 className="font-extrabold text-gray-800 text-base font-display mb-1.5">{item.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed font-sans">{item.desc}</p>
            </div>
          ))}
        </div>

        {/* Visual blocks */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-100 text-left">
          <div className="space-y-4">
            <h2 className="text-2xl font-black text-gray-800 font-display tracking-tight uppercase">Pourquoi Nous Le Faisons</h2>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
              Rien n'égale un succulent plat de Pondu (Saka Saka) bien chaud accompagné de bananes plantains frites (Makemba) pour raviver les bons souvenirs de partage, ou la saveur stimulante d'un jus Tangawisi au gingembre de Kinshasa. Plus qu'une cuisine, ce sont des valeurs de générosité et d'hospitalité.
            </p>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
              Nous nettoyons, pilonnons, séchons et contrôlons scrupuleusement chacun de nos colis pour que vous retrouviez à la maison le goût originel de nos provinces. C'est l'engagement de notre équipe.
            </p>
            <div className="pt-4">
              <div className="text-xs font-black text-brand-orange uppercase tracking-wider font-display">L'équipe LA CONGOLAISE Foods Enligne</div>
              <div className="text-[11px] text-gray-400 mt-0.5 font-sans">Kinshasa • Lubumbashi • Goma, RDC</div>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop" 
              alt="Plats Traditionnels Congolais Moamba" 
              referrerPolicy="no-referrer"
              className="rounded-2xl shadow-lg border-4 border-white aspect-video md:aspect-square object-cover"
            />
          </div>
        </div>

      </div>
    </div>
  );
}
