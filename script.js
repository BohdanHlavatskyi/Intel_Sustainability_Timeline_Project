const cards = document.querySelectorAll('.timeline-card');
const languageSelect = document.getElementById('language-select');
const subscribeForm = document.getElementById('subscribe-form');
const subscribeStatus = document.getElementById('subscribe-status');
const emailInput = document.getElementById('subscriber-email');

const translations = {
  en: {
    'meta.title': 'Intel Sustainability Timeline',
    'hero.eyebrow': 'Intel Sustainability Timeline',
    'hero.heading': 'Future-ready innovation for a greener planet',
    'hero.copy': "Explore Intel's sustainability milestones with a responsive timeline that adapts to every screen, smooth hover reveals, and polished Intel-inspired styling.",
    'hero.viewTimeline': 'View Timeline',
    'hero.moreInfo': 'More on Sustainability',
    'language.label': 'Language',
    'language.help': 'Auto-detects RTL and adjusts layout.',
    'language.selectAria': 'Select website language',
    'feature.heading': 'Key sustainability highlights',
    'feature.card1.title': 'Energy Efficiency',
    'feature.card1.copy': 'Intel lowers power consumption through smaller nodes, smarter processors, and energy-aware design across products.',
    'feature.card1.cta': 'Learn More',
    'feature.card2.title': 'Water Stewardship',
    'feature.card2.copy': 'Advanced water recycling, purification, and positivity programs help Intel conserve resources at every stage.',
    'feature.card2.cta': 'Learn More',
    'feature.card3.title': 'Circular Impact',
    'feature.card3.copy': 'Packaging innovation, take-back systems, and material reuse are part of Intel’s push for a more circular industry.',
    'feature.card3.cta': 'Learn More',
    'timeline.tag': '57 Years of Innovation',
    'timeline.heading': "Intel's Sustainability Evolution: From Founding to Future",
    'timeline.copy': "Trace Intel's journey from 1968 to today, highlighting technological breakthroughs in energy efficiency, manufacturing innovation, and environmental stewardship that drive a greener digital future.",
    'timeline.card1.title': 'Intel Founded',
    'timeline.card1.summary': 'Gordon Moore and Robert Noyce establish Intel Corporation, laying the foundation for sustainable semiconductor innovation.',
    'timeline.card1.details': "Intel's founding marked the beginning of Moore's Law era, where transistor density would double every two years. This miniaturization inherently improved power efficiency, setting the stage for decades of sustainable technological progress.",
    'timeline.card2.title': 'Environmental Compliance Era',
    'timeline.card2.summary': 'Intel pioneers early environmental management in semiconductor manufacturing, focusing on waste reduction and clean air initiatives.',
    'timeline.card2.details': 'As chip manufacturing scaled globally, Intel implemented advanced emission control systems, VOC (Volatile Organic Compounds) reduction technologies, and wastewater treatment systems. These early investments established sustainability as a core manufacturing principle.',
    'timeline.card3.title': 'Water Stewardship Begins',
    'timeline.card3.summary': 'Intel implements comprehensive water recycling and conservation programs across manufacturing facilities worldwide.',
    'timeline.card3.details': 'Semiconductor fabrication is water-intensive. Intel developed advanced recirculating water systems, ultrapure water treatment technologies, and closed-loop cooling systems that recycled millions of gallons annually. Water conservation became integral to fab operations.',
    'timeline.card4.title': 'Process Technology Efficiency',
    'timeline.card4.summary': 'Transition to smaller process nodes (22nm, 14nm) dramatically reduces power consumption per transistor and manufacturing energy intensity.',
    'timeline.card4.details': "Moving to advanced nodes like 22nm and 14nm reduced core voltage requirements and leakage currents. Each generation improvement decreased energy per computation by 40-50%. Intel's aggressive process roadmap became a primary driver of global computing efficiency gains.",
    'timeline.card5.title': 'Renewable Energy Transition',
    'timeline.card5.summary': 'Intel commits to renewable energy procurement, achieving 100% clean power at key manufacturing and office locations.',
    'timeline.card5.details': 'Intel signed long-term Power Purchase Agreements (PPAs) for wind and solar energy. The company invested in on-site renewable generation, grid-scale solar projects, and green energy certificates. Advanced power management systems optimized energy usage in fabs and data centers.',
    'timeline.card6.title': 'Carbon Neutral Operations & IDM 2.0',
    'timeline.card6.summary': 'Intel announces aggressive 2030 carbon neutrality goal and begins IDM 2.0 expansion with sustainability-first fab designs.',
    'timeline.card6.details': 'Intel committed to net-zero operational emissions by 2030 and established science-based reduction targets across Scope 1, 2, and 3 emissions. New fab designs incorporate advanced cooling systems, waste heat recovery, and energy-efficient precision manufacturing to reduce carbon per wafer.',
    'timeline.card7.title': 'Water Positivity & Nano-Innovation',
    'timeline.card7.summary': 'Intel targets net-positive water use by 2030 through advanced treatment and recycling technologies.',
    'timeline.card7.details': 'Intel deployed cutting-edge water purification systems using advanced oxidation processes, membrane technologies, and AI-driven optimization. Nanoscale manufacturing innovations reduced water consumption per wafer while transition to 7nm and smaller nodes improved overall process efficiency and yield rates.',
    'timeline.card8.title': 'Circular Economy & Sustainable Materials',
    'timeline.card8.summary': 'Intel expands circular material programs, reducing packaging waste and advancing product lifecycle innovation.',
    'timeline.card8.details': 'Intel redesigned product packaging with recyclable and compostable materials, established product take-back programs, and developed advanced recycling processes for e-waste. Supply chain transparency initiatives track material sourcing and environmental impact across semiconductor supply networks.',
    'timeline.card9.title': 'Advanced Thermal & Power Management',
    'timeline.card9.summary': "Intel's 5nm and 3nm processes integrate advanced thermal management and dynamic power scaling for maximum efficiency.",
    'timeline.card9.details': 'Innovations include 3D thermal interface materials, power gating techniques, and intelligent frequency scaling. These technologies reduce peak power consumption and thermal output, lowering cooling requirements in data centers and enabling sustainable high-performance computing at scale.',
    'timeline.card10.title': 'AI-Driven Manufacturing Optimization',
    'timeline.card10.summary': 'Intel deploys AI and machine learning across fabs to optimize energy, water, and chemical usage in real-time.',
    'timeline.card10.details': 'Advanced analytics predict equipment performance, optimize process parameters, and reduce defects. Predictive maintenance systems minimize downtime. ML models optimize fab operations for energy efficiency, reducing per-wafer energy consumption by 15-20% while improving yield and throughput.',
    'timeline.card11.title': 'Next-Gen Sustainable Computing',
    'timeline.card11.summary': 'Intel advances ultra-low-power architectures and carbon-negative manufacturing pathways for the next computing era.',
    'timeline.card11.details': "Research into photonic interconnects, silicon-on-insulator (SOI) technology, and quantum computing efficiency promises revolutionary energy savings. Carbon offset initiatives through reforestation and direct air capture aim for negative operational emissions. Supply chain decarbonization and renewable energy integration across all fabs accelerate Intel's path to environmental leadership.",
    'subscribe.tag': 'Stay Updated',
    'subscribe.heading': 'Subscribe for sustainability insights',
    'subscribe.copy': 'Get the latest Intel sustainability news, timeline updates, and innovation stories delivered to your inbox.',
    'subscribe.emailLabel': 'Email address',
    'subscribe.emailPlaceholder': 'you@example.com',
    'subscribe.emailHelp': 'We only use this email to send sustainability updates.',
    'subscribe.invalidFeedback': 'Please enter a valid email address.',
    'subscribe.button': 'Subscribe',
    'footer.copy': '© 2025 Intel Sustainability Timeline · Built for accessible learning.',
    'footer.timeline': 'Timeline',
    'footer.subscribe': 'Subscribe',
    'footer.about': 'About',
    'modal.title': 'Intel Sustainability Innovation',
    'modal.body': 'Intel’s sustainability journey is built on measurable targets, circular design, renewable energy, and technologies that reduce emissions across the global semiconductor value chain.',
    'modal.item1': 'Net-zero operational emissions by 2030.',
    'modal.item2': 'Water positivity and circular material use.',
    'modal.item3': 'AI optimization to lower energy and water usage in manufacturing.',
    'modal.close': 'Close',
    'modal.cta': 'Browse the Timeline',
    'subscribe.invalidStatus': 'Please enter a valid email address.',
    'subscribe.successStatus': 'Thanks for subscribing! We will send updates soon.'
  },
  ar: {
    'meta.title': 'تسلسل استدامة إنتل',
    'hero.eyebrow': 'تسلسل استدامة إنتل',
    'hero.heading': 'ابتكار مستقبلي لكوكب أكثر خضرة',
    'hero.copy': 'استكشف إنجازات إنتل في الاستدامة مع تسلسل زمني متجاوب يتكيف مع كل شاشات، وعروض تمرير سلسة، وتصميم مستوحى من إنتل.',
    'hero.viewTimeline': 'عرض التسلسل الزمني',
    'hero.moreInfo': 'المزيد عن الاستدامة',
    'language.label': 'اللغة',
    'language.help': 'يتعرف تلقائيًا على الاتجاه من اليمين إلى اليسار ويضبط التخطيط.',
    'language.selectAria': 'اختر لغة الموقع',
    'feature.heading': 'أهم ميزات الاستدامة',
    'feature.card1.title': 'كفاءة الطاقة',
    'feature.card1.copy': 'تخفض إنتل استهلاك الطاقة من خلال العقد الأصغر والمعالجات الأذكى والتصميم الواعي بالطاقة عبر المنتجات.',
    'feature.card1.cta': 'المزيد',
    'feature.card2.title': 'إدارة المياه',
    'feature.card2.copy': 'تساعد برامج إعادة تدوير المياه والتحلية والإيجابية إنتل على حفظ الموارد في كل مرحلة.',
    'feature.card2.cta': 'المزيد',
    'feature.card3.title': 'التأثير الدائري',
    'feature.card3.copy': 'الابتكار في التعبئة وأنظمة الاسترجاع وإعادة استخدام المواد جزء من دفع إنتل نحو صناعة أكثر دائرية.',
    'feature.card3.cta': 'المزيد',
    'timeline.tag': '57 عامًا من الابتكار',
    'timeline.heading': 'تطور استدامة إنتل: من التأسيس إلى المستقبل',
    'timeline.copy': 'تابع رحلة إنتل من 1968 إلى اليوم، مع إبراز الإنجازات التكنولوجية في كفاءة الطاقة وابتكار التصنيع والحفاظ على البيئة التي تقود مستقبلًا رقميًا أكثر خضرة.',
    'timeline.card1.title': 'تأسيس إنتل',
    'timeline.card1.summary': 'يؤسس جوردون مور وروبرت نويس شركة إنتل، مما يضع الأساس للابتكار المستدام في أشباه الموصلات.',
    'timeline.card1.details': 'مثل تأسيس إنتل بداية عصر قانون مور، حيث كان كثافة الترانزستورات تتضاعف كل عامين. حسنت هذه التصغيرات كفاءة الطاقة بشكل جوهري، مما مهد الطريق لعقود من التقدم التكنولوجي المستدام.',
    'timeline.card2.title': 'عصر الامتثال البيئي',
    'timeline.card2.summary': 'تقود إنتل إدارة البيئة المبكرة في تصنيع أشباه الموصلات، مع التركيز على تقليل النفايات ومبادرات الهواء النظيف.',
    'timeline.card2.details': 'مع توسع تصنيع الرقاقات على مستوى العالم، طبقت إنتل أنظمة متقدمة للتحكم في الانبعاثات، وتقنيات لتقليل المركبات العضوية المتطايرة، وأنظمة معالجة مياه الصرف. عززت هذه الاستثمارات المبكرة الاستدامة كمبدأ أساسي للتصنيع.',
    'timeline.card3.title': 'بداية إدارة المياه',
    'timeline.card3.summary': 'تطبق إنتل برامج شاملة لإعادة تدوير المياه والحفاظ عليها عبر مرافق التصنيع في جميع أنحاء العالم.',
    'timeline.card3.details': 'يستهلك تصنيع أشباه الموصلات الكثير من المياه. طورت إنتل أنظمة تدوير المياه المتقدمة وتقنيات معالجة المياه فائقة النقاء وأنظمة التبريد الدائرية التي أعادت تدوير ملايين اللترات سنويًا. أصبحت المحافظة على المياه جزءًا لا يتجزأ من عمليات المصانع.',
    'timeline.card4.title': 'كفاءة تقنية العمليات',
    'timeline.card4.summary': 'يؤدي الانتقال إلى عقد أصغر (22 نانومتر، 14 نانومتر) إلى خفض كبير في استهلاك الطاقة لكل ترانزستور وشدة الطاقة في التصنيع.',
    'timeline.card4.details': 'خفض الانتقال إلى العقد المتقدمة مثل 22 نانومتر و14 نانومتر متطلبات الجهد الأساسي وتيارات التسرب. قللت كل تحسن من الطاقة لكل عملية حسابية بنسبة 40-50%. أصبح خارطة طريق إنتل العدوانية للتقنية محركًا أساسيًا لكفاءة الحوسبة العالمية.',
    'timeline.card5.title': 'التحول إلى الطاقة المتجددة',
    'timeline.card5.summary': 'تلتزم إنتل بشراء الطاقة المتجددة، محققة 100% طاقة نظيفة في مواقع التصنيع والمكاتب الرئيسية.',
    'timeline.card5.details': 'وقعت إنتل اتفاقيات شراء طاقة طويلة الأجل لطاقة الرياح والطاقة الشمسية. استثمرت الشركة في توليد الطاقة المتجددة في الموقع ومشاريع الطاقة الشمسية على نطاق الشبكة وشهادات الطاقة الخضراء. عملت أنظمة إدارة الطاقة المتقدمة على تحسين استخدام الطاقة في المصانع ومراكز البيانات.',
    'timeline.card6.title': 'الحياد الكربوني وIDM 2.0',
    'timeline.card6.summary': 'تعلن إنتل هدفًا طموحًا للوصول إلى حياد الكربون في العمليات بحلول 2030 وتبدأ توسع IDM 2.0 بتصاميم مصانع مستدامة.',
    'timeline.card6.details': 'تعهدت إنتل بتحقيق صافي انبعاثات صفرية في العمليات بحلول 2030 وحددت أهداف خفض مستندة إلى العلم عبر النطاق 1 و2 و3. تشتمل تصاميم المصانع الجديدة على أنظمة تبريد متقدمة واستعادة حرارة النفايات وتصنيع دقيق موفر للطاقة لتقليل الكربون لكل رقاقة.',
    'timeline.card7.title': 'إيجابية المياه والابتكار النانوي',
    'timeline.card7.summary': 'تستهدف إنتل استخدامًا إيجابيًا للمياه بحلول 2030 من خلال تقنيات المعالجة وإعادة التدوير المتقدمة.',
    'timeline.card7.details': 'نشرت إنتل أنظمة تنقية مياه متقدمة باستخدام عمليات الأكسدة المتقدمة وتقنيات الأغشية والتحسين المدعوم بالذكاء الاصطناعي. خفضت الابتكارات في التصنيع النانوي استهلاك المياه لكل رقاقة بينما حسّن الانتقال إلى 7 نانومتر والعقد الأصغر الكفاءة والربحية.',
    'timeline.card8.title': 'الاقتصاد الدائري والمواد المستدامة',
    'timeline.card8.summary': 'توسع إنتل برامج المواد الدائرية، وتقلل من نفايات التعبئة، وتطور ابتكار دورة حياة المنتج.',
    'timeline.card8.details': 'أعادت إنتل تصميم تعبئة المنتجات بمواد قابلة لإعادة التدوير والتحلل، وأنشأت برامج استرجاع المنتجات، وطورت عمليات إعادة تدوير متقدمة للنفايات الإلكترونية. تتبع مبادرات شفافية سلسلة التوريد مصادر المواد والأثر البيئي عبر شبكات توريد أشباه الموصلات.',
    'timeline.card9.title': 'إدارة حرارية وطاقة متقدمة',
    'timeline.card9.summary': 'تدمج عمليات 5 نانومتر و3 نانومتر لإنتل إدارة حرارية متقدمة وتدرج طاقة ديناميكية لتحقيق أقصى كفاءة.',
    'timeline.card9.details': 'تشمل الابتكارات مواد واجهة حرارية ثلاثية الأبعاد وتقنيات قطع الطاقة ومقاييس التردد الذكية. تقلل هذه التقنيات من استهلاك الطاقة الذروية والإخراج الحراري، مما يخفض متطلبات التبريد في مراكز البيانات ويمكن الحوسبة عالية الأداء المستدامة على نطاق واسع.',
    'timeline.card10.title': 'التحسين التصنيعي المدعوم بالذكاء الاصطناعي',
    'timeline.card10.summary': 'تنشر إنتل الذكاء الاصطناعي وتعلم الآلة عبر المصانع لتحسين الطاقة والمياه والاستخدام الكيميائي في الوقت الحقيقي.',
    'timeline.card10.details': 'تتنبأ التحليلات المتقدمة بأداء المعدات، وتحسن معلمات العملية، وتقلل العيوب. تقلل أنظمة الصيانة التنبؤية من التوقف. تحسن نماذج ML عمليات المصانع لكفاءة الطاقة، مما يقلل استهلاك الطاقة لكل رقاقة بنسبة 15-20% مع تحسين العائد والإنتاجية.',
    'timeline.card11.title': 'الحوسبة المستدامة للجيل القادم',
    'timeline.card11.summary': 'تطور إنتل بنى منخفضة الطاقة للغاية ومسارات تصنيع سلبية الكربون لعصر الحوسبة القادم.',
    'timeline.card11.details': 'يعد البحث في التوصيلات الضوئية، وتقنية السيليكون على العازل، وكفاءة الحوسبة الكمومية بتوفير طاقة ثوري. تهدف مبادرات تعويض الكربون من خلال إعادة التشجير والامتصاص المباشر للهواء إلى انبعاثات تشغيل سلبية. تسرع إزالة الكربون من سلسلة التوريد ودمج الطاقة المتجددة عبر جميع المصانع مسار إنتل نحو القيادة البيئية.',
    'subscribe.tag': 'ابق على اطلاع',
    'subscribe.heading': 'اشترك لتلقي رؤى الاستدامة',
    'subscribe.copy': 'احصل على أحدث أخبار استدامة إنتل وتحديثات التسلسل الزمني وقصص الابتكار مباشرة إلى بريدك.',
    'subscribe.emailLabel': 'عنوان البريد الإلكتروني',
    'subscribe.emailPlaceholder': 'you@example.com',
    'subscribe.emailHelp': 'نستخدم هذا البريد فقط لإرسال تحديثات الاستدامة.',
    'subscribe.invalidFeedback': 'يرجى إدخال عنوان بريد إلكتروني صالح.',
    'subscribe.button': 'اشتراك',
    'footer.copy': '© 2025 تسلسل استدامة إنتل · صُنع للتعلم الميسّر.',
    'footer.timeline': 'التسلسل الزمني',
    'footer.subscribe': 'اشترك',
    'footer.about': 'حول',
    'modal.title': 'ابتكار استدامة إنتل',
    'modal.body': 'تقوم رحلة استدامة إنتل على أهداف قابلة للقياس، وتصميم دائري، وطاقة متجددة، وتقنيات تقلل الانبعاثات عبر سلسلة قيمة أشباه الموصلات العالمية.',
    'modal.item1': 'صافي انبعاثات تشغيل صفرية بحلول 2030.',
    'modal.item2': 'إيجابية المياه واستخدام المواد الدائرية.',
    'modal.item3': 'تحسين الذكاء الاصطناعي لخفض الطاقة والمياه في التصنيع.',
    'modal.close': 'إغلاق',
    'modal.cta': 'تصفح التسلسل الزمني',
    'subscribe.invalidStatus': 'يرجى إدخال عنوان بريد إلكتروني صالح.',
    'subscribe.successStatus': 'شكرًا لاشتراكك! سنرسل التحديثات قريبًا.'
  }
};

