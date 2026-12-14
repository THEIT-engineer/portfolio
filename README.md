# Portfolio — Arnaud Patrick Ondoa Biloa

Site Next.js 16 (React 19, TypeScript, Motion, three.js). Page unique, générée en statique.

## Lancer en local

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # vérifie les types et produit la version de production
npm start          # sert la version de production
```

## Modifier le contenu

Tout le texte du site est dans **`src/content/portfolio.ts`** : profil, 12 projets (avec leur famille
`pole` : data, apps ou innovation, et un résumé `summary`), compétences, repères du parcours.
Les textes de la section « À propos » sont dans `src/components/Sections.tsx`. Aucune modification de composant n'est nécessaire pour mettre à jour le contenu.

Blocs masqués tant qu'ils sont vides (à compléter dans ce même fichier) :

| Champ | Effet |
| --- | --- |
| `certifications` | Affiche une carte « Certifications » dans Parcours |
| `profile.school` | Ajoute le nom de l'école sous la formation |
| `profile.languages` | Affiche une carte « Langues » |
| `profile.linkedin` | Ajoute LinkedIn dans Contact |
| `profile.cvUrl` | Ajoute un bouton « Télécharger le CV » (placer le PDF dans `public/`) |

Chaque compétence et chaque axe référence les projets qui le démontrent (`proof: [1, 4]`) :
gardez ces renvois cohérents quand vous ajoutez un projet.

## Ajouter des captures d'écran

Chaque projet a son dossier dans `public/projets/` :

```
public/projets/sonamines/            public/projets/app-data/
public/projets/bunec/                public/projets/credit-scoring/
public/projets/amd-masse-salariale/  public/projets/erp-odoo/
public/projets/amd-commerciaux/      public/projets/moki/
public/projets/pak-missions/         public/projets/tradeflow-africa/
public/projets/scdp-credit/          public/projets/portail-multi-tenant/
```

Déposez-y des images (`.png`, `.jpg`, `.webp`), nommées `01.png`, `02.png`… : la première sert de
couverture sur la carte du projet, toutes apparaissent dans la galerie de la fiche. Aucune modification
de code. Format conseillé : 16/10 (ex. 1600 × 1000), en `.webp` ou `.jpg` pour rester léger.
Sans capture, la carte affiche une couverture typographique et la fiche n'a pas de galerie.
Relancez `npm run build` après l'ajout (en développement, un rechargement suffit).

Pensez à flouter ou masquer les données confidentielles des clients avant de publier.

## Liens directs vers un projet

`/#p01` à `/#p12` ouvrent directement la fiche du projet correspondant.

## Déployer

- **Vercel** (recommandé) : importer le dossier `site/` depuis GitHub, aucun réglage nécessaire.
- **GitHub Pages** : ajouter `output: "export"` dans `next.config.ts`, lancer `npm run build`,
  puis publier le dossier `out/`.

## Structure

```
src/
  app/            layout (polices, métadonnées), page, styles globaux
  components/     Nav, Hero, Sections, ProjectIndex, ProjectSheet (fiche), Reveal…
  components/space/
    SpaceScene.tsx     scène WebGL (three.js / React Three Fiber) : ciel étoilé en fond,
                       système planétaire affiché uniquement à l'accueil
    journey.ts         planètes (une par chapitre) : couleurs, orbites, section liée
    shaders.ts         shaders GLSL : étoiles, planètes, atmosphères, anneaux, étoile centrale
  content/        portfolio.ts — source unique du contenu
```

Sans WebGL (ou avant son chargement), un ciel étoilé en CSS s'affiche à la place. Les préférences
« réduire les animations » du système sont respectées (mouvements figés).
