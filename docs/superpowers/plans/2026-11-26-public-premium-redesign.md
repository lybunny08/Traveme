# Public Premium Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refondre l’identité visuelle des pages publiques TraveMe dans un style éditorial premium (option C) et corriger le clic des destinations sur la home.

**Architecture:** On conserve Next.js + Tailwind et les données API existantes. Un système de tokens centralisé dans `tailwind.config.ts` / `globals.css` est appliqué aux composants partagés (navbar, footer, cartes), puis aux pages publiques une par une. Aucune modification backend ni dépendance nouvelle hors `next/font/google`.

**Tech Stack:** Next.js 16.2.9, React 18.2, TypeScript 5.3, Tailwind CSS 3.4, lucide-react, Playwright (vérification uniquement).

**Spec:** `docs/superpowers/specs/2026-11-26-public-premium-redesign-design.md`

## Global Constraints

- Périmètre : pages publiques + navbar/footer uniquement. Admin et dashboard hors périmètre.
- Palette exacte : `canvas #F6F2EB`, `paper #FFFDF9`, `ink #14231F`, `forest #1E332C`, `deep #0C1C18`, `copper #B4552E`, `copperHover #8F4021`, `sand #E7DED1`, `muted #6B756F`. `accent` doit être aligné sur `copper`.
- Typographie : titres `Instrument Serif`, corps `DM Sans`, chargés via `next/font/google`.
- Container : `max-w-[1200px] mx-auto px-6`. Rythme vertical `py-24` / `py-32`.
- Cartes : `bg-paper border border-sand`, pas de `shadow-sm`, hover lift 2px + zoom image 1.03.
- Boutons : une seule paire cuivre plein / contour ivoire, `focus-visible:ring-copper`.
- Aucune animation au scroll, aucun WebGL, aucun nouveau téléchargement d’image.
- Liens morts interdits dans le footer. Contacts sous forme `.example`, pas de numéro de téléphone réel.
- `prefers-reduced-motion` respecté.

## Review Focus

- **Clic simple sur une carte de la home** doit naviguer vers la fiche, même si le conteneur est drag-scrollable → test Task 4 (clic Playwright + URL).
- **Drag réel sur la home** ne doit pas naviguer → test Task 4 (drag Playwright + URL inchangée).
- **Liens du footer** doivent tous mener à une route existante → test Task 3 (aucun href de la liste interdite).
- **Palette/typo appliquées partout** : aucune page publique ne doit rester en `bg-white` + Inter seule → test Task 8 (computed styles sur toutes les routes).
- **Responsive 390/768/1440** : pas de débordement horizontal ni de carte vide → test Task 8 (Playwright à 3 largeurs).

---

### Task 1: Tokens, polices et styles globaux

**Files:**
- Modify: `frontend/tailwind.config.ts`
- Modify: `frontend/app/layout.tsx`
- Modify: `frontend/app/globals.css`

**Interfaces:**
- Consumes: aucun.
- Produces: classes Tailwind `canvas/paper/ink/forest/deep/copper/copperHover/sand/muted`, `font-display`, `font-sans`, utilitaires `scrollbar-hide` et `prose`, `max-w-8xl`.

- [ ] **Step 1: Définir les tokens dans `tailwind.config.ts`**

Ajouter les couleurs de la Global Constraints, aligner `accent` sur `copper`, remplacer `fontFamily.sans` par `var(--font-dm-sans)`, ajouter `fontFamily.display = var(--font-instrument-serif)`, ajouter `maxWidth["8xl"] = "1440px"`.

- [ ] **Step 2: Charger les polices dans `app/layout.tsx`**

Importer `DM_Sans` et `Instrument_Serif` depuis `next/font/google` ; exposer `--font-dm-sans` et `--font-instrument-serif` sur `<body>` ; remplacer `Inter`. Conserver `AuthProvider` et les metadata.

- [ ] **Step 3: Réécrire `app/globals.css`**

`@apply bg-canvas text-ink font-sans` sur `body` ; `::selection` cuivre ; `focus-visible` ring cuivre ; utility `.scrollbar-hide` ; styles `.prose` minimaux (titres, paragraphes, listes, liens, blockquote) puisque le plugin typography n’est pas installé.

- [ ] **Step 4: Vérifier**

Run: `cd frontend && npx tsc --noEmit`  
Expected: aucune erreur.  
Run: Playwright sur `http://localhost:3000/`, lire `getComputedStyle(document.body).backgroundColor` et `fontFamily`.  
Expected: `rgb(246, 242, 235)` et une famille contenant `DM Sans`.

### Task 2: Primitive Button/Link et navbar

**Files:**
- Modify: `frontend/components/ui/Button.tsx`
- Modify: `frontend/components/layout/Navbar.tsx`

**Interfaces:**
- Consumes: tokens Task 1.
- Produces: export `buttonClasses(variant, size, className)` réutilisable ; aucun `<a><button>` dans la navbar.

- [ ] **Step 1: Extraire `buttonClasses` de `Button.tsx`**

