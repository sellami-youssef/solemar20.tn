import { SOLEMAR_MEDIA } from '../assets/media';

export type Language = 'fr' | 'ar';

export type PageRoute =
  | 'accueil'
  | 'matelas'
  | 'matelas-ressorts'
  | 'matelas-mousse'
  | 'divers'
  | 'a-propos'
  | 'hotellerie'
  | 'points-de-vente'
  | 'contact';

export type ProductCategory = 'ressorts' | 'mousse' | 'divers';
export type ProductTechnology = 'biconique' | 'ensaches' | 'polyurethane' | 'accessoire';
export type FirmnessLevel = 'equilibre' | 'orthopedique' | 'ferme' | 'moelleux';

export interface ProductItem {
  id: string;
  name: string;
  nameAr: string;
  category: ProductCategory;
  categoryLabel: string;
  categoryLabelAr: string;
  technology: ProductTechnology;
  technologyLabel: string;
  technologyLabelAr: string;
  firmness: FirmnessLevel;
  firmnessLabel: string;
  firmnessLabelAr: string;
  heightCm?: number;
  warrantyYears?: number;
  finishes?: string[];
  finishesAr?: string[];
  dualSeason: boolean;
  antiMite: boolean;
  image: string;
  summary: string;
  summaryAr: string;
  specs: string[];
  specsAr: string[];
  sizes: string[];
}

export const SOLEMAR_CONTACT = {
  companyLegal: 'Société Lamia de Matelas à Ressorts (SIM Solemar)',
  groupName: 'Groupe Ben Ayed',
  address: 'Route de l’Aéroport, km 4, ZI, Sfax 3071, Tunisia.',
  addressAr: 'طريق المطار، كلم 4، المنطقة الصناعية، صفاقس 3071، تونس.',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Route+de+l%27A%C3%A9roport+km+4+ZI+Sfax+3071+Tunisia',
  phone: '+216 74 278 805',
  phoneHref: 'tel:+21674278805',
  secondaryPhones: '+216 74 279 919 / +216 26 603 356',
  fax: '+216 74 279 077',
  email: 'contact@solemar.tn',
  emailHref: 'mailto:contact@solemar.tn',
  whatsappDisplay: '+216 23 380 097',
  whatsappUrl: 'https://wa.me/21623380097',
  tunisBranch: {
    name: 'Showroom Tunis / La Soukra',
    nameAr: 'قاعة العرض تونس / سكرة',
    address: "100 Avenue de l'UMA, 2036 La Soukra, Ariana",
    addressAr: '100 شارع اتحاد المغرب العربي، 2036 سكرة، أريانة',
    phones: '+216 70 683 927 / +216 70 683 890',
    phoneHref: 'tel:+21670683927',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=100+Avenue+de+l%27UMA+2036+La+Soukra+Ariana+Tunisia',
  },
  social: {
    linkedin: 'https://www.linkedin.com/company/solemar-matelas',
    instagram: 'https://www.instagram.com/solemar.tunisie/',
    facebook: 'https://www.facebook.com/solemar.tn',
    youtube: 'https://www.youtube.com/@Solemar_matelas',
  },
} as const;

export const CATEGORIES_HOME = [
  {
    id: 'matelas-ressorts' as PageRoute,
    title: 'Matelas à ressorts',
    titleAr: 'مراتب ذات نوابض',
    subtitle: 'Ressorts biconiques & ensachés',
    subtitleAr: 'نوابض مخروطية مزدوجة ومغلفة',
    description:
      'Suspension en acier haute résilience pour un maintien orthopédique précis, aération continue et confort quatre saisons.',
    descriptionAr:
      'نوابض فولاذية عالية التحمل لدعم تقويم العظام وتهوية مستمرة وراحة مثالية في الصيف والشتاء.',
    image: SOLEMAR_MEDIA.springsCategory,
    imageAlt: 'Matelas à ressorts SOLEMAR coupe technique ressorts acier',
  },
  {
    id: 'matelas-mousse' as PageRoute,
    title: 'Matelas mousse',
    titleAr: 'مراتب الإسفنج عالي الكثافة',
    subtitle: 'Mousse polyuréthane haute densité',
    subtitleAr: 'إسفنج بولي يوريثان عالي الكثافة',
    description:
      'Gamme RoyalFoam issue du savoir-faire Sud Inter Mousse : accueil ergonomique progressif, silence absolu et durabilité.',
    descriptionAr:
      'مجموعة رويال فوم من خبرة سود إنتر موس: راحة مريحة متدرجة وهدوء تام ومتانة طويلة الأمد.',
    image: SOLEMAR_MEDIA.foamCategory,
    imageAlt: 'Matelas mousse haute densité SOLEMAR RoyalFoam',
  },
  {
    id: 'divers' as PageRoute,
    title: 'Divers',
    titleAr: 'منتجات متنوعة وإكسسوارات',
    subtitle: 'Oreillers, gamme bébé & mousses',
    subtitleAr: 'وسائد، مراتب أطفال وألواح إسفنج',
    description:
      'Oreillers ergonomiques, matelas dédiés aux bébés et plaques ou blocs de mousse brute découpés sur mesure.',
    descriptionAr:
      'وسائد مريحة، مراتب مخصصة للرضع وألواح أو كتل إسفنجية مقصوصة حسب الطلب.',
    image: SOLEMAR_MEDIA.miscCategory,
    imageAlt: 'Oreillers ergonomiques, matelas bébé et mousses SOLEMAR',
  },
];

