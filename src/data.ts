import { Property, ContractRequest, Inquiry } from './types';

export const INITIAL_PROPERTIES: Property[] = [
  {
    id: 'prop-1',
    title: 'فيلا مودرن فاخرة مع مسبح وملحق خارجي',
    description: 'فيلا بتصميم عصري راقٍ في أرقى أحياء شمال الرياض. تتميز بمسطحات خضراء، مسبح خاص، تكييف مركزي بالكامل، ومجلس خارجي واسع مع دورة مياه مستقلة. البناء تحت إشراف هندسي متكامل ومطابق للكود السعودي ومع ضمانات تصل لـ 25 سنة.',
    type: 'sale',
    category: 'villa',
    price: 4800000,
    location: 'حي الملقا - الرياض',
    city: 'الرياض',
    area: 450,
    rooms: 6,
    bathrooms: 7,
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['مسبح خاص', 'مجلس خارجي', 'تكييف مركزي', 'مصعد راكب', 'غرفة خادمة وسائق', 'ضمانات شاملة'],
    isApproved: true,
    createdAt: '2026-06-15T10:00:00Z',
    ownerName: 'عبدالعزيز السبيعي',
    ownerPhone: '0501122334'
  },
  {
    id: 'prop-2',
    title: 'شقة سكنية فاخرة بتصميم سمارت ودخول ذكي',
    description: 'شقة فاخرة للإيجار السنوي في مشروع سكني متكامل حي الحمراء. مجهزة بأنظمة دخول ذكي وتحكم كامل بالإضاءة والتكييف عن بعد. قريبة من البحر وجميع الخدمات والمجمعات التجارية الفاخرة.',
    type: 'rent',
    category: 'apartment',
    price: 75000,
    pricePeriod: 'سنوياً',
    location: 'حي الحمراء - جدة',
    city: 'جدة',
    area: 165,
    rooms: 4,
    bathrooms: 3,
    images: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['دخول ذكي (Smart)', 'مطبخ راكب بأجهزة إيطالية', 'موقف سيارة خاص', 'حارس خاص للمبنى', 'كاميرات مراقبة'],
    isApproved: true,
    createdAt: '2026-07-01T12:30:00Z',
    ownerName: 'فيصل الحربي',
    ownerPhone: '0554433221'
  },
  {
    id: 'prop-3',
    title: 'معرض تجاري بموقع إستراتيجي على طريق الملك فهد',
    description: 'معرض تجاري ممتاز للإيجار بمساحة واسعة وواجهة زجاجية كاملة ممتدة على طريق الملك فهد مباشرة. يناسب معارض السيارات، التجزئة الفاخرة، أو مقرات الشركات الكبرى والعيادات الطبية. تتوفر مواقف أمامية وخلفية كافية.',
    type: 'rent',
    category: 'commercial',
    price: 280000,
    pricePeriod: 'سنوياً',
    location: 'حي السليمانية - الرياض',
    city: 'الرياض',
    area: 320,
    images: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['واجهة زجاجية', 'مواقف خاصة للعملاء', 'نظام إطفاء حريق معتمد', 'تكييف دكت جاهز', 'موقع زاوية'],
    isApproved: true,
    createdAt: '2026-07-05T08:15:00Z',
    ownerName: 'مجموعة المانع للاستثمار',
    ownerPhone: '0112345678'
  },
  {
    id: 'prop-4',
    title: 'عمارة سكنية استثمارية ممتازة بدخل سنوي ممتاز',
    description: 'عمارة استثمارية حديثة للبيع في حي الياسمين تتكون من 12 شقة فاخرة (غرفتين وصالة و3 غرف وصالة) مجهزة ومؤجرة بالكامل بعقود موحدة طويلة الأجل. الدخل الحالي يتجاوز 7.5% من قيمة العقار. فرصة استثمارية مضمونة.',
    type: 'sale',
    category: 'building',
    price: 11500000,
    location: 'حي الياسمين - الرياض',
    city: 'الرياض',
    area: 850,
    rooms: 36,
    bathrooms: 28,
    images: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['مؤجرة بالكامل', 'عقود موحدة', 'قربها من المترو والمطار', 'مواقف تحت الأرض', 'عدادات كهرباء منفصلة'],
    isApproved: true,
    createdAt: '2026-06-20T09:00:00Z',
    ownerName: 'خالد بن محمد',
    ownerPhone: '0567788990'
  },
  {
    id: 'prop-5',
    title: 'أرض سكنية زاوية بموقع مرتفع ومستوٍ',
    description: 'أرض سكنية زاوية للبيع على شارعين (20م شرقي، 15م شمالي) في مخطط الفرسان الراقي بالدمام. الأرض مستوية وجاهزة للبناء الفوري، تتوفر كامل الخدمات بالمنطقة (ماء، كهرباء، فايبر نت، تصريف سيول ومجاري). مناسبة جداً لبناء قصر أو فلتين متجاورتين.',
    type: 'sale',
    category: 'land',
    price: 1650000,
    location: 'مخطط الفرسان - الدمام',
    city: 'الدمام',
    area: 600,
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['موقع زاوية', 'شوارع واسعة', 'كامل الخدمات متوفرة', 'طبيعة الأرض ممتازة', 'صك إلكتروني مستقل'],
    isApproved: true,
    createdAt: '2026-07-08T11:00:00Z',
    ownerName: 'سعود الشهري',
    ownerPhone: '0543210987'
  },
  {
    id: 'prop-6',
    title: 'شقة فاخرة مؤثثة بالكامل إيجار شهري/سنوي',
    description: 'شقة أنيقة مفروشة بأثاث إيطالي فاخر، مكونة من غرفتين نوم رئيسية، صالة جلوس واسعة، مطبخ بتصميم مفتوح متكامل بكافة الأجهزة الكهربائية وتكييف اسبليت راكب بالكامل. جاهزة للسكن الفوري لمحبّي الفخامة والراحة.',
    type: 'rent',
    category: 'apartment',
    price: 9000,
    pricePeriod: 'شهرياً',
    location: 'حي العقيق - الرياض',
    city: 'الرياض',
    area: 120,
    rooms: 3,
    bathrooms: 2,
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    ],
    features: ['مؤثثة بالكامل', 'أثاث فاخر', 'مطبخ متكامل بالأجهزة', 'تكييف راكب', 'قريب من مركز الملك عبدالله المالي'],
    isApproved: true,
    createdAt: '2026-07-09T14:00:00Z',
    ownerName: 'محمد الدوسري',
    ownerPhone: '0533332221'
  }
];

