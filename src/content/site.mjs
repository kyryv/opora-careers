// Details shared by every language.

export const site = {
  url: 'https://kyryv.github.io/opora-careers',
  name: 'Diana Harnyk',
  fullName: 'Bc. Diana Harnyk',
  ico: '30090342',
  address: 'Děčínská 552/1, 180 00 Praha 8',
  email: 'diagar031103@gmail.com',
  linkedin: 'https://www.linkedin.com/in/dianaharnyk/',
  linkedinLabel: 'linkedin.com/in/dianaharnyk',
  year: 2026,
};

// TODO: real client reviews, published only with each client's consent and
// never edited. The first one is shown as the large featured review.
// { quote, name, role, date, source, sourceUrl }
export const reviews = [];

// Page addresses. Czech is the default language and lives at the root.
export const paths = {
  cs: {
    home: '',
    whatIDo: 'co-delam/',
    pricing: 'cenik/',
    about: 'o-mne/',
    reviews: 'recenze/',
    faq: 'caste-dotazy/',
    contact: 'kontakt/',
    legal: 'pravni-informace/',
    privacy: 'ochrana-osobnich-udaju/',
  },
  en: {
    home: 'en/',
    whatIDo: 'en/what-i-do/',
    pricing: 'en/pricing/',
    about: 'en/about/',
    reviews: 'en/reviews/',
    faq: 'en/faq/',
    contact: 'en/contact/',
    legal: 'en/legal/',
    privacy: 'en/privacy/',
  },
  uk: {
    home: 'uk/',
    whatIDo: 'uk/shcho-ya-roblyu/',
    pricing: 'uk/tsiny/',
    about: 'uk/pro-mene/',
    reviews: 'uk/vidhuky/',
    faq: 'uk/faq/',
    contact: 'uk/kontakty/',
    legal: 'uk/pravova-informatsiya/',
    privacy: 'uk/konfidentsiynist/',
  },
};
