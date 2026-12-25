/* ============================================================================
   NIYA PARFUM (نية) — DONNÉES DU SITE (FR / AR)
   ----------------------------------------------------------------------------
   Textes bilingues { fr, ar }. Pour changer un prix, modifier seulement PRICING
   ci-dessous : les cartes, la barre d'achat, le panier et WhatsApp suivent.
   Site de démonstration : les prix sont des exemples en dirhams (DH).
   ========================================================================== */

export const PRICING = {
  ml30: 150, // parfum 30 ml
  ml50: 250, // parfum 50 ml
  coffret: 390, // coffret découverte 3 × 30 ml
  atelier: 350, // atelier de création, par personne
};

export const BRAND = {
  name: 'Niya Parfum',
  nameAr: 'نية',
  city: { fr: 'Meknès', ar: 'مكناس' },
  country: { fr: 'Maroc', ar: 'المغرب' },
  founder: { fr: 'Nassera Niya', ar: 'نصيرة نية' },
  // WhatsApp / téléphone (format international pour wa.me)
  whatsappRaw: '212665948003',
  whatsappDisplay: '0665948003',
  instagramHandle: '@niya_parfums',
  instagramUrl: 'https://www.instagram.com/niya_parfums/',
  followers: { fr: '6,7 k abonnés', ar: '6.7 ألف متابِع' },
  currency: { fr: 'DH', ar: 'د.م.' },
  supporters: ['@1000fikra', '@afriquia_officiel', '@moroccancise'],
};

