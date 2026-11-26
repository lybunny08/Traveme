# Cinéma éditorial Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refondre les 8 pages publiques TraveMe dans une direction « Vita × Airfield » : base nuit photographique, panneaux ivoire éditoriaux, titres serif fins, palette laiton en détail uniquement.

**Architecture:** Les tokens et polices sont définis une fois dans `tailwind.config.ts` + `app/layout.tsx` + `app/globals.css`, puis consommés par des composants partagés (`Button`, `DestinationCard`, `DestinationFilters`, Navbar/Footer). Chaque page recompose ces briques selon un rythme propre (hero photo → panneau ivoire → bandeau sombre) au lieu d’une grille uniforme. Le harnais Playwright `.superpowers/sdd/public-premium-redesign/check.py` est la source de vérité des tests.

**Tech Stack:** Next.js App Router, React, TypeScript, Tailwind CSS, `next/font/google` (`Inter` + `Cormorant_Garamond`), Playwright Python, API REST existante.

**Spec:** `docs/superpowers/specs/2026-11-26-cinema-editorial-design.md`

## Global Constraints

- **Aucun commit sans accord explicite de l’utilisateur.** Ne pas exécuter `git commit`.
- Serveurs attendus : frontend `http://localhost:3000`, backend `http://localhost:4000/api`, PostgreSQL `127.0.0.1:5433`.
- Valeurs exactes du spec : `night #0B1B1F`, `deep #071316`, `paper #F5F0E7`, `ink #1A2823`, `cream #F6F1E8`, `mutedDark #A8B5B4`, `muted #6C736C`, `brass #B79B6B`, `brassHover #8F774E`, `lineDark rgba(246,241,232,0.16)`, `lineLight #D9CFBE`.
- Typographie : UI `Inter`, titres `Cormorant Garamond` graisses 300/400 ; aucun serif sous 28px, aucune graisse > 500.
- Le front continue de consommer l’API ; aucune URL d’image distante codée en dur ; photos locales + `/credits`.
- Aucune ombre portée, aucun `border-radius`, aucun `<a><button>`, aucun lien mort, une seule balise `<main>` par page.
- Correctifs fonctionnels à préserver : clic carte home → fiche, seuil de drag 5px, `blogCover()`, `buttonClasses`.
- Périmètre : pages publiques + navbar/footer uniquement. Admin/dashboard hors périmètre.

## Review Focus

- **Mobile 390px** : les grands titres serif et les grilles asymétriques peuvent déborder → chaque task de page ajoute une assertion `scrollWidth <= clientWidth + 1` dans son check (Task 3, 4, 5, 6).
- **Images API manquantes/404** : une couverture blog distante cassait la page `/blog` → `check_pages` (Task 7) échoue sur tout status ≥ 400 et toute image `naturalWidth === 0`.
- **Dosage du laiton** : risque de retomber dans le cuivre générique → `check_rhythm` (Task 7) vérifie qu’aucun élément n’a `rgb(183, 155, 107)` en fond ; `check_tokens` (Task 1) fixe les couleurs de base.
- **État non authentifié** : `/booking` est auth-gated, le formulaire n’existe pas pour un visiteur → `check_secondary_style` (Task 6) teste la présence des panneaux ivoire, pas un input date.
- **Répétition de template** : toutes les pages ne doivent pas avoir la même grille → `check_rhythm` (Task 7) vérifie au moins un moment photo plein écran et un panneau ivoire par page.

## File Structure

