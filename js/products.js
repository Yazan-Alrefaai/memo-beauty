// Sample catalogue. Names, prices, stock and descriptions are placeholders, photos are stock photos.
//
// photos: names in assets/img, each saved twice: <name>-600.webp and <name>-1200.webp (portrait, 2:3).
// shades: the first one is selected when the page opens, so start with the colour in the first photo.
// byShade: extra photos shown when that colour is picked. shadeThumb: true uses them in the bag too.
// bride: true also lists the product under "For the bride".

window.MEMO_COLORS = [
  { id: 'champagne', hex: '#DCC8A4', ar: 'شمبانيا', en: 'Champagne' },
  { id: 'white', hex: '#F6F3EE', ar: 'أبيض', en: 'White' },
  { id: 'cream', hex: '#E6DACD', ar: 'كريمي', en: 'Cream' },
  { id: 'peach', hex: '#EBC7AB', ar: 'مشمشي', en: 'Peach' },
  { id: 'black', hex: '#1F1B1B', ar: 'أسود', en: 'Black' },
  { id: 'red', hex: '#B4141F', ar: 'أحمر', en: 'Red' },
  { id: 'coral', hex: '#E4583E', ar: 'مرجاني', en: 'Coral' },
  { id: 'fuchsia', hex: '#C4206A', ar: 'فوشيا', en: 'Fuchsia' },
  { id: 'wine', hex: '#5E1224', ar: 'خمري', en: 'Wine' },
  { id: 'pink', hex: '#E58BA6', ar: 'زهري', en: 'Pink' },
  { id: 'light', hex: '#DDB093', ar: 'فاتح', en: 'Light' },
  { id: 'medium', hex: '#A97142', ar: 'متوسط', en: 'Medium' },
  { id: 'deep', hex: '#4A2416', ar: 'داكن', en: 'Deep' }
];

window.MEMO_SIZES = {
  alpha: ['S', 'M', 'L', 'XL'],
  bra: ['70B', '75A', '75B', '75C', '80B', '80C', '80D', '85B', '85C', '85D', '90C', '90D']
};