export const SOLEMAR_PRODUCTS: ProductItem[] = [
  {
    id: 'plaisir',
    name: 'Plaisir',
    nameAr: 'بليزير (Plaisir)',
    category: 'ressorts',
    categoryLabel: 'Matelas à ressorts',
    categoryLabelAr: 'مرتبة بنوابض مغلفة',
    technology: 'ensaches',
    technologyLabel: 'Ressorts ensachés premium',
    technologyLabelAr: 'نوابض مغلفة فاخرة',
    firmness: 'orthopedique',
    firmnessLabel: 'Orthopédique indépendant',
    firmnessLabelAr: 'دعم طبي مستقل',
    heightCm: 27,
    warrantyYears: 7,
    finishes: ['Marron Prestige', 'Bleu Nuit'],
    finishesAr: ['بني فاخر', 'أزرق ليلي'],
    dualSeason: true,
    antiMite: true,
    image: SOLEMAR_MEDIA.springsCategory,
    summary:
      'Fleuron de la maison SOLEMAR : 27 cm d’épaisseur avec ressorts ensachés indépendants et tissu piqué haute couture pour une indépendance de couchage totale.',
    summaryAr:
      'فخر صناعة سوليمار: سمك 27 سم مع نوابض مغلفة مستقلة ونسيج مبطن فاخر لعزل الحركة بشكل تام.',
    specs: [
      'Hauteur totale : 27 cm',
      'Suspension : Ressorts ensachés individuels',
      'Finition : Tissu piqué respirant (Marron ou Bleu)',
      'Traitement anti-acariens et antibactérien',
      'Garantie fabricant : 7 ans',
    ],
    specsAr: [
      'الارتفاع الكلي: 27 سم',
      'التعليق: نوابض مغلفة فردية',
      'التشطيب: قماش مبطن مسامي (بني أو أزرق)',
      'معالجة مضادة للعث والبكتيريا',
      'ضمان المصنع: 7 سنوات',
    ],
    sizes: ['90×190 cm', '140×190 cm', '160×200 cm', '180×200 cm', 'Sur-mesure'],
  },
  {
    id: 'elephant',
    name: 'Éléphant',
    nameAr: 'إيليفون (Éléphant)',
    category: 'ressorts',
    categoryLabel: 'Matelas à ressorts',
    categoryLabelAr: 'مرتبة بنوابض',
    technology: 'biconique',
    technologyLabel: 'Ressorts biconiques acier',
    technologyLabelAr: 'نوابض فولاذية مزدوجة',
    firmness: 'ferme',
    firmnessLabel: 'Orthopédique renforcé',
    firmnessLabelAr: 'دعم طبي معزز',
    heightCm: 25,
    warrantyYears: 5,
    dualSeason: true,
    antiMite: true,
    image: SOLEMAR_MEDIA.heroShowroom,
    summary:
      'Conçu pour une robustesse exceptionnelle : hauteur 25 cm, soutien dorsal renforcé par ressorts biconiques en acier trempé et double face été/hiver.',
    summaryAr:
      'مصممة لقوة تحمل استثنائية: ارتفاع 25 سم، دعم معزز للعمود الفقري بنوابض فولاذية مزدوجة ووجهين للصيف والشتاء.',
    specs: [
      'Hauteur totale : 25 cm',
      'Suspension : Ressorts biconiques acier haute densité',
      'Confort double face : Hiver (laine & mousse) / Été (ouate & mousse)',
      'Traitement hygiénique anti-acariens',
      'Garantie fabricant : 5 ans',
    ],
    specsAr: [
      'الارتفاع الكلي: 25 سم',
      'التعليق: نوابض فولاذية مخروطية عالية الكثافة',
      'راحة مزدوجة الفصول: وجه شتوي ووجه صيفي',
      'معالجة صحية مضادة للعث',
      'ضمان المصنع: 5 سنوات',
    ],
    sizes: ['90×190 cm', '140×190 cm', '160×200 cm', '180×200 cm', 'Sur-mesure'],
  },
  {
    id: 'queen',
    name: 'Queen',
    nameAr: 'كوين (Queen)',
    category: 'ressorts',
    categoryLabel: 'Matelas à ressorts',
    categoryLabelAr: 'مرتبة بنوابض',
    technology: 'biconique',
    technologyLabel: 'Ressorts biconiques acier',
    technologyLabelAr: 'نوابض فولاذية مزدوجة',
    firmness: 'orthopedique',
    firmnessLabel: 'Orthopédique équilibré',
    firmnessLabelAr: 'دعم طبي متوازن',
    heightCm: 24,
    warrantyYears: 5,
    finishes: ['Finition Bleu', 'Finition Orange'],
    finishesAr: ['تشطيب أزرق', 'تشطيب برتقالي'],
    dualSeason: true,
    antiMite: true,
    image: SOLEMAR_MEDIA.springsCategory,
    summary:
      'Équilibre souverain de 24 cm offrant un maintien orthopédique de la colonne vertébrale, décliné en finitions signatures Bleu et Orange.',
    summaryAr:
      'توازن مثالي بارتفاع 24 سم يوفر دعماً طبياً للعمود الفقري، متوفر بتشطيبين مميزين بالأزرق والبرتقالي.',
    specs: [
      'Hauteur totale : 24 cm',
      'Soutien orthopédique certifié à ressorts biconiques',
      'Finitions exclusives disponibles en Bleu et Orange',
      'Coutil traité antibactérien et anti-acariens',
      'Garantie fabricant : 5 ans',
    ],
    specsAr: [
      'الارتفاع الكلي: 24 سم',
      'دعم طبي معتمد بنوابض مخروطية مزدوجة',
      'تشطيبات حصرية باللونين الأزرق والبرتقالي',
      'نسيج معالج مضاد للبكتيريا والعث',
      'ضمان المصنع: 5 سنوات',
    ],
    sizes: ['90×190 cm', '140×190 cm', '160×200 cm', '180×200 cm', 'Sur-mesure'],
  },
  {
    id: 'amira',
    name: 'Amira Orthopédique',
    nameAr: 'أميرة أورتوبيديك (Amira)',
    category: 'ressorts',
    categoryLabel: 'Matelas à ressorts',
    categoryLabelAr: 'مرتبة بنوابض',
    technology: 'biconique',
    technologyLabel: 'Ressorts biconiques + Cadre mousse',
    technologyLabelAr: 'نوابض مزدوجة + إطار إسفنجي',
    firmness: 'orthopedique',
    firmnessLabel: 'Orthopédique structuré',
    firmnessLabelAr: 'طبي مهيكل',
    heightCm: 23,
    warrantyYears: 5,
    dualSeason: true,
    antiMite: true,
    image: SOLEMAR_MEDIA.heroShowroom,
    summary:
      'Le best-seller orthopédique de 23 cm : suspension biconique en acier entourée d’un cadre mousse latéral indéformable, double face été/hiver.',
    summaryAr:
      'الأكثر مبيعاً بارتفاع 23 سم: نوابض فولاذية محاطة بإطار إسفنجي جانبي متين مع وجهين صيفي وشتوي.',
    specs: [
      'Hauteur totale : 23 cm',
      'Suspension : Ressorts biconiques acier avec cadre mousse latéral',
      'Double face climatique : Été (ouate) / Hiver (laine)',
      'Tissu anti-acariens et antibactérien',
      'Garantie fabricant : 5 ans',
    ],
    specsAr: [
      'الارتفاع الكلي: 23 سم',
      'التعليق: نوابض فولاذية مع إطار إسفنجي جانبي',
      'وجهان للمواسم: صيفي وشتوي',
      'نسيج مضاد للعث والبكتيريا',
      'ضمان المصنع: 5 سنوات',
    ],
    sizes: ['90×190 cm', '140×190 cm', '160×200 cm', '180×200 cm', 'Sur-mesure'],
  },
  {
    id: 'aroussa',
    name: 'Aroussa',
    nameAr: 'عروسة (Aroussa)',
    category: 'ressorts',
    categoryLabel: 'Matelas à ressorts',
    categoryLabelAr: 'مرتبة بنوابض',
    technology: 'biconique',
    technologyLabel: 'Ressorts biconiques traditionnels',
    technologyLabelAr: 'نوابض مخروطية تقليدية',
    firmness: 'equilibre',
    firmnessLabel: 'Confort raffiné',
    firmnessLabelAr: 'راحة فاخرة',
    warrantyYears: 5,
    dualSeason: true,
    antiMite: true,
    image: SOLEMAR_MEDIA.heroShowroom,
    summary:
      'La gamme emblématique dédiée au trousseau et aux couples tunisiens, alliant finitions soignées, coutil satiné et accueil chaleureux.',
    summaryAr:
      'المجموعة التراثية المخصصة لجهاز العروسة والأزواج التونسيين، تجمع بين التشطيب الأنيق والراحة الدافئة.',
    specs: [
      'Gamme traditionnelle et trousseau de mariage',
      'Suspension à ressorts biconiques haute longévité',
      'Double face saisonnière respirante',
      'Finitions jacquard élégantes anti-acariens',
      'Dimensions 2 places & Sur-mesure',
    ],
    specsAr: [
      'مجموعة تقليدية مخصصة لجهاز الزواج',
      'نوابض مخروطية مزدوجة طويلة العمر',
      'وجهان موسميان مساميان',
      'تشطيبات جاكار أنيقة مضادة للعث',
      'مقاسات مزدوجة وحسب الطلب',
    ],
    sizes: ['140×190 cm', '160×200 cm', '180×200 cm', 'Sur-mesure'],
  },
  {
    id: 'chaabia',
    name: 'Chaâbia',
    nameAr: 'شعبية (Chaâbia)',
    category: 'ressorts',
    categoryLabel: 'Matelas à ressorts',
    categoryLabelAr: 'مرتبة بنوابض',
    technology: 'biconique',
    technologyLabel: 'Ressorts biconiques fiables',
    technologyLabelAr: 'نوابض مخروطية موثوقة',
    firmness: 'equilibre',
    firmnessLabel: 'Confort quotidien',
    firmnessLabelAr: 'راحة يومية',
    dualSeason: false,
    antiMite: true,
    image: SOLEMAR_MEDIA.springsCategory,
    summary:
      'La qualité industrielle SOLEMAR accessible à chaque foyer tunisien : robustesse mécanique, hygiène traitée et soutien fiable au quotidien.',
    summaryAr:
      'جودة مصانع سوليمار في متناول كل أسرة تونسية: متانة ميكانيكية، معالجة صحية ودعم يومي موثوق.',
    specs: [
      'Gamme accessible pour le confort de toute la famille',
      'Noyau à ressorts biconiques en acier',
      'Tissu traité anti-acariens',
      'Fabrication tunisienne certifiée ISO 9001:2015',
      'Disponible en 1 place, 2 places et sur-mesure',
    ],
    specsAr: [
      'مجموعة اقتصادية لراحة جميع أفراد العائلة',
      'نواة نوابض فولاذية مزدوجة',
      'قماش معالج مضاد للعث',
      'صناعة تونسية حاصلة على شهادة ISO 9001:2015',
      'متوفر لمكان واحد ومكانين وحسب الطلب',
    ],
    sizes: ['80×190 cm', '90×190 cm', '140×190 cm', '160×200 cm'],
  },
  {
    id: 'royalfoam',
    name: 'RoyalFoam',
    nameAr: 'رويال فوم (RoyalFoam)',
    category: 'mousse',
    categoryLabel: 'Matelas mousse',
    categoryLabelAr: 'مرتبة إسفنجية',
    technology: 'polyurethane',
    technologyLabel: 'Mousse polyuréthane haute densité',
    technologyLabelAr: 'إسفنج بولي يوريثان عالي الكثافة',
    firmness: 'orthopedique',
    firmnessLabel: 'Ergonomique haute résilience',
    firmnessLabelAr: 'دعم مريح عالي المرونة',
    heightCm: 22,
    warrantyYears: 5,
    dualSeason: true,
    antiMite: true,
    image: SOLEMAR_MEDIA.foamCategory,
    summary:
      'Collection haut de gamme en mousse polyuréthane formulée avec Sud Inter Mousse : épouse les courbes anatomiques sans points de pression.',
    summaryAr:
      'مجموعة فاخرة من إسفنج البولي يوريثان بالتعاون مع سود إنتر موس: تتكيف مع انحناءات الجسم دون نقاط ضغط.',
    specs: [
      'Cœur en mousse polyuréthane haute densité',
      'Isolation totale des mouvements et silence parfait',
      'Canaux d’aération thermorégulés',
      'Housse déhoussable ou piquée anti-acariens',
      'Compatible sommiers fixes et articulés',
    ],
    specsAr: [
      'قلب من إسفنج البولي يوريثان عالي الكثافة',
      'عزل كامل للحركة وهدوء تام',
      'قنوات تهوية لتنظيم الحرارة',
      'غطاء مضاد للعث والبكتيريا',
      'متوافق مع جميع أنواع الأسرّة',
    ],
    sizes: ['90×190 cm', '140×190 cm', '160×200 cm', '180×200 cm', 'Sur-mesure'],
  },
  {
    id: 'oreillers',
    name: 'Oreillers Ergonomiques',
    nameAr: 'وسائد طبية ومريحة',
    category: 'divers',
    categoryLabel: 'Divers',
    categoryLabelAr: 'إكسسوارات النوم',
    technology: 'accessoire',
    technologyLabel: 'Fibre siliconée & mousse',
    technologyLabelAr: 'ألياف سيليكون وإسفنج',
    firmness: 'moelleux',
    firmnessLabel: 'Maintien cervical',
    firmnessLabelAr: 'دعم الرقبة',
    dualSeason: false,
    antiMite: true,
    image: SOLEMAR_MEDIA.miscCategory,
    summary:
      'Oreillers hôteliers et ergonomiques assurant un alignement cervical naturel et une fraîcheur durable nuit après nuit.',
    summaryAr:
      'وسائد فندقية وطبية تضمن استقامة فقرات الرقبة ونعومة تدوم طويلاً.',
    specs: [
      'Enveloppe coton percale respirante',
      'Garnissage hypoallergénique & anti-acariens',
      'Formats standards 50×70 cm et 60×60 cm',
      'Conçus pour particuliers et hôtels',
    ],
    specsAr: [
      'غلاف قطني مسامي ناعم',
      'حشوة مضادة للحساسية والعث',
      'مقاسات قياسية 50×70 سم و60×60 سم',
      'مناسبة للمنازل والفنادق',
    ],
    sizes: ['50×70 cm', '60×60 cm', '70×90 cm'],
  },
  {
    id: 'matelas-bebe',
    name: 'Gamme Matelas Bébé',
    nameAr: 'مراتب الأطفال والرضع',
    category: 'divers',
    categoryLabel: 'Divers',
    categoryLabelAr: 'عالم الرضع',
    technology: 'polyurethane',
    technologyLabel: 'Mousse respirante certifiée',
    technologyLabelAr: 'إسفنج مسامي معتمد',
    firmness: 'ferme',
    firmnessLabel: 'Soutien pédiatrique ferme',
    firmnessLabelAr: 'دعم صحي للرضيع',
    heightCm: 12,
    dualSeason: false,
    antiMite: true,
    image: SOLEMAR_MEDIA.miscCategory,
    summary:
      'Matelas spécialement étudiés pour les tout-petits : densité pédiatrique sécurisante, housse lavable et protection antibactérienne intégrale.',
    summaryAr:
      'مراتب مصممة خصيصاً للرضع بكثافة مدروسة صحياً وغطاء قابل للغسل وحماية شاملة ضد البكتيريا.',
    specs: [
      'Épaisseur adaptée : 10 à 12 cm',
      'Fermeté recommandée pour la croissance du nourrisson',
      'Traitement sans substances nocives, anti-acariens',
      'Dimensions berceau & lit bébé sur-mesure',
    ],
    specsAr: [
      'سمك مناسب: 10 إلى 12 سم',
      'صلابة موصى بها لنمو الرضيع',
      'معالجة صحية مضادة للعث والبكتيريا',
      'متوفرة لمقاسات أسرة الرضع وحسب الطلب',
    ],
    sizes: ['60×120 cm', '70×140 cm', 'Sur-mesure'],
  },
  {
    id: 'plaques-mousse',
    name: 'Plaques & Blocs de Mousse',
    nameAr: 'ألواح وكتل الإسفنج الخام',
    category: 'divers',
    categoryLabel: 'Divers',
    categoryLabelAr: 'حلول صناعية',
    technology: 'accessoire',
    technologyLabel: 'Mousse brute sur mesure',
    technologyLabelAr: 'إسفنج خام حسب المقاس',
    firmness: 'ferme',
    firmnessLabel: 'Densités variables',
    firmnessLabelAr: 'كثافات متعددة',
    dualSeason: false,
    antiMite: false,
    image: SOLEMAR_MEDIA.miscCategory,
    summary:
      'Plaques et blocs de mousse polyuréthane fabriqués en synergie avec Sud Inter Mousse pour tapisserie, ameublement et découpe industrielle.',
    summaryAr:
      'ألواح وكتل إسفنج بولي يوريثان بالتعاون مع سود إنتر موس للتنجيد والأثاث والاستخدام الصناعي.',
    specs: [
      'Toutes densités disponibles sur commande',
      'Découpe de précision aux dimensions souhaitées',
      'Qualité industrielle Groupe Ben Ayed',
      'Livraison B2B partout en Tunisie',
    ],
    specsAr: [
      'جميع الكثافات متوفرة عند الطلب',
      'قص دقيق حسب المقاسات المطلوبة',
      'جودة صناعية من مجموعة بن عياد',
      'توصيل للشركات في كامل تونس',
    ],
    sizes: ['Sur-mesure industriel', 'Plaques standard 200×100 cm'],
  },
];