| Fichier | Responsabilité |
|---|---|
| `frontend/tailwind.config.ts` | tokens couleur/police, `maxWidth.8xl` |
| `frontend/app/layout.tsx` | chargement `Inter` + `Cormorant_Garamond`, metadata |
| `frontend/app/globals.css` | reset, `.prose`, `[data-enter]`, `prefers-reduced-motion` |
| `frontend/components/ui/Button.tsx` | `buttonClasses(variant,size,className)` partagé |
| `frontend/components/layout/Navbar.tsx` | nav transparente → `deep` au scroll |
| `frontend/components/layout/Footer.tsx` | footer `deep`, liens valides |
| `frontend/components/destinations/DestinationCard.tsx` | carte partagée home/liste |
| `frontend/components/destinations/DestinationFilters.tsx` | filtres sur panneau ivoire |
| `frontend/components/home/*.tsx` | 8 sections home recomposées |
| `frontend/app/(public)/page.tsx` | composition home |
| `frontend/app/(public)/destinations/**` | liste + fiche |
| `frontend/app/(public)/blog/**` | liste + article |
| `frontend/app/(public)/{about,credits}/page.tsx` | pages éditoriales |
| `frontend/app/(public)/booking/[id]/page.tsx` | réservation |
| `frontend/lib/coverImage.ts` | `blogCover(cover?, slug?)` — déjà créé, à conserver |
| `.superpowers/sdd/public-premium-redesign/check.py` | suite de tests Playwright |
| `.superpowers/sdd/public-premium-redesign/progress.md` | ledger des tâches |

---

### Task 1: Fondation tokens, polices et boutons

**Files:**
- Modify: `frontend/tailwind.config.ts`, `frontend/app/layout.tsx`, `frontend/app/globals.css`, `frontend/components/ui/Button.tsx`
- Test: `.superpowers/sdd/public-premium-redesign/check.py`

**Interfaces:**
- Consumes: aucun.
- Produces: `buttonClasses(variant: "primary" | "secondary" | "outline" | "ghost", size: "sm" | "md" | "lg", className?: string) => string` ; classes Tailwind `bg-night`, `bg-deep`, `bg-paper`, `text-cream`, `text-ink`, `text-brass`, `border-lineLight`, `border-lineDark`, `font-display`, `font-sans`.

- [ ] **Step 1: Écrire le test échouant `check_tokens`**

Remplacer les assertions de `check_tokens` dans `check.py` par :

```python
assert body["bg"] == "rgb(11, 27, 31)", body
assert body["color"] == "rgb(246, 241, 232)", body
assert "Inter" in body["font"], body
h1 = pg.eval_on_selector("h1", "e => ({font:e && getComputedStyle(e).fontFamily, weight:getComputedStyle(e).fontWeight})")
assert "Cormorant Garamond" in h1["font"], h1
assert int(h1["weight"]) <= 400, h1
```

- [ ] **Step 2: Vérifier le rouge**

Run: `python .superpowers/sdd/public-premium-redesign/check.py tokens`
Expected: FAIL sur `body["bg"]` (`rgb(239, 233, 222)` actuel).

- [ ] **Step 3: Implémenter les tokens et polices**

Dans `tailwind.config.ts`, remplacer la palette par les valeurs exactes de `Global Constraints` (`night`, `deep`, `paper`, `ink`, `cream`, `mutedDark`, `muted`, `brass`/`brassHover`, `lineDark`, `lineLight`) ; `fontFamily.sans = Inter`, `fontFamily.display = Cormorant Garamond`. Dans `layout.tsx`, charger `Inter` et `Cormorant_Garamond` (poids 300/400, italique inclus) via `next/font/google`. Dans `globals.css`, poser `body { background: #0B1B1F; color: #F6F1E8; }`, .prose serif aérée, et conserver les règles `prefers-reduced-motion`. Dans `Button.tsx`, supprimer `rounded-sm` de la classe de base, remplacer `ring-copper` par `ring-brass` et `ring-offset-canvas` par `ring-offset-night` ; `primary` = fond `ink` texte `paper` sur ivoire, `outline` = transparent + filet `brass` texte `cream` sur nuit ; aucune ombre ni arrondi.

- [ ] **Step 4: Vérifier le vert**

Run: `python .superpowers/sdd/public-premium-redesign/check.py tokens && cd frontend && npx tsc --noEmit`
Expected: `tokens OK` et TypeScript sans erreur.

- [ ] **Step 5: Ledger**

Ajouter `Task 1: complete (...)` à `progress.md`. **Ne pas committer.**

---

### Task 2: Navbar et footer

**Files:**
- Modify: `frontend/components/layout/Navbar.tsx`, `frontend/components/layout/Footer.tsx`
- Test: `.superpowers/sdd/public-premium-redesign/check.py`

**Interfaces:**
- Consumes: `buttonClasses` (Task 1).
- Produces: navbar transparente au sommet / `bg-deep` après scroll ; footer `bg-deep`.