/* Libellés d'interface communs */
export const UI = {
  skip: { fr: 'Aller au contenu', ar: 'تخطَّ إلى المحتوى' },
  brandHome: { fr: 'Niya Parfum — retour en haut de page', ar: 'نية بارفان — العودة إلى أعلى الصفحة' },
  mainNav: { fr: 'Navigation principale', ar: 'التصفّح الرئيسي' },
  navParfums: { fr: 'Les parfums', ar: 'العطور' },
  navAtelier: { fr: 'L’atelier', ar: 'الورشة' },
  navMaison: { fr: 'La maison', ar: 'الدار' },
  navJournal: { fr: 'Journal', ar: 'الدفتر' },
  navCoffret: { fr: 'Coffret', ar: 'العلبة' },
  langGroup: { fr: 'Changer de langue', ar: 'تغيير اللغة' },
  cart: { fr: 'Panier', ar: 'السلة' },
  openCart: { fr: 'Ouvrir le panier', ar: 'افتح السلة' },
  menu: { fr: 'Ouvrir le menu', ar: 'افتح القائمة' },
  closeMenu: { fr: 'Fermer le menu', ar: 'أغلق القائمة' },

  /* Hero */
  heroLabel: { fr: 'Maison de parfum artisanale · Meknès', ar: 'دار عطور تقليدية · مكناس' },
  heroTitle: { fr: 'L’intention devient <em>parfum</em>.', ar: 'النيّة تصير <em>عطرًا</em>.' },
  heroCopy: {
    fr: 'Des parfums composés à la main à Meknès. Chacun naît d’un lieu, d’une histoire, d’un souvenir.',
    ar: 'عطور تُركَّب يدويًا في مكناس. كل عطر يولد من مكان، أو حكاية، أو ذكرى.',
  },
  heroCta1: { fr: 'Découvrir les parfums', ar: 'اكتشف العطور' },
  heroCta2: { fr: 'Réserver l’atelier', ar: 'احجز الورشة' },
  heroAlt: {
    fr: 'Flacon de parfum ambré posé sur un socle de pierre claire, dans la lumière du matin.',
    ar: 'قارورة عطر كهرمانية على قاعدة حجرية فاتحة في ضوء الصباح.',
  },
  heroCaption: { fr: 'Flacon ambré — photographie d’illustration', ar: 'قارورة كهرمانية — صورة توضيحية' },

  /* Interlude */
  interlude: { fr: 'Chaque parfum a une histoire.', ar: 'العطر السحري · العطر واللغة' },

  /* 01 — Les parfums */
  parfumsLabel: { fr: '01 — Les parfums', ar: '٠١ — العطور' },
  parfumsTitle: { fr: 'Trois lieux, trois parfums.', ar: 'ثلاثة أماكن، ثلاثة عطور.' },
  parfumsLead: {
    fr: 'Chaque flacon part d’un endroit précis. Le reste vient de la matière : absolues, bois, résines, fleurs séchées.',
    ar: 'كل قارورة تنطلق من مكان محدّد. والباقي يأتي من المواد: خلاصات، وأخشاب، وراتنجات، وزهور مجفّفة.',
  },
  noteTop: { fr: 'Tête', ar: 'القمة' },
  noteHeart: { fr: 'Cœur', ar: 'القلب' },
  noteBase: { fr: 'Fond', ar: 'القاعدة' },
  sizeAria: { fr: 'Contenance', ar: 'الحجم' },
  addToCart: { fr: 'Ajouter au panier', ar: 'أضف إلى السلة' },

  /* 02 — Coffret */
  coffretLabel: { fr: '02 — Le coffret', ar: '٠٢ — العلبة' },
  coffretTitle: {
    fr: '3 parfums, 1 prix, livraison partout au Maroc.',
    ar: 'ثلاثة عطور، ثمن واحد، والتوصيل إلى جميع مناطق المغرب.',
  },
  coffretCopy: {
    fr: 'Le coffret découverte réunit Friouato, Détroit et Riad en 30 ml. Pour porter les trois, les faire découvrir, ou commencer sans se tromper.',
    ar: 'تجمع علبة الاكتشاف فريواتو والمضيق ورياض بحجم 30 مل. لتجربتها كلها، أو إهدائها، أو البدء من دون تردّد.',
  },
  coffretIncludes: { fr: 'Dans le coffret', ar: 'في العلبة' },
  coffretInstead: {
    fr: `au lieu de ${PRICING.ml30 * 3} DH à l’unité`,
    ar: `بدل ${PRICING.ml30 * 3} د.م. عند شرائها منفصلة`,
  },
  coffretCta: { fr: 'Composer mon coffret', ar: 'جمّع علبتي' },
  coffretNote: {
    fr: 'Livraison partout au Maroc. Les frais sont confirmés sur WhatsApp selon la ville.',
    ar: 'التوصيل إلى جميع مناطق المغرب. تُؤكَّد التكلفة عبر واتساب حسب المدينة.',
  },

  /* 03 — L'atelier */
  atelierLabel: { fr: '03 — L’atelier', ar: '٠٣ — الورشة' },
  atelierTitle: { fr: 'Votre parfum, composé sur mesure.', ar: 'عطرك الخاص، يُركَّب على قياسك.' },
  atelierKicker: { fr: 'Atelier de création de parfums personnalisés', ar: 'ورشة إبداع العطور الشخصية' },
  atelierCopy: {
    fr: 'Une séance autour d’une table avec Nassera. Vous explorez les familles olfactives, vous composez votre fragrance, et vous repartez avec votre flacon.',
    ar: 'جلسة حول طاولة واحدة مع نصيرة. تستكشف العائلات العطرية، وتركّب عطرك، ثم تغادر بقارورتك.',
  },
  atelierPriceNote: { fr: 'la séance, par personne', ar: 'للجلسة، للشخص الواحد' },
  atelierCta: { fr: 'Réserver par WhatsApp', ar: 'احجز عبر واتساب' },
  atelierNext: {
    fr: 'Prochaine séance : samedi 26 décembre, 14h00, Meknès.',
    ar: 'الحصة القادمة: السبت 26 دجنبر، على الساعة 14:00، في مكناس.',
  },
  atelierBooking: {
    fr: 'Réservation par message privé, sur WhatsApp ou Instagram.',
    ar: 'الحجز عبر رسالة خاصة، على واتساب أو إنستغرام.',
  },
  atelierAlt: {
    fr: 'Flacon de parfum ambré sur un marbre clair ; un filet de fumée monte devant une fenêtre en bois.',
    ar: 'قارورة عطر كهرمانية على رخام فاتح، وخيط من الدخان يتصاعد أمام نافذة خشبية.',
  },

  /* 04 — Transparence */
  transLabel: { fr: '04 — Transparence', ar: '٠٤ — الشفافية' },
  transTitle: { fr: 'Rien de caché dans le flacon.', ar: 'لا شيء مخبّأ في القارورة.' },

  /* 05 — La maison */
  maisonLabel: { fr: '05 — La maison', ar: '٠٥ — الدار' },
  maisonTitle: { fr: 'Née d’une intention, à Meknès.', ar: 'وُلدت من نيّة، في مكناس.' },
  maisonAlt: {
    fr: 'Un rayon de lumière tombe dans la grotte de Friouato, entre des parois de roche ocre.',
    ar: 'شعاع ضوء يسقط داخل غار فريواتو بين جدران من صخر مغرة.',
  },
  maisonCaption: {
    fr: 'Grotte de Friouato — d’où vient l’idée du parfum Friouato.',
    ar: 'غار فريواتو — منه جاءت فكرة عطر فريواتو.',
  },
  founderLabel: { fr: 'Fondatrice', ar: 'المؤسِّسة' },
  supportedLabel: { fr: 'Projet soutenu par', ar: 'مشروع مدعوم من' },

  /* 06 — Journal */
  journalLabel: { fr: '06 — Journal', ar: '٠٦ — الدفتر' },
  journalTitle: { fr: 'Trois choses utiles à savoir sur le parfum.', ar: 'ثلاثة أشياء مفيدة عن العطر.' },
  guideMeta: { fr: 'Guide · 30 secondes', ar: 'دليل · 30 ثانية' },

  /* 07 — Avis */
  reviewsLabel: { fr: '07 — Avis', ar: '٠٧ — آراء' },
  reviewsTitle: { fr: 'Quelques mots de ceux qui l’ont porté.', ar: 'كلمات ممن جرّبوه.' },
  reviewsNote: { fr: 'Avis de démonstration, avec des noms fictifs.', ar: 'آراء تجريبية بأسماء غير حقيقية.' },

  /* Panier & barre d'achat */
  cartTitle: { fr: 'Votre panier', ar: 'سلتك' },
  closeCart: { fr: 'Fermer le panier', ar: 'إغلاق السلة' },
  emptyTitle: { fr: 'Votre panier est vide.', ar: 'سلتك فارغة.' },
  emptyText: {
    fr: 'Friouato, Détroit et Riad vous attendent un peu plus bas.',
    ar: 'فريواتو والمضيق ورياض تنتظرك في الأسفل.',
  },
  browse: { fr: 'Voir les parfums', ar: 'اعرض العطور' },
  subtotal: { fr: 'Sous-total', ar: 'المجموع الفرعي' },
  checkout: { fr: 'Commander sur WhatsApp', ar: 'اطلب عبر واتساب' },
  checkoutNote: {
    fr: 'La commande s’ouvre dans WhatsApp, prête à envoyer. Paiement et livraison à confirmer dans la conversation.',
    ar: 'يُفتح الطلب في واتساب جاهزًا للإرسال. يُؤكَّد الدفع والتوصيل في المحادثة.',
  },
  remove: { fr: 'Retirer', ar: 'احذف' },
  removeAria: { fr: 'Retirer du panier :', ar: 'احذف من السلة:' },
  qtyAria: { fr: 'Quantité', ar: 'الكمية' },
  qtyLabel: { fr: 'Quantité', ar: 'الكمية' },
  qtyLess: { fr: 'Diminuer la quantité', ar: 'أنقص الكمية' },
  qtyMore: { fr: 'Augmenter la quantité', ar: 'زد الكمية' },
  qtyLessItem: { fr: 'Diminuer la quantité de', ar: 'أنقص كمية' },
  qtyMoreItem: { fr: 'Augmenter la quantité de', ar: 'زد كمية' },
  stickyAria: { fr: 'Achat rapide', ar: 'شراء سريع' },
  add: { fr: 'Ajouter', ar: 'أضف' },
  added: { fr: 'ajouté au panier', ar: 'أُضيف إلى السلة' },

  /* Pied de page */
  footerNavLabel: { fr: 'Liens du pied de page', ar: 'روابط أسفل الصفحة' },
  footerNav: { fr: 'Navigation', ar: 'التنقّل' },
  footerContact: { fr: 'Contact', ar: 'التواصل' },
  footerCityLabel: { fr: 'Ville', ar: 'المدينة' },
};

