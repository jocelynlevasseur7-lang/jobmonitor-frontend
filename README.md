# Job Monitor — Lovable Project

Application React pour surveiller les pages carrière d'entreprises cibles
et tracker les nouveaux postes détectés.

## Structure des fichiers

```
src/
├── App.jsx                    ← Composant principal + état global
├── main.jsx                   ← Point d'entrée React
├── index.css                  ← Tailwind CSS
├── lib/
│   └── data.js                ← Données initiales + helpers couleurs
└── components/
    ├── Header.jsx             ← Barre de navigation + bouton Scan
    ├── StatsBar.jsx           ← 4 métriques clés
    ├── JobsTab.jsx            ← Liste des postes + filtres + recherche
    ├── JobCard.jsx            ← Card individuelle d'un poste (save / dismiss)
    ├── CompaniesTab.jsx       ← Liste des entreprises + formulaire d'ajout
    └── CompanyCard.jsx        ← Card individuelle d'une entreprise
```

## Pour ouvrir dans Lovable

1. Va sur lovable.dev
2. Crée un nouveau projet
3. Colle chaque fichier dans l'éditeur en respectant les chemins ci-dessus
4. Lovable installera les dépendances automatiquement

## Dépendances

- React 18
- Tailwind CSS 3
- lucide-react (icônes)
- Vite (bundler)

## Prochaines étapes pour une vraie app

1. Connecter le backend Python (job_monitor.py) via une API REST
2. Remplacer INITIAL_JOBS / INITIAL_COMPANIES par des vrais appels fetch()
3. Ajouter l'authentification (ex: Supabase Auth)
4. Configurer les alertes email depuis l'interface