- [ ] **Step 1: Écrire le test échouant `check_footer_links`**

Remplacer l’assertion de fond dans `check_footer_links` par :

```python
assert bg == "rgb(7, 19, 22)", bg
```

Ajouter un test de navbar : au chargement de `/`, `getComputedStyle(header).backgroundColor` doit être `rgba(0, 0, 0, 0)` ; après `window.scrollTo(0, 600)` et 300ms, doit être `rgb(7, 19, 22)`.

- [ ] **Step 2: Vérifier le rouge**

Run: `python .superpowers/sdd/public-premium-redesign/check.py footer_links`
Expected: FAIL sur la couleur du footer (`rgb(42, 36, 29)` actuel).

- [ ] **Step 3: Implémenter**

Navbar : `position: fixed`, fond transparent au scrollY < 24 puis `bg-deep/95` + `border-b border-lineDark`, liens `text-[10px] uppercase tracking-[0.18em]`, logo serif au moins 28px, actif souligné `brass`, CTA `buttonClasses("outline","sm")`. Footer : `bg-deep`, grand titre serif « Go further. Stay a little longer. », colonnes séparées par `border-lineDark`, uniquement les liens `/`, `/destinations`, `/blog`, `/about`, `/credits`.

- [ ] **Step 4: Vérifier le vert**

Run: `python .superpowers/sdd/public-premium-redesign/check.py footer_links no_nested_button`
Expected: `footer OK`, `no nested button OK`.

- [ ] **Step 5: Ledger** — comme Task 1. **Ne pas committer.**

---

### Task 3: Home — hero et 8 sections

**Files:**
- Modify: les 8 fichiers de `frontend/components/home/`, `frontend/app/(public)/page.tsx`
- Test: `.superpowers/sdd/public-premium-redesign/check.py`

**Interfaces:**
- Consumes: `buttonClasses` (Task 1), `DestinationCard` (Task 4), `blogCover()`.
- Produces: home composée d’au moins 7 `<section>`.

- [ ] **Step 1: Écrire le test échouant `check_home_style`**

Remplacer les assertions de couleur par :

```python
assert "Cormorant Garamond" in hero_font, hero_font
assert quote_bg == "rgb(11, 27, 31)", quote_bg   # bandeau sombre
assert search_bg == "rgb(245, 240, 231)", search_bg  # panneau ivoire
hero_h = pg.eval_on_selector("h1", "e => Math.round(e.closest('section').getBoundingClientRect().height)")
assert hero_h >= 700, hero_h
assert pg.evaluate("document.querySelectorAll('[data-enter]').length") == 1
```

Conserver l’assertion d’overflow à 390px.

- [ ] **Step 2: Vérifier le rouge**

Run: `python .superpowers/sdd/public-premium-redesign/check.py home_style`
Expected: FAIL sur la police ou `quote_bg`.

- [ ] **Step 3: Implémenter**

`HeroSection` : image locale `hero1.jpg` en `object-cover`, hauteur `min-h-[85vh]`, overlay nuit bas, eyebrow 10px, titre `font-display font-light text-cream text-[clamp(64px,8vw,116px)]`, unique entrée `[data-entry]`. `SearchBar` sur panneau `paper`. `RecommendedDestinations` : mosaïque asymétrique (1 grande + 2 petites sur desktop, 1 colonne mobile), conserve le seuil de drag 5px et le navigateur vers la fiche. `FeaturedStay`, `ElevateSection`, `Testimonials`, `BlogPreview`, `ContactCTA` : alterner `paper` / `night` / `deep`, bandeaux photos ≥ 60vh, filets 1px, aucun carrousel timed, icônes suppression si elles servent de « icon in circle » générique. `blog/[slug]` utilise `blogCover(post.cover_image, post.slug)`.

- [ ] **Step 4: Vérifier le vert**

Run: `python .superpowers/sdd/public-premium-redesign/check.py home_style home_click home_drag card_style`
Expected: tous PASS, y compris clic et drag.

- [ ] **Step 5: Ledger** — **Ne pas committer.**

---

### Task 4: Carte destination partagée

**Files:**
- Modify: `frontend/components/destinations/DestinationCard.tsx`
- Test: `.superpowers/sdd/public-premium-redesign/check.py`

