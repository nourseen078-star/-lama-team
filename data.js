
const categories = [
  {
    id: 'mountains',
    title: '🏔 طبيعة وجبال',
    desc: 'أبها، النماص، تنومة، والسودة ضمن المشاهد الجبلية والضبابية والإطلالات.',
    image: 'assets/photos/asir-nature.jpeg',
    filter: 'طبيعة وجبال'
  },
  {
    id: 'culture',
    title: '🏛 تراث وثقافة',
    desc: 'رجال ألمع بطابع معماري وتراثي مميز وتجربة ثقافية كاملة.',
    image: 'assets/photos/asir-heritage.jpeg',
    filter: 'تراث وثقافة'
  },
  {
    id: 'city',
    title: '🌆 مدن وحياة',
    desc: 'خميس مشيط وأبها بخيارات المطاعم والكافيهات والتمشية والحياة المدنية.',
    image: 'assets/photos/asir-city-lights.jpeg',
    filter: 'مدن وحياة'
  },
  {
    id: 'sea',
    title: '🌅 بحار',
    desc: 'البرك والحريضة لرحلات الواجهة البحرية والكورنيش والتمشية.',
    image: 'assets/photos/asir-sea-promenade.jpeg',
    filter: 'بحار'
  },
  {
    id: 'ready',
    title: '⭐ رحلات جاهزة',
    desc: 'مسارات جاهزة ليوم كامل مع Google Maps وخطوات مرتبة من الصباح حتى الختام.',
    image: 'assets/photos/asir-hero-2.png',
    filter: 'ready'
  }
];

