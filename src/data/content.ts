// ✍️ CONTENUS RÉUTILISÉS (témoignages, travaux mis en avant sur l'accueil)

export const TESTIMONIALS = [
  {
    img: '/img/clients/ong-noumak.webp',
    alt: 'Logo ONG Noumak',
    paras: [
      'Avoir recours à Talehmen pour réaliser ses travaux de conception, c’est s’assurer que son rendu sera original, créatif, raffiné, recherché, exquis et esthétique. Il existe heureusement encore des Camerounais qui allient talent, professionnalisme, rigueur et honnêteté.',
      'Cela fait déjà plus de trois ans que je confie à Talehmen mes travaux graphiques divers, personnels et professionnels. J’ai toujours eu le plaisir de recevoir des livrables qui m’ont permis de me démarquer positivement dans mon domaine.',
      'Je suis conquise et je recommande vivement !',
    ],
    name: 'Dr. Marielle Kolokosso',
    post: 'Présidente ONG « Noumak »',
  },
  {
    img: '/img/clients/be-you.webp',
    alt: 'Logo Be You',
    paras: [
      "Depuis l'idée de création de nos entreprises, nous avons fait confiance à Talehmen Créa et jusqu'ici nous avons toujours été satisfaits de leurs prestations. Une équipe jeune et dynamique à toujours recommander car, en ce qui nous concerne, l'aventure continue…",
    ],
    name: 'Agnès Ngolle',
    post: 'Promotrice Be You — Bouagny Group',
  },
  {
    img: '/img/clients/jd-immobilier.webp',
    alt: 'Logo JD Immobilier',
    paras: [
      "Je suis profondément reconnaissant d'avoir pu travailler avec une équipe aussi compétente et talentueuse. L'expertise de Talehmen Créa a été un atout considérable dans la conception de l'identité visuelle de JD IMMOBILIER. Merci à vous de vous être surpassés pour nous aider dans une période difficile.",
    ],
    name: 'Julien Balepa',
    post: 'CEO JD Immobilier',
  },
  {
    img: '/img/clients/fam-quality-meat.webp',
    alt: 'Logo FAM et Quality Meat',
    paras: [
      "Une équipe fun, qui sait allier joie de vivre et exigence lorsque les choses deviennent sérieuses. L'équipe de Talehmen a travaillé sur plusieurs projets de communication visuelle concernant mon entreprise, et je peux dire qu'elle est toujours restée très professionnelle et rigoureuse ; de plus, le résultat est toujours excellent !",
    ],
    name: 'Béatrice Ada',
    post: 'Directrice générale FAM & Quality Meat',
  },
  {
    img: '/img/clients/club-zanzibar.webp',
    alt: 'Logo Club Zanzibar',
    paras: ['Talehmen : simplicité, créativité, efficacité !'],
    name: 'Serge Bourdon',
    post: 'Promoteur Club Zanzibar',
  },
];

// Travaux qui défilent sur l'accueil (« Il suffisait de demander »)
export const TEASER = [
  { img: '/img/travaux/cartes-de-visite-archibest-conceptor.webp', cat: 'Print', text: 'Cartes de visite', hl: 'Archibest Conceptor', desc: "Des cartes de visite pour un cabinet d'architecture : conception, suivi, réalisation.", href: '/realisations/' },
  { img: '/img/travaux/site-web-decoevenemich.webp', cat: 'Sites web', text: 'Site web', hl: 'decoevenemich.fr', desc: "Le site d'une décoratrice d'événements : mariages, baptêmes, anniversaires et entreprises.", href: '/realisations/site-web-decoevenemich/' },
  { img: '/img/travaux/logotype-sims-bistrot.webp', cat: 'Logos', text: 'Logotype', hl: "SIM'S Bistrot", desc: "Le logotype d'un bistrot, mis en situation sur un panneau d'affichage.", href: '/realisations/' },
  { img: '/img/travaux/publication-la-ferme-st-michel.webp', cat: 'Réseaux sociaux', text: 'Publication', hl: 'La Ferme St Michel', desc: 'Un visuel Instagram pour présenter les volailles de qualité supérieure de la ferme.', href: '/realisations/' },
  { img: '/img/travaux/calendrier-2023-fam.webp', cat: 'Print', text: 'Calendrier 2023', hl: 'FAM', desc: 'Le calendrier 2023 de la Fédération des actions mobilisées.', href: '/realisations/calendrier-fam-2023/' },
  { img: '/img/travaux/logotype-enzo-chloe-lavomatik.webp', cat: 'Logos', text: 'Logotype', hl: 'Enzo Chloé Lavomatik', desc: "Le logotype d'une laverie automatique, mis en situation sur sa façade.", href: '/realisations/' },
];
// Colonnes de la mosaïque : [index du travail, hauteur en px]
export const TEASER_COLS = [
  { dir: 'up', dur: 64, delay: -14, tiles: [[0, 520], [1, 420], [2, 600], [3, 460]] },
  { dir: 'dn', dur: 56, delay: -33, tiles: [[4, 420], [5, 600], [0, 460], [1, 520]] },
  { dir: 'up', dur: 70, delay: -6, tiles: [[2, 600], [3, 460], [4, 520], [5, 420]] },
  { dir: 'dn', dur: 60, delay: -41, tiles: [[1, 460], [0, 520], [5, 420], [4, 600]] },
];
