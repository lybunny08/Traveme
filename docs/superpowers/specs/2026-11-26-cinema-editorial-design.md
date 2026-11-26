# Design spec — Cinéma éditorial (Vita × Airfield)

Statut : **en attente d’approbation**. Remplace `2026-11-26-public-premium-redesign-design.md`, qui est abandonné (trop « option C » cuivre/ivoire), ainsi que la tentative Airfield-only (palette seule, sans le rythme Vita).

## 1. Intention

Combinaison explicite des deux références :

- **Vita Travel** apporte la base : fond bleu nuit, photographie plein écran, texte blanc, interface sans-serif, sensation d’agence de voyages cinématographique.
- **Airfield La Caminera** apporte la typographie et le rythme éditorial : grands titres serif très fins, italique d’accent, panneaux ivoire aérés, filets plutôt qu’ombres.

Résultat attendu : un site de maison de voyages premium, sombre et photographique, avec des moments clairs et silencieux — **ni un template SaaS clair, ni une copie Airfield claire**.

## 2. Palette (dosage impose)

| Rôle | Token | Valeur | Usage |
|---|---|---|---|
| Nuit principale | `night` | `#0B1B1F` | ~60 % : fonds de sections photo, hero, cartes sombres |
| Nuit profonde | `deep` | `#071316` | ~10 % : footer, bas des overlays |
| Ivoire | `paper` | `#F5F0E7` | ~30 % : panneaux éditoriaux clairs |
| Encre | `ink` | `#1A2823` | texte sur ivoire |
| Blanc chaud | `cream` | `#F6F1E8` | texte sur nuit |
| Gris nuit | `mutedDark` | `#A8B5B4` | texte secondaire sur nuit |
| Gris papier | `muted` | `#6C736C` | texte secondaire sur ivoire |
| Laiton | `brass` | `#B79B6B` | **≤ 5 %** : eyebrows, filets actifs, bordures CTA |
| Laiton foncé | `brassHover` | `#8F774E` | hover |
| Filet nuit | `lineDark` | `rgba(246,241,232,0.16)` | séparateurs sur fond sombre |
| Filet papier | `lineLight` | `#D9CFBE` | séparateurs sur ivoire |

Règles anti-erreur de dosage :

- Le laiton n’est **jamais** une grande surface : pas de boutons pleins laiton, pas de fonds laiton, pas de cartes laiton. Uniquement 1px, texte 10px et sous-lignes.
- Pas de dégradé orange/cuivre. Le dégradé autorisé est uniquement noir→transparent sur les photos, pour la lisibilité du texte.
- Contraste minimal : texte blanc sur nuit, encre sur ivoire. Jamais de gris sur gris.

## 3. Typographie

- **Interface / corps** : `Inter` (comme Vita), charges via `next/font/google`, variable `--font-sans`. Tailles 12–16px, interlignage 1.7.
- **Titres** : `Cormorant Garamond` (substitut Google de l’Ivy Presto Headline d’Airfield), variable `--font-display`, graisses **300 / 400**, italique 300/400. Uniquement à partir de 28px.
- **Échelle** :
  - Hero `h1` : `clamp(64px, 8vw, 116px)`, line-height `0.94`, tracking `-0.02em`, graisse 300.
  - Titre de section `h2` : `clamp(40px, 5vw, 72px)`, un mot en italique laiton ou cream.
  - Carte `h3` : `28px`, graisse 400.
  - Eyebrow : `10px`, uppercase, tracking `0.28em`, laiton sur nuit / ink/60 sur ivoire.
  - Numéro de section : `12px`, tracking `0.2em`, ex. `01 — THE COLLECTION`.
- Pas de gras > 500, pas de texte serif sous 28px, pas de `text-transform: uppercase` sur les titres serif.

## 4. Rythme et mise en page (anti-template)

Chaque page publique suit une séquence en trois temps, **jamais une grille 3 colonnes répétée partout** :