window.MEMO_PRODUCTS = [
  /* ---------- lingerie ---------- */
  {
    id: 'satin-bralette', cat: 'lingerie', price: 18, stock: 14, sizes: 'alpha', shades: ['champagne'],
    photos: ['satin-bralette-1', 'satin-bralette-2'],
    name: { ar: 'براليت ساتان بدانتيل', en: 'Satin and lace bralette' },
    desc: { ar: 'ساتان ناعم بحواف دانتيل، بلا سلك، وبحمالات رفيعة قابلة للتعديل.', en: 'Soft satin edged with lace. Wire-free, with slim adjustable straps.' },
    care: { ar: 'غسيل يدوي بماء بارد، وتجفيف بعيداً عن الشمس.', en: 'Hand wash in cold water and dry away from the sun.' }
  },
  {
    id: 'white-bralette', cat: 'lingerie', bride: true, price: 16, stock: 11, sizes: 'alpha', shades: ['white'],
    photos: ['white-bralette-1', 'white-bralette-2'],
    name: { ar: 'براليت دانتيل أبيض', en: 'White lace bralette' },
    desc: { ar: 'دانتيل خفيف بنقشة زهور صغيرة، بلا سلك، وبحزام ناعم من الأسفل.', en: 'Light lace with a small flower pattern, wire-free, with a soft band.' },
    care: { ar: 'غسيل يدوي بماء بارد، منفصلاً عن الألوان.', en: 'Hand wash in cold water, apart from colours.' }
  },
  {
    id: 'black-bra', cat: 'lingerie', price: 19, stock: 12, sizes: 'bra', shades: ['black'],
    photos: ['black-bra-1', 'black-bra-2'],
    name: { ar: 'حمالة دانتيل سوداء', en: 'Black lace bra' },
    desc: { ar: 'حمالة بسلك ودعم خفيف، من الدانتيل الأسود، وبحمالات قابلة للتعديل.', en: 'An underwired bra with light support, in black lace with adjustable straps.' },
    care: { ar: 'غسيل يدوي بماء بارد، أو في كيس غسيل.', en: 'Hand wash in cold water, or use a laundry bag.' }
  },
  {
    id: 'black-set', cat: 'lingerie', price: 27, stock: 6, sizes: 'alpha', shades: ['black'],
    photos: ['black-set-1', 'black-set-2'],
    name: { ar: 'طقم دانتيل أسود', en: 'Black lace set' },
    desc: { ar: 'حمالة وسروال من الدانتيل نفسه، يباعان معاً.', en: 'A bra and brief in the same lace, sold together.' },
    care: { ar: 'غسيل يدوي بماء بارد، أو في كيس غسيل.', en: 'Hand wash in cold water, or use a laundry bag.' }
  },
  {
    id: 'peach-bra', cat: 'lingerie', bride: true, price: 21, stock: 8, sizes: 'bra', shades: ['peach'],
    photos: ['peach-bra-1'],
    name: { ar: 'حمالة ساتان مطرّزة', en: 'Embroidered satin bra' },
    desc: { ar: 'ساتان مشمشي بتطريز زهور، مع سلك وحمالات رفيعة.', en: 'Peach satin with flower embroidery, underwired, with slim straps.' },
    care: { ar: 'غسيل يدوي بماء بارد، وبلا عصر.', en: 'Hand wash in cold water, do not wring.' }
  },
  {
    id: 'lace-brief', cat: 'lingerie', price: 8, stock: 25, sizes: 'alpha', shades: ['peach'],
    photos: ['lace-brief-1', 'lace-brief-2'],
    name: { ar: 'سروال ساتان ودانتيل', en: 'Satin and lace brief' },
    desc: { ar: 'ساتان مشمشي من الأمام، ودانتيل مطرّز على الجانبين.', en: 'Peach satin in front, embroidered lace at the sides.' },
    care: { ar: 'غسيل يدوي بماء بارد، أو في كيس غسيل.', en: 'Hand wash in cold water, or use a laundry bag.' }
  },

  /* ---------- nightwear ---------- */
  {
    id: 'cream-nightgown', cat: 'night', bride: true, price: 29, stock: 9, sizes: 'alpha', shades: ['cream'],
    photos: ['cream-nightgown-1', 'cream-nightgown-2'],
    name: { ar: 'قميص نوم ساتان بدانتيل', en: 'Satin nightgown with lace' },
    desc: { ar: 'ساتان كريمي ينسدل بنعومة، بحافة دانتيل وحمالات رفيعة.', en: 'Cream satin that drapes softly, with a lace edge and slim straps.' },
    care: { ar: 'غسيل بارد في كيس غسيل، وكيّ خفيف من الداخل.', en: 'Cold wash in a laundry bag. Cool iron, inside out.' }
  },
  {
    id: 'white-nightgown', cat: 'night', bride: true, price: 32, stock: 3, sizes: 'alpha', shades: ['white'],
    photos: ['white-nightgown-1', 'white-nightgown-2'],
    name: { ar: 'قميص نوم ساتان أبيض', en: 'White satin nightgown' },
    desc: { ar: 'ساتان أبيض خفيف بحافة دانتيل رفيعة.', en: 'Light white satin with a fine lace edge.' },
    care: { ar: 'غسيل بارد في كيس غسيل، منفصلاً عن الألوان.', en: 'Cold wash in a laundry bag, apart from colours.' }
  },

  /* ---------- bride ---------- */
  {
    id: 'bride-box', cat: 'bride', price: 85, stock: 4, sizes: 'alpha', shades: ['cream', 'white'],
    photos: ['bride-box-1'],
    byShade: { cream: ['cream-nightgown-1'], white: ['white-nightgown-1'] },
    name: { ar: 'صندوق العروس', en: 'The bride’s box' },
    desc: { ar: 'قميص نوم ساتان وأحمر شفاه مطفي في صندوق واحد بشريط ساتان، مع بطاقة تحمل اسم العروس.', en: 'A satin nightgown and a matte lipstick in one box tied with satin ribbon, with the bride’s name on the card.' },
    care: { ar: 'اكتبي اسم العروس في ملاحظة الطلب لنضعه على البطاقة.', en: 'Add the bride’s name in the order note and we’ll write it on the card.' }
  },

  /* ---------- makeup ---------- */
  {
    id: 'matte-lipstick', cat: 'makeup', price: 9, stock: 30, shades: ['coral', 'wine', 'red', 'fuchsia'],
    photos: ['matte-lipstick-1', 'matte-lipstick-2'],
    name: { ar: 'أحمر شفاه مطفي', en: 'Matte lipstick' },
    desc: { ar: 'لون كامل من أول مسحة، وبقوام مطفي مريح.', en: 'Full colour in one swipe, with a comfortable matte finish.' },
    care: { ar: 'ضعي مرطباً للشفاه قبله بخمس دقائق.', en: 'Put on lip balm five minutes before.' }
  },
  {
    id: 'liquid-lipstick', cat: 'makeup', price: 10, stock: 22, shades: ['red'],
    photos: ['liquid-lipstick-1', 'liquid-lipstick-2'],
    name: { ar: 'أحمر شفاه سائل', en: 'Liquid lipstick' },
    desc: { ar: 'أحمر غني بقوام كريمي ولمعة خفيفة.', en: 'A rich red in a creamy texture with a light shine.' },
    care: { ar: 'طبقة رقيقة تكفي، واتركيها دقيقة لتثبت.', en: 'One thin coat is enough. Give it a minute to set.' }
  },
  {
    id: 'foundation', cat: 'makeup', price: 15, stock: 18, shades: ['deep', 'medium', 'light'],
    photos: ['foundation-bottle'], shadeThumb: true,
    byShade: { light: ['foundation-light'], medium: ['foundation-medium'], deep: ['foundation-deep'] },
    name: { ar: 'كريم أساس سائل', en: 'Liquid foundation' },
    desc: { ar: 'كريم أساس يدوم طويلاً بتغطية طبيعية، بثلاث درجات.', en: 'Long-wearing foundation with natural cover, in three shades.' },
    care: { ar: 'رجّي العبوة قبل الاستعمال، وجرّبي الدرجة على خط الفك.', en: 'Shake before use and test the shade along your jaw.' }
  },
  {
    id: 'mascara', cat: 'makeup', price: 10, stock: 19, shades: ['black'],
    photos: ['mascara-1'],
    name: { ar: 'ماسكارا سوداء', en: 'Black mascara' },
    desc: { ar: 'فرشاة كثيفة تفرّق الرموش وتمنحها لوناً أسود عميقاً.', en: 'A full brush that separates lashes and gives them a deep black.' },
    care: { ar: 'استبدليها كل ثلاثة أشهر.', en: 'Replace every three months.' }
  },
  {
    id: 'lip-gloss', cat: 'makeup', price: 8, stock: 20, shades: ['pink'],
    photos: ['lip-gloss-1'],
    name: { ar: 'ملمّع شفاه زهري', en: 'Pink lip gloss' },
    desc: { ar: 'لمعة زهرية شفافة، وحدها أو فوق أحمر الشفاه.', en: 'Sheer pink shine, alone or over lipstick.' },
    care: { ar: 'نقطة في منتصف الشفة تكفي.', en: 'One dot in the middle of the lip is enough.' }
  }
];
