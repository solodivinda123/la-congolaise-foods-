import React, { useState } from 'react';
import { BlogItem } from '../types';
import { BLOGS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function Blogs() {
  const [activeArticle, setActiveArticle] = useState<BlogItem | null>(null);
  const [likes, setLikes] = useState<Record<string, number>>({});
  const [hasLiked, setHasLiked] = useState<Record<string, boolean>>({});

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const isLiked = hasLiked[id];
    setLikes(prev => ({
      ...prev,
      [id]: (prev[id] || 0) + (isLiked ? -1 : 1)
    }));
    setHasLiked(prev => ({
      ...prev,
      [id]: !isLiked
    }));
  };

  // Cooking guidelines recipe data mapped manually for high quality read modal
  const getArticleDetails = (title: string) => {
    if (title.includes('Pondu') || title.includes('Saka-Saka')) {
      return {
        readTime: "10 min de lecture",
        ingredients: [
          "1 kg de feuilles de manioc fraîches pilées (Pondu)",
          "2 gros oignons d'Équateur émincés",
          "3 gousses d'ail pilées avec patience",
          "1 grand poireau émincé très finement",
          "150 ml d'huile de palme rouge pure",
          "2 cuillères à soupe de pâte d'arachide onctueuse",
          "1 piment oiseau entier (facultatif)",
          "Poisson fumé ou poisson salé émietté"
        ],
        steps: [
          "Mettre les feuilles de manioc fraîches pilées dans une grande casserole et couvrir largement d'eau de source. Porter à ébullition soutenue.",
          "Après 30 minutes de cuisson active, ajouter les oignons émincés, l'ail écrasé et le poireau découpé finement. Mélanger doucement.",
          "Laisser mijoter à feu moyen pendant environ 1 heure jusqu'à ce que les feuilles de manioc prennent une teinte olive et perdent toute amertume.",
          "Incorporez délicatement le poisson fumé préalablement désossé ou votre poisson salé rincé à l'eau chaude.",
          "Verser avec soin l'huile de palme rouge pure pour lier et donner cette saveur douce et authentique de la RDC. Placer le piment fort sans le percer.",
          "Ajouter la pâte d'arachide délayée dans un peu d'eau chaude pour lier le tout avec onctuosité.",
          "Laisser compoter à découvert jusqu'à évaporation totale de l'excès d'eau. Servir glorieusement chaud avec de la chikwangue ou du riz !"
        ]
      };
    }
    if (title.includes('Café du Kivu') || title.includes('Kivu')) {
      return {
        readTime: "6 min de lecture",
        ingredients: [
          "20g de Café de Spécialité du Kivu arabica bio moulu",
          "300ml d'eau de source neutre",
          "Une cafetière à piston ou porte-filtre manuel en verre",
          "Miel sauvage du Kivu (facultatif)"
        ],
        steps: [
          "Faire chauffer de l'eau filtrée à environ 92°C (juste avant l'ébullition) pour préserver les notes délicates de jasmin et de mandarine d'altitude.",
          "Rincer légèrement votre filtre en papier à l'eau chaude pour éliminer tout résidu de saveur de cellulose.",
          "Disposer le café moulu des montagnes du Kivu (mouture moyenne à grossière) au centre du porte-filtre.",
          "Faire une pré-infusion en versant doucement 50ml d'eau. Laisser le café gonfler et s'épanouir durant 30 secondes.",
          "Verser lentement le restant de l'eau chaude en spirale continue en partant du centre vers les bords extérieurs.",
          "Laisser la filtration s'exécuter naturellement jusqu'au bout, ce qui doit prendre environ 3 minutes au total.",
          "Servir cette boisson d'or noir d'altitude pure ou rehaussée d'une larme de miel sauvage d'Équateur."
        ]
      };
    }
    return {
      readTime: "8 min de lecture",
      ingredients: [
        "500g de farine de blé blanche tamisée",
        "1 sachet de levure boulangère déshydratée (8g)",
        "150g de sucre de canne en poudre",
        "350ml d'eau tiède",
        "1 pincée de sel fin",
        "Huile de friture neutre (arachide ou tournesol)"
      ],
      steps: [
        "Dans un verre, diluer la levure boulangère avec un filet d'eau tiède et une cuillerée de sucre. Laisser reposer 10 minutes jusqu'au moussage.",
        "Dans un grand contenant, mélanger intimement la farine, le sucre restant et la pincée de sel.",
        "Ajouter la levure active et travailler la pâte à la main tout en introduisant le reste d'eau tiède progressivement.",
        "Fouetter vigoureusement la pâte liquide-élastique pendant environ 10 minutes pour y emprisonner une multitude de microbulles d'air.",
        "Couvrir le plat d'un torchon humide et laisser incuber au repos au chaud pendant 1h30 à 2h (la pâte doublera de volume).",
        "Faire chauffer l'huile de friture à 170°C. Former des boules de pâte parfaites à la main et les plonger délicatement dans le bain.",
        "Frire jusqu'à ce que les beignets Mikate obtiennent une superbe carapace blonde et croustillante. Servir tiède avec de la pâte d'arachide fine !"
      ]
    };
  };

  return (
    <div className="bg-white py-12 animate-in fade-in duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        
        <AnimatePresence mode="wait">
          {!activeArticle ? (
            <motion.div 
              key="list-view"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <div className="text-center max-w-2xl mx-auto mb-14">
                <span className="text-m-blue text-xs font-black tracking-widest uppercase bg-blue-50 px-3 py-1 rounded-full">Recettes & Patrimoine Congolais</span>
                <h1 className="text-3xl font-black text-gray-900 font-display mt-3 mb-2 leading-tight">HISTOIRE CULINAIRE DE LA RDC</h1>
                <p className="text-gray-500 text-sm font-sans leading-relaxed">
                  Plongez au cœur des secrets culinaires du bassin du Congo ! Suivez nos guides détaillés pour reproduire à la perfection le Pondu, moudre votre café du Kivu ou réussir vos beignets Mikate traditionnels.
                </p>
              </div>

              {/* Grid lists */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {BLOGS.map((blog) => {
                  const articleLikes = likes[blog.id] || (blog.id === 'blog-1' ? 68 : blog.id === 'blog-2' ? 54 : 49);
                  const liked = hasLiked[blog.id];
                  
                  return (
                    <div 
                      key={blog.id}
                      onClick={() => setActiveArticle(blog)}
                      className="group bg-white rounded-3xl border border-gray-155 overflow-hidden shadow-xs hover:shadow-xl hover:border-emerald-200 transition-all cursor-pointer flex flex-col justify-between animate-in fade-in"
                    >
                      {/* Image header */}
                      <div className="relative aspect-video overflow-hidden bg-gray-50 shrink-0">
                        <img 
                          src={blog.image} 
                          alt={blog.title} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                        <span className="absolute top-4 left-4 bg-white/95 text-gray-855 text-[10px] font-black px-2.5 py-1 rounded-full uppercase shadow-md backdrop-blur-xs font-display flex items-center gap-1.5">
                          <i className="fa-solid fa-tag text-brand-orange text-[9px]"></i> {blog.category}
                        </span>
                      </div>

                      {/* Info Content body */}
                      <div className="p-6 flex-1 flex flex-col justify-between text-left">
                        <div className="space-y-2 mb-6">
                          <div className="flex items-center gap-2 text-xs text-gray-400 font-sans">
                            <i className="fa-solid fa-calendar-days text-[11px]"></i>
                            <span>{blog.date}</span>
                          </div>
                          
                          <h3 className="text-base sm:text-lg font-extrabold text-gray-800 font-display leading-tight group-hover:text-brand-orange transition-colors">
                            {blog.title}
                          </h3>
                          
                          <p className="text-xs text-gray-500 leading-relaxed font-sans line-clamp-2">
                             {blog.summary}
                          </p>
                        </div>

                        {/* Interactive reaction footer */}
                        <div className="flex items-center justify-between border-t border-dashed border-gray-150 pt-4 mt-auto">
                          <span className="text-xs font-bold text-brand-orange flex items-center gap-1.5 hover:underline">
                            <i className="fa-solid fa-book-open text-[11px]"></i> Lire la recette complète
                          </span>

                          <button
                            onClick={(e) => handleLike(blog.id, e)}
                            className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-m-red transition-colors"
                          >
                            <i className={`fa-heart ${liked ? 'fa-solid text-m-red' : 'fa-regular'}`} />
                            <span className="font-bold">{articleLikes}</span>
                          </button>
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            // READ FULL ARTICLE INTERACTIVITY
            <motion.div 
              key="article-view"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="max-w-3xl mx-auto"
            >
              <button
                onClick={() => setActiveArticle(null)}
                className="flex items-center gap-1.5 text-xs font-bold text-brand-orange hover:underline mb-8"
              >
                <i className="fa-solid fa-arrow-left text-[11px]"></i> Retour à la liste du Blog
              </button>

              <div className="space-y-6">
                <span className="bg-brand-orange/10 text-brand-orange text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider font-display inline-block">
                  {activeArticle.category}
                </span>

                <h1 className="text-2xl sm:text-4xl font-extrabold text-gray-900 font-display tracking-tight leading-tight">
                  {activeArticle.title}
                </h1>

                <div className="flex flex-wrap gap-4 items-center text-xs text-gray-400 border-b border-gray-100 pb-5">
                  <span className="flex items-center gap-1.5 font-sans"><i className="fa-solid fa-calendar-days"></i> {activeArticle.date}</span>
                  <span className="text-gray-250">|</span>
                  <span className="flex items-center gap-1.5 font-sans"><i className="fa-solid fa-clock"></i> {getArticleDetails(activeArticle.title).readTime}</span>
                </div>

                <img 
                  src={activeArticle.image} 
                  alt={activeArticle.title} 
                  referrerPolicy="no-referrer"
                  className="w-full aspect-video object-cover rounded-3xl shadow-md border border-gray-100" 
                />

                <p className="text-sm sm:text-base text-gray-600 font-sans leading-relaxed text-left italic bg-amber-50/40 p-5 rounded-2xl border-l-4 border-amber-400">
                  "{activeArticle.summary}"
                </p>

                {/* Recipe Blueprint panel */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 text-left font-sans">
                  
                  {/* Ingredients */}
                  <div className="bg-gray-50 rounded-2xl p-5 border border-gray-150 h-fit text-left">
                    <h3 className="font-extrabold text-gray-800 text-sm font-display uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <i className="fa-solid fa-list-check text-brand-orange"></i> Ingrédients
                    </h3>
                    <ul className="space-y-2 text-xs text-gray-600 text-left">
                      {getArticleDetails(activeArticle.title).ingredients.map((ing, k) => (
                        <li key={k} className="flex items-start gap-1.5 text-left">
                          <span className="text-brand-orange mt-0.5">•</span>
                          <span>{ing}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Cooking Procedure guidelines */}
                  <div className="md:col-span-2 space-y-4 text-left">
                    <h3 className="font-extrabold text-gray-800 text-sm font-display uppercase tracking-wider flex items-center gap-1.5 text-left">
                      <i className="fa-solid fa-utensils text-brand-orange"></i> Préparation Étape par Étape
                    </h3>
                    <div className="space-y-4 text-left">
                      {getArticleDetails(activeArticle.title).steps.map((step, idx) => (
                        <div key={idx} className="flex gap-3 text-left">
                          <span className="w-6 h-6 bg-brand-orange/10 text-brand-orange text-xs font-extrabold rounded-full flex items-center justify-center shrink-0 mt-0.5 font-display">
                            {idx + 1}
                          </span>
                          <p className="text-xs sm:text-sm text-gray-605 leading-relaxed font-sans text-left">
                            {step}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Return button */}
                <div className="pt-10 border-t border-gray-100 mt-12 text-center">
                  <button
                    onClick={() => setActiveArticle(null)}
                    className="bg-brand-orange hover:bg-brand-orange/95 text-white font-bold px-8 py-3 rounded-xl text-xs sm:text-sm shadow-md"
                  >
                    Retour à la liste principale
                  </button>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