function setLanguageDirection(language) {
  const html = document.documentElement;
  if (language === 'ar') {
    html.setAttribute('lang', 'ar');
    html.setAttribute('dir', 'rtl');
  } else {
    html.setAttribute('lang', 'en');
    html.setAttribute('dir', 'ltr');
  }
}

function translatePage(language) {
  const strings = translations[language] || translations.en;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    const translatedText = strings[key];

    if (!translatedText) return;

    if (element.tagName === 'INPUT' && element.hasAttribute('placeholder')) {
      element.placeholder = translatedText;
      return;
    }

    element.textContent = translatedText;
  });

  document.querySelectorAll('[data-i18n-label]').forEach((element) => {
    const key = element.dataset.i18nLabel;
    const translatedLabel = strings[key];
    if (translatedLabel) {
      element.setAttribute('aria-label', translatedLabel);
    }
  });

  const ariaLabel = strings['language.selectAria'];
  if (ariaLabel) {
    languageSelect.setAttribute('aria-label', ariaLabel);
  }

  document.title = strings['meta.title'] || document.title;
}

function detectSystemLanguage() {
  const language = navigator.language || navigator.userLanguage || 'en';
  return language.startsWith('ar') ? 'ar' : 'en';
}

function updateLanguage() {
  const selected = languageSelect.value;
  setLanguageDirection(selected);
  translatePage(selected);
}

cards.forEach((card) => {
  card.addEventListener('click', () => {
    const isExpanded = card.classList.toggle('expanded');
    card.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
  });

  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      card.click();
    }
  });
});

languageSelect.addEventListener('change', updateLanguage);
window.addEventListener('load', () => {
  const defaultLanguage = detectSystemLanguage();
  languageSelect.value = defaultLanguage;
  setLanguageDirection(defaultLanguage);
  translatePage(defaultLanguage);
});

subscribeForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const email = emailInput.value.trim();
  const selectedLanguage = languageSelect.value;
  const strings = translations[selectedLanguage] || translations.en;

  if (!email || !emailInput.checkValidity()) {
    emailInput.classList.add('is-invalid');
    subscribeStatus.textContent = strings['subscribe.invalidStatus'];
    return;
  }

  emailInput.classList.remove('is-invalid');
  subscribeStatus.textContent = strings['subscribe.successStatus'];
  subscribeForm.reset();
});