**Interfaces:**
- Consumes: aucun nouveau.
- Produces: `<DestinationCard name slug location description price coverImage rating category variant?: "dark" | "paper" />` ; le wrapper reste un `<Link href={"/destinations/" + slug}>`.

- [ ] **Step 1: Écrire le test échouant `check_card_style`**

Remplacer :

```python
assert style["bg"] == "rgb(245, 240, 231)", style
assert "217, 207, 190" in style["border"], style
assert style["shadow"] == "none", style
assert style["radius"] == "0px", style
```

- [ ] **Step 2: Vérifier le rouge**

Run: `python .superpowers/sdd/public-premium-redesign/check.py card_style`
Expected: FAIL sur `bg` (`rgb(248, 244, 236)` actuel).

- [ ] **Step 3: Implémenter**

Variante `paper` = `bg-paper border border-lineLight`, image `aspect-[3/2]`, légende serif 28px, pas d’ombre/arrondi, survol `scale(1.02)` sur l’image uniquement. Variante `dark` = image seule, légende sous `border-t border-lineDark`, texte `cream`. Aucun `<button>` dans le Link.

- [ ] **Step 4: Vérifier le vert**

Run: `python .superpowers/sdd/public-premium-redesign/check.py card_style home_click home_drag`
Expected: PASS.

- [ ] **Step 5: Ledger** — **Ne pas committer.**

---

### Task 5: Liste et fiche destination

**Files:**
- Modify: `frontend/app/(public)/destinations/page.tsx`, `frontend/app/(public)/destinations/[slug]/page.tsx`, `frontend/components/destinations/DestinationFilters.tsx`
- Test: `.superpowers/sdd/public-premium-redesign/check.py`

**Interfaces:**
- Consumes: `DestinationCard` (Task 4), `buttonClasses` (Task 1), `getDestinations`, `getDestination`, `createReview` (API existante).
- Produces: grille à **2 colonnes**, filtres sur `paper`, sidebar sticky sur `night`.

- [ ] **Step 1: Écrire le test échouant `check_destination_style`**

Remplacer :

```python
assert "Cormorant Garamond" in font, font
cols = pg.eval_on_selector("a[href^='/destinations/']", "e => getComputedStyle(e.parentElement).gridTemplateColumns")
assert len(cols.split()) == 2, cols
...
assert filters_bg == "rgb(245, 240, 231)", filters_bg
...
assert sidebar == "rgb(11, 27, 31)", sidebar
```

- [ ] **Step 2: Vérifier le rouge**

Run: `python .superpowers/sdd/public-premium-redesign/check.py destination_style`
Expected: FAIL sur la police ou `cols`.

- [ ] **Step 3: Implémenter**

Liste : hero court 55vh `bg-night`, corps `bg-paper`, filtres en panneau `paper` avec labels 10px et champs soulignés, grille `grid-cols-1 md:grid-cols-2`, cartes variante `paper`. Fiche : hero 75vh, bandeau d’infos en filets, corps `bg-paper` en `grid lg:grid-cols-3` (contenu 2/3, sticky 1/3 fond `night` texte `cream`), galerie en mosaïque, avis en filets. Conserver `images[0]`, les requêtes API et le formulaire d’avis.

- [ ] **Step 4: Vérifier le vert**

Run: `python .superpowers/sdd/public-premium-redesign/check.py destination_style destinations detail no_nested_button`
Expected: tous PASS, 8 cartes / 8 src distincts, 2 images sur la fiche.

- [ ] **Step 5: Ledger** — **Ne pas committer.**

---

### Task 6: Blog, article, à propos, crédits, réservation

**Files:**
- Modify: `frontend/app/(public)/blog/page.tsx`, `frontend/app/(public)/blog/[slug]/page.tsx`, `frontend/app/(public)/about/page.tsx`, `frontend/app/(public)/credits/page.tsx`, `frontend/app/(public)/booking/[id]/page.tsx`
- Test: `.superpowers/sdd/public-premium-redesign/check.py`

**Interfaces:**
- Consumes: `buttonClasses` (Task 1), `blogCover()`, API existante, `useAuth`.
- Produces: chaque page = hero photo + panneau ivoire ; `.prose` sur l’article ; un seul `<main>` sur `/credits`.