1. **Hero photographique** : image locale pleine largeur, 70–100vh, titre serif blanc posé en bas, eyebrow au-dessus, filet en bas. Aucune carte flottante, aucun badge, aucun carrousel timed.
2. **Panneau éditorial ivoire** : fond `paper`, texte `ink`, grande marge intérieure (96–128px vertical), filet supérieur, numéro de section, titre serif avec mot italique, paragraphe large max 62ch.
3. **Bandeau photo sombre** : 60–75vh, image locale, overlay nuit→transparent, texte blanc, parfois CTA outlined.

Variations par page pour éviter l’effet template :

| Page | Structure |
|---|---|
| Home | Hero plein écran → mosaïque asymétrique destinations → bandeau sombre → éditorial ivoire → journal en liste large → bandeau final nuit |
| `/destinations` | Hero court (55vh) → rail de filtres en filet sur ivoire → cartes en **2 colonnes larges** (pas 3) → pagination filet |
| `/destinations/[slug]` | Hero photo 75vh → bandeau d’infos en filets → éditorial ivoire 2/3 + carte sticky 1/3 → galerie en mosaïque → avis |
| `/blog` | Hero court → **1 article featured pleine largeur** puis liste 2 colonnes → pagination |
| `/blog/[slug]` | Hero photo → article centré max 720px, `.prose` serif aérée, filets, tags en filets |
| `/about` | Hero photo → chiffres sur nuit en filets → split 40/60 ivoire → valeurs en 2×2 → bandeau final |
| `/booking/[id]` | Fil d’Ariane filet → formulaire 3/5 sur ivoire → récapitulatif sticky 2/5 sur nuit → bouton outlined laiton |
| `/credits` | Titre serif sur nuit → tableau ivoire à filets, liens soulignés laiton |

Règles communes :

- Une seule animation d’entrée sur le hero, `prefers-reduced-motion` respecté. Aucun carrousel automatique, aucune animation au scroll répétitive.
- Images : `object-cover`, format local sous `public/images/`, jamais d’URL distante codée en dur. Cartes `aspect-[4/5]` ou `aspect-[3/2]` selon le contexte.
- Aucune ombre portée, aucun coin arrondi, aucun « icon in a circle » générique. Les séparateurs sont des filets 1px.
- Espacement : multiples de 8 ; sections 96–128px ; conteneur `max-w-[1200px]`, padding 24px mobile / 48px desktop.

## 5. Composants

- **Navbar** : transparente sur le hero, `deep/95` + filet après scroll. Liens 10px uppercase tracking `0.18em`; actif souligné laiton. CTA = 1px laiton, texte cream, pas de bouton imbriqué dans un `<a>`.
- **Boutons** : sur nuit → fond transparent, filet laiton, texte cream, hover laiton/10 ; sur ivoire → fond `ink`, texte `paper`, hover `night`. Aucun coin arrondi, aucune ombre. `buttonClasses` reste le point unique de vérité.
- **Cartes destinations** : sur nuit = image seule + légende sous filet ; sur ivoire = `paper`, filet `lineLight`, image puis corps. Survol : léger `scale(1.02)` de l’image uniquement, pas de translation de la carte.
- **Filtres** : panneau ivoire, labels visibles 10px uppercase, champs soulignés (pas de box), chips en filets.
- **Footer** : `deep`, grand titre serif « Go further. Stay a little longer. », colonnes filetées, liens valides uniquement.

## 6. Contraintes fonctionnelles à conserver

- Le front continue de lire les données de l’API (`NEXT_PUBLIC_API_URL`).
- Clic sur une carte de la home → `/destinations/[slug]` ; seuil de drag 5px avant annulation du clic.
- Aucun `<a><button>` imbriqué ; pas de liens morts (`/contact`, `/work`, etc.).
- Photos CC locales + `/credits` ; `blogCover()` remplace les couvertures distantes 404.
- Une seule balise `<main>` par page.

## 7. Vérification

- Harnais `.superpowers/sdd/public-premium-redesign/check.py` mis à jour pour les nouveaux tokens/polices, tous les checks au vert.
- `npx tsc --noEmit` et `npm run build` au vert.
- Playwright 1440 / 768 / 390 : aucun status ≥ 400, aucune image cassée, pas de débordement horizontal, au moins une image chargée par page, parcours home → fiche destination fonctionnel.
- Contrôle manuel : chaque page possède au moins un moment photo plein écran **et** un panneau ivoire ; le laiton reste un détail.
