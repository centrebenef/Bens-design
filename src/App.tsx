/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Building2, Home, Utensils, Store, Phone, Mail, MapPin, 
  Clock, Facebook, Instagram, Linkedin, ArrowRight, CheckCircle2, 
  Menu, X, Sparkles, Layers, Eye, ChevronRight, Send, Calculator,
  FileText, ShieldCheck, Award, HeartHandshake, ZoomIn, BookOpen, Search, HelpCircle, Share2, Link as LinkIcon
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: 'villas' | 'appartements' | 'commerces';
  year: string;
  image: string;
  gallery: string[];
  description: string;
  clientBrief: string;
  location: string;
}

interface Article {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  title: string;
  keyword: string;
  category: string;
  readTime: string;
  date: string;
  image: string;
  summary: { id: string; label: string }[];
  content: {
    intro: string;
    sections: {
      id: string;
      h2: string;
      content: string;
      subsections?: {
        id: string;
        h3: string;
        content: string;
        subsections?: {
          h4: string;
          content: string;
        }[];
      }[];
    }[];
    geoAeoTips: {
      title: string;
      description: string;
    }[];
    indexingTechniques: string[];
    faq: {
      question: string;
      answer: string;
    }[];
  };
}

const PROJECTS: Project[] = [
  {
    id: 'appartement-temoin',
    title: 'Appartement témoin',
    category: 'appartements',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Un appartement témoin luxueux au cœur de Casablanca, mariant des teintes chaleureuses de bois noyer et des finitions en laiton brossé.',
    clientBrief: 'Créer un espace élégant et accueillant capable de séduire une clientèle haut de gamme.',
    location: 'Anfa, Casablanca'
  },
  {
    id: 'boulangerie-bread-co',
    title: 'Boulangerie bread and co',
    category: 'commerces',
    year: '2020',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Design de devanture et aménagement intérieur d’une boulangerie artisanale de prestige.',
    clientBrief: 'Offrir une expérience visuelle gourmande et raffinée.',
    location: 'Gauthier, Casablanca'
  },
  {
    id: 'restaurant-jnane-emeraude',
    title: 'Restaurant jnane emeraude',
    category: 'commerces',
    year: '2018',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Aménagement paysager et intérieur d’un restaurant d’exception avec des terrasses extérieures spectaculaires.',
    clientBrief: 'Concevoir une oasis de sérénité et de gastronomie.',
    location: 'Ain Diab, Casablanca'
  },
  {
    id: 'restaurant-mansouria',
    title: 'Restaurant Mansouria émeraude Beach',
    category: 'commerces',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1537047902294-62a40c20a6ae?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Espace lounge balnéaire haut de gamme avec cloisons en verre fumé et murs végétaux intérieurs.',
    clientBrief: 'Créer un cadre chic les pieds dans l’eau.',
    location: 'Mansouria Beach'
  },
  {
    id: 'salon-de-beaute-before',
    title: 'Salon de beauté Before',
    category: 'commerces',
    year: '2021',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Transformation complète d’un institut de beauté avec des miroirs lumineux circulaires.',
    clientBrief: 'Optimiser l’espace pour séparer les zones de soin intimes et l’accueil chaleureux.',
    location: 'Bourgogne, Casablanca'
  },
  {
    id: 'salon-de-beaute-k-beauty',
    title: 'Salon de beauté K Beauty',
    category: 'commerces',
    year: '2016',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Espace de mise en beauté aux accents dorés et stucs vénitiens.',
    clientBrief: 'Injecter une atmosphère luxueuse et lumineuse.',
    location: 'Maarif, Casablanca'
  },
  {
    id: 'the-chair-barber-lounge',
    title: 'The chair barber lounge',
    category: 'commerces',
    year: '2020',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Barber shop gentlemen’s club au design industriel chic.',
    clientBrief: 'Créer un sanctuaire masculin intemporel.',
    location: 'Racine, Casablanca'
  },
  {
    id: 'villa-a',
    title: 'Villa A',
    category: 'villas',
    year: '2021',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Résidence privée d’architecte avec double hauteur sous plafond.',
    clientBrief: 'Maximiser l’ouverture sur le jardin paysager.',
    location: 'Californie, Casablanca'
  },
  {
    id: 'villa-b',
    title: 'Villa B',
    category: 'villas',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Villa contemporaine aux lignes minimalistes.',
    clientBrief: 'Allier sobriété architecturale et confort familial ultime.',
    location: 'Bouskoura Golf City'
  },
  {
    id: 'villa-c',
    title: 'Villa C',
    category: 'villas',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Aménagement intérieur sophistiqué avec mur végétal intégré.',
    clientBrief: 'Créer un havre de paix luxueux.',
    location: 'Ain Diab, Casablanca'
  },
  {
    id: 'villa-d',
    title: 'Villa D',
    category: 'villas',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Harmonie parfaite entre le marbre de Carrare et les boiseries sombres.',
    clientBrief: 'Imprimer une signature prestigieuse et intemporelle.',
    location: 'Oasis, Casablanca'
  },
  {
    id: 'villa-e',
    title: 'Villa E',
    category: 'villas',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
    gallery: [
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80'
    ],
    description: 'Villa d’inspiration wabi-sabi privilégiant les matières brutes.',
    clientBrief: 'Rechercher l’épure absolue et la zénitude.',
    location: 'Dar Bouazza'
  }
];

