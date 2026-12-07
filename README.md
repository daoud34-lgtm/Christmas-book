# Christmas Book 🎄

Site d'affiliation ebooks sur le thème de Noël : sélection de lectures, guides SEO
et liens affiliés Amazon avec divulgation de transparence intégrée.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Accueil : compte à rebours, sélection de fiches de lecture, guides |
| `guides/meilleurs-ebooks-noel.html` | Article SEO : les meilleurs ebooks de Noël |
| `guides/livres-recettes-noel.html` | Article SEO : livres de recettes des fêtes |
| `divulgation-affiliation.html` | Page de transparence (obligatoire pour l'affiliation) |
| `js/config.js` | **Tes identifiants d'affiliation** |
| `js/books.js` | Catalogue des fiches (ajoute un livre = il apparaît sur l'accueil) |
| `css/style.css` | Thème Noël, responsive |

## Mettre ton identifiant Amazon

1. Inscris-toi sur [Amazon Partenaires](https://partenaires.amazon.fr).
2. Ouvre `js/config.js` et remplace :
   ```js
   amazonTag: "VOTRE_TAG_AMAZON-21",
   ```
   par ton identifiant (format `tonpseudo-21`).
3. Complète ton nom et ton email dans `divulgation-affiliation.html`.

Les liens sont construits automatiquement avec `rel="sponsored nofollow"`,
comme l'exige la politique d'Amazon et les bonnes pratiques Google.

## Publier le site gratuitement (GitHub Pages)

1. Va dans **Settings → Pages** du dépôt.
2. Source : **Deploy from a branch**, branche `main`, dossier `/ (root)`.
3. Ton site sera en ligne sur :
   `https://daoud34-lgtm.github.io/christmas-book/`

Une fois le déploiement activé, mets à jour les URL dans `sitemap.xml` et
`robots.txt` si tu utilises un autre domaine (Netlify, Vercel, nom de domaine perso).

## Ajouter une fiche de lecture

Dans `js/books.js`, ajoute :

```js
{
  title: "Titre du livre",
  author: "Auteur",
  category: "Enfants",          // Classique, Enfants, Cuisine…
  price: "≈ 5 € en ebook",
  rating: 4,                    // de 1 à 5
  summary: "Ton avis en 2-3 phrases.",
  keywords: "titre auteur ebook" // utilisé pour le lien Amazon
}
```

## Rappels légaux

- Mentionne la nature affiliée des liens (déjà fait : bandeau automatique + page de transparence).
- Ne recommande que des livres que tu as lus ou vérifiés.
- Amazon Partenaires exige une première vente sous 180 jours pour valider le compte.
