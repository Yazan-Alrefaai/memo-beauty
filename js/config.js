// Everything the shop owner may want to change lives here.
window.MEMO = {
  name: { ar: 'ميمو بيوتي', en: 'Memo Beauty' },
  logo: 'MEMO BEAUTY', // the name at the top of every page, same in both languages

  // Digits only, with country code, e.g. '9639XXXXXXXX'.
  // Empty = WhatsApp opens and asks who to send the order to (good for showing the demo).
  whatsapp: '',

  // Instagram handle without @. Empty = the link stays hidden.
  instagram: '',

  // Prices in products.js are in this currency.
  currency: '$',

  // true = show the "demo" note and allow the dashboard to be opened from the menu.
  demo: true,

  // Products on the home page, in this order. Products added from the dashboard come first.
  featured: ['satin-bralette', 'foundation', 'white-bralette', 'liquid-lipstick', 'black-bra', 'mascara', 'lace-brief', 'lip-gloss'],

  // Sample fees. Replace with the real ones.
  delivery: [
    { id: 'damascus', ar: 'دمشق', en: 'Damascus', fee: 2 },
    { id: 'rif', ar: 'ريف دمشق', en: 'Rif Dimashq', fee: 3 },
    { id: 'homs', ar: 'حمص', en: 'Homs', fee: 4 },
    { id: 'hama', ar: 'حماة', en: 'Hama', fee: 4 },
    { id: 'aleppo', ar: 'حلب', en: 'Aleppo', fee: 4 },
    { id: 'latakia', ar: 'اللاذقية', en: 'Latakia', fee: 4 },
    { id: 'tartus', ar: 'طرطوس', en: 'Tartus', fee: 4 },
    { id: 'idlib', ar: 'إدلب', en: 'Idlib', fee: 4 },
    { id: 'daraa', ar: 'درعا', en: 'Daraa', fee: 4 },
    { id: 'suwayda', ar: 'السويداء', en: 'As-Suwayda', fee: 4 },
    { id: 'quneitra', ar: 'القنيطرة', en: 'Quneitra', fee: 4 },
    { id: 'deir', ar: 'دير الزور', en: 'Deir ez-Zor', fee: 5 },
    { id: 'raqqa', ar: 'الرقة', en: 'Raqqa', fee: 5 },
    { id: 'hasakah', ar: 'الحسكة', en: 'Al-Hasakah', fee: 5 }
  ]
};
