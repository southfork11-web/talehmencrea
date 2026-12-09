// ⚙️ RÉGLAGES DU SITE — modifiez ici, tout le site suit.

export const SITE = {
  name: 'Talehmen Créa',
  url: 'https://www.talehmencrea.com',
  tagline: "L'agence de com' des petites marques qui voient très grand.",
  description:
    "Talehmen Créa, agence de communication à Yaoundé : identité visuelle, sites web, réseaux sociaux et stratégie pour les petites marques qui voient très grand. Devis gratuit, réponse le jour même.",
  phones: ['+237 620 66 66 95', '+237 655 11 55 13'],
  // Numéro WhatsApp, au format international sans « + » ni espaces
  whatsapp: '237655115513',
  address: { street: 'Efoulan Pont', city: 'Yaoundé', country: 'Cameroun', countryCode: 'CM' },
  // Adresse du formulaire Formspree (du type https://formspree.io/f/xxxxxxx).
  // Tant qu'elle est vide, la demande de devis part sur WhatsApp.
  formEndpoint: '',
  // Liens des réseaux sociaux : laissez vide pour ne pas les afficher
  socials: {
    facebook: '',
    instagram: '',
    linkedin: '',
  },
};

export const waLink = (text?: string) =>
  'https://wa.me/' + SITE.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');

export const telLink = (phone: string) => 'tel:' + phone.replace(/\s/g, '');

export const NAV = [
  { href: '/#expertises', label: 'Expertises', key: 'expertises' },
  { href: '/realisations/', label: 'Réalisations', key: 'realisations' },
  { href: '/offres/', label: 'Offres', key: 'offres' },
  { href: '/contact/', label: 'Contact', key: 'contact' },
];