/* ============================================================================
   PRODUITS
   ========================================================================== */

export const PRODUCTS = [
  {
    id: 'friouato',
    num: '01',
    image: 'friouato-cave.jpg',
    w: 880,
    h: 1184,
    name: { fr: 'Friouato', ar: 'فريواتو' },
    place: { fr: 'Grotte de Friouato', ar: 'غار فريواتو' },
    family: { fr: 'Minéral et boisé', ar: 'معدني وخشبي' },
    story: {
      fr: 'Né d’un voyage entre Béni Tamtam et la grotte de Friouato : la pierre humide, l’air froid qui monte, le bois qui craque.',
      ar: 'وُلد من رحلة بين بني تمتم وغار فريواتو: الحجر الرطب، والهواء البارد الصاعد، والخشب الذي يفرقع.',
    },
    notes: {
      top: { fr: 'Poivre rose, bergamote', ar: 'فلفل وردي، برغموت' },
      heart: { fr: 'Cèdre de l’Atlas, iris', ar: 'أرز الأطلس، سوسن' },
      base: { fr: 'Mousse de chêne, ambre minéral', ar: 'طحلب البلوط، عنبر معدني' },
    },
    alt: {
      fr: 'Intérieur de la grotte de Friouato : un rayon de lumière entre dans la roche ocre.',
      ar: 'داخل غار فريواتو: شعاع ضوء ينفذ بين الصخور المغرة.',
    },
  },
  {
    id: 'detroit',
    num: '02',
    image: 'atelier.jpg',
    w: 1000,
    h: 743,
    name: { fr: 'Détroit', ar: 'المضيق' },
    place: { fr: 'Tanger', ar: 'طنجة' },
    family: { fr: 'Marin et vert', ar: 'بحري وأخضر' },
    story: {
      fr: 'Le vent du Détroit à marée basse : un figuier sur une terrasse, du sel sur les lèvres, l’autre rive tout près.',
      ar: 'ريح المضيق عند الجزر: شجرة تين على سطح، وملح على الشفتين، والضفة الأخرى قريبة.',
    },
    notes: {
      top: { fr: 'Petit grain, bergamote', ar: 'بارنج صغير، برغموت' },
      heart: { fr: 'Figue verte, néroli', ar: 'تين أخضر، نيرولي' },
      base: { fr: 'Cèdre gris, sel', ar: 'أرز رمادي، ملح' },
    },
    alt: {
      fr: 'Fleurs séchées, petits flacons d’essences, safran et copeaux de bois d’oud sur un marbre clair.',
      ar: 'زهور مجففة، وقوارير صغيرة لخلاصات العطور، وزعفران وقطع من خشب العود على رخام فاتح.',
    },
  },
  {
    id: 'riad',
    num: '03',
    image: 'notes-flatlay.jpg',
    w: 1000,
    h: 743,
    name: { fr: 'Riad', ar: 'رياض' },
    place: { fr: 'Fès', ar: 'فاس' },
    family: { fr: 'Floral et oriental', ar: 'زهري شرقي' },
    story: {
      fr: 'Un matin de rose et de safran dans un riad de Fès, avant que la médina ne s’éveille.',
      ar: 'صباح من الورد والزعفران في رياض بفاس، قبل أن تستيقظ المدينة العتيقة.',
    },
    notes: {
      top: { fr: 'Safran, rose', ar: 'زعفران، ورد' },
      heart: { fr: 'Jasmin, benjoin', ar: 'ياسمين، بنزوين' },
      base: { fr: 'Oud, ambre', ar: 'عود، عنبر' },
    },
    alt: {
      fr: 'Boutons de rose, fleurs de jasmin, safran, morceaux d’ambre et bois d’oud posés sur du papier fait main.',
      ar: 'براعم ورد، وزهر ياسمين، وزعفران، وقطع عنبر وخشب عود على ورق مصنوع يدويًا.',
    },
  },
];

