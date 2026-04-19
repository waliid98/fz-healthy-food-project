## 1. Conception de l'Architecture
```mermaid
graph TD
Frontend("Frontend React (SPA)") --> Assets("Dossier Public/Assets (Images extraites du .zip)")
Frontend --> State("Données statiques JSON (Menu, Clubs)")
```

## 2. Description des Technologies
- Frontend : React@18 + Tailwind CSS (pour le styling rapide et sur-mesure) + Vite (build tool).
- Librairies d'Animation : Framer Motion (pour les animations de défilement et d'apparition des plats).
- Icônes : Lucide React ou Heroicons.
- Déploiement cible : Statique (Vercel, Netlify, ou GitHub Pages).

## 3. Définitions des Routes
| Route | Objectif |
|-------|----------|
| / | Page d'accueil unique (Single Page Application) contenant la navigation par ancres (anchor links) vers `#about`, `#menu`, `#collabs`. |

## 4. Modèle de Données (Statique)
Les données du menu (entrées, plats principaux, desserts, boissons) et des collaborations seront gérées via un fichier JSON statique dans le code source (`src/data/menu.json`), associant le nom/catégorie à l'URL de l'image correspondante extraite du dossier `assets_extracted`.
