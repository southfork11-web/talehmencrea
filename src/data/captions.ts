// Légendes des mosaïques défilantes : [rubrique, début du titre, mots en jaune]
// Les projets absents de cette liste reçoivent une légende construite à partir de leur type.

export const CAPTIONS: Record<string, [string, string, string]> = {
  'challenge-camerounais-emsdetten-2026': ['Événementiel', 'Challenge Camerounais', 'Emsdetten 2026'],
  'challenge-camerounais-emsdetten-2025': ['Événementiel', 'Challenge Camerounais', 'Emsdetten 2025'],
  'table-ronde-eau-potable-cameroun': ['Événementiel', 'Table ronde des bailleurs', 'eau potable'],
  'logo-fondation-new-life': ['Logos', 'Logo', 'Fondation New Life'],
  'logotype-jd-immobilier': ['Logos', 'Logotype', 'JD Immobilier'],
  'baby-love': ['Campagnes', 'Campagne', 'Baby Love'],
  'site-web-adi-cm': ['Sites web', 'Site web', 'adi.cm'],
  lenova: ['Campagnes', 'Campagne', 'Lenova'],
  'logotype-caviste': ['Logos', 'Logotype', 'Caviste'],
  conceptio: ['Identité visuelle', 'Identité', 'Conceptio'],
  'packaging-carla-gelato': ['Packaging', 'Packaging', 'Carla Gelato'],
  'miss-jd-cosmetics': ['Événementiel', 'Concours', 'Miss JD Cosmetics'],
  'agenda-adi-2021': ['Print', 'Agenda', 'ADI 2021'],
  vipod: ['Signalétique', 'Banderoles', 'Groupe VIPOD'],
  'club-zanzibar': ['Logos', 'Logotype', 'Club Zanzibar'],
  'bantu-grill': ['Identité visuelle', 'Logo', 'Bantu Grill'],
  'affiche-concert-bekos': ['Affiches', 'Affiche concert', 'Bekos'],
  'site-web-decoevenemich': ['Sites web', 'Site web', 'decoevenemich.fr'],
  'logotype-quality-meat': ['Logos', 'Logotype', 'Quality Meat'],
  'roll-up-point-s': ['Print', 'Roll-up', 'Point S'],
  'logo-juice-house': ['Logos', 'Logo', 'Juice House'],
  'logotype-nty-architecture': ['Logos', 'Logotype', 'NTY Architecture'],
  'calendrier-fam-2023': ['Print', 'Calendrier', 'FAM 2023'],
  'logotype-le-bar-a-parfums': ['Logos', 'Logotype', 'Le Bar à Parfums'],
};

const BY_TYPE: Record<string, [string, string]> = {
  id: ['Identité visuelle', 'Identité'],
  camp: ['Campagnes', 'Campagne'],
  evt: ['Événementiel', 'Événement'],
  pack: ['Packaging', 'Packaging'],
  merch: ['Objets de marque', 'Objets de marque'],
  plv: ['Signalétique', 'Signalétique'],
  edit: ['Édition', 'Édition'],
  web: ['Sites web', 'Site web'],
};

export function captionFor(p: { slug: string; title: string; types: string[] }): [string, string, string] {
  if (CAPTIONS[p.slug]) return CAPTIONS[p.slug];
  const [cat, word] = BY_TYPE[p.types[0]] || ['Réalisation', 'Projet'];
  return [cat, word, p.title];
}
