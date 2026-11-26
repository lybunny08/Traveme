# Design — Refonte premium des pages publiques TraveMe

Date : 2026-11-26  
Périmètre : pages publiques uniquement (home, destinations, fiche destination, blog, fiche blog, à propos, réservation, crédits) + navbar/footer partagés. L’admin et le dashboard sont explicitement hors périmètre pour cette passe.

## Intention

TraveMe vend des séjours curatés. Le site actuel utilise un langage visuel générique (Inter partout, fond blanc/noir, cartes arrondies avec ombre, textes génériques) qui ne transmet pas le positionnement premium. L’objectif est de donner une identité éditoriale chaleureuse et cohérente, sans casser le fonctionnement API-driven ni alourdir le catalogue.

## Objectifs

- Une identité visuelle unique, reconnaissable, inspirée de Vita Travel (marketplace éditorial sombre) et Airfield La Caminera (photos plein cadre, serif élégante, rythme maîtrisé).
- Une hiérarchie typographique claire : titres serif, corps sans lisible, une seule échelle.
- Des cartes photo propres : filets fins, pas d’ombres molles, hover discret (lift 2px + zoom 1.03).
- Des pages publiques cohérentes entre elles, avec navbar et footer repensés.
- Corriger le clic des destinations sur la home et les liens morts du footer.

## Non-objectifs

- Refondre l’admin, le dashboard ou l’authentification interne (hors périmètre).
- Modifier le backend, les données ou les photos de destination déjà intégrées.
- Ajouter des effets WebGL, des carrousels timed ou des animations au scroll.

## Approches envisagées

1. **Éditorial sombre (Vita)** — vert profond `#091B20`, ivoire, cartes très structurées. Proche du modèle marketplace, mais trop lourd sur les pages liste.
2. **Luxe nature clair (Airfield)** — ivoire pierre, vert forêt, grands titres serif, une section par écran. Très premium, mais le catalogue paraît trop aéré.
3. **Éditorial chaleureux (retenu)** — surface ivoire, encre/forêt, accent cuivre rare, hero et footer sombres, cartes photo à filets fins. Combine la densité utile du catalogue et le ton premium des deux références.

## Décisions de design

### Palette (tokens Tailwind)

- `canvas` `#F6F2EB` — fond des pages.
- `paper` `#FFFDF9` — surface des cartes.
- `ink` `#14231F` — texte principal et bandeaux sombres.
- `forest` `#1E332C` — sections sombres intermédiaires.
- `deep` `#0C1C18` — hero et footer.
- `copper` `#B4552E` — accent (CTA, soulignements, rares détails).
- `copperHover` `#8F4021`.
- `sand` `#E7DED1` — filets et séparateurs.
- `muted` `#6B756F` — texte secondaire.

L’ancien token `accent` est aligné sur `copper` pour éviter les références cassées.

### Typographie

- Titres : **Instrument Serif** (next/font/google), 400 + italique pour les moments éditoriaux.
- Corps : **DM Sans** (next/font/google), 400/500/600.
- Échelle : `text-5xl/6xl` pour les hero, `text-3xl/4xl` pour les titres de section, `text-base` pour le corps, `text-sm` pour les métadonnées.
- Pas de ALL-CAPS décoratif sauf rares étiquettes fonctionnelles ; pas d’accent d’un seul mot dans un titre.

### Layout et composants

- Container unique `max-w-[1200px] mx-auto px-6`.
- Rythme vertical `py-24` / `py-32`, une section par écran sur la home.
- Cartes : `bg-paper border border-sand`, pas de `shadow-sm`, rayon 2px maximum, image 3:2, hover `translate-y-[-2px]` + `scale(1.03)` sur l’image.
- Boutons : une seule paire (cuivre plein / contour ivoire), `focus-visible:ring-copper`, état pressé.
- Navbar : transparente sur le hero, ivoire après scroll, liens soulignés au hover, CTA cuivre.
- Footer : `bg-deep`, trois colonnes de liens réels uniquement, signature éditoriale, ligne de crédits photo.

### Motion

- Entrée unique du hero au chargement (`data-enter` / animation CSS).
- Micro-interactions au hover sur cartes, boutons et liens.
- `prefers-reduced-motion` respecté : aucune animation dans ce cas.

## Plan par page

- **Home** : hero photo plein écran + recherche, destinations recommandées (carrousel corrigé), section « Elevate » photo/texte, séjour à la une, aperçu blog, témoignages sur bandeau sombre, CTA contact.
- **/destinations** : en-tête éditorial, filtres repensés, grille 3 colonnes de cartes, pagination.
- **/destinations/[slug]** : hero photo, galerie 2 photos, puces d’informations, sidebar de réservation sticky, avis.
- **/blog** et **/[slug]** : cartes éditoriales, typographie de lecture, tags.
- **/about** : hero photo, chiffres, histoire, valeurs, CTA.
- **/booking/[id]** : formulaire sobre et récapitulatif sticky.
- **/credits** : tableau d’attribution aligné sur le nouveau système.

## Correctifs techniques inclus

- Carrousel home : remplacer `pointer-events-none` au `mousedown` par un seuil de drag réel (5px) et annuler le clic uniquement après un vrai drag.
- Footer : supprimer les liens vers des routes inexistantes (`/work`, `/testimonials`, `/culture`, `/content`, `/glossary`, `/tutorials`, `/contact`) ou les rediriger vers des routes réelles.
- Tailwind : définir `scrollbar-hide`, `max-w-8xl`, `prose` (typographie) et remplacer `text-md` par `text-base`.
- Éviter les `<Link>` enveloppant `<Button>` dans les composants publics touchés.
- Harmoniser `/pers` → `/person`.

## Laissé au builder

- Choix exact des images de hero (celles déjà présentes dans `public/images` sont conservées).
- Détails de responsive sous 768px, sous réserve de respecter une colonne et des cibles tactiles ≥44px.
- Vérification finale : `tsc --noEmit`, parcours navigateur des pages publiques, absence de 404 et liens cliquables.
