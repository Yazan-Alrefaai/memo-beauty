// Sample catalogue. Names, prices, stock and descriptions are placeholders.
//
// Real photo for a product: put the file in assets/img/ and add  photo: 'assets/img/my-photo.jpg'
// It replaces the rendered picture everywhere.

window.MEMO_TONES = [
  { id: 't1', hex: '#F0D3C0', ar: 'ثلجي', en: 'Snow' },
  { id: 't2', hex: '#E6BD9B', ar: 'عاجي', en: 'Ivory' },
  { id: 't3', hex: '#D39E75', ar: 'حنطي', en: 'Wheat' },
  { id: 't4', hex: '#B97C52', ar: 'عسلي', en: 'Honey' },
  { id: 't5', hex: '#8E5537', ar: 'برونزي', en: 'Bronze' },
  { id: 't6', hex: '#5B3424', ar: 'كاكاو', en: 'Cocoa' }
];

window.MEMO_COLORS = [
  { id: 'jouri', hex: '#B11250', ar: 'جوري', en: 'Damask rose' },
  { id: 'cherry', hex: '#C4162E', ar: 'كرزي', en: 'Cherry' },
  { id: 'berry', hex: '#6B1B3C', ar: 'توتي', en: 'Berry' },
  { id: 'rosewood', hex: '#B8676A', ar: 'ورد مجفف', en: 'Dried rose' },
  { id: 'apricot', hex: '#E58E6C', ar: 'مشمشي', en: 'Apricot' },
  { id: 'champagne', hex: '#D9BC94', ar: 'شمبانيا', en: 'Champagne' },
  { id: 'sugar', hex: '#F3EDE2', ar: 'سكري', en: 'Off-white' },
  { id: 'pistachio', hex: '#B7C57C', ar: 'فستقي', en: 'Pistachio' },
  { id: 'navy', hex: '#22304F', ar: 'كحلي', en: 'Navy' },
  { id: 'black', hex: '#211B20', ar: 'أسود', en: 'Black' }
];

window.MEMO_SIZES = {
  alpha: ['S', 'M', 'L', 'XL'],
  wide: ['S/M', 'L/XL'],
  bra: ['70B', '75A', '75B', '75C', '80B', '80C', '80D', '85B', '85C', '85D', '90C', '90D']
};

