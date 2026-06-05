import { Product, BlogItem } from './types';

export const PRODUCTS: Product[] = [
  // Légumes & Feuilles (vegetables)
  {
    id: 'veg-1',
    name: 'Vrais  Pondu',
    price: 2.50,
    originalPrice: 2.99,
    category: 'vegetables',
    image: 'https://injured-moccasin-fea52c9l.edgeone.app/pondu.jpg',
    rating: 4.9,
    reviewsCount: 48,
    weight: '1kg',
    isNew: true,
    description: 'Feuilles de manioc fraîches pilées avec soin, prêtes à cuire. L\'incontournable de la gastronomie congolaise pour préparer un délicieux Pondu traditionnel.'
  },
  {
    id: 'spice-4',
    name: 'CREVETTE (Poudre d\'assaisonnement pour crevettes)',
    price: 3.20,
    category: 'spices',
    image: 'https://screeching-teal-tjdjkhnj.edgeone.app/crevete.jpg',
    rating: 4.8,
    reviewsCount: 36,
    weight: '100g',
    description: 'La Fleur Crevette est une poudre d\'assaisonnement de qualité supérieure à la crevette, conçue pour rehausser le goût des fruits de mer de vos plats préférés. Idéale pour les soupes, les sauces, le riz, les pâtes, les légumes, le poisson et les fruits de mer. Son arôme authentique de crevette apporte une délicieuse saveur marine à tous vos repas.\n\nAvantages :\n• Goût riche de crevettes\n• Facile à utiliser\n• Idéal pour les plats de fruits de mer\n• Rehausse le goût des soupes, des ragoûts et des sauces.'
  },
  {
    id: 'veg-3',
    name: 'Ndunda Frais (Brèdes / Épinards Congolais)',
    price: 1.50,
    category: 'vegetables',
    image: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500&auto=format&fit=crop&q=80',
    rating: 4.6,
    reviewsCount: 22,
    weight: 'Botte (env. 400g)',
    description: 'Feuilles de ndunda extrêmement fraîches, tendres et riches en fer, cultivées localement et lavées avec soin pour accompagner vos grillades.'
  },
  {
    id: 'veg-4',
    name: 'Ngai-Ngai Rouge (Oseille Congolaise)',
    price: 1.80,
    originalPrice: 2.10,
    category: 'vegetables',
    image: 'https://images.unsplash.com/photo-1508747703725-719777637510?w=500&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 15,
    weight: 'Botte',
    description: 'Oseille légèrement acidulée, indispensable pour préparer le célèbre bouillon de poulet ou de poisson aux saveurs typiques de Kinshasa.'
  },

  // Fruits Exotiques (fruits)
  {
    id: 'fruit-1',
    name: 'Bananes Plantains Jaunes (Makemba)',
    price: 2.99,
    originalPrice: 3.50,
    category: 'fruits',
    image: 'https://images.unsplash.com/photo-1564758564527-b97d79cb27c1?w=500&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 124,
    weight: 'Régime (env. 1.2kg)',
    isNew: true,
    description: 'Bananes plantains bien mûres et sucrées à chair ferme. Prêtes à être frites en rondelles dorées pour vos irrésistibles Makemba de la RDC !'
  },
  {
    id: 'fruit-2',
    name: 'Safou Frais Sauvage (Prunes Africaines)',
    price: 3.80,
    category: 'fruits',
    image: 'https://images.unsplash.com/photo-1595855759920-86582396756a?w=500&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 54,
    weight: '500g',
    description: 'Véritables prunes safous charnues à la pulpe onctueuse et acidulée. À d' + 'éguster simplement bouillies avec une pincée de sel ou rôties sur la braise.'
  },
  {
    id: 'fruit-3',
    name: 'Mangues Miel de Mbandaka (Parfumées)',
    price: 4.50,
    category: 'fruits',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?w=500&auto=format&fit=crop&q=80',
    rating: 4.8,
    reviewsCount: 39,
    weight: '3 Pièces',
    description: 'Mangues ultra charnues, juteuses et sans fil, cueillies à maturité optimale dans la région verte de l\'Équateur.'
  },

  // Boissons (beverages)
  {
    id: 'bev-1',
    name: 'Jus Tangawisi Artisanal Gingembre-Ananas',
    price: 2.50,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 110,
    weight: '500ml',
    isNew: true,
    description: 'Le célèbre gingembre Tangawisi de Kinshasa ! Pressé frais avec du pur jus d\'ananas et un soupçon de citron pour un coup de fouet rafraîchissant.'
  },
  {
    id: 'bev-2',
    name: 'Café de Spécialité du Kivu (Grains Nobles)',
    price: 6.90,
    originalPrice: 7.50,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=500&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 82,
    weight: '250g',
    description: 'Pur arabica bio cultivé dans les terroirs d\'altitude du Kivu, offrant des notes sauvages de chocolat noir et de zestes de mandarine.'
  },
  {
    id: 'bev-3',
    name: 'Thé Rouge du Kivu aux Agrumes',
    price: 3.50,
    category: 'beverages',
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 29,
    weight: '20 Sachets',
    description: 'Thé d\'altitude aromatique cueilli à l\'est de la RDC, rehaussé d\'écorces d\'oranges douces pour d\'élégants tea times.'
  },

  // Épices & Épicerie (spices)
  {
    id: 'spice-1',
    name: 'PIMENT (Poudre d\'assaisonnement au piment fort)',
    price: 1.95,
    category: 'spices',
    image: 'https://quarrelsome-copper-eebcysyx.edgeone.app/piment.jpg',
    rating: 5.0,
    reviewsCount: 74,
    weight: '100g',
    description: 'La Fleur Piment est un mélange d\'épices en poudre conçu pour les amateurs de saveurs intenses et relevées. Élaboré à partir de piments sélectionnés, il apporte une touche piquante et savoureuse aux sauces, soupes, marinades, viandes et plats traditionnels.\n\nAvantages :\n• Saveur épicée et intense\n• Améliore n\'importe quelle recette\n• Parfait pour les sauces et les marinades\n• Fabriqué à partir de piments de qualité\n• Format pratique de 100 g'
  },
  {
    id: 'spice-2',
    name: 'BARBECUE (Poudre d\'assaisonnement pour grillades et barbecue)',
    price: 2.50,
    category: 'spices',
    image: 'https://given-scarlet-p7k4ab3o.edgeone.app/barbecue%201.jpg',
    rating: 4.8,
    reviewsCount: 41,
    weight: '100g',
    description: 'La Fleur Barbecue est un mélange d\'épices audacieux et fumé, idéal pour les viandes, le poulet, le poisson et les légumes grillés. Son équilibre parfait d\'épices crée une délicieuse saveur barbecue qui rend chaque bouchée inoubliable.\n\nAvantages :\n• Goût de barbecue fumé\n• Parfait pour griller et rôtir\n• Idéal pour le bœuf, le poulet, le poisson et les légumes\n• Ajoute de la profondeur et de la richesse aux recettes\n• Format pratique de 100 g'
  },
  {
    id: 'spice-3',
    name: 'PONDU (Poudre d\'assaisonnement aux feuilles de manioc)',
    price: 2.99,
    category: 'spices',
    image: 'https://harsh-violet-tc6lbpac.edgeone.app/pondu.jpg',
    rating: 4.9,
    reviewsCount: 65,
    weight: '100g',
    description: 'La Fleur Pondu est spécialement conçue pour sublimer les plats traditionnels à base de feuilles de manioc et autres recettes africaines. Élaborée à partir d\'herbes soigneusement sélectionnées et d\'arômes naturels, elle offre une saveur riche et authentique qui transforme les repas du quotidien en véritables délices culinaires.\n\nAvantages :\n• Saveur authentique africaine\n• Parfait pour les feuilles de manioc (Pondu)\n• Idéal pour les ragoûts et les plats de légumes\n• Arôme riche en herbes\n• Format pratique de 100 g'
  },

  // Snacks & Traiteur (snacks)
  {
    id: 'snack-1',
    name: 'Beignets Mikate Chauds (Puff Puff Congolais)',
    price: 3.00,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=500&auto=format&fit=crop&q=80',
    rating: 5.0,
    reviewsCount: 168,
    weight: 'Sachet de 8 pièces',
    isNew: true,
    description: 'Beignets ronds congolais dorés à souhait, croustillants à l\'extérieur et moelleux à l\'intérieur. Traditionnellement consommés au petit-déjeuner ou au goûter.'
  },
  {
    id: 'snack-2',
    name: 'Kamundele (Brochettes de Bœuf au Charcoal)',
    price: 5.90,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&auto=format&fit=crop&q=80',
    rating: 4.9,
    reviewsCount: 145,
    weight: 'Portion de 3 brochettes',
    description: 'Le snack de rue par excellence de Kinshasa ! Brochettes de bœuf marinées à l\'ail, au gingembre et au pili-pili, grillées au barbecue de charbon.'
  },
  {
    id: 'snack-3',
    name: 'Chikwangue Traditionnelle de Mbanza-Ngungu',
    price: 2.20,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1590005354167-6da97870c913?w=500&auto=format&fit=crop&q=80',
    rating: 4.7,
    reviewsCount: 63,
    weight: '1 Pièce (Wrapped)',
    description: 'Pain de manioc fermenté et cuit à la vapeur dans des feuilles de bananier marines. Texture élastique authentique pour accompagner viandes et poissons.'
  },
  {
    id: 'snack-4',
    name: 'Poulet à la Moamba Congolais Maison',
    price: 7.99,
    originalPrice: 8.99,
    category: 'snacks',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500&auto=format&fit=crop&q=80',
    weight: 'Portion Généreuse (500g)',
    isNew: false,
    rating: 5.0,
    reviewsCount: 94,
    description: 'Le plat national congolais ! Poulet tendre mijoté longuement dans une sauce crémeuse à base de noix de palme rouge et d\'épices douces.'
  }
];