const areas = [
  {
    id: 'abha',
    name: 'أبها',
    category: 'طبيعة وجبال',
    secondaryCategory: 'مدن وحياة',
    emoji: '🌤️',
    image: 'assets/photos/abha-1.jpeg',
    cover: 'assets/photos/abha-2.png',
    short: 'أبها تجمع الإطلالات الجميلة مع أجواء المدينة والمطاعم والمتاحف.',
    description: 'أبها من أهم وجهات عسير، وفيها مشاهد جبلية، جلسات خارجية، مطاعم متنوعة، ومتاحف مناسبة للجولات القصيرة. هذه الصفحة تجمع الصور والوصف وروابط الأماكن مباشرة.',
    introFacts: ['إطلالات جميلة', 'مطاعم متنوعة', 'متاحف مميزة'],
    mainMap: 'https://maps.app.goo.gl/r1e93xT5Zb5ZUHbJ9?g_st=ic',
    gallery: [
      'assets/photos/abha-1.jpeg',
      'assets/photos/abha-2.png',
      'assets/photos/asir-city-lights.jpeg'
    ],
    venues: {
      restaurants: [
        {name:'تونير', rating:'—', map:'https://maps.app.goo.gl/s9Kr92qbcKGAfmoA6?g_st=iw'},
        {name:'لا سين', rating:'—', map:'https://maps.app.goo.gl/rFDUSpW89EL3FbXWA?g_st=iw'},
        {name:'فارفيلي الإيطالي', rating:'—', map:'https://maps.app.goo.gl/HrBQvoTyN1qjUB3P6?g_st=iw'},
        {name:'سفن ريبس', rating:'—', map:'https://maps.app.goo.gl/s9ssjhMpLCUEjFEH9?g_st=iw'}
      ],
      cafes: [],
      museums: [
        {name:'متحف الشايب التعليمي', rating:'4.0', map:'https://maps.app.goo.gl/JwKhu5RtWUs1qUK29?g_st=ic'},
        {name:'متحف قصر مالك التاريخي', rating:'4.2', map:'https://maps.app.goo.gl/5LVMDTS9ty5L8xkZ6?g_st=ic'},
        {name:'متحف قلعة شمسان التاريخية', rating:'4.2', map:'https://maps.app.goo.gl/CtXT4ru27Ap2jmsV6?g_st=ic'}
      ]
    }
  },
  {
    id: 'namas',
    name: 'النماص',
    category: 'طبيعة وجبال',
    emoji: '🌲',
    image: 'assets/photos/namas-1.jpeg',
    cover: 'assets/photos/namas-2.jpeg',
    short: 'أجواء جبلية هادئة وطبيعة مناسبة لمحبي الاسترخاء والضباب.',
    description: 'النماص وجهة مناسبة للهدوء والمشاهد الطبيعية الواسعة. أضفنا لها معرض صور واضح داخل الصفحة لتكون جاهزة للعرض والتنقل.',
    introFacts: ['أجواء هادئة', 'مساحات خضراء', 'مناظر مرتفعة'],
    gallery: ['assets/photos/namas-1.jpeg','assets/photos/namas-2.jpeg','assets/photos/asir-nature.jpeg'],
    venues: {restaurants: [], cafes: [], museums: []}
  },
  {
    id: 'tanomah',
    name: 'تنومة',
    category: 'طبيعة وجبال',
    emoji: '🍃',
    image: 'assets/photos/tanomah-1.jpeg',
    cover: 'assets/photos/tanomah-2.jpeg',
    short: 'منطقة خضراء مناسبة للرحلات القصيرة والتمشية بين الطبيعة.',
    description: 'تنومة مناسبة للرحلات الهادئة والنظرات المفتوحة على الجبال والقرى. فيها صور واضحة داخل الموقع لتظهر بشكل فعلي بدل الصور التجريبية.',
    introFacts: ['منطقة خضراء', 'رحلات قصيرة', 'إطلالات مفتوحة'],
    gallery: ['assets/photos/tanomah-1.jpeg','assets/photos/tanomah-2.jpeg','assets/photos/asir-nature.jpeg'],
    venues: {restaurants: [], cafes: [], museums: []}
  },
  {
    id: 'rijal-almaa',
    name: 'رجال ألمع',
    category: 'تراث وثقافة',
    emoji: '🏛',
    image: 'assets/photos/rijal-1.jpeg',
    cover: 'assets/photos/rijal-2.jpeg',
    short: 'قرية تراثية فريدة وتجربة ثقافية من أجمل ما يكون في عسير.',
    description: 'رجال ألمع مخصصة هنا كوجهة تراثية واضحة المعالم، مع قرية تراثية ومتحف وكافيه ومطعم ضمن رحلة يوم واحد متكاملة.',
    introFacts: ['تراث عسيري', 'عمارة مميزة', 'جلسات تقليدية'],
    gallery: ['assets/photos/rijal-1.jpeg','assets/photos/rijal-2.jpeg','assets/photos/asir-heritage.jpeg'],
    venues: {
      restaurants: [
        {name:'مطعم رجال ألمع', rating:'—', map:'https://maps.app.goo.gl/LPDL5yjxjmpvAXHQA?g_st=ipc'}
      ],
      cafes: [
        {name:'كافيه رجال ألمع', rating:'—', map:'https://maps.app.goo.gl/RxEHKUkVpDmY95D97?g_st=ipc'}
      ],
      museums: [
        {name:'متحف قرية رجال ألمع', rating:'—', map:'https://maps.app.goo.gl/oHN73sGcggsckCQ59?g_st=ipc'}
      ]
    }
  },
  {
    id: 'khamis-mushait',
    name: 'خميس مشيط',
    category: 'مدن وحياة',
    emoji: '🌆',
    image: 'assets/photos/khamis-1.png',
    cover: 'assets/photos/khamis-2.jpeg',
    short: 'مدينة نابضة بالمطاعم والكافيهات والتمشية والخدمات.',
    description: 'خميس مشيط مناسبة جدًا لفئة مدن وحياة، وبداخلها أماكن الطعام والقهوة والتنقل السريع. أدرجنا المطاعم والكافيهات التي أرسلتها مع الروابط مباشرة.',
    introFacts: ['مطاعم كثيرة', 'كافيهات متنوعة', 'تمشية وحياة مدينة'],
    gallery: ['assets/photos/khamis-1.png','assets/photos/khamis-2.jpeg','assets/photos/asir-city-lights.jpeg'],
    venues: {
      restaurants: [
        {name:'مطعم إيسل', rating:'4.5', map:'https://maps.app.goo.gl/QJtCPD7344Mke8Mj8?g_st=iw'},
        {name:'مطعم المستقف', rating:'4.0', map:'https://maps.app.goo.gl/ZmcsGxL3kVs3AT478?g_st=iw'},
        {name:'مطعم برجر أوكال', rating:'4.8', map:'https://maps.app.goo.gl/EVdctvhSWWceiBSe6?g_st=ic'},
        {name:'مطعم الجمار', rating:'4.0', map:'https://maps.app.goo.gl/2dTmmCRvz2VEeRaq6?g_st=ic'}
      ],
      cafes: [
        {name:'نمق', rating:'—', map:'https://maps.app.goo.gl/rSY1RMyJxssgjbj37?g_st=ic'},
        {name:'كوف', rating:'—', map:'https://maps.app.goo.gl/4GN6beyK8Unvn1HXA?g_st=ic'},
        {name:'لوكيشن', rating:'—', map:'https://maps.app.goo.gl/dHxzxQCNLUfaTFzs8?g_st=ic'},
        {name:'تربل سفن كافيه', rating:'—', map:'https://maps.app.goo.gl/vLn2AjHgBHEGQUg18?g_st=ic'}
      ],
      museums: []
    }
  },
  {
    id: 'soudah',
    name: 'السودة',
    category: 'طبيعة وجبال',
    emoji: '⛰️',
    image: 'assets/photos/soudah-1.png',
    cover: 'assets/photos/soudah-2.jpeg',
    short: 'أشهر قمم عسير وإطلالات مرتفعة وكافيهات مميزة.',
    description: 'السودة تظهر ضمن الطبيعة كوجهة قوية جدًا، ومعها روابط المنتزه والمطاعم والكافيهات التي أرسلتها، مع صور حقيقية داخل الصفحة.',
    introFacts: ['قمم مرتفعة', 'إطلالات واسعة', 'رحلات يومية'],
    mainMap: 'https://maps.app.goo.gl/LWXaFdPzRvKwiDJA9?g_st=ic',
    gallery: ['assets/photos/soudah-1.png','assets/photos/soudah-2.jpeg','assets/photos/asir-hero-2.png'],
    venues: {
      restaurants: [
        {name:'مطاعم قمم السودة', rating:'—', map:'https://maps.google.com?q=%D9%85%D8%B7%D8%A7%D8%B9%D9%85%20%D9%82%D9%85%D9%85%20%D8%A7%D9%84%D8%B3%D9%88%D8%AF%D8%A9%D8%8C%20%D8%B7%D8%B1%D9%8A%D9%82%20%D8%A7%D9%84%D8%B9%D8%B1%D9%88%D8%A8%D8%A9%D8%8C%20%D8%A7%D9%84%D8%B1%D8%A7%D8%A6%D8%AF%D8%8C%20%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6%2012352&ftid=0x3e2f1d1be3724ac1:0x9931e53fd392bde4&entry=gps'}
      ],
      cafes: [
        {name:'كوفي رِهاء', rating:'—', map:'https://maps.app.goo.gl/eW6G94jZvUF87g3Y8?g_st=ic'},
        {name:'أبها قالا', rating:'—', map:'https://maps.app.goo.gl/Wx1YVkc7f4AQdcSr6?g_st=ic'},
        {name:'ردهـه', rating:'—', map:'https://maps.app.goo.gl/74PFzLse2xrNbUmQA?g_st=ic'},
        {name:'هوالد كافيه', rating:'—', map:'https://maps.app.goo.gl/GSfPG6ebT3WAFiSk7?g_st=ic'},
        {name:'كافيه السودة', rating:'—', map:'https://maps.app.goo.gl/WkP9LQ5G13KV9DfR7?g_st=ic'}
      ],
      museums: []
    }
  },
  {
    id: 'al-birk',
    name: 'البرك',
    category: 'بحار',
    emoji: '🌅',
    image: 'assets/photos/birk-1.jpeg',
    cover: 'assets/photos/birk-2.jpeg',
    short: 'وجهة بحرية جميلة تناسب رحلة استرخاء وتمشية وكورنيش.',
    description: 'البرك تظهر هنا ضمن قسم البحار، مع صور الواجهة البحرية والقوارب، وروابط الكورنيش والمقهى والمطعم لرحلة جاهزة واضحة.',
    introFacts: ['واجهة بحرية', 'كورنيش', 'رحلة يوم واحد'],
    mainMap: 'https://maps.app.goo.gl/XDERy1s4xmumJiR3A?g_st=iw',
    gallery: ['assets/photos/birk-1.jpeg','assets/photos/birk-2.jpeg','assets/photos/asir-sea-promenade.jpeg'],
    venues: {
      restaurants: [
        {name:'مطعم البرك', rating:'—', map:'https://maps.app.goo.gl/JFbcgfKqzdKSY6iF7?g_st=iw'}
      ],
      cafes: [
        {name:'كوفي البرك', rating:'—', map:'https://maps.app.goo.gl/8ozQ8fEs1pzkzz2D9?g_st=iw'}
      ],
      museums: [
        {name:'كورنيش البرك', rating:'—', map:'https://maps.app.goo.gl/ha9MCkXgrovXtfFK9?g_st=ic'}
      ]
    }
  },
  {
    id: 'al-haridah',
    name: 'الحريضة',
    category: 'بحار',
    emoji: '🐳',
    image: 'assets/photos/haridah-2.jpeg',
    cover: 'assets/photos/haridah-1.jpeg',
    short: 'كورنيش ومشهد بحري لطيف لرحلة يوم واحد.',
    description: 'الحريضة مناسبة للرحلات الخفيفة على البحر، ومعها خيارات كافيه ومطعم وموقع الكورنيش كما أرسلتها.',
    introFacts: ['كورنيش جميل', 'جلسات بحرية', 'خيار سريع'],
    mainMap: 'https://maps.app.goo.gl/gmkq4rpVkJnrDgTV8?g_st=iw',
    gallery: ['assets/photos/haridah-2.jpeg','assets/photos/haridah-1.jpeg','assets/photos/asir-sea-promenade.jpeg'],
    venues: {
      restaurants: [
        {name:'مطعم الحريضة', rating:'—', map:'https://maps.app.goo.gl/JpBy73v96G6Ji2ov5?g_st=ic'}
      ],
      cafes: [
        {name:'كافيه الحريضة', rating:'—', map:'https://maps.app.goo.gl/PniY6pxkKpkLXeYH7?g_st=ic'},
        {name:'خيار آخر للكافي', rating:'—', map:'https://maps.app.goo.gl/A4XckgSSMgxDvG7C9?g_st=ic'}
      ],
      museums: []
    }
  }
];

