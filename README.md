# Niya Parfum (نية) — Modèle Vitrine Web Lik

Template de démonstration du portfolio de l'agence **Web Lik** : une maison de parfum artisanale à Meknès.
Stack : **Vite · Vanilla JS · CSS** (site statique prêt à déployer). Aucun WebGL, aucune dépendance 3D, aucun backend.

## Lancer en local

```bash
npm install
npm run dev
```

Le serveur de développement tourne sur le port **5176**.

Pour générer la version de production dans `dist/` :

```bash
npm run build
npm run preview
```

Le serveur de prévisualisation tourne sur le port **4176**.

## Modifier les prix et les textes

Tout se trouve dans un seul fichier commenté en français : **`src/data.js`**.

- `PRICING` : **les prix en dirhams (DH)** — 30 ml `150`, 50 ml `250`, coffret découverte 3 × 30 ml `390`, atelier `350`. Les cartes, la barre d'achat, le panier et le message WhatsApp suivent automatiquement.
- `BRAND` : nom, fondatrice, ville, WhatsApp (`212665948003`), Instagram (`@niya_parfums`), soutiens.
- `UI` : libellés d'interface FR / AR.
- `PRODUCTS` : les 3 parfums — Friouato (grotte de Friouato), Détroit (Tanger), Riad (Fès) — histoire, notes (tête, cœur, fond), photo, texte alternatif.
- `COFFRET`, `ATELIER` (3 étapes), `TRANSPARENCY` (5 points), `MAISON`, `JOURNAL` (3 guides), `REVIEWS` (noms de démonstration), `FOOTER`, `WA` (messages WhatsApp pré-remplis).

Les textes sont bilingues `{ fr, ar }`. Les prix sont des exemples de démonstration.

## Panier et WhatsApp

- Panier réel : `localStorage` (clé `niya-parfum-cart`), ajout depuis les cartes, le coffret et la barre d'achat collante, quantité, retrait, sous-total.
- Tiroir « Votre panier » : focus piégé, fermeture par Échap, clic sur le voile ou bouton, focus rendu au bouton d'origine.
- « Commander sur WhatsApp » ouvre `wa.me/212665948003` avec le récapitulatif de la commande pré-rempli, dans la langue active.
- « Réserver par WhatsApp » (atelier) ouvre le même numéro avec un message de réservation pré-rempli (350 DH, séance du samedi 26 décembre, 14h00, Meknès).

## Langues

Français par défaut, arabe au choix (RTL). Le choix est mémorisé dans `localStorage` (clé `niya-parfum-lang`). `src/lang.js` applique `lang` et `dir` sur `<html>` ; changer de langue reconstruit la page sans la recharger. En arabe : Amiri et Aref Ruqaa pour les titres, IBM Plex Sans Arabic pour le texte.

## Système de design

Voir **`DESIGN-DNA.md`** et **`src/tokens.css`** : papier crème `#F4EEE3`, brun expresso `#3A2314`, encre `#211510`, un seul accent caramel `#8C5E3C`. Typographies *Cormorant Garamond* (titres), *Manrope* (texte), *Amiri*, *Aref Ruqaa*, *IBM Plex Sans Arabic* (arabe).

## Assets

- `public/images/hero-bottle.jpg`, `dark-smoke.jpg`, `atelier.jpg`, `friouato-cave.jpg`, `notes-flatlay.jpg` — photos d'illustration compressées (< 300 Ko chacune).
- `public/images/weblik-logo.png` — crédit agence dans le pied de page.
- `public/favicon.svg` — icône.

## Accessibilité et mouvement

- Textes alternatifs sur chaque image, lien d'évitement, focus visible, contrastes vérifiés (encre/crème, crème/expresso, caramel/crème).
- Révélation au scroll et zoom photo au survol désactivés sous `prefers-reduced-motion: reduce` ; les états masqués ne s'appliquent que si JS est actif (`.has-motion`).
- Barre d'achat collante : 2 rangées sur mobile, une rangée à partir de 760 px ; le pied de page garde toujours une réserve de bas de page pour que la barre ne recouvre rien.

## Crédit

Site de démonstration réalisé par **Web Lik**. Photos d'illustration, prix et avis fictifs.