export const INITIAL_CONTRACTS: ContractRequest[] = [
  {
    id: 'cnt-1',
    contractType: 'ejar',
    status: 'pending',
    firstPartyName: 'عبدالرحمن محمد العتيبي',
    firstPartyId: '1029384756',
    firstPartyPhone: '0501112223',
    secondPartyName: 'بندر خالد السديري',
    secondPartyId: '1098765432',
    secondPartyPhone: '0552223334',
    propertyDetails: 'شقة رقم 4، الدور الأول، عمارة حي الصحافة، الرياض',
    price: 48000,
    startDate: '2026-08-01',
    durationMonths: 12,
    notes: 'الإيجار يدفع على دفعتين متساويتين كل 6 أشهر بقيمة 24,000 ريال لكل دفعة.',
    createdAt: '2026-07-09T15:30:00Z'
  },
  {
    id: 'cnt-2',
    contractType: 'sale_doc',
    status: 'verified',
    firstPartyName: 'سليمان فهد القحطاني',
    firstPartyId: '1034567890',
    firstPartyPhone: '0569998887',
    secondPartyName: 'مازن يوسف البراهيم',
    secondPartyId: '1043210987',
    secondPartyPhone: '0547776665',
    propertyDetails: 'أرض سكنية رقم 144 بمخطط الياسمين بجدة، مساحتها 400 متر مربع',
    price: 1250000,
    notes: 'تم استلام عربون بقيمة 50,000 ريال وباقي المبلغ يدفع عند الإفراغ لدى كتابة العدل.',
    createdAt: '2026-07-08T09:15:00Z'
  },
  {
    id: 'cnt-3',
    contractType: 'ejar',
    status: 'completed',
    firstPartyName: 'صالح عبدالعزيز الراجحي',
    firstPartyId: '1001122334',
    firstPartyPhone: '0503334445',
    secondPartyName: 'شركة النجم الساطع التجارية',
    secondPartyId: '7011223344', // Commercial Reg
    secondPartyPhone: '0119998887',
    propertyDetails: 'محل تجاري رقم 2 ميزانين، حي المروج، الرياض',
    price: 150000,
    startDate: '2026-07-01',
    durationMonths: 36,
    notes: 'عقد إيجار تجاري موحد تم اعتماده وإرساله لشبكة إيجار بنجاح.',
    createdAt: '2026-06-28T11:45:00Z'
  }
];

export const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: 'inq-1',
    propertyId: 'prop-1',
    propertyName: 'فيلا مودرن فاخرة مع مسبح وملحق خارجي',
    name: 'سلطان المطيري',
    phone: '0598887776',
    message: 'السلام عليكم، أرغب بزيارة الفيلا ومعاينتها على الطبيعة غداً بعد صلاة العصر إذا كان ذلك ممكناً. أرجو التواصل معي لتنسيق الموعد وشكراً لكم.',
    createdAt: '2026-07-10T08:00:00Z',
    status: 'unread'
  },
  {
    id: 'inq-2',
    name: 'سارة العبدالله',
    phone: '0533344556',
    message: 'مرحباً، أبحث عن شقة للايجار في شمال الرياض بحدود ميزانية 60 ألف ريال سنوياً، يفضل أن تحتوي على 3 غرف وموقف سيارة خاص. هل يتوفر لديكم خيارات مناسبة؟',
    createdAt: '2026-07-09T19:30:00Z',
    status: 'contacted'
  }
];