Exporter une fonction pure retournant la chaîne de classes ; variantes `primary` (cuivre), `secondary` (contour ivoire), `ghost`, `outline` ; tailles `sm/md/lg` ; ajouter `focus-visible:ring-2 focus-visible:ring-copper focus-visible:ring-offset-2 active:translate-y-px`. Le composant `<button>` existant continue de l’utiliser.

- [ ] **Step 2: Remplacer les `<Link><Button>` de la navbar par des `<Link className={buttonClasses(...)}>`**

Conserver la logique `useAuth`, le scroll listener, le menu mobile et les mêmes destinations. Appliquer `font-display` au logo, liens avec underline animated au hover, fond `bg-canvas/95 border-sand` après scroll.

- [ ] **Step 3: Vérifier**

Run: `npx tsc --noEmit`  
Expected: passe.  
Run: Playwright `document.querySelectorAll('a button').length` sur `/`.  
Expected: `0`.

### Task 3: Footer premium et liens valides

**Files:**
- Modify: `frontend/components/layout/Footer.tsx`

**Interfaces:**
- Consumes: tokens Task 1.
- Produces: footer sans lien mort, avec ligne de crédits photo.

- [ ] **Step 1: Réécrire le footer**

`bg-deep text-paper`, signature en `font-display`, trois colonnes `Explore / Company / Resources` ne contenant que `/`, `/destinations`, `/blog`, `/about`, `/credits`. Supprimer les icônes sociales non cliquables et le texte lorem ipsum. Contact : `hello@traveme.example`. Ajouter une ligne « Photos : Same Energy Creative Commons — détails sur /credits ».

- [ ] **Step 2: Vérifier les routes**

Run: Playwright lire tous les `href` internes du footer et comparer à la liste autorisée.  
Expected: aucun des liens `/work`, `/testimonials`, `/culture`, `/content`, `/glossary`, `/tutorials`, `/contact`.  
Run: requête HTTP `GET` sur chaque href interne.  
Expected: statut 200.

### Task 4: Correctif du clic home + carte destination

**Files:**
- Modify: `frontend/components/home/RecommendedDestinations.tsx`
- Modify: `frontend/components/destinations/DestinationCard.tsx`

**Interfaces:**
- Consumes: tokens Task 1, `buttonClasses` Task 2.
- Produces: `DestinationCard` conservant la props `slug` et le `<Link href={/destinations/${slug}}>` ; carrousel avec seuil de drag 5px.

- [ ] **Step 1: Corriger le drag dans `RecommendedDestinations.tsx`**

Étendre `dragState` avec `didDrag: boolean`. `handleMouseDown` ne doit pas appeler `setIsDragging`. Dans `handleMouseMove`, dès que `Math.abs(walk) > 5`, poser `didDrag = true` et `setIsDragging(true)` puis `preventDefault`. Supprimer `pointer-events-none` du wrapper. Ajouter `onClickCapture` sur le conteneur : si `didDrag`, `preventDefault()` + `stopPropagation()` puis remettre à `false`. Réinitialiser `didDrag` dans `handleMouseUp`/`handleMouseLeave`.

- [ ] **Step 2: Restyler `DestinationCard.tsx`**

Image `aspect-[3/2] object-cover`, conteneur `bg-paper border border-sand rounded-sm`, titre `font-display text-2xl`, badges discret, prix `/person`, CTA « View trip » avec flèche. Hover : `hover:-translate-y-0.5` sur la carte et `group-hover:scale-[1.03]` sur l’image. Conserver le `<Link>` unique englobant toute la carte.

- [ ] **Step 3: Tests de clic et de drag**

Run: Playwright sur `/` : cliquer sur la carte « Santorini Paradise » puis lire `page.url`.  
Expected: `http://localhost:3000/destinations/santorini-paradise`.  
Run: Playwright : `mouse.move` + `mouse.down` + déplacement de 80px + `mouse.up` sur une carte, lire `page.url`.  
Expected: URL reste `http://localhost:3000/`.

### Task 5: Sections de la home

**Files:**
- Modify: `frontend/components/home/HeroSection.tsx`
- Modify: `frontend/components/home/SearchBar.tsx`
- Modify: `frontend/components/home/ElevateSection.tsx`
- Modify: `frontend/components/home/FeaturedStay.tsx`
- Modify: `frontend/components/home/BlogPreview.tsx`
- Modify: `frontend/components/home/Testimonials.tsx`
- Modify: `frontend/components/home/ContactCTA.tsx`
- Modify: `frontend/app/(public)/page.tsx` (copie uniquement si nécessaire)

**Interfaces:**
- Consumes: tokens Task 1, `buttonClasses` Task 2, `DestinationCard` Task 4.
- Produces: home avec une section par écran et une entrée unique du hero.

- [ ] **Step 1: Hero + recherche**

Hero plein écran avec image locale existante, overlay dégradé `from-deep/80`, titre `font-display text-6xl`, sous-titre court et factuel, CTA cuivre unique. Remplacer `text-md` par `text-base`. SearchBar intégrée en barre ivoire à filet `sand`, champs étiquetés.

- [ ] **Step 2: Sections éditoriales**