export const FILIALES_DATA = [
  {
    id: 'sim',
    name: 'SIM — Société Sud Intermousse',
    nameAr: 'شركة سود إنتر موس (SIM)',
    role: 'Fabrication de mousse polyuréthane depuis 1990',
    roleAr: 'تصنيع إسفنج البولي يوريثان منذ 1990',
    url: 'https://sudintermousse.com.tn/',
  },
  {
    id: 'isd',
    name: 'ISD — Intermousse Solemar Distribution',
    nameAr: 'شركة التوزيع إنتر موس سوليمار (ISD)',
    role: 'Distribution nationale & ~20 points de vente depuis 1997',
    roleAr: 'التوزيع الوطني وأكثر من 20 نقطة بيع منذ 1997',
    url: 'https://sudintermousse.com.tn/',
  },
  {
    id: 'benayed',
    name: 'GROUPE BEN AYED',
    nameAr: 'مجموعة بن عياد',
    role: 'Conglomérat industriel tunisien — +200 professionnels',
    roleAr: 'مجموعة صناعية تونسية — أكثر من 200 مهني',
    url: 'https://groupebenayed.com.tn/',
  },
] as const;

export interface StoreLocation {
  id: string;
  name: string;
  nameAr: string;
  wilaya: string;
  wilayaAr: string;
  address: string;
  phones: string[];
  isHeadquarters?: boolean;
}