- [ ] **Step 1: Écrire le test échouant `check_secondary_style`**

Remplacer `"Spectral"` par `"Cormorant Garamond"` dans la boucle, et ajouter :

```python
pg.goto(BASE + "/blog", wait_until="domcontentloaded", timeout=90000)
featured_w = pg.eval_on_selector("a[href^='/blog/']", "e => Math.round(e.getBoundingClientRect().width)")
assert featured_w >= 1000, featured_w
```

- [ ] **Step 2: Vérifier le rouge**

Run: `python .superpowers/sdd/public-premium-redesign/check.py secondary_style`
Expected: FAIL sur la police.

- [ ] **Step 3: Implémenter**

`/blog` : hero 55vh, 1 article featured pleine largeur puis liste 2 colonnes, `blogCover()`. `/blog/[slug]` : hero photo, article centré max 720px sur `paper`, `.prose` serif aérée, tags en filets. `/about` : hero photo, chiffres sur `night`, split 40/60, valeurs en 2×2, bandeau final. `/credits` : titre serif sur `night`, tableau sur `paper`, un seul `<main>`. `/booking/[id]` : fil d’Ariane en filet, formulaire 3/5 sur `paper`, récapitulatif sticky 2/5 sur `night`, CTA `outline` laiton ; état non connecté conserve le bloc de connexion.

- [ ] **Step 4: Vérifier le vert**

Run: `python .superpowers/sdd/public-premium-redesign/check.py secondary_style no_nested_button`
Expected: PASS, featured ≥ 1000px à 1440px.

- [ ] **Step 5: Ledger** — **Ne pas committer.**

---

### Task 7: Vérification finale

**Files:**
- Modify: `.superpowers/sdd/public-premium-redesign/check.py`, `progress.md`
- Test: suite complète + build

**Interfaces:**
- Consumes: toutes les tasks précédentes.
- Produces: ledger final et rapport de vérification.

- [ ] **Step 1: Ajouter `check_rhythm`**

Pour chaque chemin de `PAGES`, à 1440px :

```python
colors = pg.evaluate("""() => new Set([...document.querySelectorAll('*')]
  .map(e => getComputedStyle(e).backgroundColor)).size && [...new Set([...document.querySelectorAll('*')]
  .map(e => getComputedStyle(e).backgroundColor))]""")
assert "rgb(11, 27, 31)" in colors and "rgb(245, 240, 231)" in colors, (path, colors[:5])
imgs = pg.evaluate("""() => [...document.images].filter(i => i.complete && i.naturalWidth > 0).length""")
assert imgs >= 1, (path, imgs)
brass_fills = pg.evaluate("""() => [...document.querySelectorAll('*')].filter(
  e => getComputedStyle(e).backgroundColor === 'rgb(183, 155, 107)').length""")
assert brass_fills == 0, (path, brass_fills)
small_serif = pg.evaluate("""() => [...document.querySelectorAll('*')].filter(e => {
  const s = getComputedStyle(e);
  return s.fontFamily.includes('Cormorant') && parseFloat(s.fontSize) < 28 && !e.children.length && e.textContent.trim();
}).map(e => e.textContent.trim().slice(0, 20))""")
assert not small_serif, (path, small_serif)
```

Enregistrer `check_rhythm` dans `CHECKS`.

- [ ] **Step 2: Vérifier le rouge si une page manque de rythme**

Run: `python .superpowers/sdd/public-premium-redesign/check.py rhythm`
Expected: éventuel FAIL listant une page sans panneau ivoire ; corriger la page concernée avant de continuer.

- [ ] **Step 3: Suite complète**

Run: `python .superpowers/sdd/public-premium-redesign/check.py`
Expected: tous les checks `OK`, `ALL CHECKS PASSED`, dont `pages OK at 1440/768/390` sans status ≥ 400 ni overflow.

- [ ] **Step 4: TypeScript et build**

Run: `cd frontend && npx tsc --noEmit && npm run build`
Expected: aucune erreur.

- [ ] **Step 5: Ledger final et rapport**

Marquer Task 7 complete dans `progress.md`, lister les fichiers modifiés et les points restants. **Ne pas committer sans accord explicite.**