const trips = [
  {
    id:'abha-soudah-day',
    title:'يوم في أبها والسودة',
    subtitle:'السودة → كافيه → مطعم → متحف',
    image:'assets/photos/soudah-1.png',
    description:'رحلة جبلية جميلة تبدأ من القمم والمناظر وتكمل إلى القهوة والطعام ثم لمسة ثقافية في أبها.',
    areas:['السودة','أبها'],
    steps:[
      {icon:'🏔', title:'بداية اليوم', text:'زيارة منتزه السودة والاستمتاع بالإطلالات والطقس.', map:'https://maps.google.com?ftid=0x15e351bbf2200579:0xc82857f4c989a3cb&entry=gps&shh=CAE&lucs=,94297699,94284484,94231188,94280568,47071704,94218641,94282134,100799877,94286869&g_st=ic'},
      {icon:'☕', title:'استراحة القهوة', text:'التوقف في كافيه السودة أو أحد خيارات السودة المميزة.', map:'https://maps.app.goo.gl/WkP9LQ5G13KV9DfR7?g_st=ic'},
      {icon:'🍽', title:'الغداء', text:'الانتقال إلى مطاعم قمم السودة أو أحد مطاعم أبها.', map:'https://maps.google.com?q=%D9%85%D8%B7%D8%A7%D8%B9%D9%85%20%D9%82%D9%85%D9%85%20%D8%A7%D9%84%D8%B3%D9%88%D8%AF%D8%A9%D8%8C%20%D8%B7%D8%B1%D9%8A%D9%82%20%D8%A7%D9%84%D8%B9%D8%B1%D9%88%D8%A8%D8%A9%D8%8C%20%D8%A7%D9%84%D8%B1%D8%A7%D8%A6%D8%AF%D8%8C%20%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6%2012352&ftid=0x3e2f1d1be3724ac1:0x9931e53fd392bde4&entry=gps'},
      {icon:'🏛', title:'ختام اليوم', text:'اختيار أحد متاحف أبها مثل متحف الشايب أو قلعة شمسان.', map:'https://maps.app.goo.gl/JwKhu5RtWUs1qUK29?g_st=ic'}
    ]
  },
  {
    id:'rijal-cultural-day',
    title:'رحلة تراث في رجال ألمع',
    subtitle:'قرية → متحف → جلسة تقليدية',
    image:'assets/photos/rijal-1.jpeg',
    description:'مسار ثقافي متكامل لعشاق التاريخ والعمارة والتراث العسيري الأصيل.',
    areas:['رجال ألمع'],
    steps:[
      {icon:'☀️', title:'الصباح', text:'زيارة قرية رجال ألمع التراثية واستكشاف المكان.', map:'https://maps.app.goo.gl/oHN73sGcggsckCQ59?g_st=ipc'},
      {icon:'☕', title:'وقت القهوة', text:'الجلوس في كافيه رجال ألمع وسط الجو التراثي.', map:'https://maps.app.goo.gl/RxEHKUkVpDmY95D97?g_st=ipc'},
      {icon:'🍽', title:'الغداء', text:'تناول الغداء في مطعم رجال ألمع.', map:'https://maps.app.goo.gl/LPDL5yjxjmpvAXHQA?g_st=ipc'},
      {icon:'🏛', title:'العصر', text:'العودة للمتحف والتصوير واستكمال الجولة.', map:'https://maps.app.goo.gl/oHN73sGcggsckCQ59?g_st=ipc'}
    ]
  },
  {
    id:'khamis-city-tour',
    title:'جولة في خميس مشيط',
    subtitle:'كافيهات → مطاعم → تمشية',
    image:'assets/photos/khamis-1.png',
    description:'جولة خفيفة داخل المدينة تناسب العائلة أو الأصدقاء مع قهوة وغداء وتمشية ممتعة.',
    areas:['خميس مشيط'],
    steps:[
      {icon:'☕', title:'بداية اليوم', text:'اختر أحد كافيهات خميس مثل نمق أو لوكيشن.', map:'https://maps.app.goo.gl/rSY1RMyJxssgjbj37?g_st=ic'},
      {icon:'🍔', title:'الغداء', text:'برجر أوكال أو إيسل أو المستقف حسب الرغبة.', map:'https://maps.app.goo.gl/EVdctvhSWWceiBSe6?g_st=ic'},
      {icon:'🌆', title:'التمشية', text:'التحرك داخل المدينة وزيارة نقاط قريبة للخروج الليلي.', map:'https://maps.app.goo.gl/vLn2AjHgBHEGQUg18?g_st=ic'}
    ]
  },
  {
    id:'birk-sea-day',
    title:'رحلة بحرية في البرك',
    subtitle:'موقع → كافيه → مطعم → كورنيش',
    image:'assets/photos/birk-1.jpeg',
    description:'رحلة يوم واحد بلمسة بحرية مريحة بين الجلسات الخارجية والواجهة البحرية.',
    areas:['البرك'],
    steps:[
      {icon:'🌊', title:'البداية', text:'زيارة موقع البرك والاستمتاع بالمشهد البحري.', map:'https://maps.app.goo.gl/XDERy1s4xmumJiR3A?g_st=iw'},
      {icon:'☕', title:'القهوة', text:'التوقف في كوفي البرك.', map:'https://maps.app.goo.gl/8ozQ8fEs1pzkzz2D9?g_st=iw'},
      {icon:'🍽', title:'الغداء', text:'زيارة مطعم البرك.', map:'https://maps.app.goo.gl/JFbcgfKqzdKSY6iF7?g_st=iw'},
      {icon:'🚶', title:'الختام', text:'تمشية في كورنيش البرك.', map:'https://maps.app.goo.gl/ha9MCkXgrovXtfFK9?g_st=ic'}
    ]
  },
  {
    id:'haridah-sea-day',
    title:'رحلة بحرية في الحريضة',
    subtitle:'كورنيش → كافيه → مطعم',
    image:'assets/photos/haridah-2.jpeg',
    description:'خيار سريع وجميل لرحلة على البحر مع كورنيش وكافيه ومطعم.',
    areas:['الحريضة'],
    steps:[
      {icon:'🌊', title:'كورنيش الحريضة', text:'ابدأ اليوم من الكورنيش والممشى البحري.', map:'https://maps.app.goo.gl/gmkq4rpVkJnrDgTV8?g_st=iw'},
      {icon:'☕', title:'استراحة', text:'الكافيه الأساسي أو الخيار البديل القريب.', map:'https://maps.app.goo.gl/PniY6pxkKpkLXeYH7?g_st=ic'},
      {icon:'🍽', title:'الغداء', text:'الانتقال إلى مطعم الحريضة.', map:'https://maps.app.goo.gl/JpBy73v96G6Ji2ov5?g_st=ic'}
    ]
  }
];