export const TUNISIA_WILAYAS: {
  id: string;
  label: string;
  labelAr: string;
  aliases: string[];
}[] = [
  { id: 'Tunis', label: 'Tunis', labelAr: 'تونس', aliases: ['tunis'] },
  { id: 'Ariana', label: 'Ariana', labelAr: 'أريانة', aliases: ['ariana', 'menihla', 'raoued', 'ennogra'] },
  { id: 'Ben Arous', label: 'Ben Arous', labelAr: 'بن عروس', aliases: ['ben arous', 'benarous'] },
  { id: 'Bizerte', label: 'Bizerte', labelAr: 'بنزرت', aliases: ['bizerte', 'zarzouna'] },
  { id: 'Le Kef', label: 'Le Kef', labelAr: 'الكاف', aliases: ['kef', 'le kef'] },
  { id: 'Jendouba', label: 'Jendouba', labelAr: 'جندوبة', aliases: ['jendouba'] },
  { id: 'Nabeul', label: 'Nabeul', labelAr: 'نابل', aliases: ['nabeul', 'hammamet', 'bareket sahel', 'dar chaabane'] },
  { id: 'Sousse', label: 'Sousse', labelAr: 'سوسة', aliases: ['sousse', 'msaken'] },
  { id: 'Kairouan', label: 'Kairouan', labelAr: 'القيروان', aliases: ['kairouan'] },
  { id: 'Sfax', label: 'Sfax', labelAr: 'صفاقس', aliases: ['sfax'] },
  { id: 'Gabès', label: 'Gabès', labelAr: 'قابس', aliases: ['gabes', 'gabès'] },
  { id: 'Médenine', label: 'Médenine', labelAr: 'مدنين', aliases: ['medenine', 'médenine'] },
];