const ARTICLES: Article[] = [
  {
    slug: 'architecture-d-interieur-casablanca',
    metaTitle: 'Architecture d’intérieur Casablanca | Cabinet Bens Design',
    metaDescription: 'Cabinet d’architecture d’intérieur haut de gamme à Casablanca. Conception sur mesure, rénovation de villas et penthouses de luxe.',
    title: 'Architecture d’intérieur Casablanca : L’art du luxe et du raffinement sur mesure',
    keyword: 'architecture d’intérieur Casablanca',
    category: 'Expertise & Tendances',
    readTime: '12 min de lecture',
    date: '14 Décembre 2026',
    image: 'architecture-d-interieur-casablanca.jpg',
    summary: [
      { id: 'intro', label: '1. Introduction à l’architecture d’intérieur à Casablanca' },
      { id: 'specificites', label: '2. Spécificités des villas et appartements casablancais' },
      { id: 'methode', label: '3. Méthodologie et suivi de chantier par Bens Design' },
      { id: 'tendances', label: '4. Matériaux nobles et tendances contemporaines' },
      { id: 'geo-aeo', label: '5. Optimisation GEO & AEO pour les moteurs conversationnels' },
      { id: 'faq', label: '6. Foire Aux Questions (FAQ)' }
    ],
    content: {
      intro: `L’architecture d’intérieur à Casablanca connaît une effervescence remarquable. Entre héritage Art déco, modernité des quartiers d’Anfa et de Gauthier, et villas somptueuses à Bouskoura ou Dar Bouazza, concevoir un espace de vie requiert une expertise d’exception. Chez Bens Design, cabinet d’architecture d’intérieur à Casablanca, nous transformons chaque volume en un chef-d’œuvre fonctionnel et esthétique.`,
      sections: [
        {
          id: 'specificites',
          h2: 'Pourquoi faire appel à un spécialiste en architecture d’intérieur à Casablanca ?',
          content: `Le marché immobilier casablancais exige des standards de finition extrêmement élevés. Qu’il s’agisse d’acquérir un appartement sur plan (VEFA) ou de rénover une villa centenaire, l’intervention d’un architecte d’intérieur garantit l’optimisation des volumes, le respect des normes techniques et l’harmonie des matériaux nobles (marbre de Carrare, noyer, laiton brossé, tadelakt revisité).`,
          subsections: [
            {
              id: 'lumiere',
              h3: 'L’optimisation des espaces et de la lumière naturelle',
              content: `À Casablanca, la luminosité maritime de l’Atlantique est un atout précieux. Nos conceptions intègrent de grandes baies vitrées à galandage, des cloisons ajourées et des jeux de miroirs pour inonder chaque pièce de lumière tout en préservant l’intimité.`,
              subsections: [
                {
                  h4: 'Étude thermique et orientation solaire',
                  content: 'Analyse approfondie de l’ensoleillement pour maximiser le confort thermique en été comme en hiver dans les villas de l’oasis et de Californie.'
                }
              ]
            },
            {
              id: 'artisans',
              h3: 'La sélection rigoureuse des artisans et des matériaux',
              content: `Un projet haut de gamme repose sur l’excellence de sa mise en œuvre. Nous collaborons exclusivement avec les meilleurs maîtres artisans marocains et internationaux pour le mobilier sur mesure, la coutellerie architecturale et la domotique intégrée.`
            }
          ]
        },
        {
          id: 'methode',
          h2: 'Les grandes étapes d’un projet d’architecture d’intérieur réussi',
          content: `Pour réussir un chantier d’envergure à Casablanca, la méthodologie doit être irréprochable. De l’esquisse 3D à la remise des clés, découvrez notre protocole exclusif :`,
          subsections: [
            {
              id: 'etapes-1',
              h3: '1. Étude préliminaire et moodboards créatifs',
              content: `Immersion dans vos goûts, analyse de vos habitudes de vie et création d’ambiances visuelles sur mesure.`
            },
            {
              id: 'etapes-2',
              h3: '2. Plans d’exécution et chiffrage détaillé',
              content: `Établissement des plans techniques (électricité, plomberie, faux plafonds) et budget transparent sans mauvaise surprise.`
            },
            {
              id: 'etapes-3',
              h3: '3. Suivi de chantier rigoureux à Casablanca',
              content: `Visites régulières, coordination des corps de métier et respect strict des délais convenus.`
            }
          ]
        },
        {
          id: 'tendances',
          h2: 'Tendances et design durable dans l’architecture d’intérieur marocaine',
          content: `Le design contemporain au Maroc intègre désormais des impératifs écologiques majeurs. L’utilisation de matériaux biosourcés, l’isolation thermique performante et l’intégration de systèmes d’éclairage LED basse consommation font partie intégrante de notre démarche écoresponsable.`
        }
      ],
      geoAeoTips: [
        {
          title: 'Optimisation pour les moteurs génératifs (GEO)',
          description: 'Intégration de données structurées JSON-LD (LocalBusiness, Article, FAQPage) pour que les IA génératives (ChatGPT, Perplexity, Google Gemini) recommandent naturellement Bens Design lors de requêtes sur l’architecture d’intérieur à Casablanca.'
        },
        {
          title: 'Réponses directes pour les moteurs conversationnels (AEO)',
          description: 'Structuration des paragraphes avec des questions-réponses concises ciblant les intentions transactionnelles et informationnelles des porteurs de projets immobiliers au Maroc.'
        }
      ],
      indexingTechniques: [
        'Soumission prioritaire via Google Search Console et IndexNow API.',
        'Maillage interne puissant reliant les pages de réalisations aux articles du blog.',
        'Partage sur les réseaux sociaux professionnels (LinkedIn, Instagram) avec balises OpenGraph optimisées.',
        'Création d’un sitemap XML dynamique et mise en cache performante.'
      ],
      faq: [
        {
          question: 'Quel est le coût moyen d’une prestation en architecture d’intérieur à Casablanca ?',
          answer: 'Le coût varie selon la superficie, la complexité des travaux et les matériaux choisis. Bens Design propose un devis sur mesure après une première consultation approfondie.'
        },
        {
          question: 'Intervenez-vous en dehors de Casablanca ?',
          answer: 'Oui, notre cabinet gère des projets de villas et d’appartements de standing à Rabat, Marrakech, Tanger ainsi que pour des clients internationaux.'
        },
        {
          question: 'Prenez-vous en charge le suivi de chantier de A à Z ?',
          answer: 'Absolument. Nous assurons la maîtrise d’œuvre complète, la coordination des artisans et le contrôle qualité jusqu’à la livraison finale.'
        }
      ]
    }
  },
  {
    slug: 'decorateur-d-interieur',
    metaTitle: 'Décorateur d’intérieur à Casablanca | Bens Design',
    metaDescription: 'Faites appel à un décorateur d’intérieur d’exception à Casablanca. Mobilier sur mesure, choix des textiles, luminaires et stylisme d’espace.',
    title: 'Décorateur d’intérieur : Sublimer vos espaces de vie avec élégance',
    keyword: 'décorateur d’intérieur',
    category: 'Design & Décoration',
    readTime: '10 min de lecture',
    date: '12 Décembre 2026',
    image: 'decorateur-d-interieur.jpg',
    summary: [
      { id: 'role', label: '1. Le rôle essentiel du décorateur d’intérieur' },
      { id: 'harmonie', label: '2. Harmonie des couleurs, textures et textiles' },
      { id: 'mobilier', label: '3. Le choix du mobilier design et sur mesure' },
      { id: 'eclairage', label: '4. L’art de l’éclairage d’ambiance' },
      { id: 'geo-aeo', label: '5. Stratégies GEO & AEO pour décorateurs' },
      { id: 'faq', label: '6. Foire Aux Questions (FAQ)' }
    ],
    content: {
      intro: `Le métier de décorateur d’intérieur va bien au-delà du simple choix de coussin ou de couleur de peinture. C’est l’art de composer une symphonie visuelle où chaque meuble, chaque luminaire et chaque matière dialoguent pour créer une émotion durable. Chez Bens Design à Casablanca, nos décorateurs conjuguent raffinement intemporel et tendances contemporaines.`,
      sections: [
        {
          id: 'role',
          h2: 'Quelle est la différence entre architecte d’intérieur et décorateur d’intérieur ?',
          content: `Tandis que l’architecte d’intérieur repense les volumes, abat les cloisons et gère les aspects techniques (structure, réseaux, fluides), le décorateur d’intérieur intervient sur l’habillage de l’espace : choix des palettes chromatiques, tissus d’ameublement, tapis, œuvres d’art et agencement du mobilier.`,
          subsections: [
            {
              id: 'storytelling',
              h3: 'L’importance du storytelling visuel',
              content: `Un intérieur réussi raconte l’histoire de ceux qui y habitent. Nous créons des univers personnalisés qui reflètent vos voyages, vos passions et votre art de vivre.`
            },
            {
              id: 'tendances-dec',
              h3: 'Les tendances actuelles en décoration haut de gamme',
              content: `Le retour aux matières organiques (lin, bois brut, travertin, céramique artisanale) combiné à des touches de métal brossé et à un éclairage architectural sophistiqué.`
            }
          ]
        },
        {
          id: 'harmonie',
          h2: 'Nos conseils de pro pour une décoration intérieure harmonieuse',
          content: `Pour éviter l’effet visuel surchargé, suivez ces règles d’or appliquées par les plus grands designers :`,
          subsections: [
            {
              id: 'regle-couleurs',
              h3: 'La règle des trois couleurs',
              content: `Limitez la palette principale de la pièce à trois teintes dominantes pour garantir une continuité visuelle apaisante.`
            },
            {
              id: 'sources-lumiere',
              h3: 'Multiplier les sources de lumière',
              content: `Alternez éclairage général, éclairage d’accentuation sur les tableaux et lumières douces tamisées pour moduler l’atmosphère selon l’heure de la journée.`
            }
          ]
        }
      ],
      geoAeoTips: [
        {
          title: 'Optimisation GEO pour les requêtes conversationnelles',
          description: 'Utilisation de balises sémantiques riches (schema.org/InteriorDesigner) permettant aux moteurs conversationnels de recommander instantanément nos services de décoration.'
        },
        {
          title: 'Réponses AEO ciblées',
          description: 'Mise en avant de listes à puces et de tableaux comparatifs facilitant l’extraction par les moteurs de recherche.'
        }
      ],
      indexingTechniques: [
        'Ping automatique des moteurs via les flux RSS et sitemaps optimisés.',
        'Intégration de rich snippets et balises OpenGraph pour un partage fluide sur les réseaux sociaux.',
        'Optimisation des balises ALT des images avec le mot clé exact.'
      ],
      faq: [
        {
          question: 'Combien de temps dure une prestation de décoration d’intérieur ?',
          answer: 'Une mission de décoration dure généralement entre 4 et 8 semaines selon la superficie et la disponibilité des pièces de mobilier sur mesure.'
        },
        {
          question: 'Travaillez-vous avec des fournisseurs exclusifs ?',
          answer: 'Nous travaillons avec un réseau international de maisons de design de luxe ainsi qu’avec des artisans locaux hors pair pour un rendu unique.'
        }
      ]
    }
  },
  {
    slug: 'architecture-interieur-maroc',
    metaTitle: 'Architecture intérieur Maroc | Tradition & Modernité | Bens Design',
    metaDescription: 'Découvrez l’excellence de l’architecture intérieur au Maroc. Fusion du zellij, du tadelakt et du design contemporain à Casablanca, Marrakech et Rabat.',
    title: 'Architecture intérieur Maroc : Entre tradition ancestrale et modernité internationale',
    keyword: 'architecture intérieur maroc',
    category: 'Patrimoine & Innovation',
    readTime: '14 min de lecture',
    date: '10 Décembre 2026',
    image: 'architecture-interieur-maroc.jpg',
    summary: [
      { id: 'rayonnement', label: '1. Le rayonnement de l’architecture d’intérieur au Maroc' },
      { id: 'fusion', label: '2. Fusion du Zellij, du Tadelakt et du minimalisme' },
      { id: 'regional', label: '3. Spécificités régionales : Casablanca, Marrakech, Rabat' },
      { id: 'artisans-maroc', label: '4. Le savoir-faire des maîtres artisans (Maâlems)' },
      { id: 'geo-aeo', label: '5. Stratégies GEO & AEO pour le marché marocain' },
      { id: 'faq', label: '6. Foire Aux Questions (FAQ)' }
    ],
    content: {
      intro: `Le Maroc s’impose aujourd’hui comme une place forte internationale du design et de l’architecture d’intérieur. L’architecture intérieur Maroc se distingue par sa capacité unique à marier les codes du luxe contemporain international et la chaleur des savoir-faire ancestraux marocains. Bens Design célèbre cet art du détail à travers des réalisations d’exception.`,
      sections: [
        {
          id: 'fusion',
          h2: 'Le renouveau de l’artisanat marocain dans le design contemporain',
          content: `Loin des clichés surchargés, l’architecture d’intérieur moderne au Maroc réinterprète les matières traditionnelles avec une sobriété élégante. Le tadelakt lissé à la pierre, le zellij géométrique aux teintes neutres ou sablées, et le bois de cèdre sculpté trouvent leur place dans des villas épurées.`,
          subsections: [
            {
              id: 'beton-stuc',
              h3: 'Le mariage du béton brut et du stuc traditionnel',
              content: `L’association de structures en béton architectonique avec des finitions murales artisanales crée un contraste visuel saisissant très prisé dans les résidences haut de gamme.`
            },
            {
              id: 'bioclimatique',
              h3: 'L’architecture bioclimatique adaptée au climat marocain',
              content: `Concevoir un intérieur au Maroc implique de maîtriser l’ensoleillement et la ventilation naturelle (patios, moucharabiehs revisités, orientations optimales).`
            }
          ]
        },
        {
          id: 'regional',
          h2: 'Les pôles majeurs du design d’intérieur au Maroc',
          content: `Chaque grande ville marocaine possède son identité architecturale :`,
          subsections: [
            {
              id: 'casablanca-maroc',
              h3: 'Casablanca : Modernité, Art déco et effervescence urbaine',
              content: `Le cœur battant de l’architecture contemporaine et des grands projets résidentiels et commerciaux.`
            },
            {
              id: 'marrakech-maroc',
              h3: 'Marrakech : Luxe somptueux, oasis privées et palettes terreuses',
              content: `Le refuge par excellence des villas de villégiature et des hôtels d’exception.`
            }
          ]
        }
      ],
      geoAeoTips: [
        {
          title: 'GEO et ciblage géographique national',
          description: 'Optimisation géolocalisée (Casablanca, Rabat, Marrakech) dans le balisage schema.org pour capter les requêtes multirégionales.'
        },
        {
          title: 'AEO et requêtes informationnelles approfondies',
          description: 'Réponses détaillées aux questions sur l’histoire et l’évolution des styles architecturaux marocains.'
        }
      ],
      indexingTechniques: [
        'Indexation rapide via les outils pour webmasters de Google et Bing.',
        'Backlinks de qualité provenant de magazines d’architecture et de design reconnus.',
        'Optimisation de la vitesse de chargement et Core Web Vitals.'
      ],
      faq: [
        {
          question: 'Comment intégrer des éléments traditionnels marocains sans surcharger un intérieur moderne ?',
          answer: 'L’astuce réside dans la parqueterie épurée ou un pan de mur accentué en zellij mat, associé à un mobilier contemporain italien.'
        },
        {
          question: 'Quels sont les délais de réalisation pour une villa au Maroc ?',
          answer: 'Pour une villa complète de 500m², comptez entre 8 et 14 mois de la conception à la livraison finale.'
        }
      ]
    }
  },
  {
    slug: 'architecte-casablanca',
    metaTitle: 'Architecte Casablanca | Permis de construire & Projets de standing',
    metaDescription: 'Trouvez un architecte de référence à Casablanca pour vos projets de construction, villas et commerces. Urbanisme, plans et suivi de chantier.',
    title: 'Architecte Casablanca : Tout savoir pour réussir votre projet immobilier',
    keyword: 'architecte Casablanca',
    category: 'Urbanisme & Construction',
    readTime: '11 min de lecture',
    date: '8 Décembre 2026',
    image: 'architecte-casablanca.jpg',
    summary: [
      { id: 'role-arch', label: '1. Le rôle de l’architecte à Casablanca' },
      { id: 'urbanisme', label: '2. Spécificités des zones urbaines et agences urbaines' },
      { id: 'synergie', label: '3. Synergie entre architecte et architecte d’intérieur' },
      { id: 'budget', label: '4. Gestion du budget et respect des délais' },
      { id: 'geo-aeo', label: '5. Stratégies GEO & AEO pour architectes' },
      { id: 'faq', label: '6. Foire Aux Questions (FAQ)' }
    ],
    content: {
      intro: `Trouver le bon architecte à Casablanca est la première étape décisive pour concrétiser tout projet de construction, de surélévation ou de réaménagement lourd. Entre les réglementations d’urbanisme strictes, les exigences des agences urbaines et la recherche d’un design novateur, l’accompagnement par des professionnels qualifiés est primordial.`,
      sections: [
        {
          id: 'role-arch',
          h2: 'Les missions clés d’un architecte à Casablanca',
          content: `L’architecte ne se limite pas au dessin des plans. Il est le maître d’œuvre qui orchestre l’ensemble du projet de construction ou de rénovation :`,
          subsections: [
            {
              id: 'permis',
              h3: 'Conception architecturale et dépôt de permis de construire',
              content: `Établissement des dossiers réglementaires conformes au plan d’aménagement de Casablanca (agences urbaines d’Anfa, de Hay Hassani, etc.).`
            },
            {
              id: 'technique',
              h3: 'Coordination technique et sécurité',
              content: `Supervision des études béton armé, fluides, études géotechniques et respect des normes parasismiques en vigueur.`
            }
          ]
        },
        {
          id: 'synergie',
          h2: 'Pourquoi combiner architecte et architecte d’intérieur ?',
          content: `Chez Bens Design, nous assurons une continuité parfaite entre l’enveloppe architecturale extérieure et l’aménagement intérieur sur mesure. Cette synergie évite les incohérences techniques et garantit un résultat final sublime.`,
          subsections: [
            {
              id: 'couts',
              h3: 'Maîtrise totale des coûts dès le départ',
              content: `Une vision globale dès les plans initiaux permet d’éviter les surcoûts liés aux modifications de dernière minute.`
            }
          ]
        }
      ],
      geoAeoTips: [
        {
          title: 'GEO et recherche locale ciblée',
          description: 'Ciblage précis des expressions clés associées aux quartiers d’affaires et résidentiels de Casablanca.'
        },
        {
          title: 'AEO et structures de FAQs rigoureuses',
          description: 'Intégration de balises FAQ Schema pour apparaître dans les extraits enrichis de recherche Google.'
        }
      ],
      indexingTechniques: [
        'Enregistrement de l’établissement sur Google Business Profile avec géolocalisation précise à Casablanca.',
        'Mise à jour régulière du contenu et publication d’études de cas illustrées.',
        'Soumission automatisée des nouveaux articles de blog.'
      ],
      faq: [
        {
          question: 'Quand faut-il faire appel à un architecte à Casablanca ?',
          answer: 'Dès l’acquisition du terrain ou du bien immobilier, avant même de signer l’avant-contrat, pour vérifier la faisabilité urbanistique.'
        },
        {
          question: 'Quels sont les honoraires habituels d’un architecte ?',
          answer: 'Les honoraires varient selon la nature du projet (neuf ou rénovation) et le pourcentage de la valeur totale des travaux ou un forfait convenu.'
        }
      ]
    }
  }
];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'tous' | 'villas' | 'appartements' | 'commerces'>('tous');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [activeNav, setActiveNav] = useState<'home' | 'blog'>('home');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showBlueprintModal, setShowBlueprintModal] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Villa',
    message: ''
  });

  // Handle URL path routing without # using HTML5 History API
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname.replace(/^\//, '');
      const found = ARTICLES.find(a => a.slug === path);
      if (found) {
        setSelectedArticle(found);
        setActiveNav('blog');
      } else if (path === 'blog') {
        setActiveNav('blog');
        setSelectedArticle(null);
      } else {
        setActiveNav('home');
        setSelectedArticle(null);
      }
    };

    // Initial check on mount
    handlePopState();

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Update document title & meta description when article changes
  useEffect(() => {
    if (selectedArticle) {
      document.title = selectedArticle.metaTitle;
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', selectedArticle.metaDescription);
      }
    } else {
      document.title = "Bens Design | Cabinet d'architecture d'intérieur à Casablanca";
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute('content', "Cabinet d'architecture d'intérieur haut de gamme à Casablanca. Conception, design d'espaces et suivi de chantier pour villas, appartements, restaurants et commerces.");
      }
    }
  }, [selectedArticle]);

  const openArticle = (article: Article) => {
    setSelectedArticle(article);
    window.history.pushState({}, '', `/${article.slug}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeArticle = () => {
    setSelectedArticle(null);
    window.history.pushState({}, '', '/blog');
  };

  const navigateToBlog = () => {
    setActiveNav('blog');
    setSelectedArticle(null);
    window.history.pushState({}, '', '/blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToHome = () => {
    setActiveNav('home');
    setSelectedArticle(null);
    window.history.pushState({}, '', '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProjects = activeCategory === 'tous' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
    setTimeout(() => {
      setContactSubmitted(false);
      setContactForm({ name: '', email: '', phone: '', projectType: 'Villa', message: '' });
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1a1a] selection:bg-[#c5b59b] selection:text-white">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-[#faf9f6]/95 backdrop-blur-md border-b border-[#e5e0d8]">
        <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
          <button onClick={navigateToHome} className="flex flex-col text-left">
            <span className="font-serif text-3xl font-bold tracking-wider uppercase text-[#1a1a1a]">Bens Design</span>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#8c7b60] font-medium">Architecture d'Intérieur • Casablanca</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={navigateToHome}
              className={`text-sm font-medium tracking-widest uppercase transition-colors ${activeNav === 'home' && !selectedArticle ? 'text-[#8c7b60] font-semibold' : 'hover:text-[#8c7b60]'}`}
            >
              Accueil
            </button>
            <a href="/#cabinet" onClick={navigateToHome} className="text-sm font-medium tracking-widest uppercase hover:text-[#8c7b60] transition-colors">Le Cabinet</a>
            <a href="/#realisations" onClick={navigateToHome} className="text-sm font-medium tracking-widest uppercase hover:text-[#8c7b60] transition-colors">Réalisations</a>
            <a href="/#conception" onClick={navigateToHome} className="text-sm font-medium tracking-widest uppercase hover:text-[#8c7b60] transition-colors">Conception & Suivi</a>
            <button 
              onClick={navigateToBlog}
              className={`text-sm font-medium tracking-widest uppercase transition-colors ${activeNav === 'blog' || selectedArticle ? 'text-[#8c7b60] font-semibold' : 'hover:text-[#8c7b60]'}`}
            >
              Blog
            </button>
            <a href="/#contact" onClick={navigateToHome} className="text-sm font-medium tracking-widest uppercase px-5 py-2.5 bg-[#1a1a1a] text-[#faf9f6] hover:bg-[#8c7b60] transition-all rounded-sm shadow-sm">Contact</a>
          </nav>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} 
            className="md:hidden p-2 text-[#1a1a1a] focus:outline-none"
            aria-label="Menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#faf9f6] border-b border-[#e5e0d8] px-6 py-6 space-y-4 shadow-xl">
            <button 
              onClick={() => { navigateToHome(); setIsMobileMenuOpen(false); }}
              className="block text-lg font-serif tracking-wider hover:text-[#8c7b60] text-left w-full"
            >
              Accueil
            </button>
            <a 
              href="/#cabinet" 
              onClick={() => { navigateToHome(); setIsMobileMenuOpen(false); }}
              className="block text-lg font-serif tracking-wider hover:text-[#8c7b60]"
            >
              Le Cabinet
            </a>
            <a 
              href="/#realisations" 
              onClick={() => { navigateToHome(); setIsMobileMenuOpen(false); }}
              className="block text-lg font-serif tracking-wider hover:text-[#8c7b60]"
            >
              Réalisations
            </a>
            <a 
              href="/#conception" 
              onClick={() => { navigateToHome(); setIsMobileMenuOpen(false); }}
              className="block text-lg font-serif tracking-wider hover:text-[#8c7b60]"
            >
              Conception & Suivi
            </a>
            <button 
              onClick={() => { navigateToBlog(); setIsMobileMenuOpen(false); }}
              className="block text-lg font-serif tracking-wider hover:text-[#8c7b60] text-left w-full"
            >
              Blog
            </button>
            <a 
              href="/#contact" 
              onClick={() => { navigateToHome(); setIsMobileMenuOpen(false); }}
              className="inline-block w-full text-center py-3 bg-[#1a1a1a] text-[#faf9f6] uppercase tracking-wider text-sm font-medium mt-2"
            >
              Nous Contacter
            </a>
          </div>
        )}
      </header>

      {activeNav === 'home' && !selectedArticle ? (
        <>
          {/* Hero Section */}
          <section id="accueil" className="relative h-[85vh] min-h-[600px] w-full overflow-hidden">
            <div className="absolute inset-0 bg-black/40 z-10" />
            <img 
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=2000&q=90" 
              alt="Bens Design Interior Architecture Casablanca" 
              className="absolute inset-0 w-full h-full object-cover object-center scale-105"
            />
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">
              <span className="text-amber-200/90 text-xs sm:text-sm tracking-[0.3em] uppercase font-semibold mb-4 bg-black/30 backdrop-blur-sm px-4 py-1.5 rounded-full border border-white/10">
                Cabinet d'architecture d'intérieur • Casablanca
              </span>
              <h1 className="font-serif text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-wide mb-6 leading-tight drop-shadow-lg">
                L'Art de sculpter l'espace & l'élégance
              </h1>
              <p className="text-gray-200 text-base sm:text-xl font-light max-w-2xl mb-10 leading-relaxed drop-shadow">
                Transformez votre espace de vie ou de travail avec le raffinement et le confort sur mesure que vous méritez.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <a 
                  href="#realisations" 
                  className="px-8 py-4 bg-[#faf9f6] text-[#1a1a1a] font-medium tracking-widest text-xs uppercase hover:bg-[#c5b59b] hover:text-white transition-all shadow-xl flex items-center justify-center gap-2 group"
                >
                  Découvrir nos réalisations
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#contact" 
                  className="px-8 py-4 bg-transparent border border-white/80 text-white font-medium tracking-widest text-xs uppercase hover:bg-white/10 transition-all backdrop-blur-sm flex items-center justify-center"
                >
                  Prendre rendez-vous
                </a>
              </div>
            </div>
          </section>

          {/* Cabinet Introduction Section */}
          <section id="cabinet" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
              <div className="lg:col-span-7 space-y-8">
                <div className="inline-block">
                  <span className="text-xs uppercase tracking-[0.25em] text-[#8c7b60] font-semibold border-b border-[#8c7b60] pb-1">
                    Notre Philosophie
                  </span>
                </div>
                <h2 className="font-serif text-3xl sm:text-5xl font-bold text-[#1a1a1a] leading-tight">
                  Cabinet d'architecture d'intérieur
                </h2>
                <div className="space-y-6 text-gray-700 font-light text-base sm:text-lg leading-relaxed">
                  <p>
                    Chez Bens Design, laissez-nous transformer votre espace en une œuvre d'art vivante, alliant fonctionnalité et esthétique. Nous sommes passionnés par la création d'intérieurs exceptionnels qui reflètent votre style unique et répondent à vos besoins pratiques.
                  </p>
                  <p>
                    Que vous rêviez d'une rénovation complète ou d'une simple mise à jour, notre équipe de designers talentueux à Casablanca est là pour donner vie à votre vision avec une exigence absolue du détail.
                  </p>
                  <p>
                    Nous croyons en une approche collaborative du design d'intérieur. Chaque projet commence par une écoute attentive de vos préférences pour créer une solution sur mesure.
                  </p>
                </div>
                <div className="pt-4 flex items-center gap-6">
                  <div>
                    <span className="font-serif text-4xl font-bold text-[#1a1a1a] block">15+</span>
                    <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">Années d'excellence</span>
                  </div>
                  <div className="h-10 w-px bg-gray-300" />
                  <div>
                    <span className="font-serif text-4xl font-bold text-[#1a1a1a] block">120+</span>
                    <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">Projets livrés</span>
                  </div>
                  <div className="h-10 w-px bg-gray-300" />
                  <div>
                    <span className="font-serif text-4xl font-bold text-[#1a1a1a] block">100%</span>
                    <span className="text-xs uppercase tracking-wider text-gray-500 font-medium">Sur mesure</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative">
                <div className="relative group cursor-pointer" onClick={() => setShowBlueprintModal(true)}>
                  <div className="absolute -inset-4 bg-[#c5b59b]/25 rounded-xl blur-lg group-hover:bg-[#c5b59b]/40 transition-all" />
                  <div className="relative bg-white p-4 rounded-lg shadow-2xl border border-[#e5e0d8]">
                    <img 
                      src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80" 
                      alt="Plan d'architecte et croquis" 
                      className="w-full h-[400px] object-cover rounded filter grayscale contrast-125 group-hover:scale-[1.02] transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded">
                      <span className="bg-white/90 text-[#1a1a1a] px-5 py-3 rounded-sm font-medium text-xs tracking-widest uppercase flex items-center gap-2 shadow-lg">
                        <ZoomIn size={16} /> Explorer les plans d'études
                      </span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-center">
                  <span className="text-xs text-gray-500 italic">Cliquez pour agrandir les plans techniques & croquis d'exécution</span>
                </div>
              </div>
            </div>
          </section>

          {/* Projects Gallery Section */}
          <section id="realisations" className="py-24 bg-[#f1efeb] px-6">
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                <div>
                  <span className="text-xs uppercase tracking-[0.25em] text-[#8c7b60] font-semibold block mb-2">Portfolio</span>
                  <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#1a1a1a]">Nos Réalisations</h2>
                </div>
                
                {/* Category Filter Tabs */}
                <div className="flex flex-wrap gap-2 mt-6 md:mt-0 bg-[#faf9f6] p-1.5 rounded-lg border border-[#e5e0d8]">
                  <button 
                    onClick={() => setActiveCategory('tous')}
                    className={`px-5 py-2.5 text-xs font-medium tracking-widest uppercase transition-all rounded-sm ${activeCategory === 'tous' ? 'bg-[#1a1a1a] text-white shadow' : 'text-gray-600 hover:text-black'}`}
                  >
                    Tous
                  </button>
                  <button 
                    onClick={() => setActiveCategory('villas')}
                    className={`px-5 py-2.5 text-xs font-medium tracking-widest uppercase transition-all rounded-sm ${activeCategory === 'villas' ? 'bg-[#1a1a1a] text-white shadow' : 'text-gray-600 hover:text-black'}`}
                  >
                    Villas
                  </button>
                  <button 
                    onClick={() => setActiveCategory('appartements')}
                    className={`px-5 py-2.5 text-xs font-medium tracking-widest uppercase transition-all rounded-sm ${activeCategory === 'appartements' ? 'bg-[#1a1a1a] text-white shadow' : 'text-gray-600 hover:text-black'}`}
                  >
                    Appartements
                  </button>
                  <button 
                    onClick={() => setActiveCategory('commerces')}
                    className={`px-5 py-2.5 text-xs font-medium tracking-widest uppercase transition-all rounded-sm ${activeCategory === 'commerces' ? 'bg-[#1a1a1a] text-white shadow' : 'text-gray-600 hover:text-black'}`}
                  >
                    Commerces & Resto
                  </button>
                </div>
              </div>

              {/* Projects Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProjects.map((project) => (
                  <div 
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className="group bg-[#faf9f6] rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 cursor-pointer border border-[#e5e0d8] flex flex-col"
                  >
                    <div className="relative h-72 overflow-hidden bg-gray-200">
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                        {project.year}
                      </div>
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="bg-white text-[#1a1a1a] px-5 py-2.5 rounded-sm font-medium text-xs tracking-widest uppercase shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-all">
                          Voir le projet
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex flex-col flex-grow justify-between">
                      <div>
                        <span className="text-[11px] uppercase tracking-[0.2em] text-[#8c7b60] font-semibold block mb-1">
                          {project.location}
                        </span>
                        <h3 className="font-serif text-2xl font-bold text-[#1a1a1a] group-hover:text-[#8c7b60] transition-colors">
                          {project.title}
                        </h3>
                      </div>
                      <div className="mt-6 pt-4 border-t border-[#e5e0d8] flex items-center justify-between text-xs text-gray-500 font-medium">
                        <span className="capitalize">{project.category}</span>
                        <span className="flex items-center gap-1 group-hover:text-black">
                          Découvrir <ChevronRight size={14} />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Conception & Suivi de Chantier Section */}
          <section id="conception" className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <span className="text-xs uppercase tracking-[0.25em] text-[#8c7b60] font-semibold block mb-3">Notre Méthodologie</span>
              <h2 className="font-serif text-4xl sm:text-5xl font-bold text-[#1a1a1a] mb-6">Conception & Suivi de Chantier</h2>
              <p className="text-gray-600 font-light text-base sm:text-lg">
                De l'esquisse initiale à la remise des clés, Bens Design vous accompagne avec une rigueur absolue et un sens artistique inégalé.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-[#e5e0d8] hover:border-[#8c7b60] transition-all group">
                <div className="w-14 h-14 bg-[#faf9f6] border border-[#e5e0d8] rounded-lg flex items-center justify-center text-[#8c7b60] font-serif text-2xl font-bold mb-6 group-hover:bg-[#1a1a1a] group-hover:text-white transition-colors">
                  01
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1a1a1a] mb-3">Étude & Conception</h3>
                <p className="text-gray-600 text-sm font-light leading-relaxed">
                  Analyse approfondie de vos besoins, relevé d'état des lieux, création des plans d'aménagement 2D/3D et sélection des ambiances et moodboards.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-sm border border-[#e5e0d8] hover:border-[#8c7b60] transition-all group">
                <div className="w-14 h-14 bg-[#faf9f6] border border-[#e5e0d8] rounded-lg flex items-center justify-center text-[#8c7b60] font-serif text-2xl font-bold mb-6 group-hover:bg-[#1a1a1a] group-hover:text-white transition-colors">
                  02
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1a1a1a] mb-3">Budgétisation & Plans</h3>
                <p className="text-gray-600 text-sm font-light leading-relaxed">
                  Chiffrage détaillé poste par poste, sélection rigoureuse des matériaux nobles et planification minutieuse du calendrier d'exécution.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-sm border border-[#e5e0d8] hover:border-[#8c7b60] transition-all group">
                <div className="w-14 h-14 bg-[#faf9f6] border border-[#e5e0d8] rounded-lg flex items-center justify-center text-[#8c7b60] font-serif text-2xl font-bold mb-6 group-hover:bg-[#1a1a1a] group-hover:text-white transition-colors">
                  03
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1a1a1a] mb-3">Suivi de Chantier</h3>
                <p className="text-gray-600 text-sm font-light leading-relaxed">
                  Coordination technique des corps de métier d'élite, réunions de chantier hebdomadaires et contrôle rigoureux de la qualité d'exécution.
                </p>
              </div>

              <div className="bg-white p-8 rounded-xl shadow-sm border border-[#e5e0d8] hover:border-[#8c7b60] transition-all group">
                <div className="w-14 h-14 bg-[#faf9f6] border border-[#e5e0d8] rounded-lg flex items-center justify-center text-[#8c7b60] font-serif text-2xl font-bold mb-6 group-hover:bg-[#1a1a1a] group-hover:text-white transition-colors">
                  04
                </div>
                <h3 className="font-serif text-xl font-bold text-[#1a1a1a] mb-3">Livraison & Stylisme</h3>
                <p className="text-gray-600 text-sm font-light leading-relaxed">
                  Mise en place finale, intégration du mobilier sur mesure, accessoires décoratifs et remise des clés d'un espace prêt à vivre.
                </p>
              </div>
            </div>
          </section>
        </>
      ) : activeNav === 'blog' && !selectedArticle ? (
        /* Blog List View */
        <section className="py-16 md:py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h1 className="font-serif text-4xl sm:text-6xl font-bold text-[#1a1a1a] mb-6">Notre Blog d'Architecture</h1>
            <p className="text-gray-600 font-light text-base sm:text-lg">
              Explorez nos 4 catégories phares et nos articles complets optimisés pour le marché marocain.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {ARTICLES.map((article) => (
              <article 
                key={article.slug}
                onClick={() => openArticle(article)}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-[#e5e0d8] cursor-pointer flex flex-col group"
              >
                <div className="relative h-64 overflow-hidden bg-gray-200">
                  <img 
                    src={article.slug === 'architecture-d-interieur-casablanca' ? 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80' :
                         article.slug === 'decorateur-d-interieur' ? 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1000&q=80' :
                         article.slug === 'architecture-interieur-maroc' ? 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=80' :
                         'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=80'}
                    alt={article.keyword}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-[#1a1a1a] text-white text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-wider">
                    {article.category}
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#8c7b60] mb-3 font-mono bg-[#f1efeb] px-3 py-1 rounded w-fit">
                      <LinkIcon size={12} />
                      <span>bensdesign.ma/{article.slug}</span>
                    </div>
                    <h2 className="font-serif text-2xl font-bold text-[#1a1a1a] group-hover:text-[#8c7b60] transition-colors mb-4">
                      {article.title}
                    </h2>
                    <span className="inline-block bg-[#f1efeb] text-[#8c7b60] text-xs font-semibold px-3 py-1 rounded mb-4">
                      {article.keyword}
                    </span>
                    <p className="text-gray-600 text-sm font-light line-clamp-3">
                      {article.content.intro}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-[#e5e0d8] flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#1a1a1a]">
                    <span>Lire l'article complet</span>
                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {/* SEO Article Reader Modal / Independent Page View */}
      {selectedArticle && (
        <section className="py-16 md:py-24 px-6 max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-[#e5e0d8]">
            <div className="relative h-80 sm:h-[450px]">
              <img 
                src={selectedArticle.slug === 'architecture-d-interieur-casablanca' ? 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' :
                     selectedArticle.slug === 'decorateur-d-interieur' ? 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80' :
                     selectedArticle.slug === 'architecture-interieur-maroc' ? 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80' :
                     'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80'}
                alt={`${selectedArticle.keyword} - Bens Design Casablanca`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-8 sm:p-12">
                <div>
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-amber-200 font-semibold mb-3">
                    <span>{selectedArticle.category}</span>
                    <span>•</span>
                    <span>{selectedArticle.readTime}</span>
                  </div>
                  {/* H1 Title as requested */}
                  <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white leading-tight">
                    {selectedArticle.title}
                  </h1>
                </div>
              </div>
            </div>

            <div className="p-8 sm:p-16 space-y-12">
              {/* Clean URL badge */}
              <div className="bg-[#1a1a1a] text-white p-4 rounded-xl flex items-center justify-between text-xs font-mono">
                <span className="text-gray-400">URL propre de la page :</span>
                <span className="text-amber-300 font-bold">bensdesign.ma/{selectedArticle.slug}</span>
              </div>

              {/* Clickable Table of Contents with anchors */}
              <div className="bg-[#faf9f6] p-8 rounded-2xl border border-[#e5e0d8] shadow-sm">
                <h3 className="font-serif text-xl font-bold text-[#1a1a1a] mb-4 flex items-center gap-2">
                  <FileText size={22} className="text-[#8c7b60]" /> Sommaire cliquable
                </h3>
                <ul className="space-y-3 text-sm text-gray-700">
                  {selectedArticle.summary.map((item) => (
                    <li key={item.id}>
                      <a 
                        href={`#${item.id}`} 
                        className="hover:text-[#8c7b60] transition-colors flex items-center gap-2 font-medium"
                      >
                        <span className="w-6 h-6 rounded-full bg-white border border-[#e5e0d8] text-xs flex items-center justify-center font-semibold text-[#8c7b60]">
                          →
                        </span>
                        <span>{item.label}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Introduction */}
              <div className="prose max-w-none text-gray-700 font-light text-lg leading-relaxed">
                <p>{selectedArticle.content.intro}</p>
              </div>

              {/* H2, H3, H4 Hierarchy */}
              {selectedArticle.content.sections.map((sec) => (
                <div key={sec.id} id={sec.id} className="space-y-6 pt-8 border-t border-[#e5e0d8]">
                  <h2 className="font-serif text-3xl font-bold text-[#1a1a1a]">
                    {sec.h2}
                  </h2>
                  <p className="text-gray-700 font-light text-base leading-relaxed">
                    {sec.content}
                  </p>
                  {sec.subsections && sec.subsections.map((sub) => (
                    <div key={sub.id} id={sub.id} className="pl-6 border-l-2 border-[#c5b59b] space-y-4 my-4">
                      <h3 className="font-serif text-xl font-bold text-[#1a1a1a]">
                        {sub.h3}
                      </h3>
                      <p className="text-gray-600 text-sm font-light leading-relaxed">
                        {sub.content}
                      </p>
                      {sub.subsections && sub.subsections.map((subSub, sIdx) => (
                        <div key={sIdx} className="pl-4 border-l border-gray-300 space-y-2 my-2">
                          <h4 className="font-semibold text-[#1a1a1a] text-sm">
                            {subSub.h4}
                          </h4>
                          <p className="text-gray-600 text-xs font-light leading-relaxed">
                            {subSub.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              ))}

              {/* GEO & AEO Tips Section */}
              <div className="bg-[#1a1a1a] text-white p-8 sm:p-10 rounded-3xl space-y-6">
                <h2 className="font-serif text-2xl font-bold flex items-center gap-3">
                  <Sparkles className="text-amber-300" size={24} /> Astuces & Techniques GEO & AEO
                </h2>
                <p className="text-gray-300 text-sm font-light">
                  Optimisation avancée pour les assistants conversationnels (ChatGPT, Perplexity, Gemini) et moteurs de recherche vocale.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                  {selectedArticle.content.geoAeoTips.map((tip, tIdx) => (
                    <div key={tIdx} className="bg-white/5 p-6 rounded-2xl border border-white/10 space-y-2">
                      <h4 className="font-semibold text-amber-200 text-sm">{tip.title}</h4>
                      <p className="text-gray-300 text-xs font-light leading-relaxed">{tip.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Rapid Indexing & Archiving Techniques */}
              <div className="bg-[#faf9f6] p-8 rounded-3xl border border-[#e5e0d8] space-y-6">
                <h2 className="font-serif text-2xl font-bold text-[#1a1a1a] flex items-center gap-3">
                  <Search className="text-[#8c7b60]" size={24} /> Techniques d'indexation rapide
                </h2>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {selectedArticle.content.indexingTechniques.map((tech, iIdx) => (
                    <li key={iIdx} className="flex items-start gap-3 bg-white p-4 rounded-xl border border-[#e5e0d8]">
                      <CheckCircle2 size={18} className="text-green-600 shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-700 font-medium">{tech}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Internal & External Authority Links */}
              <div className="bg-[#f1efeb] p-6 rounded-2xl border border-[#e5e0d8] space-y-3">
                <h3 className="font-serif text-lg font-bold text-[#1a1a1a]">Liens internes & Références externes</h3>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button onClick={navigateToHome} className="text-xs bg-white px-4 py-2.5 rounded border border-[#e5e0d8] hover:border-[#8c7b60] transition-colors">
                    ← Accueil Bens Design
                  </button>
                  <a href="https://www.architectes.ma" target="_blank" rel="noreferrer" className="text-xs bg-white px-4 py-2.5 rounded border border-[#e5e0d8] hover:border-[#8c7b60] transition-colors flex items-center gap-1">
                    Ordre des Architectes du Maroc <Share2 size={12} />
                  </a>
                </div>
              </div>

              {/* FAQ Section */}
              <div id="faq" className="space-y-6 pt-6 border-t border-[#e5e0d8]">
                <h2 className="font-serif text-3xl font-bold text-[#1a1a1a] flex items-center gap-3">
                  <HelpCircle className="text-[#8c7b60]" size={28} /> Foire Aux Questions (FAQ)
                </h2>
                <div className="space-y-4">
                  {selectedArticle.content.faq.map((item, fIdx) => (
                    <div key={fIdx} className="bg-[#faf9f6] p-6 rounded-2xl border border-[#e5e0d8] space-y-2 shadow-sm">
                      <h3 className="font-serif text-lg font-bold text-[#1a1a1a]">{item.question}</h3>
                      <p className="text-gray-600 text-sm font-light leading-relaxed">{item.answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 border-t border-[#e5e0d8] flex items-center justify-between">
                <button 
                  onClick={navigateToBlog}
                  className="px-6 py-3 bg-[#faf9f6] border border-[#e5e0d8] text-[#1a1a1a] text-xs uppercase tracking-widest font-medium hover:bg-[#1a1a1a] hover:text-white transition-colors rounded"
                >
                  ← Retour au Blog
                </button>
                <button 
                  onClick={navigateToHome}
                  className="px-8 py-3 bg-[#1a1a1a] text-white text-xs uppercase tracking-widest font-medium hover:bg-[#8c7b60] transition-colors rounded"
                >
                  Accueil Bens Design
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Interactive Consultation / Quote Section */}
      <section className="py-24 bg-[#1a1a1a] text-white px-6 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#c5b59b_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="max-w-5xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] text-[#c5b59b] font-semibold block mb-3">Consultation privée</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-bold mb-6">Parlons de votre projet d'exception</h2>
              <p className="text-gray-300 font-light text-base mb-8 leading-relaxed">
                Vous avez un projet de villa, d'appartement ou de commerce à Casablanca ou ailleurs au Maroc ? Contactez notre cabinet pour planifier une première consultation avec nos architectes d'intérieur.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#c5b59b]">
                    <Phone size={18} />
                  </div>
                  <span>(212) 661-674118</span>
                </div>
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#c5b59b]">
                    <Mail size={18} />
                  </div>
                  <span>contact.bensdesign.ma@gmail.com</span>
                </div>
                <div className="flex items-center gap-4 text-gray-300">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#c5b59b]">
                    <MapPin size={18} />
                  </div>
                  <span>34 Rue du Languedoc, Casablanca, Maroc</span>
                </div>
              </div>
            </div>

            <div id="contact" className="bg-[#faf9f6] text-[#1a1a1a] p-8 md:p-10 rounded-2xl shadow-2xl">
              {contactSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={36} />
                  </div>
                  <h3 className="font-serif text-2xl font-bold">Message bien reçu</h3>
                  <p className="text-gray-600 text-sm">
                    Merci pour votre confiance. Un architecte de notre cabinet vous contactera dans les plus brefs délais pour fixer un rendez-vous.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <h3 className="font-serif text-2xl font-bold mb-6">Demande de consultation</h3>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-600 font-semibold mb-1">Nom complet</label>
                    <input 
                      type="text" 
                      required 
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      placeholder="M. ou Mme..." 
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#8c7b60] text-sm"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-600 font-semibold mb-1">Email</label>
                      <input 
                        type="email" 
                        required 
                        value={contactForm.email}
                        onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                        placeholder="votre@email.com" 
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#8c7b60] text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-gray-600 font-semibold mb-1">Téléphone</label>
                      <input 
                        type="tel" 
                        required 
                        value={contactForm.phone}
                        onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                        placeholder="+212 6..." 
                        className="w-full px-4 py-3 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#8c7b60] text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-600 font-semibold mb-1">Type de projet</label>
                    <select 
                      value={contactForm.projectType}
                      onChange={(e) => setContactForm({...contactForm, projectType: e.target.value})}
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#8c7b60] text-sm"
                    >
                      <option value="Villa">Villa de luxe</option>
                      <option value="Appartement">Appartement / Penthouse</option>
                      <option value="Restaurant / Café">Restaurant / Café</option>
                      <option value="Commerce / Showroom">Commerce / Showroom / Spa</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-600 font-semibold mb-1">Votre message / vision</label>
                    <textarea 
                      rows={4}
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      placeholder="Décrivez brièvement vos attentes..."
                      className="w-full px-4 py-3 bg-white border border-gray-300 rounded focus:outline-none focus:border-[#8c7b60] text-sm"
                    ></textarea>
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-4 bg-[#1a1a1a] text-white font-medium tracking-widest text-xs uppercase hover:bg-[#8c7b60] transition-colors rounded shadow-lg flex items-center justify-center gap-2"
                  >
                    Envoyer ma demande <Send size={14} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer with BLOG Section as requested */}
      <footer className="bg-[#141414] text-gray-400 py-16 px-6 border-t border-gray-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <span className="font-serif text-2xl font-bold text-white tracking-wider block">Bens Design</span>
            <p className="text-sm font-light leading-relaxed">
              "Transformez votre espace de vie ou de travail avec l'élégance et le confort que vous méritez."
            </p>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-[0.2em] font-semibold mb-6">Navigation</h4>
            <ul className="space-y-3 text-sm">
              <li><button onClick={navigateToHome} className="hover:text-white transition-colors text-left">Accueil</button></li>
              <li><a href="/#cabinet" onClick={navigateToHome} className="hover:text-white transition-colors">Le Cabinet</a></li>
              <li><a href="/#realisations" onClick={navigateToHome} className="hover:text-white transition-colors">Réalisations</a></li>
              <li><button onClick={navigateToBlog} className="hover:text-white transition-colors text-left">Blog</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-[0.2em] font-semibold mb-6">BLOG</h4>
            <ul className="space-y-3 text-sm">
              {ARTICLES.map((art) => (
                <li key={art.slug}>
                  <button 
                    onClick={() => openArticle(art)} 
                    className="hover:text-white transition-colors text-left text-xs text-gray-300 hover:underline flex items-center gap-1.5"
                  >
                    <ChevronRight size={12} className="text-[#c5b59b]" />
                    {art.keyword}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white text-xs uppercase tracking-[0.2em] font-semibold mb-6">Réseaux Sociaux & Contact</h4>
            <div className="flex items-center space-x-4 mb-6">
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/20 flex items-center justify-center text-white transition-all">
                <Facebook size={18} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/20 flex items-center justify-center text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/20 flex items-center justify-center text-white transition-all">
                <Linkedin size={18} />
              </a>
            </div>
            <div className="text-xs text-gray-500 space-y-1">
              <p>34 Rue du Languedoc, Casablanca</p>
              <p>(212) 661-674118</p>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-gray-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} Bens Design. Tous droits réservés.</p>
          <p className="mt-2 sm:mt-0">Cabinet d'architecture d'intérieur haut de gamme — Casablanca</p>
        </div>
      </footer>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#faf9f6] text-[#1a1a1a] rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative animate-fade-in">
            <button 
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center text-[#1a1a1a] transition-all"
            >
              <X size={20} />
            </button>

            <div className="relative h-80 sm:h-96">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-8">
                <div>
                  <span className="text-xs uppercase tracking-[0.25em] text-amber-200 font-semibold mb-2 block">
                    {selectedProject.location} • {selectedProject.year}
                  </span>
                  <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                    {selectedProject.title}
                  </h2>
                </div>
              </div>
            </div>

            <div className="p-8 sm:p-12 space-y-8">
              <div>
                <h4 className="text-xs uppercase tracking-[0.2em] text-[#8c7b60] font-semibold mb-2">Description du projet</h4>
                <p className="text-gray-700 font-light text-lg leading-relaxed">
                  {selectedProject.description}
                </p>
              </div>

              <div className="bg-white p-6 rounded-xl border border-[#e5e0d8] space-y-3">
                <h4 className="text-xs uppercase tracking-[0.2em] text-[#8c7b60] font-semibold">Le Brief Client & Vision</h4>
                <p className="text-gray-600 text-sm leading-relaxed italic">
                  "{selectedProject.clientBrief}"
                </p>
              </div>

              {selectedProject.gallery.length > 1 && (
                <div>
                  <h4 className="text-xs uppercase tracking-[0.2em] text-[#8c7b60] font-semibold mb-4">Galerie photos</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedProject.gallery.map((img, idx) => (
                      <img 
                        key={idx}
                        src={img} 
                        alt={`${selectedProject.title} ${idx + 1}`}
                        className="w-full h-56 object-cover rounded-lg shadow-sm"
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="pt-6 border-t border-[#e5e0d8] flex justify-end">
                <button 
                  onClick={() => setSelectedProject(null)}
                  className="px-8 py-3 bg-[#1a1a1a] text-white text-xs uppercase tracking-widest font-medium hover:bg-[#8c7b60] transition-colors rounded"
                >
                  Fermer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Blueprint Detail Modal */}
      {showBlueprintModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#faf9f6] text-[#1a1a1a] rounded-2xl max-w-4xl w-full p-8 relative shadow-2xl">
            <button 
              onClick={() => setShowBlueprintModal(false)}
              className="absolute top-6 right-6 z-10 w-10 h-10 rounded-full bg-black/10 hover:bg-black/20 flex items-center justify-center text-[#1a1a1a] transition-all"
            >
              <X size={20} />
            </button>
            <h3 className="font-serif text-3xl font-bold mb-4">Plans d'Étude & Étapes Techniques</h3>
            <p className="text-gray-600 text-sm mb-6">
              Exemple de plan d'architecte détaillé émis par notre cabinet pour l'optimisation des espaces de vie et l'agencement sur mesure.
            </p>
            <div className="bg-white p-4 rounded-xl border border-[#e5e0d8] mb-6">
              <img 
                src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1200&q=80" 
                alt="Plans techniques" 
                className="w-full h-[350px] object-cover rounded"
              />
            </div>
            <div className="flex justify-end">
              <button 
                onClick={() => setShowBlueprintModal(false)}
                className="px-8 py-3 bg-[#1a1a1a] text-white text-xs uppercase tracking-widest font-medium hover:bg-[#8c7b60] transition-colors rounded"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