export const BLOGS: BlogItem[] = [
  {
    id: 'blog-1',
    title: 'Les secrets du véritable Pondu (Saka-Saka) de Kinshasa',
    summary: 'Découvrez comment faire mijoter et piler vos feuilles de manioc rituelles à l\'huile de palme rouge, ail et poireaux pour un Pondu d\'anthologie.',
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?w=500&auto=format&fit=crop&q=80',
    date: '5 Juin 2026',
    category: 'Traditions'
  },
  {
    id: 'blog-2',
    title: 'L\'essor du Café du Kivu : Fleur d\'or de l\'Est congolais',
    summary: 'Depuis les collines côtoyant le somptueux lac Kivu, partez à la rencontre de planteurs qui s\'unissent pour produire l\'un des meilleurs arabicas africains.',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=500&auto=format&fit=crop&q=80',
    date: '2 Juin 2026',
    category: 'Terroir'
  },
  {
    id: 'blog-3',
    title: 'Recette Mikate & Beignets Congolais ultra moelleux',
    summary: 'Suivez le guide de pétrissage et de repos de pâte pour réaliser de magnifiques beignets sucrés parfaits à tremper dans de la pâte d\'arachide.',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?w=500&auto=format&fit=crop&q=80',
    date: '28 Mai 2026',
    category: 'Goûter'
  }
];

export const CATEGORIES = [
  { key: 'all', label: 'Tous les produits' },
  { key: 'vegetables', label: 'Feuilles & Légumes (Pondu, Fumbwa)' },
  { key: 'fruits', label: 'Fruits & Plantains (Safou, Makemba)' },
  { key: 'beverages', label: 'Boissons & Cafés du Kivu' },
  { key: 'spices', label: 'Épices, Pili-Pili & Huiles de Palme' },
  { key: 'snacks', label: 'Beignets Mikate & Plats Prêts' }
];
