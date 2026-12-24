# Niya Parfum — Design DNA

Système visuel du modèle vitrine **Web Lik**. Direction éditoriale calme et chaude : maison de parfum, pas boutique de soldes. Papier crème, brun expresso, un seul accent caramel.

---

## 1. Principes directeurs

1. **Éditorial avant tout** : grands titres serif légers, filets fins, numéros 01→07, blancs généreux. Pas de cartes à ombres, pas de badges criards.
2. **La photo porte le rythme** : hero asymétrique (texte à gauche, flacon à droite), bandes pleine largeur (interlude, coffret, atelier brun, journal).
3. **Un seul accent** : le caramel `#8C5E3C` sert aux filets, numéros et petits labels ; sur fond brun profond il s'éclaircit en `#D0A37C` pour rester lisible.
4. **L'arabe est un citoyen de première classe** : RTL par propriétés logiques, Amiri pour les titres, Aref Ruqaa pour la phrase signature « لكل عطر قصة », IBM Plex Sans Arabic pour le texte, aucun interlettrage sur l'arabe.

## 2. Tokens (`src/tokens.css`)

### Couleurs
| Rôle | Token | Valeur |
|---|---|---|
| Fond papier | `--paper` | `#F4EEE3` |
| Bande calme | `--paper-soft` | `#EBE2D2` |
| Surface levée (tiroir, barre d'achat, ticket) | `--paper-raised` | `#FBF7EF` |
| Brun profond (atelier, pied de page, boutons) | `--espresso` | `#3A2314` |
| Encre | `--ink` | `#211510` |
| Texte secondaire | `--ink-soft` | `#5A4636` |
| Texte discret | `--ink-muted` | `#6E5A48` |
| Accent unique | `--caramel` | `#8C5E3C` |
| Accent sur brun | `--caramel-soft` | `#D0A37C` |
| Filets | `--line` / `--line-strong` / `--line-dark` | encre à 14 % / 30 %, crème à 18 % |

Contrastes : encre sur papier ≈ 15:1 · espresso sur papier ≈ 12:1 · caramel sur papier ≈ 4,8:1 · caramel doux sur espresso ≈ 6,4:1 · texte secondaire sur papier ≈ 7,6:1.

### Typographie
- **Titres latins** : *Cormorant Garamond* 300/400 (+ italique 300/400 pour le hero et les citations). Hero `clamp(3rem, 6.2vw, 6.25rem)` ligne 0.98, interlettrage −0.02em. Titres de section `clamp(2.25rem, 4.6vw, 4rem)`.
- **Texte** : *Manrope* 400/500/600, corps 16 px / ligne 24 px.
- **Labels** : sans 12 px, 600, majuscules, interlettrage 0.18em, caramel, précédés d'un filet de 32 px.
- **Arabe** : *Amiri* 400/700 pour les titres (ligne 1.3–1.45), *Aref Ruqaa* 400 pour « لكل عطر قصة », *IBM Plex Sans Arabic* 400/500/600 pour le corps (ligne 1.75).

### Espacement et grille
Base 8 px : `--space-1` 4 px → `--space-32` 128 px. Conteneur 1240 px, gouttière `clamp(1rem, 4vw, 2.5rem)`. Sections `clamp(4rem, 8vw, 8rem)`.
- Mobile < 760 : 1 colonne, marge 16 px.
- ≥ 900 : parfums en 3 colonnes, coffret et atelier en 2 colonnes.
- ≥ 960 : navigation horizontale, menu mobile masqué.
- Cibles tactiles : boutons 52 px, commandes d'en-tête 44 px, barre d'achat 48 px.

## 3. Structure de la page

1. En-tête collant : wordmark NIYA / PARFUM + نية, navigation, FR / AR, panier avec compteur.
2. Hero asymétrique : label, « L'intention devient parfum. », une ligne, deux boutons, photo flacon.
3. Interlude : « لكل عطر قصة ».
4. **01 — Les parfums** : 3 cartes-récits (Friouato, Détroit, Riad) — photo carrée, lieu + famille, histoire, notes tête/cœur/fond, choix 30/50 ml, prix, ajout au panier.
5. **02 — Le coffret** : « 3 parfums, 1 prix, livraison partout au Maroc », ticket 3 × 30 ml / 390 DH, « Composer mon coffret ».
6. **03 — L'atelier** (brun expresso + photo fumée) : Explorer, Composer, Repartir, 350 DH, « Réserver par WhatsApp », prochaine séance.
7. **04 — Transparence** : « Rien de caché dans le flacon », liste numérotée 01→05.
8. **05 — La maison** : Nassera Niya, la grotte de Friouato, Instagram et soutiens.
9. **06 — Journal** : 3 guides courts dépliables (`<details>`).
10. **07 — Avis** : 3 citations, noms de démonstration.
11. Pied de page brun : navigation, contact, WhatsApp, Instagram, Meknès, crédit « Site de démonstration » + logo Web Lik.
12. Barre d'achat collante et tiroir « Votre panier ».

## 4. Mouvement

- Personnalité **Premium** : lente et retenue. Courbe signature `cubic-bezier(0.22, 1, 0.36, 1)` ; sortie `--ease-drawer` `cubic-bezier(0.32, 0.72, 0, 1)`.
- Durées : 180 ms (retour d'état), 420 ms (tiroir, barre d'achat), 800 ms (révélations), 1100 ms (zoom photo).
- Hero : fondu + montée 24 px, décalage 90 ms par élément ; photo : fondu + montée + échelle 1.02→1.
- Scroll : fondu + montée 24 px par blocs (IntersectionObserver), décalage 60–100 ms, une seule fois.
- Photos : zoom 1.045 au survol (pointeur fin uniquement).
- Tiroir : glissement depuis le bord d'attaque (droite en FR, gauche en AR), voile en fondu, 420 ms.
- `prefers-reduced-motion: reduce` : toutes les animations et transitions sont neutralisées, aucun contenu masqué.

## 5. RTL

Propriétés logiques partout (`padding-inline`, `inset-inline-end`, `border-inline-start`, `margin-inline`). Icônes fléchées retournées. Tiroir ancré sur `inset-inline-end`. Interlettrage et majuscules désactivés en arabe. Le wordmark NIYA reste en `dir="ltr"`.
