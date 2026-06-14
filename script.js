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
  },
  es: {
    'meta.title': 'Cronología de sostenibilidad de Intel',
    'hero.eyebrow': 'Cronología de sostenibilidad de Intel',
    'hero.heading': 'Innovación preparada para el futuro para un planeta más verde',
    'hero.copy': 'Explora los hitos de sostenibilidad de Intel con una línea de tiempo adaptable a todas las pantallas, revelaciones suaves al pasar el ratón y un estilo refinado inspirado en Intel.',
    'hero.viewTimeline': 'Ver cronología',
    'hero.moreInfo': 'Más sobre sostenibilidad',
    'language.label': 'Idioma',
    'language.help': 'Detecta automáticamente RTL y ajusta el diseño.',
    'language.selectAria': 'Selecciona el idioma del sitio web',
    'feature.heading': 'Aspectos destacados clave de sostenibilidad',
    'feature.card1.title': 'Eficiencia energética',
    'feature.card1.copy': 'Intel reduce el consumo de energía mediante nodos más pequeños, procesadores más inteligentes y un diseño orientado al ahorro de energía en todos sus productos.',
    'feature.card1.cta': 'Aprende más',
    'feature.card2.title': 'Gestión del agua',
    'feature.card2.copy': 'La avanzada reciclaje de agua, purificación y programas de positividad ayudan a Intel a conservar recursos en cada etapa.',
    'feature.card2.cta': 'Aprende más',
    'feature.card3.title': 'Impacto circular',
    'feature.card3.copy': 'La innovación en empaques, los sistemas de devolución y la reutilización de materiales forman parte del impulso de Intel hacia una industria más circular.',
    'feature.card3.cta': 'Aprende más',
    'timeline.tag': '57 años de innovación',
    'timeline.heading': 'Evolución de la sostenibilidad de Intel: del inicio al futuro',
    'timeline.copy': 'Traza el viaje de Intel desde 1968 hasta hoy, destacando avances tecnológicos en eficiencia energética, innovación en fabricación y gestión ambiental que impulsan un futuro digital más verde.',
    'timeline.card1.title': 'Fundación de Intel',
    'timeline.card1.summary': 'Gordon Moore y Robert Noyce fundan Intel Corporation, sentando las bases para la innovación sostenible en semiconductores.',
    'timeline.card1.details': 'La fundación de Intel marcó el inicio de la era de la Ley de Moore, donde la densidad de transistores se duplicaría cada dos años. Esta miniaturización mejoró la eficiencia energética de forma inherente, preparando el camino para décadas de progreso tecnológico sostenible.',
    'timeline.card2.title': 'Era de cumplimiento ambiental',
    'timeline.card2.summary': 'Intel lidera la gestión ambiental temprana en la fabricación de semiconductores, con un enfoque en la reducción de residuos y las iniciativas de aire limpio.',
    'timeline.card2.details': 'A medida que la fabricación de chips se expandió globalmente, Intel implementó sistemas avanzados de control de emisiones, tecnologías de reducción de compuestos orgánicos volátiles y sistemas de tratamiento de aguas residuales. Estas inversiones tempranas establecieron la sostenibilidad como un principio central de fabricación.',
    'timeline.card3.title': 'Comienza la gestión del agua',
    'timeline.card3.summary': 'Intel implementa programas completos de reciclaje y conservación de agua en instalaciones de fabricación de todo el mundo.',
    'timeline.card3.details': 'La fabricación de semiconductores consume mucha agua. Intel desarrolló sistemas avanzados de recirculación de agua, tecnologías de tratamiento de agua ultrapura y sistemas de refrigeración de circuito cerrado que reciclaron millones de galones al año. La conservación del agua se convirtió en parte integral de las operaciones de las fábricas.',
    'timeline.card4.title': 'Eficiencia de tecnología de proceso',
    'timeline.card4.summary': 'La transición a nodos más pequeños (22 nm, 14 nm) reduce drásticamente el consumo de energía por transistor y la intensidad energética de la fabricación.',
    'timeline.card4.details': 'El paso a nodos avanzados como 22 nm y 14 nm redujo los requisitos de voltaje de núcleo y las corrientes de fuga. Cada mejora generacional disminuyó la energía por cálculo en un 40-50%. La agresiva hoja de ruta tecnológica de Intel se convirtió en un impulsor clave de las ganancias de eficiencia informática global.',
    'timeline.card5.title': 'Transición a energía renovable',
    'timeline.card5.summary': 'Intel se compromete con la compra de energía renovable, logrando 100% de energía limpia en ubicaciones clave de fabricación y oficinas.',
    'timeline.card5.details': 'Intel firmó acuerdos de compra de energía a largo plazo (PPA) para energía eólica y solar. La empresa invirtió en generación renovable in situ, proyectos solares a escala de red y certificados de energía verde. Los sistemas avanzados de gestión de energía optimizaron el uso de energía en fábricas y centros de datos.',
    'timeline.card6.title': 'Operaciones carbono neutral e IDM 2.0',
    'timeline.card6.summary': 'Intel anuncia un objetivo agresivo de neutralidad de carbono para 2030 y comienza la expansión de IDM 2.0 con diseños de fábricas sostenibles.',
    'timeline.card6.details': 'Intel se comprometió con emisiones operativas netas cero para 2030 y estableció objetivos de reducción basados en la ciencia en Alcance 1, 2 y 3. Los nuevos diseños de fábricas incorporan sistemas avanzados de enfriamiento, recuperación de calor residual y fabricación de precisión energéticamente eficiente para reducir el carbono por oblea.',
    'timeline.card7.title': 'Positividad hídrica e innovación nanométrica',
    'timeline.card7.summary': 'Intel apunta a un uso de agua neto positivo para 2030 mediante avanzadas tecnologías de tratamiento y reciclaje.',
    'timeline.card7.details': 'Intel desplegó sistemas avanzados de purificación de agua usando procesos de oxidación avanzada, tecnologías de membranas y optimización impulsada por IA. Las innovaciones de fabricación a escala nanométrica redujeron el consumo de agua por oblea mientras la transición a 7 nm y nodos más pequeños mejoró la eficiencia general del proceso y las tasas de rendimiento.',
    'timeline.card8.title': 'Economía circular y materiales sostenibles',
    'timeline.card8.summary': 'Intel amplía los programas de materiales circulares, reduce los desechos de embalaje y avanza en la innovación del ciclo de vida del producto.',
    'timeline.card8.details': 'Intel rediseñó el embalaje de productos con materiales reciclables y compostables, estableció programas de retorno de productos y desarrolló procesos avanzados de reciclaje de residuos electrónicos. Iniciativas de transparencia de la cadena de suministro rastrean la procedencia de los materiales y el impacto ambiental en redes de suministro de semiconductores.',
    'timeline.card9.title': 'Gestión térmica y energética avanzada',
    'timeline.card9.summary': 'Los procesos de 5 nm y 3 nm de Intel integran gestión térmica avanzada y escalado dinámico de energía para máxima eficiencia.',
    'timeline.card9.details': 'Las innovaciones incluyen materiales de interfaz térmica 3D, técnicas de apagado de energía y escalado inteligente de frecuencia. Estas tecnologías reducen el consumo de energía pico y la salida térmica, disminuyendo los requisitos de enfriamiento en centros de datos y permitiendo cómputo sostenible de alto rendimiento a escala.',
    'timeline.card10.title': 'Optimización de fabricación impulsada por IA',
    'timeline.card10.summary': 'Intel despliega IA y aprendizaje automático en fábricas para optimizar energía, agua y uso químico en tiempo real.',
    'timeline.card10.details': 'El análisis avanzado predice el rendimiento del equipo, optimiza los parámetros del proceso y reduce los defectos. Los sistemas de mantenimiento predictivo minimizan el tiempo de inactividad. Los modelos de ML optimizan las operaciones de la fábrica para la eficiencia energética, reduciendo el consumo de energía por oblea en un 15-20% mientras mejoran el rendimiento y el rendimiento.',
    'timeline.card11.title': 'Computación sostenible de próxima generación',
    'timeline.card11.summary': 'Intel avanza arquitecturas ultrabajas en energía y rutas de fabricación con carbono negativo para la próxima era de la computación.',
    'timeline.card11.details': 'La investigación en interconexiones fotónicas, tecnología de silicio sobre aislante (SOI) y eficiencia de la computación cuántica promete ahorros de energía revolucionarios. Las iniciativas de compensación de carbono a través de reforestación y captura directa de aire apuntan a emisiones operativas negativas. La descarbonización de la cadena de suministro y la integración de energía renovable en todas las fábricas aceleran el camino de Intel hacia el liderazgo ambiental.',
    'subscribe.tag': 'Mantente informado',
    'subscribe.heading': 'Suscríbete para obtener información sobre sostenibilidad',
    'subscribe.copy': 'Recibe las últimas noticias de sostenibilidad de Intel, actualizaciones de la línea de tiempo e historias de innovación en tu bandeja de entrada.',
    'subscribe.emailLabel': 'Dirección de correo electrónico',
    'subscribe.emailPlaceholder': 'you@example.com',
    'subscribe.emailHelp': 'Usamos este correo solo para enviar actualizaciones de sostenibilidad.',
    'subscribe.invalidFeedback': 'Por favor ingresa una dirección de correo electrónico válida.',
    'subscribe.button': 'Suscribirse',
    'footer.copy': '© 2025 Cronología de sostenibilidad de Intel · Diseñado para un aprendizaje accesible.',
    'footer.timeline': 'Cronología',
    'footer.subscribe': 'Suscríbete',
    'footer.about': 'Acerca de',
    'modal.title': 'Innovación de sostenibilidad de Intel',
    'modal.body': 'El viaje de sostenibilidad de Intel se basa en objetivos medibles, diseño circular, energía renovable y tecnologías que reducen las emisiones en toda la cadena de valor global de semiconductores.',
    'modal.item1': 'Emisiones operativas netas cero para 2030.',
    'modal.item2': 'Positividad hídrica y uso de materiales circulares.',
    'modal.item3': 'Optimización con IA para reducir el consumo de energía y agua en la fabricación.',
    'modal.close': 'Cerrar',
    'modal.cta': 'Explora la cronología',
    'subscribe.invalidStatus': 'Por favor ingresa una dirección de correo electrónico válida.',
    'subscribe.successStatus': '¡Gracias por suscribirte! Enviaremos actualizaciones pronto.'
  },
  fr: {
    'meta.title': 'Chronologie de durabilité d’Intel',
    'hero.eyebrow': 'Chronologie de durabilité d’Intel',
    'hero.heading': 'Innovation prête pour l’avenir pour une planète plus verte',
    'hero.copy': 'Découvrez les jalons de durabilité d’Intel avec une chronologie réactive qui s’adapte à tous les écrans, des apparitions au survol fluides et un style raffiné inspiré d’Intel.',
    'hero.viewTimeline': 'Voir la chronologie',
    'hero.moreInfo': 'Plus sur la durabilité',
    'language.label': 'Langue',
    'language.help': 'Détecte automatiquement RTL et ajuste la mise en page.',
    'language.selectAria': 'Sélectionnez la langue du site',
    'feature.heading': 'Points forts clés de durabilité',
    'feature.card1.title': 'Efficacité énergétique',
    'feature.card1.copy': 'Intel réduit la consommation d’énergie grâce à des nœuds plus petits, des processeurs plus intelligents et une conception économe en énergie sur l’ensemble des produits.',
    'feature.card1.cta': 'En savoir plus',
    'feature.card2.title': 'Gestion de l’eau',
    'feature.card2.copy': 'La recyclage avancé de l’eau, la purification et les programmes de positivité aident Intel à conserver les ressources à chaque étape.',
    'feature.card2.cta': 'En savoir plus',
    'feature.card3.title': 'Impact circulaire',
    'feature.card3.copy': 'L’innovation des emballages, les systèmes de reprise et la réutilisation des matériaux font partie de la poussée d’Intel vers une industrie plus circulaire.',
    'feature.card3.cta': 'En savoir plus',
    'timeline.tag': '57 ans d’innovation',
    'timeline.heading': 'L’évolution de la durabilité d’Intel : de la fondation au futur',
    'timeline.copy': 'Suivez le parcours d’Intel de 1968 à aujourd’hui, en mettant en avant les percées technologiques en efficacité énergétique, innovation manufacturière et gestion environnementale qui conduisent un avenir numérique plus vert.',
    'timeline.card1.title': 'Fondation d’Intel',
    'timeline.card1.summary': 'Gordon Moore et Robert Noyce fondent Intel Corporation, posant les bases de l’innovation durable en semi-conducteurs.',
    'timeline.card1.details': 'La fondation d’Intel a marqué le début de l’ère de la loi de Moore, où la densité des transistors doublait tous les deux ans. Cette miniaturisation a amélioré l’efficacité énergétique de manière inhérente, ouvrant la voie à des décennies de progrès technologique durable.',
    'timeline.card2.title': 'Ère de conformité environnementale',
    'timeline.card2.summary': 'Intel est pionnière de la gestion environnementale précoce dans la fabrication de semi-conducteurs, en mettant l’accent sur la réduction des déchets et les initiatives pour un air pur.',
    'timeline.card2.details': 'Alors que la fabrication de puces s’étendait à l’échelle mondiale, Intel a mis en place des systèmes avancés de contrôle des émissions, des technologies de réduction des COV et des systèmes de traitement des eaux usées. Ces investissements précoces ont établi la durabilité comme principe central de fabrication.',
    'timeline.card3.title': 'Début de la gestion de l’eau',
    'timeline.card3.summary': 'Intel met en œuvre des programmes complets de recyclage et de conservation de l’eau dans ses installations de fabrication dans le monde.',
    'timeline.card3.details': 'La fabrication de semi-conducteurs est gourmande en eau. Intel a développé des systèmes de recirculation d’eau avancés, des technologies de traitement d’eau ultrapures et des systèmes de refroidissement en circuit fermé qui ont recyclé des millions de gallons par an. La conservation de l’eau est devenue une partie intégrante des opérations des usines.',
    'timeline.card4.title': 'Efficacité de la technologie de procédé',
    'timeline.card4.summary': 'La transition vers des nœuds plus petits (22 nm, 14 nm) réduit considérablement la consommation d’énergie par transistor et l’intensité énergétique de la fabrication.',
    'timeline.card4.details': 'Le passage à des nœuds avancés comme 22 nm et 14 nm a réduit les exigences de tension du cœur et les courants de fuite. Chaque amélioration générationnelle a diminué l’énergie par calcul de 40 à 50 %. La feuille de route technologique agressive d’Intel est devenue un moteur clé des gains d’efficacité informatique mondiaux.',
    'timeline.card5.title': 'Transition vers les énergies renouvelables',
    'timeline.card5.summary': 'Intel s’engage à acquérir de l’énergie renouvelable, atteignant 100 % d’énergie propre sur des sites clés de fabrication et de bureaux.',
    'timeline.card5.details': 'Intel a signé des accords d’achat d’énergie à long terme (PPA) pour l’éolien et le solaire. La société a investi dans la production renouvelable sur site, des projets solaires à l’échelle du réseau et des certificats d’énergie verte. Les systèmes de gestion de l’énergie avancés ont optimisé l’utilisation d’énergie dans les usines et les centres de données.',
    'timeline.card6.title': 'Opérations neutres en carbone et IDM 2.0',
    'timeline.card6.summary': 'Intel annonce un objectif ambitieux de neutralité carbone pour 2030 et commence l’expansion d’IDM 2.0 avec des conceptions d’usines durables.',
    'timeline.card6.details': 'Intel s’est engagé à des émissions opérationnelles nettes nulles d’ici 2030 et a fixé des objectifs de réduction basés sur la science pour les scopes 1, 2 et 3. Les nouvelles conceptions d’usines incorporent des systèmes de refroidissement avancés, la récupération de chaleur résiduelle et une fabrication de précision économe en énergie pour réduire le carbone par wafer.',
    'timeline.card7.title': 'Positivité de l’eau et innovation nano',
    'timeline.card7.summary': 'Intel vise un usage net positif de l’eau d’ici 2030 grâce à des technologies avancées de traitement et de recyclage.',
    'timeline.card7.details': 'Intel a déployé des systèmes avancés de purification de l’eau utilisant des procédés d’oxydation avancée, des technologies de membranes et une optimisation pilotée par l’IA. Les innovations en fabrication nanométrique ont réduit la consommation d’eau par wafer tandis que la transition vers 7 nm et des nœuds plus petits a amélioré l’efficacité globale du processus et les rendements.',
    'timeline.card8.title': 'Économie circulaire et matériaux durables',
    'timeline.card8.summary': 'Intel étend les programmes de matériaux circulaires, réduit les déchets d’emballage et fait progresser l’innovation du cycle de vie des produits.',
    'timeline.card8.details': 'Intel a repensé l’emballage des produits avec des matériaux recyclables et compostables, a établi des programmes de reprise de produits et a développé des processus avancés de recyclage des déchets électroniques. Les initiatives de transparence de la chaîne d’approvisionnement suivent la provenance des matériaux et l’impact environnemental dans les réseaux d’approvisionnement en semi-conducteurs.',
    'timeline.card9.title': 'Gestion thermique et énergétique avancée',
    'timeline.card9.summary': 'Les processus 5 nm et 3 nm d’Intel intègrent une gestion thermique avancée et une mise à l’échelle dynamique de la puissance pour une efficacité maximale.',
    'timeline.card9.details': 'Les innovations incluent des matériaux d’interface thermique 3D, des techniques de coupure de puissance et une mise à l’échelle intelligente de la fréquence. Ces technologies réduisent la consommation d’énergie de pointe et la dissipation thermique, abaissant les besoins de refroidissement dans les centres de données et permettant un calcul durable haute performance à grande échelle.',
    'timeline.card10.title': 'Optimisation de la fabrication pilotée par l’IA',
    'timeline.card10.summary': 'Intel déploie l’IA et l’apprentissage automatique dans les usines pour optimiser l’énergie, l’eau et l’utilisation des produits chimiques en temps réel.',
    'timeline.card10.details': 'L’analyse avancée prédit les performances des équipements, optimise les paramètres du processus et réduit les défauts. Les systèmes de maintenance prédictive minimisent les temps d’arrêt. Les modèles ML optimisent les opérations des usines pour l’efficacité énergétique, réduisant la consommation d’énergie par wafer de 15 à 20 % tout en améliorant le rendement et la productivité.',
    'timeline.card11.title': 'Informatique durable de nouvelle génération',
    'timeline.card11.summary': 'Intel fait progresser des architectures ultra-faibles en énergie et des voies de fabrication à carbone négatif pour la prochaine ère informatique.',
    'timeline.card11.details': 'La recherche sur les interconnexions photoniques, la technologie silicium sur isolant (SOI) et l’efficacité de l’informatique quantique promet des économies d’énergie révolutionnaires. Les initiatives de compensation carbone par la reforestation et la capture directe de l’air visent des émissions opérationnelles négatives. La décarbonation de la chaîne d’approvisionnement et l’intégration d’énergies renouvelables dans toutes les usines accélèrent le chemin d’Intel vers le leadership environnemental.',
    'subscribe.tag': 'Restez informé',
    'subscribe.heading': 'Abonnez-vous pour des informations sur la durabilité',
    'subscribe.copy': 'Recevez les dernières nouvelles de durabilité d’Intel, les mises à jour de la chronologie et les histoires d’innovation dans votre boîte de réception.',
    'subscribe.emailLabel': 'Adresse e-mail',
    'subscribe.emailPlaceholder': 'you@example.com',
    'subscribe.emailHelp': 'Nous utilisons ce courriel uniquement pour envoyer des mises à jour sur la durabilité.',
    'subscribe.invalidFeedback': 'Veuillez saisir une adresse e-mail valide.',
    'subscribe.button': 'S’abonner',
    'footer.copy': '© 2025 Chronologie de durabilité d’Intel · Conçu pour un apprentissage accessible.',
    'footer.timeline': 'Chronologie',
    'footer.subscribe': 'S’abonner',
    'footer.about': 'À propos',
    'modal.title': 'Innovation durabilité d’Intel',
    'modal.body': 'Le parcours de durabilité d’Intel repose sur des objectifs mesurables, une conception circulaire, des énergies renouvelables et des technologies qui réduisent les émissions sur l’ensemble de la chaîne de valeur mondiale des semi-conducteurs.',
    'modal.item1': 'Émissions opérationnelles nettes nulles d’ici 2030.',
    'modal.item2': 'Positivité de l’eau et utilisation de matériaux circulaires.',
    'modal.item3': 'Optimisation par IA pour réduire l’énergie et l’eau utilisées dans la fabrication.',
    'modal.close': 'Fermer',
    'modal.cta': 'Parcourir la chronologie',
    'subscribe.invalidStatus': 'Veuillez saisir une adresse e-mail valide.',
    'subscribe.successStatus': 'Merci pour votre abonnement ! Nous enverrons bientôt des mises à jour.'
  },
  zh: {
    'meta.title': '英特尔可持续发展时间线',
    'hero.eyebrow': '英特尔可持续发展时间线',
    'hero.heading': '面向未来的创新，为更绿色的地球',
    'hero.copy': '探索英特尔的可持续发展里程碑，响应式时间线可适配所有屏幕，悬停时平滑显示，并具有精致的英特尔风格。',
    'hero.viewTimeline': '查看时间线',
    'hero.moreInfo': '更多可持续性',
    'language.label': '语言',
    'language.help': '自动检测从右到左布局并调整页面。',
    'language.selectAria': '选择网站语言',
    'feature.heading': '可持续性重点',
    'feature.card1.title': '能源效率',
    'feature.card1.copy': '英特尔通过更小的节点、更智能的处理器和贯穿产品的节能设计降低功耗。',
    'feature.card1.cta': '了解更多',
    'feature.card2.title': '水资源管理',
    'feature.card2.copy': '先进的水回收、净化和水正计划帮助英特尔在每个阶段节约资源。',
    'feature.card2.cta': '了解更多',
    'feature.card3.title': '循环影响',
    'feature.card3.copy': '包装创新、回收系统和材料再利用是英特尔推动更循环产业的一部分。',
    'feature.card3.cta': '了解更多',
    'timeline.tag': '57 年创新',
    'timeline.heading': '英特尔可持续发展演进：从成立到未来',
    'timeline.copy': '追踪英特尔从 1968 年到今天的历程，突出能源效率、制造创新和环境管理方面的技术突破，这些突破推动更绿色的数字未来。',
    'timeline.card1.title': '英特尔成立',
    'timeline.card1.summary': '戈登·摩尔和罗伯特·诺伊斯创立英特尔公司，为半导体可持续创新奠定基础。',
    'timeline.card1.details': '英特尔的成立标志着摩尔定律时代的开始，晶体管密度每两年翻一番。这种微缩本质上提高了能效，为几十年的可持续技术进步铺平了道路。',
    'timeline.card2.title': '环境合规时代',
    'timeline.card2.summary': '英特尔在半导体制造中率先实施早期环境管理，重点是减少废物和清洁空气计划。',
    'timeline.card2.details': '随着芯片制造在全球范围内扩大，英特尔实施了先进的排放控制系统、挥发性有机化合物减少技术和废水处理系统。这些早期投资确立了可持续性作为制造的核心原则。',
    'timeline.card3.title': '水资源管理起步',
    'timeline.card3.summary': '英特尔在全球制造设施中实施了全面的水回收和节水计划。',
    'timeline.card3.details': '半导体制造耗水量大。英特尔开发了先进的水循环系统、超纯水处理技术和闭环冷却系统，每年回收数百万加仑。水资源保护已成为工厂运营的重要组成部分。',
    'timeline.card4.title': '工艺技术效率',
    'timeline.card4.summary': '转向更小的工艺节点（22nm、14nm）显著降低了每个晶体管的功耗和制造能耗强度。',
    'timeline.card4.details': '转向 22nm 和 14nm 等先进工艺节点降低了内核电压要求和漏电流。每一代改进都将每次计算的能耗降低了 40-50%。英特尔的激进工艺路线图成为全球计算效率提升的主要驱动力。',
    'timeline.card5.title': '可再生能源过渡',
    'timeline.card5.summary': '英特尔承诺采购可再生能源，在关键制造和办公地点实现 100% 清洁电力。',
    'timeline.card5.details': '英特尔签署了风能和太阳能的长期购电协议（PPA）。公司投资于现场可再生能源发电、网格规模太阳能项目和绿色能源证书。先进的能源管理系统优化了工厂和数据中心的能源使用。',
    'timeline.card6.title': '碳中和运营与 IDM 2.0',
    'timeline.card6.summary': '英特尔宣布到 2030 年实现激进的碳中和目标，并开始以可持续为先的 IDM 2.0 工厂扩展。',
    'timeline.card6.details': '英特尔承诺到 2030 年实现运营范围内净零排放，并在范围 1、2 和 3 方面设定了基于科学的减排目标。新的工厂设计采用先进冷却系统、废热回收和高效精密制造，以降低每片晶圆的碳排放。',
    'timeline.card7.title': '水正与纳米创新',
    'timeline.card7.summary': '英特尔通过先进的处理和回收技术，目标到 2030 年实现净水正使用。',
    'timeline.card7.details': '英特尔部署了使用先进氧化工艺、膜技术和人工智能优化的尖端水净化系统。纳米级制造创新降低了每片晶圆的用水量，同时向 7nm 及更小节点的过渡提高了整体工艺效率和良率。',
    'timeline.card8.title': '循环经济与可持续材料',
    'timeline.card8.summary': '英特尔扩展循环材料计划，减少包装废弃物并推进产品生命周期创新。',
    'timeline.card8.details': '英特尔重新设计了产品包装，采用可回收和可堆肥材料，建立了产品回收计划，并开发了电子废弃物的先进回收工艺。供应链透明度举措跟踪材料来源和半导体供应网络的环境影响。',
    'timeline.card9.title': '先进热管理与电源管理',
    'timeline.card9.summary': '英特尔的 5nm 和 3nm 工艺集成了先进热管理和动态功率缩放，以实现最高效率。',
    'timeline.card9.details': '创新包括 3D 热界面材料、断电技术和智能频率缩放。这些技术降低了峰值功耗和热输出，降低了数据中心的冷却需求，并使大规模高性能计算更可持续。',
    'timeline.card10.title': '人工智能驱动的制造优化',
    'timeline.card10.summary': '英特尔在工厂中部署人工智能和机器学习，以实时优化能源、水和化学品使用。',
    'timeline.card10.details': '先进分析预测设备性能、优化工艺参数并减少缺陷。预测性维护系统将停机时间降到最低。机器学习模型优化工厂运营以提高能源效率，将每片晶圆的能源消耗降低 15-20%，同时提高良率和产量。',
    'timeline.card11.title': '下一代可持续计算',
    'timeline.card11.summary': '英特尔推进超低功耗架构和碳负制造路径，迈向下一代计算时代。',
    'timeline.card11.details': '光互连、绝缘体上硅（SOI）技术和量子计算效率的研究承诺带来革命性的节能。通过造林和直接空气捕获的碳补偿计划旨在实现净负运营排放。供应链脱碳和可再生能源在所有工厂的整合加速了英特尔迈向环境领导的步伐。',
    'subscribe.tag': '保持更新',
    'subscribe.heading': '订阅可持续发展洞察',
    'subscribe.copy': '将最新的英特尔可持续发展新闻、时间线更新和创新故事发送到您的收件箱。',
    'subscribe.emailLabel': '电子邮件地址',
    'subscribe.emailPlaceholder': 'you@example.com',
    'subscribe.emailHelp': '我们仅使用此电子邮件发送可持续发展更新。',
    'subscribe.invalidFeedback': '请输入有效的电子邮件地址。',
    'subscribe.button': '订阅',
    'footer.copy': '© 2025 英特尔可持续发展时间线 · 为无障碍学习而构建。',
    'footer.timeline': '时间线',
    'footer.subscribe': '订阅',
    'footer.about': '关于',
    'modal.title': '英特尔可持续创新',
    'modal.body': '英特尔的可持续发展旅程建立在可衡量的目标、循环设计、可再生能源和降低全球半导体价值链排放的技术之上。',
    'modal.item1': '到 2030 年实现运营净零排放。',
    'modal.item2': '水正和循环材料使用。',
    'modal.item3': '通过人工智能优化降低制造中的能源和水使用。',
    'modal.close': '关闭',
    'modal.cta': '浏览时间线',
    'subscribe.invalidStatus': '请输入有效的电子邮件地址。',
    'subscribe.successStatus': '感谢订阅！我们很快会发送更新。'
  },
  de: {
    'meta.title': 'Intel Nachhaltigkeits-Zeitleiste',
    'hero.eyebrow': 'Intel Nachhaltigkeits-Zeitleiste',
    'hero.heading': 'Zukunftsfähige Innovation für einen grüneren Planeten',
    'hero.copy': 'Entdecken Sie Intels Nachhaltigkeitsmeilensteine mit einer responsiven Zeitleiste, die sich an jeden Bildschirm anpasst, sanften Hover-Effekten und einem polierten, von Intel inspirierten Design.',
    'hero.viewTimeline': 'Zeitleiste ansehen',
    'hero.moreInfo': 'Mehr zur Nachhaltigkeit',
    'language.label': 'Sprache',
    'language.help': 'Erkennt automatisch RTL und passt das Layout an.',
    'language.selectAria': 'Wählen Sie die Website-Sprache',
    'feature.heading': 'Wichtige Nachhaltigkeits-Highlights',
    'feature.card1.title': 'Energieeffizienz',
    'feature.card1.copy': 'Intel senkt den Energieverbrauch durch kleinere Nodes, intelligentere Prozessoren und energieeffizientes Design über alle Produkte hinweg.',
    'feature.card1.cta': 'Mehr erfahren',
    'feature.card2.title': 'Wasserbewirtschaftung',
    'feature.card2.copy': 'Fortschrittliche Wasserrecycling-, Reinigungs- und Positivitätsprogramme helfen Intel, Ressourcen auf jeder Stufe zu schonen.',
    'feature.card2.cta': 'Mehr erfahren',
    'feature.card3.title': 'Kreislaufeffekt',
    'feature.card3.copy': 'Verpackungsinnovationen, Rücknahmesysteme und Materialwiederverwendung sind Teil von Intels Vorstoß zu einer kreislauforientierteren Industrie.',
    'feature.card3.cta': 'Mehr erfahren',
    'timeline.tag': '57 Jahre Innovation',
    'timeline.heading': 'Intels Nachhaltigkeitsentwicklung: Von der Gründung bis zur Zukunft',
    'timeline.copy': 'Verfolgen Sie Intels Reise von 1968 bis heute und entdecken Sie technologische Durchbrüche in Energieeffizienz, Fertigungsinnovation und Umweltverantwortung, die eine grünere digitale Zukunft vorantreiben.',
    'timeline.card1.title': 'Intel gegründet',
    'timeline.card1.summary': 'Gordon Moore und Robert Noyce gründen Intel Corporation und legen den Grundstein für nachhaltige Halbleiterinnovation.',
    'timeline.card1.details': 'Die Gründung von Intel markierte den Beginn der Ära des Moore’schen Gesetzes, in der sich die Transistordichte alle zwei Jahre verdoppelte. Diese Miniaturisierung verbesserte die Energieeffizienz und ebnete den Weg für Jahrzehnte nachhaltiger technologischer Fortschritte.',
    'timeline.card2.title': 'Ära der Umweltkonformität',
    'timeline.card2.summary': 'Intel liefert Pionierarbeit im frühen Umweltmanagement der Halbleiterfertigung mit Schwerpunkt auf Abfallreduzierung und sauberer Luft.',
    'timeline.card2.details': 'Als die Chipfertigung weltweit skalierte, implementierte Intel fortschrittliche Emissionskontrollsysteme, VOC-Reduktionstechnologien und Abwasserbehandlungssysteme. Diese frühen Investitionen etablierten Nachhaltigkeit als grundlegendes Fertigungsprinzip.',
    'timeline.card3.title': 'Wasserverantwortung beginnt',
    'timeline.card3.summary': 'Intel führt umfassende Wasserrecycling- und Erhaltungsprogramme in Fertigungsanlagen weltweit ein.',
    'timeline.card3.details': 'Die Halbleiterfertigung ist wasserintensiv. Intel entwickelte fortschrittliche Wasserumlaufsysteme, Ultra-Reinwasser-Aufbereitungstechnologien und geschlossene Kühlsysteme, die jährlich Millionen Gallonen recycelten. Wasserschutz wurde ein integraler Bestandteil der Fabriksabläufe.',
    'timeline.card4.title': 'Prozesstechnologieeffizienz',
    'timeline.card4.summary': 'Der Übergang zu kleineren Fertigungsknoten (22 nm, 14 nm) reduziert den Energieverbrauch pro Transistor und die Energieintensität der Fertigung drastisch.',
    'timeline.card4.details': 'Der Wechsel zu fortschrittlichen Knoten wie 22 nm und 14 nm verringerte die Anforderungen an die Kernspannung und Leckströme. Jede Generationsverbesserung senkte den Energiebedarf pro Berechnung um 40–50 %. Intels aggressive Technologie-Roadmap wurde zu einem zentralen Treiber für globale Effizienzgewinne in der Datenverarbeitung.',
    'timeline.card5.title': 'Übergang zu erneuerbarer Energie',
    'timeline.card5.summary': 'Intel verpflichtet sich zur Beschaffung erneuerbarer Energie und erreicht 100 % saubere Energie an wichtigen Fertigungs- und Bürostandorten.',
    'timeline.card5.details': 'Intel unterzeichnete langfristige Stromabnahmeverträge (PPAs) für Wind- und Solarenergie. Das Unternehmen investierte in vor Ort erzeugte erneuerbare Energie, netzgebundene Solarprojekte und grüne Energiezertifikate. Fortschrittliche Energiemanagementsysteme optimierten den Energieeinsatz in Fabriken und Rechenzentren.',
    'timeline.card6.title': 'Kohlenstoffneutrale Operationen & IDM 2.0',
    'timeline.card6.summary': 'Intel kündigt ein ehrgeiziges Ziel der Kohlenstoffneutralität bis 2030 an und beginnt mit der IDM 2.0-Erweiterung mit nachhaltigen Fabrikdesigns.',
    'timeline.card6.details': 'Intel verpflichtete sich, bis 2030 operative Netto-Null-Emissionen zu erreichen und setzte wissenschaftlich fundierte Reduktionsziele für Scope 1, 2 und 3. Neue Fabrikdesigns integrieren fortschrittliche Kühlsysteme, Abwärmerückgewinnung und energieeffiziente Präzisionsfertigung, um den Kohlenstoffausstoß pro Wafer zu reduzieren.',
    'timeline.card7.title': 'Wasserpositivität & Nano-Innovation',
    'timeline.card7.summary': 'Intel strebt bis 2030 einen netto-positiven Wasserverbrauch durch fortschrittliche Behandlungs- und Recyclingtechnologien an.',
    'timeline.card7.details': 'Intel setzte hochmoderne Wasseraufbereitungssysteme mit fortschrittlichen Oxidationsverfahren, Membrantechnologien und KI-gesteuerter Optimierung ein. Nanofertigungstechnologien reduzierten den Wasserverbrauch pro Wafer, während der Übergang zu 7 nm und kleineren Knoten die Gesamteffizienz des Prozesses und den Ertrag verbesserte.',
    'timeline.card8.title': 'Kreislaufwirtschaft & nachhaltige Materialien',
    'timeline.card8.summary': 'Intel erweitert Programme für zyklische Materialien, reduziert Verpackungsabfall und fördert Produktlebenszyklus-Innovationen.',
    'timeline.card8.details': 'Intel überarbeitete die Produktverpackung mit recycelbaren und kompostierbaren Materialien, etablierte Rücknahmeprogramme und entwickelte fortschrittliche Recyclingprozesse für Elektroschrott. Initiativen zur Transparenz der Lieferkette verfolgen die Materialherkunft und Umweltfolgen in Halbleiterliefernetzwerken.',
    'timeline.card9.title': 'Fortschrittliches Thermal- & Energiemanagement',
    'timeline.card9.summary': 'Intels 5-nm- und 3-nm-Prozesse integrieren fortschrittliches Wärmemanagement und dynamische Leistungs-Skalierung für maximale Effizienz.',
    'timeline.card9.details': 'Zu den Innovationen gehören 3D-Wärmeleitmaterialien, Energieabschaltungstechniken und intelligente Frequenzanpassung. Diese Technologien reduzieren Spitzenleistungsaufnahme und Wärmeabgabe, verringern Kühlungsanforderungen in Rechenzentren und ermöglichen nachhaltiges Hochleistungsrechnen im großen Maßstab.',
    'timeline.card10.title': 'KI-gesteuerte Fertigungsoptimierung',
    'timeline.card10.summary': 'Intel setzt KI und maschinelles Lernen in Fabriken ein, um Energie-, Wasser- und Chemikalieneinsatz in Echtzeit zu optimieren.',
    'timeline.card10.details': 'Fortgeschrittene Analysen sagen die Geräteleistung vorher, optimieren Prozessparameter und reduzieren Defekte. Predictive-Maintenance-Systeme minimieren Ausfallzeiten. ML-Modelle optimieren den Fabrikbetrieb für Energieeffizienz und reduzieren den Energieverbrauch pro Wafer um 15-20 %, während sie Ausbeute und Durchsatz verbessern.',
    'timeline.card11.title': 'Nachhaltiges Computing der nächsten Generation',
    'timeline.card11.summary': 'Intel treibt ultraenergieeffiziente Architekturen und kohlenstoffnegative Fertigungspfade für die nächste Rechengeneration voran.',
    'timeline.card11.details': 'Forschung zu photonischen Verbindungen, Silizium-auf-Isolator-Technologie (SOI) und Quantencomputing-Effizienz verspricht revolutionäre Energieeinsparungen. Kohlenstoffausgleichsmaßnahmen durch Wiederaufforstung und direkte Luftabscheidung zielen auf negative Betriebsemissionen ab. Die Entkarbonisierung der Lieferkette und die Integration erneuerbarer Energien in allen Fabriken beschleunigen Intels Weg zur Umweltführerschaft.',
    'subscribe.tag': 'Bleiben Sie auf dem Laufenden',
    'subscribe.heading': 'Abonnieren Sie Nachhaltigkeitseinblicke',
    'subscribe.copy': 'Erhalten Sie die neuesten Intel-Nachrichten zur Nachhaltigkeit, Zeitlinien-Updates und Innovationsgeschichten in Ihren Posteingang.',
    'subscribe.emailLabel': 'E-Mail-Adresse',
    'subscribe.emailPlaceholder': 'you@example.com',
    'subscribe.emailHelp': 'Wir verwenden diese E-Mail-Adresse nur, um Nachhaltigkeits-Updates zu senden.',
    'subscribe.invalidFeedback': 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    'subscribe.button': 'Abonnieren',
    'footer.copy': '© 2025 Intel Nachhaltigkeits-Zeitleiste · Für barrierefreies Lernen entwickelt.',
    'footer.timeline': 'Zeitleiste',
    'footer.subscribe': 'Abonnieren',
    'footer.about': 'Über',
    'modal.title': 'Intel Nachhaltigkeitsinnovation',
    'modal.body': 'Die Nachhaltigkeitsreise von Intel basiert auf messbaren Zielen, Kreislaufdesign, erneuerbarer Energie und Technologien, die Emissionen entlang der globalen Halbleiter-Wertschöpfungskette reduzieren.',
    'modal.item1': 'Operative Netto-Null-Emissionen bis 2030.',
    'modal.item2': 'Wasserpositivität und Nutzung kreisförmiger Materialien.',
    'modal.item3': 'KI-Optimierung zur Reduzierung von Energie- und Wasserverbrauch in der Fertigung.',
    'modal.close': 'Schließen',
    'modal.cta': 'Durch die Zeitleiste blättern',
    'subscribe.invalidStatus': 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    'subscribe.successStatus': 'Danke für Ihr Abonnement! Wir senden bald Updates.'
  }
};

function setLanguageDirection(language) {
  const html = document.documentElement;
  switch (language) {
    case 'ar':
      html.setAttribute('lang', 'ar');
      html.setAttribute('dir', 'rtl');
      break;
    case 'es':
      html.setAttribute('lang', 'es');
      html.setAttribute('dir', 'ltr');
      break;
    case 'fr':
      html.setAttribute('lang', 'fr');
      html.setAttribute('dir', 'ltr');
      break;
    case 'zh':
      html.setAttribute('lang', 'zh');
      html.setAttribute('dir', 'ltr');
      break;
    case 'de':
      html.setAttribute('lang', 'de');
      html.setAttribute('dir', 'ltr');
      break;
    default:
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
  const language = (navigator.language || navigator.userLanguage || 'en').toLowerCase();

  if (language.startsWith('ar')) return 'ar';
  if (language.startsWith('es')) return 'es';
  if (language.startsWith('fr')) return 'fr';
  if (language.startsWith('de')) return 'de';
  if (language.startsWith('zh')) return 'zh';

  return 'en';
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