export const SOLEMAR_STORES: StoreLocation[] = [
  {
    id: 'kef',
    name: 'KEF',
    nameAr: 'الكاف',
    wilaya: 'Le Kef',
    wilayaAr: 'الكاف',
    address: "Route harrouche devant l'agence contrôle technique 7100 KEF",
    phones: ['26 024 238', '26 028 953'],
  },
  {
    id: 'jendouba',
    name: 'Jendouba',
    nameAr: 'جندوبة',
    wilaya: 'Jendouba',
    wilayaAr: 'جندوبة',
    address: 'Av grand Maghreb jendouba',
    phones: ['26 603 326', '29 303 613'],
  },
  {
    id: 'borj-chakir',
    name: 'Borj Chakir',
    nameAr: 'برج شاكر',
    wilaya: 'Tunis',
    wilayaAr: 'تونس',
    address: 'Route de béjà Km 6 borj chakir TUNIS',
    phones: ['26 603 331'],
  },
  {
    id: 'sijoumi',
    name: 'Sijoumi',
    nameAr: 'السيجومي',
    wilaya: 'Tunis',
    wilayaAr: 'تونس',
    address: 'Route de béjà Km 6 borj chakir TUNIS',
    phones: ['26 603 334', '26 603 308'],
  },
  {
    id: 'menihla',
    name: 'Menihla',
    nameAr: 'المنيهلة',
    wilaya: 'Ariana',
    wilayaAr: 'أريانة',
    address: 'Route de Bizerte km 3 quartier Todamon (ENNOGRA)',
    phones: ['28 603 306', '26 603 350'],
  },
  {
    id: 'raoued',
    name: 'Raoued',
    nameAr: 'رواد',
    wilaya: 'Ariana',
    wilayaAr: 'أريانة',
    address: '82 Av fathi zouhir raoued tunis',
    phones: ['28 603 358', '28 603 359'],
  },
  {
    id: 'mongi-slim',
    name: 'Mongi Slim',
    nameAr: 'منجي سليم',
    wilaya: 'Tunis',
    wilayaAr: 'تونس',
    address: '55 Avenue Mongi Slim TUNIS',
    phones: ['26 603 335'],
  },
  {
    id: 'malta',
    name: 'Malta',
    nameAr: 'مالطا',
    wilaya: 'Tunis',
    wilayaAr: 'تونس',
    address: '38, 40 rue mongi slim TUNIS',
    phones: ['26 603 343'],
  },
  {
    id: 'aziz',
    name: 'Aziz',
    nameAr: 'عزيز',
    wilaya: 'Tunis',
    wilayaAr: 'تونس',
    address: '61 Avenue Mongi Slim TUNIS',
    phones: ['29 936 723', '29 936 704'],
  },
  {
    id: 'malta-sghira',
    name: 'Malta Sghira',
    nameAr: 'مالطا الصغيرة',
    wilaya: 'Tunis',
    wilayaAr: 'تونس',
    address: '4 Rue Malta Sghira, Tunis',
    phones: ['29 936 702'],
  },
  {
    id: 'ben-arous',
    name: 'Ben Arous',
    nameAr: 'بن عروس',
    wilaya: 'Ben Arous',
    wilayaAr: 'بن عروس',
    address: 'Av. France n°47 Ben Arous Tunisie',
    phones: ['26 230 023'],
  },
  {
    id: 'ouardia',
    name: 'Ouardia',
    nameAr: 'الوردية',
    wilaya: 'Tunis',
    wilayaAr: 'تونس',
    address: 'Avenue wardia 2 TUNIS',
    phones: ['26 603 324'],
  },
  {
    id: 'bizerte',
    name: 'Bizerte',
    nameAr: 'بنزرت',
    wilaya: 'Bizerte',
    wilayaAr: 'بنزرت',
    address: 'Rue de l’environnement zarzouna bizerte',
    phones: ['26 028 741'],
  },
  {
    id: 'bareket-sahel',
    name: 'Bareket Sahel',
    nameAr: 'براكة الساحل',
    wilaya: 'Nabeul',
    wilayaAr: 'نابل',
    address: 'Centre commercial "Essalema" rue du leader yaser ARAFET manaret hammamet 8056',
    phones: ['26 603 305'],
  },
  {
    id: 'nabeul',
    name: 'Nabeul',
    nameAr: 'نابل',
    wilaya: 'Nabeul',
    wilayaAr: 'نابل',
    address: 'Rue de la Paix, Dar Chaabane Al Fehri Nabeul.',
    phones: ['26 012 849', '26 013 698'],
  },
  {
    id: 'sousse',
    name: 'Sousse',
    nameAr: 'سوسة',
    wilaya: 'Sousse',
    wilayaAr: 'سوسة',
    address: 'Route Msaken à côté de l’usine l’EPI D’OR SOUSSE',
    phones: ['26 603 329', '26 603 330'],
  },
  {
    id: 'kairouan',
    name: 'Kairouan',
    nameAr: 'القيروان',
    wilaya: 'Kairouan',
    wilayaAr: 'القيروان',
    address: 'Rue al Moez Ibn Badis Kairouan',
    phones: ['26 603 351', '26 603 352'],
  },
  {
    id: 'gabes',
    name: 'Gabes',
    nameAr: 'قابس',
    wilaya: 'Gabès',
    wilayaAr: 'قابس',
    address: 'Rue jamel adbenaser GABES',
    phones: ['28 603 333', '26 603 325'],
  },
  {
    id: 'medenine',
    name: 'Medenine',
    nameAr: 'مدنين',
    wilaya: 'Médenine',
    wilayaAr: 'مدنين',
    address: 'Avenue nouvelle environnement Medenine',
    phones: ['26 603 328', '26 603 327'],
  },
  {
    id: 'sfax',
    name: 'Sfax',
    nameAr: 'صفاقس',
    wilaya: 'Sfax',
    wilayaAr: 'صفاقس',
    address: "km 4 Rte de l'aéroport, ZI 3071",
    phones: ['26 603 356', '26 603 357', '74 278 805'],
    isHeadquarters: true,
  },
];

