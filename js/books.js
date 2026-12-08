/*
 * Catalogue des fiches de lecture.
 * Ajoute un objet ici : la fiche apparaît automatiquement sur l'accueil
 * et les liens affiliés Amazon sont construits depuis js/config.js.
 *
 * image : chemin de la couverture, ex. "img/chant-de-noel.jpg" (optionnel).
 * Place le fichier image dans le dossier img/ du dépôt.
 */
const BOOKS = [
  {
    title: "Un chant de Noël",
    author: "Charles Dickens",
    category: "Classique",
    price: "≈ 1 € en ebook",
    rating: 5,
    image: "",
    summary:
      "Le classique absolu de Noël : l'avare Ebenezer Scrooge est visité par trois esprits qui vont transformer son cœur. Court, puissant, à lire en famille chaque décembre.",
    keywords: "un chant de noel dickens ebook",
  },
  {
    title: "Le Grinch qui vola Noël",
    author: "Dr. Seuss",
    category: "Enfants",
    price: "≈ 6 € en ebook",
    rating: 4,
    image: "",
    summary:
      "L'histoire du Grinch, la créature verte qui déteste Noël et décide de le voler aux habitants de Chouville. Parfait pour les 4-8 ans, avec une morale qui fait mouche.",
    keywords: "le grinch qui vola noel livre",
  },
  {
    title: "La Nuit avant Noël",
    author: "Clement Clarke Moore",
    category: "Enfants",
    price: "≈ 3 € en ebook",
    rating: 4,
    image: "",
    summary:
      "Le célèbre poème lu la veille de Noël dans des millions de foyers. Une tradition de lecture idéale pour attendre le passage du Père Noël.",
    keywords: "la nuit avant noel livre enfants",
  },
  {
    title: "Meilleures recettes de Noël",
    author: "Sélection cuisine",
    category: "Cuisine",
    price: "≈ 8 € en ebook",
    rating: 4,
    image: "",
    summary:
      "Bûches, biscuits de Noël, menus festifs : les livres de cuisine qui sauvent le réveillon, avec des recettes réalisables même quand on n'est pas chef.",
    keywords: "livre recettes noel ebook",
  },
  {
    title: "Contes d'hiver et de Noël",
    author: "Andersen, Hoffmann…",
    category: "Classique",
    price: "gratuit à ≈ 2 €",
    rating: 5,
    image: "",
    summary:
      "Une collection de contes scandinaves et européens dédiés à l'hiver et aux fêtes. L'ambiance cocooning parfaite pour les longues soirées de décembre.",
    keywords: "contes de noel hiver ebook",
  },
  {
    title: "Lettres au Père Noël",
    author: "Sélection enfants",
    category: "Enfants",
    price: "≈ 4 € en ebook",
    rating: 5,
    image: "",
    summary:
      "Des livres-jeux et albums pour préparer Noël avec les plus petits : lettres au Père Noël, jeux de recherche, coloriages à imprimer. Idéal calmer l'excitation du réveillon.",
    keywords: "lettre pere noel livre enfants jeu",
  },
];
