# Portail SIG PADES

Page d'accueil du SIG PADES : point d'entrée unique vers les outils métier (Credit Manager, CASH CONTROL, PERCOM, PADES RH, Assistant PADES, Réclamations à venir).

Phase 1 : le portail ne gère aucune connexion. Chaque carte renvoie vers l'écran de connexion de l'outil concerné.

## Démarrer

```powershell
npm install
copy .env.example .env.local   # puis renseigner les adresses
npm run dev
```

## Configurer les outils

- **Catalogue** (noms, descriptions, profils, couleurs, icônes) : `src/config/outils.ts`. Ajouter un outil = ajouter une entrée.
- **Adresses** : variables `PORTAIL_URL_*` (voir `.env.example`). `https` obligatoire, `http` accepté seulement vers localhost. Une adresse absente ou invalide affiche « Adresse à configurer ».
- **Contact support** (facultatif) : `PORTAIL_CONTACT_SUPPORT`.

La page est statique, générée au build : **redéployer après toute modification des variables**.

## Contrôles

```powershell
npx tsc --noEmit
npm run lint
npm run build
```

Documentation commune : `ARCHITECTURE.md` §2.4 à la racine du dossier PADES.