export const UI_COPY = {
  fr: {
    nav: {
      accueil: 'Accueil',
      matelas: 'Matelas',
      aPropos: 'À Propos',
      hotellerie: 'Hôtellerie',
      pointsDeVente: 'Point de vente',
      contact: 'Contact',
      cta: 'Demander un devis',
    },
    hero: {
      kicker: 'Sfax, Tunisie · Depuis 1993 · Certifié ISO 9001:2015',
      title: 'L’art du sommeil tunisien, conçu pour durer.',
      subtitle:
        'Expert du matelas à ressorts et mousse haute résilience depuis plus de 30 ans. Fabrication sur mesure, confort double face été/hiver et livraison gratuite partout en Tunisie.',
      primaryCta: 'Explorer les collections',
      secondaryCta: 'Découvrir notre histoire',
      perks: [
        'Livraison gratuite en Tunisie',
        'Support client 7j/7',
        'Garantie jusqu’à 7 ans',
        'Dimensions standard & sur-mesure',
      ],
    },
    categoriesSection: {
      kicker: 'Collections SOLEMAR',
      title: 'Trois univers dédiés à votre repos',
      subtitle:
        'Chaque gamme répond à une exigence précise de soutien orthopédique, de régulation thermique et de durabilité.',
      discover: 'Découvrir',
    },
    aboutSection: {
      title: 'À PROPOS – SOLEMAR',
      paragraph:
        'Solemar a été créée en 1993 dans la région de Sfax. La société est spécialisée dans la fabrication de matelas à ressorts. Sa gamme de production s’étend sur plusieurs dimensions et choix : Chaâbia, Aroussa, Amira orthopédique, Eléphant, RoyalFoam et Plaisir, répondant ainsi à différentes catégories de clients.',
      experience: "+30 ans d'expérience",
      experienceSub: 'Fondée en 1993 par M. Mongi Ben Ayed · Membre du Groupe Ben Ayed',
      discoverBtn: 'Découvrir',
    },
    threeD: {
      kicker: 'Architecture interne du matelas',
      title: 'Ingénierie couche par couche au fil du défilement',
      subtitle:
        'Faites défiler pour explorer l’anatomie d’un matelas SOLEMAR : ressorts en acier trempé, double face climatique et traitement anti-acariens.',
      scrollHint: 'Défiler pour explorer les couches 3D',
    },
    lifestyle: {
      kicker: 'Bien-être & Sérénité',
      title: 'Des matins plus doux pour toute la famille',
      subtitle:
        'Quand la technologie orthopédique rencontre la chaleur d’un savoir-faire familial tunisien.',
      replay: 'Rejouer la séquence',
      pause: 'Pause',
      play: 'Lire',
    },
    filiales: {
      kicker: 'SOLEMAR',
      title: 'NOS FILIALES',
      visitSite: 'Visiter le site officiel',
    },
    contact: {
      title: 'SOLEMAR – Contact',
      subtitle:
        'Un projet de literie pour votre foyer, votre hôtel ou votre réseau de distribution ? Échangez directement avec nos équipes à Sfax et Tunis.',
      addressLabel: 'Siège & Usine (Sfax)',
      phoneLabel: 'Téléphone',
      faxLabel: 'Fax',
      emailLabel: 'Email',
      tunisLabel: 'Agence Tunis / Ariana',
      directions: 'Itinéraire Google Maps',
      formTitle: 'Demande de devis ou renseignement',
      namePlaceholder: 'Nom complet / Établissement',
      phonePlaceholder: 'Téléphone (+216 ...)',
      emailPlaceholder: 'Adresse email',
      typeLabel: 'Type de demande',
      typeHousehold: 'Particulier (Maison / Trousseau)',
      typeHotel: 'Hôtellerie & Collectivités (B2B)',
      typeRetail: 'Revendeur & Distribution',
      messagePlaceholder: 'Précisez le modèle (ex: Amira, Plaisir, RoyalFoam) et les dimensions souhaitées...',
      submitBtn: 'Envoyer la demande',
      successTitle: 'Demande enregistrée avec succès',
      successBody:
        'Merci de votre confiance. Notre service commercial SOLEMAR à Sfax vous recontactera sous 24h ouvrées.',
    },
    footer: {
      description:
        'Fabricant tunisien de matelas à ressorts, matelas mousse haute densité et literie de prestige depuis 1993 à Sfax. Certifié ISO 9001:2015, membre du Groupe Ben Ayed.',
      navTitle: 'Navigation',
      contactTitle: 'Coordonnées',
      socialTitle: 'Suivez-nous',
      rights: '© 2026 SOLEMAR Tunisie (SIM Solemar — Groupe Ben Ayed). Tous droits réservés.',
    },
  },
  ar: {
    nav: {
      accueil: 'الرئيسية',
      matelas: 'المراتب',
      aPropos: 'من نحن',
      hotellerie: 'الفنادق',
      pointsDeVente: 'نقاط البيع',
      contact: 'اتصل بنا',
      cta: 'طلب عرض سعر',
    },
    hero: {
      kicker: 'صفاقس، تونس · منذ 1993 · شهادة الجودة ISO 9001:2015',
      title: 'فن صناعة النوم التونسي، مصمم ليدوم طويلاً.',
      subtitle:
        'خبير المراتب ذات النوابض والإسفنج عالي المرونة منذ أكثر من 30 عاماً. تصنيع حسب المقاس، راحة مزدوجة الفصول وتوصيل مجاني في كامل تونس.',
      primaryCta: 'استكشف المجموعات',
      secondaryCta: 'اكتشف قصتنا',
      perks: [
        'توصيل مجاني في كامل تونس',
        'خدمة حرفاء 7/7',
        'ضمان يصل إلى 7 سنوات',
        'مقاسات قياسية وحسب الطلب',
      ],
    },
    categoriesSection: {
      kicker: 'مجموعات سوليمار',
      title: 'ثلاثة عوالم مخصصة لراحتكم',
      subtitle:
        'كل مجموعة تستجيب لمتطلبات دقيقة في دعم العمود الفقري وتنظيم الحرارة والمتانة.',
      discover: 'اكتشف',
    },
    aboutSection: {
      title: 'من نحن – SOLEMAR',
      paragraph:
        'تأسست سوليمار سنة 1993 بجهة صفاقس. تتخصص الشركة في صناعة المراتب ذات النوابض. تمتد مجموعة إنتاجها على عدة مقاسات وخيارات: شعبية، عروسة، أميرة أورتوبيديك، إيليفون، رويال فوم وبليزير، لتلبية حاجيات مختلف الحرفاء.',
      experience: '+30 سنة من الخبرة',
      experienceSub: 'أسسها السيد منجي بن عياد سنة 1993 · عضو مجموعة بن عياد',
      discoverBtn: 'اكتشف',
    },
    threeD: {
      kicker: 'الهندسة الداخلية للمرتبة',
      title: 'تصميم ثلاثي الأبعاد يتفاعل مع التمرير',
      subtitle:
        'قم بالتمرير لاستكشاف طبقات مرتبة سوليمار: نوابض فولاذية معالجة، وجهان صيفي وشتوي وحماية مضادة للعث.',
      scrollHint: 'مرر لاستكشاف الطبقات ثلاثية الأبعاد',
    },
    lifestyle: {
      kicker: 'راحة ورفاهية',
      title: 'صباحات أكثر إشراقاً لجميع أفراد العائلة',
      subtitle: 'عندما تلتقي التكنولوجيا الطبية مع دفء الخبرة العائلية التونسية.',
      replay: 'إعادة التشغيل',
      pause: 'إيقاف مؤقت',
      play: 'تشغيل',
    },
    filiales: {
      kicker: 'SOLEMAR',
      title: 'فروعنا وشركات المجموعة',
      visitSite: 'زيارة الموقع الرسمي',
    },
    contact: {
      title: 'SOLEMAR – اتصل بنا',
      subtitle:
        'هل لديكم مشروع تجهيز لمنزلكم، فندقكم أو شبكة التوزيع؟ تواصلوا مباشرة مع فرقنا في صفاقس وتونس.',
      addressLabel: 'المقر والمصنع (صفاقس)',
      phoneLabel: 'الهاتف',
      faxLabel: 'الفاكس',
      emailLabel: 'البريد الإلكتروني',
      tunisLabel: 'فرع تونس / سكرة',
      directions: 'الاتجاهات عبر خرائط جوجل',
      formTitle: 'طلب عرض سعر أو استفسار',
      namePlaceholder: 'الاسم الكامل / المؤسسة',
      phonePlaceholder: 'رقم الهاتف (+216 ...)',
      emailPlaceholder: 'البريد الإلكتروني',
      typeLabel: 'نوع الطلب',
      typeHousehold: 'حريف فردي (منزل / جهاز زواج)',
      typeHotel: 'فنادق ومؤسسات (B2B)',
      typeRetail: 'موزع ومبيعات بالجملة',
      messagePlaceholder: 'اذكر الموديل المطلوب (مثال: أميرة، بليزير، رويال فوم) والمقاسات...',
      submitBtn: 'إرسال الطلب',
      successTitle: 'تم تسجيل طلبكم بنجاح',
      successBody: 'شكراً لثقتكم. سيتواصل معكم الفريق التجاري لسوليمار في صفاقس خلال 24 ساعة عمل.',
    },
    footer: {
      description:
        'مصنع تونسي للمراتب ذات النوابض والإسفنج عالي الكثافة منذ 1993 بصفاقس. حاصل على شهادة ISO 9001:2015 وعضو مجموعة بن عياد.',
      navTitle: 'التنقل السريع',
      contactTitle: 'بيانات الاتصال',
      socialTitle: 'تابعونا',
      rights: '© 2026 سوليمار تونس (SIM Solemar — مجموعة بن عياد). جميع الحقوق محفوظة.',
    },
  },
};
