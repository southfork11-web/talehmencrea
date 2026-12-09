# Talehmen Créa — site web

Site de l'agence **Talehmen Créa** ([www.talehmencrea.com](https://www.talehmencrea.com)), construit avec [Astro](https://astro.build) d'après les maquettes validées. Les pages sont statiques et rapides, sans base de données.

## Pages

| Adresse | Fichier |
|---|---|
| `/` Accueil | `src/pages/index.astro` |
| `/realisations/` Réalisations | `src/pages/realisations/index.astro` |
| `/realisations/<projet>/` Une page par projet | `src/pages/realisations/[slug].astro` |
| `/offres/` Offres | `src/pages/offres.astro` |
| `/contact/` Devis guidé | `src/pages/contact.astro` |
| Page introuvable | `src/pages/404.astro` |
| `/sitemap.xml` Plan du site pour Google | `src/pages/sitemap.xml.ts` |

## Ce qu'on modifie le plus souvent

- **Téléphones, WhatsApp, adresse, réseaux sociaux, formulaire** : `src/data/site.ts`
- **Témoignages et travaux de l'accueil** : `src/data/content.ts`
- **Projets du portfolio** : `src/data/projects.json`, avec les images dans `public/portfolio/<projet>/` (la version réduite est dans `min/`)
- **Couleurs, tailles, version mobile** : `src/styles/global.css`
- **Animations et interactions** : `public/js/site.js`

### Brancher le formulaire de devis (Formspree)

1. Créez un compte gratuit sur <https://formspree.io> avec l'adresse e-mail qui doit **recevoir** les demandes.
2. Créez un formulaire et copiez son adresse (`https://formspree.io/f/xxxxxxx`).
3. Collez-la dans `formEndpoint` de `src/data/site.ts`, puis publiez.

Tant que `formEndpoint` est vide, le bouton final envoie la demande sur WhatsApp, avec le message déjà rédigé.

## Tester sur l'ordinateur

Il faut Node.js 20 ou plus.

```bash
npm install      # une seule fois
npm run dev      # puis ouvrir http://localhost:4321
npm run build    # version finale dans dist/
```

## Mettre en ligne (GitHub puis Vercel)

1. Créez un dépôt **vide** sur <https://github.com/new>, nommé `talehmencrea`.
2. Dans le dossier du projet :
   ```bash
   git init
   git add -A
   git commit -m "Site Talehmen Créa"
   git branch -M main
   git remote add origin https://github.com/southfork11-web/talehmencrea.git
   git push -u origin main
   ```
3. Sur <https://vercel.com/new>, importez le dépôt `talehmencrea`. Vercel reconnaît Astro tout seul, cliquez **Deploy**.
4. Dans Vercel, **Settings → Domains**, ajoutez `www.talehmencrea.com` et `talehmencrea.com`. Recopiez chez Hostinger (DNS du domaine) les enregistrements que Vercel affiche.

Ensuite, chaque `git push` met le site à jour automatiquement.
