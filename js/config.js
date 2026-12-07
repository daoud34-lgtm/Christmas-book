/*
 * Configuration des liens d'affiliation — Christmas Book
 *
 * 1. Crée ton compte Amazon Partenaires : https://partenaires.amazon.fr
 *    -> ton identifiant ressemble à "tonpseudo-21"
 * 2. Remplace VOTRE_TAG_AMAZON-21 ci-dessous par ton identifiant.
 * 3. (Optionnel) Ajoute tes identifiants Audible / Etsy (Awin) quand tu es accepté.
 *
 * Tant que le tag est celui par défaut, les liens pointent vers Amazon sans affiliation.
 */
const AFFILIATE_CONFIG = {
  amazonTag: "VOTRE_TAG_AMAZON-21",
  amazonBase: "https://www.amazon.fr/s?k=",
  audibleUrl: "https://www.audible.fr",
  disclosureText:
    "Ce site contient des liens affiliés : si tu achètes après avoir cliqué, nous touchons une petite commission, sans surcoût pour toi.",
};