export const COFFRET = {
  id: 'coffret',
  name: { fr: 'Coffret découverte — 3 × 30 ml', ar: 'علبة الاكتشاف — 3 × 30 مل' },
  price: PRICING.coffret,
};

/* ============================================================================
   ATELIER
   ========================================================================== */

export const ATELIER = {
  price: PRICING.atelier,
  steps: [
    {
      num: '01',
      title: { fr: 'Explorer', ar: 'استكشاف' },
      desc: {
        fr: 'Sentir, comparer, nommer. On ouvre les familles olfactives — hespéridées, florales, boisées, orientales — et on cherche celle qui vous parle.',
        ar: 'الشمّ والمقارنة والتسمية. نفتح العائلات العطرية: الحمضية والزهرية والخشبية والشرقية، ونبحث عن التي تشبهك.',
      },
    },
    {
      num: '02',
      title: { fr: 'Composer', ar: 'تركيب' },
      desc: {
        fr: 'Vous choisissez les notes de tête, de cœur et de fond, puis vous ajustez les proportions goutte à goutte.',
        ar: 'تختار نفحات القمة والقلب والقاعدة، ثم تعدّل النسب قطرةً قطرة.',
      },
    },
    {
      num: '03',
      title: { fr: 'Repartir', ar: 'المغادرة بعطرك' },
      desc: {
        fr: 'Votre fragrance est mise en flacon sur place. Vous repartez avec votre création.',
        ar: 'يُعبَّأ عطرك في قارورته في المكان، وتغادر بإبداعك.',
      },
    },
  ],
};