ElevateSection et FeaturedStay : composition photo/texte asymétrique, un seul CTA par section, titre serif, pas d’ombre. BlogPreview : cartes à filet fin, titre serif. Testimonials : bandeau `bg-forest`, citation serif italique, pas de faux avatar. ContactCTA : bandeau `bg-deep` avec titre serif et CTA cuivre.

- [ ] **Step 3: Entrée unique et reduced motion**

Ajouter une animation CSS d’entrée au hero uniquement (opacity/translateY, <700ms) et une règle `@media (prefers-reduced-motion: reduce)` qui la désactive. Aucune animation liée au scroll.

- [ ] **Step 4: Vérifier**

Run: `npx tsc --noEmit` puis Playwright sur `/` à 1440/768/390.  
Expected: pas d’erreur, 6 sections visibles, aucun `overflow-x` (scrollWidth <= clientWidth).

### Task 6: Liste et fiche destination

**Files:**
- Modify: `frontend/app/(public)/destinations/page.tsx`
- Modify: `frontend/components/destinations/DestinationFilters.tsx`
- Modify: `frontend/app/(public)/destinations/[slug]/page.tsx`

**Interfaces:**
- Consumes: `DestinationCard` Task 4, tokens Task 1, `buttonClasses` Task 2.
- Produces: grille 3 colonnes, filtres cohérents, fiche avec galerie et sidebar sticky.

- [ ] **Step 1: Liste des destinations**

Titre `font-display`, sous-titre court, filtres en barre ivoire `border-sand` avec labels visibles, grille `md:grid-cols-2 lg:grid-cols-3`, pagination discrète. Supprimer les `cover_image_url` morts des interfaces locales (les données passent déjà par `images[0]`).

- [ ] **Step 2: Fiche destination**

Hero `h-[60vh]` avec `images[0]`, galerie `images.slice(1)`, chips d’infos en `border-sand`, titre serif, sidebar sticky `bg-paper border-sand`, avis avec StarRating conservé. Remplacer les `<Link><Button>` par `buttonClasses`.

- [ ] **Step 3: Vérifier**

Run: Playwright sur `/destinations` et `/destinations/santorini-paradise`.  
Expected: 8 cartes avec 8 `src` distincts ; hero et galerie chargés ; aucun 400/404.

### Task 7: Blog, à propos, réservation, crédits

**Files:**
- Modify: `frontend/app/(public)/blog/page.tsx`
- Modify: `frontend/app/(public)/blog/[slug]/page.tsx`
- Modify: `frontend/app/(public)/about/page.tsx`
- Modify: `frontend/app/(public)/credits/page.tsx`
- Modify: `frontend/app/(public)/booking/[id]/page.tsx`

**Interfaces:**
- Consumes: tokens Task 1, styles `.prose` Task 1, `buttonClasses` Task 2.
- Produces: pages cohérentes, sans liens morts ni images Unsplash codées en dur.

- [ ] **Step 1: Blog et fiche blog**

Cartes éditoriales à filet, titre serif, badge cuivre discret ; article avec `.prose`, tags en `border-sand`, back-link texte. Remplacer les fallback `italy.jpg` par une image locale de destination cohérente.

- [ ] **Step 2: À propos et crédits**

À propos : hero local `/images/hero2.jpg`, chiffres sur `bg-forest`, histoire en deux colonnes, valeurs en cartes à filet, CTA `bg-deep`. Remplacer le lien `/contact` mort par `/credits` ou `/destinations`. Crédits : table `border-sand`, titres serif, liens cuivre, retirer le `<main>` imbriqué.

- [ ] **Step 3: Réservation**

Formulaire `bg-paper border-sand`, labels visibles, récapitulatif sticky, CTA cuivre unique, suppression des `<Link><Button>` et des fallbacks `/images/pool.jpg` au profit de `images[0]`.

- [ ] **Step 4: Vérifier**

Run: Playwright sur `/blog`, `/blog/parisian-romance`, `/about`, `/credits`, `/booking/santorini-paradise`.  
Expected:aucun 404, aucun `<a><button>`, fonds `rgb(246,242,235)` ou `rgb(12,28,24)` uniquement.

### Task 8: Vérification finale

**Files:** aucun nouveau fichier ; correction des fichiers concernés si échec.

- [ ] **Step 1: TypeScript**

Run: `cd frontend && npx tsc --noEmit`  
Expected: aucune erreur.

- [ ] **Step 2: Build**

Run: `cd frontend && npm run build`  
Expected: build réussi.

- [ ] **Step 3: Parcours navigateur**

Run: script Playwright parcourant `/`, `/destinations`, `/destinations/santorini-paradise`, `/blog`, `/blog/parisian-romance`, `/about`, `/credits`, `/booking/santorini-paradise` à 1440, 768 et 390.  
Expected: pas de statut >=400, pas d’erreur console, `scrollWidth <= clientWidth`, au moins une image chargée par page, clic home → fiche destination.

- [ ] **Step 4: Rapport**

Résumer les fichiers modifiés, les erreurs corrigées et les éventuels points restants. Ne pas committer sans accord explicite.