areas.forEach(area=>{
  const photos = area.gallery || [area.image, area.cover].filter(Boolean);
  const types = [
    ['restaurants','مطعم'],
    ['cafes','كافيه'],
    ['museums','متحف / معلم']
  ];
  types.forEach(([type])=>{
    (area.venues[type] || []).forEach((item,index)=>{
      item.image = photos[index % photos.length];
      item.areaId = area.id;
      item.areaName = area.name;
      item.areaCategory = area.category;
      item.type = type;
    });
  });
  area.venuesCount = ['restaurants','cafes','museums'].reduce((sum,key)=>sum + (area.venues[key]?.length || 0),0);
});

const heroSlides = [
  {image:'assets/photos/asir-hero-1.png', title:'صور منطقة عسير', text:'عسير هي مزيج ساحر بين هيبة الجبال، ورقة الضباب، وعمق التراث الإنساني.'},
  {image:'assets/photos/asir-hero-2.png', title:'طبيعة عسير', text:'مشاهد الضباب والمرتفعات تعطي الرحلة هوية بصرية قوية من أول الصفحة.'},
  {image:'assets/photos/asir-heritage.jpeg', title:'تراث وثقافة', text:'التراث العسيري حاضر بصور فعلية داخل الموقع بدل الرسومات التجريبية.'}
];