/* ============================================================================
   TRANSPARENCE — 5 points numérotés
   ========================================================================== */

export const TRANSPARENCY = [
  {
    num: '01',
    title: { fr: 'Robes botaniques listées', ar: 'أساسات نباتية مذكورة' },
    desc: {
      fr: 'Alcool, eau, extraits de plantes : la base de chaque parfum est écrite noir sur blanc, sans formule floue.',
      ar: 'الكحول والماء والخلاصات النباتية: أساس كل عطر مكتوب بوضوح، من دون عبارات غامضة.',
    },
  },
  {
    num: '02',
    title: { fr: 'Allergènes sur l’étiquette', ar: 'مسبّبات الحساسية على الملصق' },
    desc: {
      fr: 'Les allergènes connus sont nommés sur chaque flacon, comme la réglementation le demande.',
      ar: 'المسبّبات المعروفة للحساسية مكتوبة على كل قارورة، كما يقتضي القانون.',
    },
  },
  {
    num: '03',
    title: { fr: 'Fabriqué en petites séries à Meknès', ar: 'يُصنع بدفعات صغيرة في مكناس' },
    desc: {
      fr: 'Chaque lot est composé et mis en flacon à Meknès, en quantité limitée. Pas de production de masse.',
      ar: 'تُركَّب كل دفعة وتُعبَّأ في مكناس بكميات محدودة. لا إنتاج بالجملة.',
    },
  },
  {
    num: '04',
    title: { fr: 'Jamais testé sur les animaux', ar: 'لا يُجرَّب على الحيوانات' },
    desc: {
      fr: 'Aucun de nos parfums n’est testé sur les animaux.',
      ar: 'لا يُجرَّب أي عطر من عطورنا على الحيوانات.',
    },
  },
  {
    num: '05',
    title: { fr: 'Flacon rechargeable', ar: 'قارورة قابلة لإعادة التعبئة' },
    desc: {
      fr: 'Le flacon se garde et se recharge, au lieu de finir à la poubelle.',
      ar: 'تحتفظ بالقارورة وتُعاد تعبئتها، بدل أن تنتهي في المهملات.',
    },
  },
];

