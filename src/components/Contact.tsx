import React, { useState } from 'react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
    }, 1000);
  };

  return (
    <div className="bg-white py-12 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-brand-orange text-xs font-black tracking-widest uppercase bg-amber-50 px-3 py-1 rounded-full">Support Clientèle</span>
          <h1 className="text-3xl font-black text-gray-900 font-display mt-3 mb-2 leading-tight">Nous Serions Ravis de Vous Lire</h1>
          <p className="text-gray-500 text-sm font-sans leading-relaxed">
            Une question sur nos délais, nos emballages hermétiques exclusifs ou une commande en gros ? Envoyez un message à notre centre de logistique !
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Details block */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="text-lg font-black text-gray-800 font-display uppercase tracking-wider mb-4">Adresses & Coordonnées</h3>
            
            <div className="space-y-4">
              {/* Email */}
              <div className="flex gap-4 p-4 rounded-2xl border border-gray-100 bg-gray-55/40 hover:border-emerald-200 transition-colors">
                <div className="p-3 bg-white rounded-xl shadow-xs text-brand-orange h-fit w-11 h-11 flex items-center justify-center">
                  <i className="fa-solid fa-envelope text-lg"></i>
                </div>
                <div>
                  <h4 className="font-extrabold text-gray-800 text-[14px] font-display">Courriel Électronique</h4>
                  <p className="text-sm font-bold text-gray-650 mt-1 selection:bg-brand-orange selection:text-white">contact@lacongolaisefoods.com</p>
                  <p className="text-[11px] text-gray-400 mt-0.5">Délai moyen de traitement : sous 4 heures</p>
                </div>
              </div>

              {/* Warehouse Location */}
              <div className="flex gap-4 p-4 rounded-2xl border border-gray-105 bg-gray-55/40 hover:border-emerald-200 transition-colors">
                <div className="p-3 bg-white rounded-xl shadow-xs text-brand-orange h-fit w-11 h-11 flex items-center justify-center">
                  <i className="fa-solid fa-location-dot text-lg"></i>
                </div>
                <div>
                  <h4 className="font-extrabold text-gray-800 text-[14px] font-display">Centre de Distribution RDC</h4>
                  <p className="text-xs text-gray-650 mt-1 font-semibold leading-relaxed">
                    15 Boulevard du 30 Juin,<br />
                    Gombe, Kinshasa, RDC
                  </p>
                </div>
              </div>
            </div>

            {/* Packaging disclaimer */}
            <div className="bg-amber-50/55 rounded-2xl p-4 border border-amber-200/50">
              <p className="text-xs font-bold text-amber-900 uppercase font-display leading-tight mb-1">Qualité Thermique de Logistique</p>
              <p className="text-[11px] text-amber-955 font-sans leading-relaxed">
                Nos herbes fines du soleil sont conditionnées sous patch d'hydro-rétention, tandis que les glaces et articles surgelés bénéficient d'un double caisson hermétique à base de carboglace active pour éliminer tout risque de détérioration durant le transport.
              </p>
            </div>
          </div>

          {/* Right Support Message Form */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-3xl border border-gray-155 shadow-xs text-left">
            {submitted ? (
              <div className="py-12 flex flex-col items-center justify-center text-center">
                <i className="fa-solid fa-circle-check text-5xl text-m-green mb-4"></i>
                <h3 className="text-xl font-bold text-gray-800 font-display">Message Envoyé !</h3>
                <p className="text-sm text-gray-500 max-w-sm leading-relaxed mt-2 mb-6 font-sans">
                  Merci pour votre message ! Notre agent de logistique local va étudier votre requête et reviendra vers vous très prochainement.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-brand-orange text-white text-xs font-bold px-6 py-2.5 rounded-xl transition-all hover:bg-brand-orange/95 shadow-sm"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h4 className="font-extrabold text-gray-800 text-base font-display mb-4 uppercase">Soumettre une demande en ligne</h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 font-sans">Votre Nom Complet</label>
                    <input 
                      type="text" 
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Jean Pierre"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-brand-orange focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 font-sans">Adresse Courriel</label>
                    <input 
                      type="email" 
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. j.pierre@domaine.com"
                      className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-brand-orange focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-1 font-sans">Votre Message</label>
                  <textarea 
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Décrivez ici votre question, vos besoins spécifiques ou vos modifications de livraison..."
                    className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:border-brand-orange focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-brand-orange hover:bg-brand-orange/95 text-white font-bold py-3 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 text-sm uppercase tracking-wider font-display"
                  id="inquiry-submit-btn"
                >
                  <i className="fa-solid fa-paper-plane text-xs"></i> Transmettre au service logistique
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
