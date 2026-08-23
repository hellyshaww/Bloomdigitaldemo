# Maison Nuance — Site vitrine One-Page

Démo commerciale d'un site vitrine haut de gamme pour salon de coiffure, pensée pour la
**conversion** (réservation) et l'effet « Waouh » visuel. Site 100 % statique, sans dépendance
serveur.

---

## 1. Objectifs & positionnement

- **Nom** : Maison Nuance (salon de coiffure haut de gamme, Casablanca)
- **Objectif principal** : inciter à la prise de rendez-vous (WhatsApp / téléphone)
- **Cible de la démo** : gérants de salons haut de gamme
- **Direction artistique** : « Minimaliste Chic — Luxe », codes de la presse mode

### Charte graphique appliquée

| Rôle | Couleur | Variable CSS |
|---|---|---|
| Fond principal | `#F9F9F6` (blanc crème) | `--cream` |
| Secondaire / encarts | `#E5D9C5` (beige sable) | `--sand` |
| Surfaces claires | `#EFE7D8` | `--sand-soft` |
| Texte | `#2C2C2C` (noir charbon) | `--charcoal` |
| WhatsApp | `#25D366` | `--whatsapp` |

**Typographies** : `Playfair Display` (titres, effet magazine de luxe) + `Montserrat`
(textes courants et prix, lisibilité parfaite). Chargées via Google Fonts.

---

## 2. Fonctionnalités livrées

### Structure de la page (one-page)

| Ancre | Section | Contenu |
|---|---|---|
| `#hero-section` | Hero | Photo plein écran, titre « L'art de sublimer votre nature. », sous-titre, CTA « Réserver mon instant » |
| — | Bandeau défilant | Marquee éditorial (spécialités) sur fond charbon |
| `#intro-section` | La Maison | Photo encadrée d'un liseré sable + récit + 3 chiffres clés |
| `#services-section` | La Carte | 4 prestations, prix en MAD, alignement nom ⟷ pointillés ⟷ prix |
| `#values-section` | Pourquoi nous choisir | 3 encarts : Expertise sur-mesure, Produits premium, Expérience détente |
| `#gallery-section` | Inspirations | Grille CSS asymétrique de 6 visuels (span variables) |
| `#testimonial-section` | Témoignage | Citation pleine largeur sur fond charbon |
| `#contact-section` | Contact & Accès | Adresse, téléphone, e-mail, horaires en pointillés, CTA WhatsApp + Rendez-vous |
| `#site-footer` | Pied de page | Marque, réseaux sociaux, mentions |

### Carte des prestations (tarifs intégrés)

| Prestation | Tarif |
|---|---|
| Balayage Signature / Ombré Hair | À partir de 900 MAD |
| Création sur-mesure (Coupe & Brushing) | À partir de 350 MAD |
| Soin Purifiant Cuir Chevelu | 400 MAD |
| Rituel Apaisant Longueurs | 300 MAD |

### Conversion

- Bouton **« Discuter sur WhatsApp »** (vert, icône Font Awesome) avec message pré-rempli
  via `https://wa.me/...?text=...`
- Bouton **« Prendre Rendez-vous »** (lien `tel:`)
- **Barre sticky mobile** (`#sticky-bar`) : WhatsApp + Réserver, fixée en bas d'écran,
  apparaît par glissement dès qu'on quitte le hero, active jusqu'à 900 px de large,
  avec gestion de `env(safe-area-inset-bottom)` (iPhone à encoche)

### Animations & interactions

- Apparition au scroll (`fade-in` + `slide-up`) via `IntersectionObserver`, avec retards
  échelonnés (`.reveal-delay-1/2/3`)
- Zoom lent de l'image hero au chargement
- En-tête qui se densifie au scroll (fond crème translucide + `backdrop-filter`)
- Lien de navigation actif selon la section visible
- Menu hamburger animé en mobile (fermeture au clic ou touche `Échap`)
- Marquee infini en CSS
- Survols : élévation des cartes, zoom des visuels de galerie, légendes révélées

### Qualité technique

- HTML5 sémantique (`header`, `main`, `section`, `article`, `figure`, `blockquote`, `dl`)
- CSS moderne : variables, Flexbox, CSS Grid, `clamp()` pour la typographie fluide
- Ids et classes explicites, code commenté en français
- Accessibilité : `alt` descriptifs, `aria-label` / `aria-expanded`, focus visibles,
  respect de `prefers-reduced-motion`
- Sans JavaScript, tout le contenu reste visible (classe `.js` appliquée par le script)
- Images servies localement (`/images`), `loading="lazy"` hors hero
- Balises Open Graph pour le partage

---

## 3. Points d'entrée (URI)

Site statique mono-page, aucune API.

| URI | Rôle |
|---|---|
| `index.html` | Page unique du site |
| `index.html#services-section` | Accès direct à la carte des prestations |
| `index.html#contact-section` | Accès direct au bloc de conversion |
| `css/style.css` | Styles principaux (thème luxe) |
| `css/responsive.css` | Points de rupture 1080 / 900 / 620 / 380 px |
| `js/main.js` | Interactions (scroll reveal, nav, sticky bar) |
| `images/*.jpg` | Visuels hero, galerie et section « La Maison » |

---

## 4. Données & stockage

Aucune base de données, aucun stockage : le site est entièrement statique.
Les informations (prestations, tarifs, horaires, coordonnées) sont écrites directement
dans `index.html`.

---

## 5. À personnaliser avant la démo client

Ces valeurs sont des **placeholders** :

1. **Numéro WhatsApp / téléphone** — remplacer `212600000000` dans `index.html`
   (3 liens `wa.me`, 3 liens `tel:`)
2. **E-mail** — `bonjour@maisonnuance.ma`
3. **Réseaux sociaux** — les liens du pied de page pointent vers `#`
4. **Visuels** — remplacer les images de `/images` par les photos réelles du salon
   (les visuels actuels sont sous licence Creative Commons / domaine public)

---

## 6. Non implémenté (volontairement, hors périmètre statique)

- Module de réservation en ligne avec créneaux et paiement (nécessite un back-end ;
  intégration possible via Planity, Treatwell, Calendly ou Fresha en iframe)
- Formulaire de contact avec envoi d'e-mail (nécessite un service tiers type Formspree)
- Carte Google Maps interactive intégrée
- Espace client / historique de rendez-vous
- Version multilingue (FR / AR / EN)
- Blog ou fiches conseils

## 7. Prochaines étapes recommandées

1. Brancher un vrai moteur de réservation (widget Planity/Fresha en iframe) sur le CTA
2. Insérer une carte Google Maps + bouton « Itinéraire » dans la section Accès
3. Ajouter un carrousel avant/après avec témoignages clients vérifiés
4. Optimiser les images en WebP + `srcset` pour accélérer le premier affichage
5. Ajouter les données structurées `schema.org/HairSalon` (référencement local Casablanca)
6. Installer un suivi de conversion (clics WhatsApp / appels) pour prouver le ROI au gérant

---

## 8. Publication

Le site est prêt à être publié tel quel. Pour le mettre en ligne, utilisez l'onglet
**Publish** du projet, qui fournira l'URL publique.