/* ============================================================================
   LA MAISON
   ========================================================================== */

export const MAISON = {
  paragraphs: [
    {
      fr: 'Niya Parfum est une maison de parfum artisanale fondée par Nassera Niya à Meknès. « Niya », c’est l’intention : celle qu’on met dans un geste, et celle qu’on veut laisser derrière soi.',
      ar: 'نية بارفان دار عطور تقليدية أسّستها نصيرة نية في مكناس. «النيّة» هي القصد: ما نضعه في الفعل، وما نريد أن نتركه خلفنا.',
    },
    {
      fr: 'Chaque parfum part d’un lieu ou d’une histoire. Friouato, par exemple, est né d’un voyage entre Béni Tamtam et la grotte de Friouato. Pour Nassera, un parfum ne s’invente pas de nulle part : il se raconte d’abord.',
      ar: 'كل عطر ينطلق من مكان أو حكاية. فريواتو مثلًا وُلد من رحلة بين بني تمتم وغار فريواتو. عند نصيرة، العطر لا يُخترع من العدم: تُحكى قصته أولًا.',
    },
    {
      fr: 'La maison fabrique ses parfums en petites séries, propose des ateliers de création personnalisés et partage son travail sur Instagram. Le projet est soutenu par @1000fikra, @afriquia_officiel et @moroccancise.',
      ar: 'تصنع الدار عطورها بدفعات صغيرة، وتقدّم ورشات تركيب شخصية، وتشارك عملها على إنستغرام. المشروع مدعوم من @1000fikra و@afriquia_officiel و@moroccancise.',
    },
  ],
};

/* ============================================================================
   JOURNAL — 3 guides courts
   ========================================================================== */

export const JOURNAL = [
  {
    title: { fr: 'Pourquoi votre nez s’arrête de sentir votre parfum', ar: 'لماذا يتوقّف أنفك عن شمّ عطرك' },
    body: [
      {
        fr: 'C’est l’olfaction adaptative : après quelques minutes, les récepteurs du nez cessent de signaler sans cesse la même odeur. Le parfum est toujours là.',
        ar: 'هذا ما يُسمّى التكيّف الشمّي: بعد دقائق، تتوقّف مستقبلات الأنف عن الإبلاغ عن الرائحة نفسها. العطر ما يزال موجودًا.',
      },
      {
        fr: 'Pour le sentir à nouveau, sortez prendre l’air une minute, ou sentez le pli de votre coude : votre nez se réinitialise un peu.',
        ar: 'لتشمّه من جديد، اخرج لتتنفّس الهواء دقيقة، أو اشمم ثنية مرفقك، وسيعود أنفك إلى العمل.',
      },
    ],
  },
  {
    title: { fr: 'Comment garder un parfum plus longtemps', ar: 'كيف يدوم عطرك وقتًا أطول' },
    body: [
      {
        fr: 'Sur peau : appliquez sur une zone hydratée, après la crème ou l’huile, aux points chauds — poignets, côté du cou. Ne frottez pas : cela écrase les notes de tête.',
        ar: 'على البشرة: ضعه على منطقة مرطّبة، بعد الكريم أو الزيت، وفي نقاط النبض — المعصمان وجانبا العنق. لا تفركه، فذلك يُتلف نفحات القمة.',
      },
      {
        fr: 'Le flacon : à l’abri de la lumière et de la chaleur, jamais dans la salle de bain.',
        ar: 'أمّا القارورة فاحفظها بعيدًا عن الضوء والحرارة، وليس في الحمّام.',
      },
    ],
  },
  {
    title: { fr: '30 ml ou 50 ml : lequel choisir ?', ar: '30 مل أم 50 مل: أيّهما تختار؟' },
    body: [
      {
        fr: 'Le 30 ml tient dans une poche ou un sac, et se termine avant que le parfum ne change. Le 50 ml coûte moins cher au millilitre et convient quand on ne change plus.',
        ar: 'القارورة 30 مل تتّسع للجيب أو الحقيبة، وتنتهي قبل أن يتغيّر العطر. أمّا 50 مل فأرخص بالملل وتناسبك حين تستقرّ على عطر واحد.',
      },
      {
        fr: 'En cas de doute, commencez par le 30 ml.',
        ar: 'إن تردّدت، فابدأ بالحجم الصغير.',
      },
    ],
  },
];

