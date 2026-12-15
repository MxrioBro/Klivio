# PROJET INTÉGRATION WEB - Mariano Morales

## Description

Projet d'intégration web **KLIVIO**, réalisé en deux parties à partir de la même maquette Figma :

1. **HTML / CSS** : intégration fidèle de la maquette (desktop et mobile), sans JavaScript.
2. **TailwindCSS** : même structure HTML et même contenu, mais stylisé avec des classes utilitaires Tailwind et un thème personnalisé (`tailwind.config.js`).

## Liens

| PAGE | LIEN |
|------|------|
| HTML / CSS | [HTML](https://mxriobro.github.io/Klivio/html-css/) |
| TailwindCSS | [Tailwind](https://mxriobro.github.io/Klivio/tailwind/) |

## Structure du projet

```
Klivio/
├── html-css/
│   ├── index.html
│   ├── css/style.css
│   └── images/
└── tailwind/
    ├── index.html
    ├── src/input.css
    ├── style.css            (CSS généré par Tailwind)
    ├── tailwind.config.js
    └── package.json
```

## Installation et utilisation de TailwindCSS (v3)

Prérequis : [Node.js](https://nodejs.org/) installé.

```bash
git clone https://github.com/MxrioBro/Klivio.git
cd Klivio/tailwind
npm install
```

Générer le CSS (le mode `--watch` le régénère à chaque modification) :

```bash
npx tailwindcss -i ./src/input.css -o ./style.css --watch
```

Ouvrir ensuite `tailwind/index.html` dans le navigateur.