const homeHighlights = [
  {icon:'🏔', title:'الطبيعة والجبال', text:'أبها، النماص، تنومة، والسودة ضمن الصفحات الأساسية.'},
  {icon:'🏛', title:'التراث والثقافة', text:'رجال ألمع تظهر كرحلة مستقلة وصفحة منطقة مفصلة.'},
  {icon:'🌊', title:'الرحلات البحرية', text:'البرك والحريضة ضمن البحار ورحلات اليوم الواحد.'}
];

function getAreaById(id){return areas.find(a=>a.id===id);}
function getTripById(id){return trips.find(t=>t.id===id);}
function totalVenues(){return areas.reduce((n,a)=>n+a.venuesCount,0);}
function flattenVenues(){return areas.flatMap(area=>['restaurants','cafes','museums'].flatMap(type=>(area.venues[type]||[])));}
function escapeHtml(s){return String(s ?? '').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));}
function createMenu(){
  const toggle=document.getElementById('menuToggle'); const nav=document.getElementById('mainNav');
  if(toggle && nav){toggle.addEventListener('click',()=>nav.classList.toggle('open'));}
}
function bindModal(){
  const modal=document.getElementById('imageModal'); if(!modal) return;
  const img=document.getElementById('modalImage'); const title=document.getElementById('modalTitle'); const close=document.getElementById('closeModal');
  window.openImageModal=(src,label='معاينة الصورة')=>{img.src=src; title.textContent=label; modal.classList.add('open');};
  close.onclick=()=>modal.classList.remove('open');
  modal.addEventListener('click',e=>{if(e.target===modal) modal.classList.remove('open');});
}