/* ============================================================================
   AVIS — noms clairement fictifs (démonstration)
   ========================================================================== */

export const REVIEWS = [
  {
    quote: {
      fr: 'Friouato sent vraiment la pierre humide et le bois. On me demande souvent ce que je porte.',
      ar: 'فريواتو تفوح منها رائحة الحجر المبلّل والخشب فعلًا. كثيرًا ما يسألونني عمّا أضعه.',
    },
    name: { fr: 'Salma B.', ar: 'سلمى ب.' },
    role: { fr: 'Meknès · cliente de démonstration', ar: 'مكناس · عميلة تجريبية' },
  },
  {
    quote: {
      fr: 'L’atelier est un vrai moment : on repart avec un parfum qui nous ressemble, pas avec un flacon du rayon.',
      ar: 'الورشة لحظة جميلة حقًا: نغادر بعطر يشبهنا، لا بقارورة من الرفّ.',
    },
    name: { fr: 'Yassine E.', ar: 'ياسين ع.' },
    role: { fr: 'Fès · client de démonstration', ar: 'فاس · عميل تجريبي' },
  },
  {
    quote: {
      fr: 'Le coffret m’a permis d’essayer les trois avant de choisir. Détroit est devenu mon quotidien.',
      ar: 'أتاحت لي العلبة تجربة العطور الثلاثة قبل الاختيار. صار المضيق عطري اليومي.',
    },
    name: { fr: 'Khadija R.', ar: 'خديجة ر.' },
    role: { fr: 'Rabat · cliente de démonstration', ar: 'الرباط · عميلة تجريبية' },
  },
];

/* ============================================================================
   PIED DE PAGE & MESSAGES WHATSAPP
   ========================================================================== */

export const FOOTER = {
  tagline: {
    fr: 'Parfums artisanaux composés à Meknès, chacun tiré d’un lieu ou d’une histoire.',
    ar: 'عطور تقليدية تُركَّب في مكناس، كل واحد منها من مكان أو حكاية.',
  },
  legal: {
    fr: 'Niya Parfum · Photos d’illustration · Prix de démonstration en dirhams (DH).',
    ar: 'نية بارفان · الصور توضيحية · الأثمنة تجريبية بالدرهم.',
  },
};

/* Bouton agence Web Lik (même principe que le template KORA CLUB) */
export const AGENCY = {
  whatsappRaw: '212619529213', // WhatsApp de Web Lik
  label: { fr: 'Tu veux un site comme ça ?', ar: 'بغيتي موقع بحال هادا؟' },
  message: "Bonjour Web Lik, j'ai vu le site démo Niya Parfum et je veux un site comme ça.",
};

export const WA = {
  hello: {
    fr: 'Bonjour Niya Parfum, j’ai une question.',
    ar: 'مرحبًا نية بارفان، عندي سؤال.',
  },
  atelier: {
    fr: `Bonjour Niya Parfum, je souhaite réserver l’atelier de création de parfums personnalisés (${PRICING.atelier} DH). Je pense à la séance du samedi 26 décembre à 14h00, à Meknès.`,
    ar: `مرحبًا نية بارفان، أرغب في حجز ورشة إبداع العطور الشخصية (${PRICING.atelier} درهمًا). أنا مهتم بحصة السبت 26 دجنبر على الساعة 14:00 في مكناس.`,
  },
};