window.MEMO_PRODUCTS = [
  /* ---------- lingerie ---------- */
  {
    id: 'satin-robe', cat: 'lingerie', img: 'robe', price: 32, stock: 9, sizes: 'wide',
    shades: ['jouri', 'sugar', 'black', 'pistachio', 'navy'],
    name: { ar: 'روب ساتان', en: 'Satin robe' },
    line: { ar: 'خفيف، بزنّار وكم واسع', en: 'Light, belted, wide sleeves' },
    desc: {
      ar: 'روب ساتان طوله لفوق الركبة، بيسكّر بزنّار من نفس القماش. بيلبق فوق البيجاما أو قميص النوم.',
      en: 'A satin robe that falls just above the knee and ties with a belt in the same fabric. Made to go over pyjamas or a slip.'
    },
    care: { ar: 'غسيل بارد بكيس غسيل. كوي خفيف عالقفا.', en: 'Cold wash in a laundry bag. Cool iron, inside out.' }
  },
  {
    id: 'satin-slip', cat: 'lingerie', img: 'slip', price: 24, stock: 12, sizes: 'alpha',
    shades: ['champagne', 'jouri', 'black', 'sugar', 'pistachio'],
    name: { ar: 'قميص نوم ساتان', en: 'Satin slip' },
    line: { ar: 'دانتيل من فوق ومن تحت', en: 'Lace at the neckline and hem' },
    desc: {
      ar: 'ساتان بينزل ناعم عالجسم، بشيّالات بتتعيّر ودانتيل عالقبّة والديل.',
      en: 'Satin that drapes softly, with adjustable straps and lace at the neckline and hem.'
    },
    care: { ar: 'غسيل بارد بكيس غسيل. لا تحطّيه بالنشّافة.', en: 'Cold wash in a laundry bag. No tumble dryer.' }
  },
  {
    id: 'satin-pyjama', cat: 'lingerie', img: 'pj', price: 35, stock: 7, sizes: 'alpha',
    shades: ['navy', 'jouri', 'sugar', 'pistachio', 'black'],
    name: { ar: 'بيجاما ساتان', en: 'Satin pyjama set' },
    line: { ar: 'قميص وبنطلون بشريط أبيض', en: 'Shirt and trousers, white piping' },
    desc: {
      ar: 'قميص بأزرار وجيبة وبنطلون واسع بمطّاط، مع شريط أبيض عالأطراف.',
      en: 'Button-up shirt with a chest pocket and easy elastic-waist trousers, edged in white piping.'
    },
    care: { ar: 'غسيل بارد مع ألوان متل بعضها.', en: 'Cold wash with similar colours.' }
  },
  {
    id: 'lace-bralette', cat: 'lingerie', img: 'bralette', price: 16, stock: 14, sizes: 'alpha',
    shades: ['berry', 'black', 'sugar', 'jouri'],
    name: { ar: 'براليت دانتيل', en: 'Lace bralette' },
    line: { ar: 'بدون سلك، دانتيل ورد', en: 'No wire, flower lace' },
    desc: {
      ar: 'براليت دانتيل بنقشة ورد صغيرة، بدون سلك، وزنّار ساتان ناعم من تحت.',
      en: 'A wire-free bralette in small-flower lace with a soft satin band.'
    },
    care: { ar: 'غسيل عالإيد بمي باردة.', en: 'Hand wash, cold.' }
  },
  {
    id: 'smooth-bra', cat: 'lingerie', img: 'softbra', price: 14, stock: 20, sizes: 'bra', tones: true,
    shades: ['black'],
    name: { ar: 'حمالة ناعمة بلا درزات', en: 'Seamless soft bra' },
    line: { ar: 'ما بتبيّن تحت الأبيض', en: 'Disappears under white' },
    desc: {
      ar: 'حمالة بلا درزات وبلا سلك، بست درجات بشرة. اختاري درجتك وما رح تبيّن تحت القميص الأبيض.',
      en: 'No seams, no wire, in six skin tones. Pick yours and it won’t show under a white shirt.'
    },
    care: { ar: 'غسيل بارد بكيس غسيل.', en: 'Cold wash in a laundry bag.' }
  },
  {
    id: 'plain-cami', cat: 'lingerie', img: 'cami', price: 9, stock: 25, sizes: 'alpha', tones: true,
    shades: ['black', 'sugar'],
    name: { ar: 'بدي سادة بشيّال رفيع', en: 'Plain cami' },
    line: { ar: 'تحت الكنزة والقميص الشفاف', en: 'For under sheer tops' },
    desc: {
      ar: 'بدي ناعم ومطّاط بينلبس تحت القمصان الشفافة والكنزات، بدرجة بشرتك.',
      en: 'A soft, stretchy cami to wear under sheer shirts and knits, matched to your skin tone.'
    },
    care: { ar: 'غسيل عادي 30 درجة.', en: 'Machine wash at 30°.' }
  },
  {
    id: 'high-brief', cat: 'lingerie', img: 'brief', price: 5, stock: 40, sizes: 'alpha', tones: true,
    shades: ['black'],
    name: { ar: 'سليب خصر عالي بلا درزات', en: 'Seamless high-waist brief' },
    line: { ar: 'ما بيعلّم تحت البنطلون', en: 'No lines under trousers' },
    desc: {
      ar: 'خصر عالي وأطراف مقصوصة بلا خياطة، مشان ما يعلّم تحت البنطلون والفستان.',
      en: 'High waist with clean-cut edges, so nothing shows under trousers or a dress.'
    },
    care: { ar: 'غسيل عادي 30 درجة.', en: 'Machine wash at 30°.' }
  },

  /* ---------- bride ---------- */
  {
    id: 'bride-box', cat: 'bride', img: 'bride', price: 85, stock: 4, sizes: 'alpha',
    shades: ['sugar', 'jouri', 'champagne'],
    name: { ar: 'علبة العروس', en: 'The bride’s box' },
    line: { ar: 'روب، قميص نوم، روج ومكحلة', en: 'Robe, slip, lipstick and kohl pot' },
    desc: {
      ar: 'أول قطعة بالجهاز: روب وقميص نوم ساتان بنفس اللون، روج مطفي، ومكحلة نحاس، مرتّبين بعلبة هدية وحدة.',
      en: 'The start of the trousseau: a satin robe and slip in one colour, a matte lipstick and a brass kohl pot, packed in one gift box.'
    },
    care: { ar: 'فيكي تكتبي اسم العروس بالملاحظات ومنكتبه عالكرت.', en: 'Add the bride’s name in the order notes and we’ll write it on the card.' }
  },

  /* ---------- makeup ---------- */
  {
    id: 'light-foundation', cat: 'makeup', img: 'foundation', price: 15, stock: 18, tones: true, shades: [],
    name: { ar: 'فاونديشن خفيف', en: 'Light foundation' },
    line: { ar: 'ست درجات، تغطية طبيعية', en: 'Six tones, natural cover' },
    desc: {
      ar: 'قوام خفيف بيوحّد لون البشرة وبيخلّيها تبيّن متل ما هي. ست درجات.',
      en: 'A light texture that evens the skin and still looks like skin. Six tones.'
    },
    care: { ar: 'خضّيه قبل الاستعمال. جرّبيه عالفك مو عالإيد.', en: 'Shake before use. Test it on your jaw, not your hand.' }
  },
  {
    id: 'matte-lipstick', cat: 'makeup', img: 'lipstick', price: 9, stock: 30,
    shades: ['jouri', 'cherry', 'berry', 'rosewood', 'apricot'],
    name: { ar: 'روج مطفي', en: 'Matte lipstick' },
    line: { ar: 'لون قوي من أول مسحة', en: 'Full colour in one swipe' },
    desc: {
      ar: 'روج مطفي بلون كامل من أول مسحة، وقوام ما بينشّف الشفايف.',
      en: 'Matte, full colour in one swipe, with a texture that doesn’t dry your lips.'
    },
    care: { ar: 'حطّي مرطّب قبله بخمس دقايق.', en: 'Put balm on five minutes before.' }
  },
  {
    id: 'nail-polish', cat: 'makeup', img: 'polish', price: 4, stock: 45,
    shades: ['cherry', 'jouri', 'pistachio', 'navy', 'sugar', 'berry', 'black'],
    name: { ar: 'مناكير', en: 'Nail polish' },
    line: { ar: 'سبع ألوان', en: 'Seven colours' },
    desc: {
      ar: 'مناكير لمّاع بسبع ألوان، بتلاقي منها لون الروب والبيجاما.',
      en: 'Glossy polish in seven colours, several matched to the robe and pyjamas.'
    },
    care: { ar: 'طبقتين رفاع أحسن من وحدة سميكة.', en: 'Two thin coats beat one thick one.' }
  },
  {
    id: 'lip-liner', cat: 'makeup', img: 'liner', price: 5, stock: 35,
    shades: ['rosewood', 'jouri', 'cherry', 'berry', 'apricot'],
    name: { ar: 'قلم تحديد شفايف', en: 'Lip liner' },
    line: { ar: 'نفس ألوان الروج', en: 'Same shades as the lipstick' },
    desc: {
      ar: 'قلم خشب ناعم بنفس ألوان الروج المطفي، للتحديد أو لتعباية الشفايف كلها.',
      en: 'A soft wooden pencil in the same shades as the matte lipstick, to outline or fill.'
    },
    care: { ar: 'بينبرى بأي برّاية مكياج.', en: 'Fits any cosmetic sharpener.' }
  },
  {
    id: 'lip-gloss', cat: 'makeup', img: 'gloss', price: 8, stock: 22,
    shades: ['apricot', 'rosewood', 'jouri', 'cherry'],
    name: { ar: 'ملمّع شفايف', en: 'Lip gloss' },
    line: { ar: 'لمعة بلا لزوجة', en: 'Shine without the stick' },
    desc: {
      ar: 'لمعة شفافة ملوّنة، بتنحط لحالها أو فوق الروج.',
      en: 'Sheer tinted shine to wear alone or over lipstick.'
    },
    care: { ar: 'نقطة بنص الشفّة بتكفّي.', en: 'One dot in the middle is enough.' }
  },
  {
    id: 'powder-blush', cat: 'makeup', img: 'blush', price: 11, stock: 16,
    shades: ['apricot', 'rosewood', 'jouri', 'berry'],
    name: { ar: 'حمرة خدود', en: 'Powder blush' },
    line: { ar: 'بودرة بمراية جوّا العلبة', en: 'Powder with a mirror inside' },
    desc: {
      ar: 'بودرة ناعمة بتندمج بسهولة، بعلبة صغيرة فيها مراية للشنتة.',
      en: 'Fine powder that blends easily, in a small mirrored compact for your bag.'
    },
    care: { ar: 'ابدي بشوي وزيدي.', en: 'Start light and build up.' }
  },
  {
    id: 'brass-kohl', cat: 'makeup', img: 'kohl', price: 7, stock: 11, shades: [],
    name: { ar: 'كحل عربي بمكحلة', en: 'Arabic kohl in a brass pot' },
    line: { ar: 'مكحلة نحاس مع ميل', en: 'Brass pot with applicator' },
    desc: {
      ar: 'كحل أسود بمكحلة نحاس وميل، متل اللي كانت عند ستّك.',
      en: 'Black kohl in a brass pot with its stick, like the one on your grandmother’s dresser.'
    },
    care: { ar: 'نضّفي الميل قبل كل استعمال.', en: 'Wipe the stick before each use.' }
  },
  {
    id: 'mascara', cat: 'makeup', img: 'mascara', price: 10, stock: 19, shades: [],
    name: { ar: 'ماسكارا سودا', en: 'Black mascara' },
    line: { ar: 'فرشاية بتفرّق الرموش', en: 'A brush that separates' },
    desc: {
      ar: 'ماسكارا سودا بفرشاية مخروطية بتوصل للرموش القصيرة.',
      en: 'Black mascara with a tapered brush that reaches the short lashes.'
    },
    care: { ar: 'غيّريها كل تلات شهور.', en: 'Replace every three months.' }
  }
];
