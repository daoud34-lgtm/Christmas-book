/*
 * Catalogue des fiches de lecture.
 * Ajoute un objet ici : la fiche apparaît automatiquement sur l'accueil
 * et les liens affiliés Amazon sont construits depuis js/config.js.
 *
 * image : URL de la couverture (optionnel). Si l'image ne charge pas,
 * un emplacement décoratif s'affiche à la place (voir js/main.js).
 */
const BOOKS = [
  {
    title: "Un chant de Noël",
    author: "Charles Dickens — Folio",
    category: "Classique",
    price: "≈ 3 € en poche",
    rating: 5,
    image:
      "https://m.media-amazon.com/images/I/81lisPwJaQL.jpg",
    summary:
      "Le classique absolu de Noël : l'avare Ebenezer Scrooge est visité par trois esprits qui vont transformer son cœur. Court, puissant, à relire en famille chaque décembre.",
    keywords: "un chant de noel dickens folio",
  },
  {
    title: "Comment le Grinch a volé Noël",
    author: "Dr. Seuss — Pocket Jeunesse",
    category: "Enfants",
    price: "≈ 6 €",
    rating: 4,
    image:
      "https://images.noosfere.org/couv/p/ppj623-2000.jpg",
    summary:
      "Le Grinch déteste Noël et décide de voler la fête aux habitants de Chouville. Drôle, rimbaldien des enfants, avec une morale qui fait mouche dès 4 ans.",
    keywords: "comment le grinch a volé noel dr seuss",
  },
  {
    title: "La nuit avant Noël",
    author: "Clement C. Moore, ill. Sara Gianassi",
    category: "Enfants",
    price: "≈ 8 €",
    rating: 4,
    image:
      "https://m.media-amazon.com/images/I/81NYApEgI6L.jpg",
    summary:
      "Le célèbre poème lu la veille de Noël dans des millions de foyers, ici illustré avec douceur par Sara Gianassi. La tradition idéale pour attendre le Père Noël.",
    keywords: "la nuit avant noel moore gianassi",
  },
  {
    title: "Recettes de Noël faciles et délicieuses",
    author: "Larousse",
    category: "Cuisine",
    price: "≈ 13 €",
    rating: 4,
    image:
      "https://media.hachette.fr/fit-in/500x500/imgArticle/LAROUSSE/2025/9782036087477-001-X.jpeg",
    summary:
      "60 recettes de fête réalisables sans passer des heures en cuisine : foie gras aux abricots, dinde aux marrons, bûche à la vanille. Le sauveur de réveillons.",
    keywords: "recettes de noel faciles et delicieuses larousse",
  },
  {
    title: "Contes",
    author: "Hans Christian Andersen — Folio Classique",
    category: "Classique",
    price: "≈ 10 € en poche",
    rating: 5,
    image:
      "https://products-images.di-static.com/image/andersen-hans-christian-contes/9782070387861-475x500-1.webp",
    summary:
      "La Petite Sirène, Le Sapin, La Petite Marchande d'allumettes… Le recueil de référence des contes d'Andersen, dont plusieurs sont indissociables de l'hiver et des fêtes.",
    keywords: "contes andersen folio classique",
  },
  {
    title: "Lettres du Père Noël",
    author: "J.R.R. Tolkien — Pocket",
    category: "Enfants",
    price: "≈ 8 € en poche",
    rating: 5,
    image:
      "https://m.media-amazon.com/images/I/515jA4758uL.jpg",
    summary:
      "Pendant 20 ans, Tolkien a écrit à ses enfants des lettres signées du Père Noël, illustrées de ses propres dessins. Un trésor tendre et drôle, à lire à voix haute.",
    keywords: "lettres du père noel tolkien pocket",
  },
];
