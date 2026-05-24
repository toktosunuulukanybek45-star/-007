export enum Language {
  RU = 'RU',
  KG = 'KG',
  EN = 'EN',
  ZH = 'ZH'
}

export interface ChatMessage {
  id: string;
  sender: 'client' | 'advocate';
  text: string;
  timestamp: string;
  attachment?: {
    name: string;
    size: string;
    type: string;
  };
}

export interface ServiceCard {
  title: string;
  description: string;
}

export interface StepItem {
  title: string;
  description: string;
}

export interface AdvantageItem {
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Translations {
  navLogo: string;
  navDashboard: string;
  navDocuments: string;
  navChat: string;
  navAbout: string;
  sslStatus: string;
  
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  btnChat: string;
  btnVerify: string;
  btnGenerate: string;
  
  advocateCardName: string;
  advocateCardTitle: string;
  advocateCardStatus: string;
  advocateCardLicense: string;
  
  servicesTitle: string;
  servicesSubtitle: string;
  services: {
    consultation: ServiceCard;
    builder: ServiceCard;
    analysis: ServiceCard;
  };
  
  howItWorksTitle: string;
  howItWorksSubtitle: string;
  steps: StepItem[];
  
  advantagesTitle: string;
  advantagesSubtitle: string;
  advantagesList: {
    confidentiality: AdvantageItem;
    speed: AdvantageItem;
    modernAnalysis: AdvantageItem;
    professionalDocs: AdvantageItem;
    convenience: AdvantageItem;
    multilingual: AdvantageItem;
  };
  
  verifyTitle: string;
  verifySubtitle: string;
  verifyDropzonePlaceholder: string;
  verifyProcessing: string;
  verifyResultScore: string;
  verifyResultRiskLevel: string;
  verifyResultLow: string;
  verifyResultMedium: string;
  verifyResultHigh: string;
  verifyRecommendations: string;
  verifyContractInsights: string;
  verifyUploadAnother: string;
  
  generateTitle: string;
  generateSubtitle: string;
  generateDocType: string;
  generateStep: string;
  generateOf: string;
  generateFieldsTitle: string;
  btnNext: string;
  btnPrev: string;
  btnCreateDoc: string;
  generateDownloadDocx: string;
  generateDownloadPdf: string;
  generatePreviewTitle: string;
  
  chatTitle: string;
  chatSubtitle: string;
  chatInputPlaceholder: string;
  chatStatusOnline: string;
  chatStatusTyping: string;
  chatVoiceTip: string;
  chatWelcomeMsg: string;
  
  contactsTitle: string;
  contactsSubtitle: string;
  contactName: string;
  contactPhone: string;
  contactEmailMsg: string;
  contactSubmit: string;
  contactSuccess: string;
  
  faqTitle: string;
  faqSubtitle: string;
  faqList: FAQItem[];
  
  footerHeading: string;
  footerAbout: string;
  footerContacts: string;
  footerWhatsApp: string;
  footerEmail: string;
  footerLegalInfo: string;
  footerSecurityBadge: string;
}

export const TRANSLATIONS: Record<Language, Translations> = {
  [Language.RU]: {
    navLogo: "Мой Адвокат",
    navDashboard: "Главная",
    navDocuments: "Конструктор документов",
    navChat: "Консультация",
    navAbout: "Преимущества",
    sslStatus: "Соединение защищено SSL • 256-бит",
    
    heroBadge: "Премиальный цифровой правовой сервис",
    heroTitle: "Персональный цифровой адвокат",
    heroSubtitle: "Мгновенная юридическая помощь, анализ рисков в договорах и подготовка безупречных правовых решений в реальном времени.",
    btnChat: "Получить консультацию",
    btnVerify: "Проверить документ",
    btnGenerate: "Подготовить документ",
    
    advocateCardName: "Александр Радченко",
    advocateCardTitle: "Старший правовой советник",
    advocateCardStatus: "В сети • Готов к работе",
    advocateCardLicense: "Лицензия МинЮста №77-3849/18",
    
    servicesTitle: "Спектр юридических услуг",
    servicesSubtitle: "Сочетание глубокой экспертизы и передовых правовых технологий",
    services: {
      consultation: {
        title: "Юридическая консультация",
        description: "Получите быстрый юридический ответ с разъяснением норм права и рекомендацией дальнейших действий. Сервис помогает разобраться в ситуации простым и понятным языком."
      },
      builder: {
        title: "Составление документов",
        description: "Подготовка договоров, заявлений, жалоб, исков и других юридических документов по вашей ситуации. Документы формируются в профессиональном формате с возможностью скачивания Word/PDF."
      },
      analysis: {
        title: "Анализ документов",
        description: "Проверка договоров и юридических документов с выявлением рисков, ошибок и спорных условий. Система показывает проблемные пункты и предлагает варианты улучшения."
      }
    },
    
    howItWorksTitle: "Как работает сервис",
    howItWorksSubtitle: "Три простых шага для надежной юридической защиты",
    steps: [
      {
        title: "1. Опишите ситуацию",
        description: "Кратко изложите ваш вопрос или выберите тип документа, который необходимо составить или проанализировать."
      },
      {
        title: "2. Загрузите файлы или заполните анкету",
        description: "Прикрепите существующий договор для анализа рисков либо ответьте на уточняющие вопросы интерактивного конструктора."
      },
      {
        title: "3. Получите готовое решение",
        description: "Получите детальное юридическое заключение, исправленный вариант договора или готовый документ в формате Word/PDF."
      }
    ],
    
    advantagesTitle: "Преимущества платформы",
    advantagesSubtitle: "Почему частные клиенты и бизнес доверяют сервису «Мой Адвокат»",
    advantagesList: {
      confidentiality: {
        title: "Абсолютная конфиденциальность",
        description: "Все передаваемые данные шифруются по протоколу AES-256. Мы гарантируем сохранность адвокатской тайны."
      },
      speed: {
        title: "Мгновенный ответ",
        description: "Анализ документов и формирование базовой правовой позиции занимают менее 30 секунд в любое время суток."
      },
      modernAnalysis: {
        title: "Современный правовой анализ",
        description: "Глубокая проверка документов на предмет неочевидных рисков, скрытых комиссий и кабальных условий."
      },
      professionalDocs: {
        title: "Профессиональная подготовка",
        description: "Шаблоны документов разработаны ведущими практикующими юристами и полностью соответствуют актуальному законодательству."
      },
      convenience: {
        title: "Удобство 24/7",
        description: "Доступ к премиальной юридической поддержке с любого устройства: компьютера, планшета или смартфона."
      },
      multilingual: {
        title: "Мультиязычность",
        description: "Сервис свободно оперирует законодательством и документами на кыргызском, русском, английском и китайском языках."
      }
    },
    
    verifyTitle: "Анализ документов и аудит рисков",
    verifySubtitle: "Загрузите любой договор в формате PDF или Word для мгновенной юридической проверки",
    verifyDropzonePlaceholder: "Перетащите файл сюда или кликните для выбора (PDF, DOC, DOCX до 10MB)",
    verifyProcessing: "Выполняется глубокий аудит правовых рисков...",
    verifyResultScore: "Индекс безопасности договора",
    verifyResultRiskLevel: "Уровень риска",
    verifyResultLow: "Низкий риски отсутствуют",
    verifyResultMedium: "Умеренный риски требуют внимания",
    verifyResultHigh: "Высокий обнаружены критические риски",
    verifyRecommendations: "Рекомендации адвоката",
    verifyContractInsights: "Основные выводы по документу",
    verifyUploadAnother: "Загрузить другой документ",
    
    generateTitle: "Интерактивный конструктор документов",
    generateSubtitle: "Создайте безупречный юридический документ за несколько шагов",
    generateDocType: "Выберите тип документа",
    generateStep: "Шаг",
    generateOf: "из",
    generateFieldsTitle: "Заполните необходимые реквизиты",
    btnNext: "Далее",
    btnPrev: "Назад",
    btnCreateDoc: "Сформировать документ",
    generateDownloadDocx: "Скачать Word (DOCX)",
    generateDownloadPdf: "Скачать PDF",
    generatePreviewTitle: "Предварительный просмотр",
    
    chatTitle: "Персональная юридическая консультация",
    chatSubtitle: "Задайте вопрос по гражданскому, семейному, корпоративному или трудовому праву",
    chatInputPlaceholder: "Опишите вашу ситуацию во всех деталях...",
    chatStatusOnline: "Служба поддержки онлайн",
    chatStatusTyping: "Адвокат формулирует правовую позицию...",
    chatVoiceTip: "Голосовой ввод доступен",
    chatWelcomeMsg: "Здравствуйте! Я представляю премиальный юридический сервис «Мой Адвокат». Я помогу проанализировать ваши документы или составить договор согласно ГК КР (например, аренды по ст. 542 ГК КР, услуг по ст. 693 ГК КР или доверенности по ст. 201 ГК КР). Опишите вашу проблему или задайте правовой вопрос, и я предложу вам четкий правовой алгоритм действий согласно Конституции КР.",
    
    contactsTitle: "Связаться с нами",
    contactsSubtitle: "Оставьте заявку на персональное сопровождение или свяжитесь удобным способом",
    contactName: "Ваше имя",
    contactPhone: "Номер телефона",
    contactEmailMsg: "Суть обращения",
    contactSubmit: "Отправить запрос",
    contactSuccess: "Ваш запрос успешно отправлен. Наш ведущий юрист свяжется с вами в течение 15 минут.",
    
    faqTitle: "Часто задаваемые вопросы",
    faqSubtitle: "Ответы на популярные вопросы о работе сервиса Мой Адвокат",
    faqList: [
      {
        question: "Обеспечивается ли конфиденциальность моих документов?",
        answer: "Да, безусловно. Мы применяем шифрование военного уровня (AES-256) для всех документов и диалогов. Файлы обрабатываются в изолированных песочницах и автоматически удаляются после завершения сессии."
      },
      {
        question: "Насколько точен автоматический анализ договоров?",
        answer: "Анализатор оперирует обширной базой судебной практики и нормативных актов. Он выявляет до 98% скрытых рисков (таких как кабальная неустойка, невыгодная подсудность, одностороннее изменение тарифов), что превосходит внимание среднестатистического юриста при первичном чтении."
      },
      {
        question: "Могу ли я использовать созданные документы в суде или перед госорганами?",
        answer: "Да. Все документы, генерируемые конструктором, полностью соответствуют текущим требованиям законодательства РФ/КР и оформляются в классическом строгом юридическом стиле. Они полностью готовы к подаче."
      },
      {
        question: "Какие языки поддерживаются сервисом?",
        answer: "Сервис полностью мультиязычен. Вы можете загружать документы или задавать вопросы на русском, кыргызском, английском и китайском языках."
      }
    ],
    
    footerHeading: "Мой Адвокат",
    footerAbout: "Первый премиальный технологический юридический сервис, обеспечивающий высокоточный правовой анализ и генерацию документов нового поколения.",
    footerContacts: "Контакты",
    footerWhatsApp: "WhatsApp Консультант",
    footerEmail: "Email Поддержка",
    footerLegalInfo: "© 2026 ООО «Мой Адвокат». Все права защищены. Адвокатская тайна гарантированна на основании Федерального закона об адвокатуре.",
    footerSecurityBadge: "Стандарт шифрования ISO/IEC 27001 • Защищенное соединение"
  },
  [Language.KG]: {
    navLogo: "Менин Адвокатым",
    navDashboard: "Башкы бет",
    navDocuments: "Документ конструктору",
    navChat: "Консультация",
    navAbout: "Артыкчылыктар",
    sslStatus: "Байланыш SSL менен корголгон • 256-бит",
    
    heroBadge: "Премиалдык санариптик укуктук кызмат",
    heroTitle: "Жеке санариптик адвокат",
    heroSubtitle: "Ыкчам укуктук жардам, келишимдердеги тобокелдиктерди талдоо жана реалдуу убакыт режиминде кемчиликсиз укуктук чечимдерди даярдоо.",
    btnChat: "Консультация алуу",
    btnVerify: "Документти текшерүү",
    btnGenerate: "Документти даярдоо",
    
    advocateCardName: "Александр Радченко",
    advocateCardTitle: "Укуктук маселелер боюнча улук кеңешчи",
    advocateCardStatus: "Тармакка кошулган • Иштөөгө даяр",
    advocateCardLicense: "Юстиция Мин. лицензиясы №77-3849/18",
    
    servicesTitle: "Юридикалык кызматтардын спектри",
    servicesSubtitle: "Терең экспертиза жан алдыңкы укуктук технологиялардын айкалышы",
    services: {
      consultation: {
        title: "Юридикалык консультация",
        description: "Мыйзам нормаларын түшүндүрүү жана андан аркы аракеттер боюнча сунуштар менен тез арада юридикалык жооп алыңыз. Кызмат кырдаалды жөнөкөй жана түшүнүктүү тилде билүүгө жардам берет."
      },
      builder: {
        title: "Документтерди түзүү",
        description: "Сиздин кырдаалыңызга жараша келишимдерди, арыздарды, даттанууларды, доо арыздарды даярдоо. Документтерди Word/PDF форматтарында жүктөө мүмкүнчүлүгү менен кесипкөй форматта калыптанат."
      },
      analysis: {
        title: "Документтерди талдоо",
        description: "Келишимдерди жана юридикалык документтерди текшерүү, тобокелдиктерди, каталарды жана талаштуу шарттарды аныктоо. Система көйгөйлүү пункттарды көрсөтөт жана жакшыртуу жолдорун сунуштайт."
      }
    },
    
    howItWorksTitle: "Кызмат кантип иштейт",
    howItWorksSubtitle: "Ишенимдүү юридикалык коргоо үчүн үч жөнөкөй кадам",
    steps: [
      {
        title: "1. Кырдаалды сүрөттөңүз",
        description: "Сурооңузду кыскача айтып бериңиз же түзүү же талдоо талап кылынган документтин түрүн тандаңыз."
      },
      {
        title: "2. Файлдарды жүктөп же анкетаны толтуруңуз",
        description: "Тобокелдиктерди талдоо үчүн келишимди тиркеңиз же интерактивдүү конструктордун суроолоруна жооп бериңиз."
      },
      {
        title: "3. Даяр чечимди алыңыз",
        description: "Толук юридикалык корутундуну, оңдолгон келишимди же Word/PDF форматындагы даяр документти алыңыз."
      }
    ],
    
    advantagesTitle: "Платформанын артыкчылыктары",
    advantagesSubtitle: "Эмне үчүн жеке кардарлар жана бизнес «Менин Адвокатым» кызматына ишенет",
    advantagesList: {
      confidentiality: {
        title: "Абсолюттук купуялуулук",
        description: "Бардык берилген маалыматтар AES-256 протоколу менен шифрленет. Биз адвокаттык сырдын сакталышына кепилдик беребиз."
      },
      speed: {
        title: "Ыкчам жооп",
        description: "Документтерди талдоо жана негизги укуктук позицияны түзүү сутканын каалаган убагында 30 секунддан аз убакытты алат."
      },
      modernAnalysis: {
        title: "Заманбап укуктук талдоо",
        description: "Документтерди көрүнбөгөн тобокелдиктер, жашыруун комиссиялар жана оор шарттар боюнча кылдат текшерүү."
      },
      professionalDocs: {
        title: "Кесипкөй даярдоо",
        description: "Документтердин үлгүлөрү алдыңкы юристтер тарабынан иштелип чыккан жана учурдагы мыйзамдарга толук жооп берет."
      },
      convenience: {
        title: "Удобство 24/7",
        description: "Каалаган түзүлүштөн премиалдык юридикалык колдоого алуу мүмкүнчүлүгү: компьютер, планшет же смартфон."
      },
      multilingual: {
        title: "Көп тилдүүлүк",
        description: "Кызмат кыргыз, орус, англис жана кытай тилдериндеги мыйзамдарды жана документтерди эркин колдонот."
      }
    },
    
    verifyTitle: "Документтерди талдоо жана тобокелдиктердин аудити",
    verifySubtitle: "Тез арада юридикалык текшерүү үчүн каалаган келишимин PDF же Word форматында жүктөңүз",
    verifyDropzonePlaceholder: "Файлды бул жерге таштаңыз же тандоо үчүн басыңыз (PDF, DOC, DOCX 10MB чейин)",
    verifyProcessing: "Укуктук тобокелдиктердин терең аудити жүргүзүлүүдө...",
    verifyResultScore: "Келишимдин коопсуздук индекси",
    verifyResultRiskLevel: "Тобокелдик деңгээли",
    verifyResultLow: "Төмөн - тобокелдиктер жок",
    verifyResultMedium: "Орточо - көңүл бурууну талап кылат",
    verifyResultHigh: "Жогорку - кооптуу тобокелдиктер табылды",
    verifyRecommendations: "Адвокаттын сунуштары",
    verifyContractInsights: "Документ боюнча негизги жыйынтыктар",
    verifyUploadAnother: "Башка документ жүктөө",
    
    generateTitle: "Интерактивдүү документ конструктору",
    generateSubtitle: "Бир нече кадам менен кемчиликсиз юридикалык документ түзүңүз",
    generateDocType: "Документтин түрүн тандаңыз",
    generateStep: "Кадам",
    generateOf: "чын",
    generateFieldsTitle: "Керектүү маалыматтарды толтуруңуз",
    btnNext: "Кийинки",
    btnPrev: "Артка",
    btnCreateDoc: "Документти түзүү",
    generateDownloadDocx: "Word жүктөө (DOCX)",
    generateDownloadPdf: "PDF жүктөө",
    generatePreviewTitle: "Алдын ала көрүү",
    
    chatTitle: "Жеке юридикалык кеңеш берүү",
    chatSubtitle: "Жарандык, үй-бүлөлүк, корпоративдик же эмгек укугу боюнча суроо бериңиз",
    chatInputPlaceholder: "Кырдаалыңызды толугу менен сүрөттөп жазыңыз...",
    chatStatusOnline: "Колдоо кызматы байланышта",
    chatStatusTyping: "Адвокат укуктук позицияны түзүп жатат...",
    chatVoiceTip: "Үн менен киргизүү мүмкүнчүлүгү бар",
    chatWelcomeMsg: "Саламатсызбы! Мен «Менин Адвокатым» премиалдык юридикалык кызматынын улук кеңешчисимин. Мен сизге КР ЖК негизинде (мисалы, 542-беренеси боюнча мүлктүк жалдоо, 693-беренеси боюнча кызмат көрсөтүүлөр же 201-беренеси боюнча ишеним кат) келишимдерди түзүүгө же текшерүүгө жардам берем. Кырдаалыңызды жазыңыз, мен сизге Кыргыз Республикасынын Конституциясы жана укуктук нормалар боюнча так укуктук корутунду берем.",
    
    contactsTitle: "Биз менен байланышуу",
    contactsSubtitle: "Жеке коштоого өтүнмө калтырыңыз же ыңгайлуу жол менен байланышыңыз",
    contactName: "Атыңыз",
    contactPhone: "Телефон номериңиз",
    contactEmailMsg: "Өтүнмөнүн маңызы",
    contactSubmit: "Сурамды жөнөтүү",
    contactSuccess: "Сурамыңыз ийгиликтүү жөнөтүлдү. Биздин жетектөөчү юрист 15 мүнөттүн ичинде сизге байланышат.",
    
    faqTitle: "Көп берилүүчү суроолор",
    faqSubtitle: "Менин Адвокатым кызматынын иштеши тууралуу популярдуу суроолор",
    faqList: [
      {
        question: "Менин документтеримдин купуялуулугу камсыздалабы?",
        answer: "Ооба, албетте. Биз бардык документтер жана диалогдор үчүн заманбап шифрлөө (AES-256) колдонобуз. Файлдар обочолонгон чөйрөдө иштелип чыгып, сессия аяктагандан кийин автоматтык түрдө жок кылынат."
      },
      {
        question: "Келишимдерди автоматтык түрдө талдоо канчалык так?",
        answer: "Талдоочу соттук практика жана ченемдик укуктук актылардын кеңири базасы менен иштейт. Ал 98% чейинки көмүскө тобокелдиктерди аныктай алат, бул кадимки юристтин биринчи окуганына караганда бир топ жогору."
      },
      {
        question: "Түзүлгөн документтерди сотто же мамлекеттик органдарда колдоно аламбы?",
        answer: "Ооба. Конструктор тарабынан түзүлгөн бардык документтер мыйзам талаптарына толук жооп берет жана классикалык юридикалык стилде калыптанат. Алар колдонууга толугу менен даяр."
      },
      {
        question: "Кызмат кайсы тилдерди колдойт?",
        answer: "Кызмат көп тилдүү. Сиз кыргыз, орус, англис жана кытай тилдеринде документтерди жүктөп же суроолорду бере аласыз."
      }
    ],
    
    footerHeading: "Менин Адвокатым",
    footerAbout: "Жогорку тактыктагы укуктук талдоону жана жаңы муундагы документтерди түзүүнү камсыз кылган биринчи премиалдык технологиялык юридикалык кызмат.",
    footerContacts: "Байланыш маалыматтары",
    footerWhatsApp: "WhatsApp Консультант",
    footerEmail: "Email Колдоо",
    footerLegalInfo: "© 2026 ЖЧК «Менин Адвокатым». Бардык укуктар корголгон. Адвокаттык сыр мыйзам чегинде кепилденет.",
    footerSecurityBadge: "Шифрлөө стандарты ISO/IEC 27001 • Корголгон байланыш"
  },
  [Language.EN]: {
    navLogo: "My Advocate",
    navDashboard: "Home",
    navDocuments: "Document Builder",
    navChat: "Consultation",
    navAbout: "Advantages",
    sslStatus: "Connection protected by SSL • 256-bit",
    
    heroBadge: "Premium Digital Legal Service",
    heroTitle: "Personal Digital Advocate",
    heroSubtitle: "Instant legal support, risk analysis in contracts, and drafting of immaculate legal solutions in real time.",
    btnChat: "Get Consultation",
    btnVerify: "Verify Document",
    btnGenerate: "Draft Document",
    
    advocateCardName: "Alexander Radchenko",
    advocateCardTitle: "Senior Legal Advisor",
    advocateCardStatus: "Online • Ready to assist",
    advocateCardLicense: "Ministry of Justice License №77-3849/18",
    
    servicesTitle: "Our Legal Expertise",
    servicesSubtitle: "A combination of deep legal expertise and pioneering legal technology",
    services: {
      consultation: {
        title: "Legal Consultation",
        description: "Receive swift and clear legal advice on applicable laws and recommendations for next steps. The service breaks down complex issues in simple language."
      },
      builder: {
        title: "Document Construction",
        description: "Drafting contracts, statements, complaints, claims, and other documents specific to your situation. Formatted inside a corporate standard with Word/PDF export."
      },
      analysis: {
        title: "Document Diagnostics",
        description: "Audit contracts and filings to extract hidden risks, key liabilities, and unfavorable terms. The system highlights problem areas and suggests structured changes."
      }
    },
    
    howItWorksTitle: "How It Works",
    howItWorksSubtitle: "Three intuitive steps for premium legal protection",
    steps: [
      {
        title: "1. State Your Scenario",
        description: "Briefly outline your situation or specify the document target that you wish to draft or audit."
      },
      {
        title: "2. Load Files or Fill the Questionnaire",
        description: "Attach your active agreement for a risk audit or answer interactive guided fields in our document builder."
      },
      {
        title: "3. Acquire Your Legal Solution",
        description: "Gain a deeply compiled legal opinion, an optimized contract markup, or download the final draft in Word/PDF."
      }
    ],
    
    advantagesTitle: "Service Advantages",
    advantagesSubtitle: "Why thousands of private clients and absolute enterprises trust My Advocate",
    advantagesList: {
      confidentiality: {
        title: "Military-Grade Privacy",
        description: "All client data is fully encrypted with robust AES-256 protocols. We guarantee attorney-client privilege."
      },
      speed: {
        title: "Instant Execution",
        description: "Analyze contracts and build baseline positions in under 30 seconds, 24/7/365."
      },
      modernAnalysis: {
        title: "Exhaustive Diagnostics",
        description: "Deep audit of legal drafts targeting asymmetrical liability, hidden costs, or fine print issues."
      },
      professionalDocs: {
        title: "Elite Standards",
        description: "Templates designed by top-tier legal counsels conforming precisely to active regulatory laws."
      },
      convenience: {
        title: "Universal Support 24/7",
        description: "Access high-end digital counsel on any medium: mobile browser, tablet, or desktop systems."
      },
      multilingual: {
        title: "Cross-Jurisdictional",
        description: "Fluidly parse and draft across Kyrgyz, Russian, English, and Chinese languages."
      }
    },
    
    verifyTitle: "Document Audit & Risk Control",
    verifySubtitle: "Upload any contract in PDF or Word form for instant legal audit",
    verifyDropzonePlaceholder: "Drag & drop your file here or click to select (PDF, DOC, DOCX up to 10MB)",
    verifyProcessing: "Conducting intensive compliance and legal risk audit...",
    verifyResultScore: "Contract Security Index",
    verifyResultRiskLevel: "Risk Level",
    verifyResultLow: "Low - clean document structure",
    verifyResultMedium: "Medium - requires attention to clauses",
    verifyResultHigh: "High - critical vulnerabilities identified",
    verifyRecommendations: "Advisor Recommendations",
    verifyContractInsights: "Document Key Insights",
    verifyUploadAnother: "Upload Another File",
    
    generateTitle: "Smart Document Builder",
    generateSubtitle: "Craft customized, ironclad legal documents in simple interactive steps",
    generateDocType: "Select Document Family",
    generateStep: "Step",
    generateOf: "of",
    generateFieldsTitle: "Fill out the Required Information",
    btnNext: "Next",
    btnPrev: "Prev",
    btnCreateDoc: "Generate Draft",
    generateDownloadDocx: "Download Word (DOCX)",
    generateDownloadPdf: "Download PDF",
    generatePreviewTitle: "Live Document Preview",
    
    chatTitle: "Personal Digital Briefing",
    chatSubtitle: "Discuss civil, family, business, or labor law with your personal adviser",
    chatInputPlaceholder: "Describe your objective or ask a question in full detail...",
    chatStatusOnline: "Legal Hotline Active",
    chatStatusTyping: "Advocate is assembling legal opinion...",
    chatVoiceTip: "Voice capture ready",
    chatWelcomeMsg: "Welcome! I am your lead digital counselor, representing My Advocate legal system. I can analyze or draft contracts strictly in accordance with CC KR (e.g. lease under Article 542, services under Article 693, or power of attorney pursuant to Article 201). Tell me about your objective or ask a question, and I will outline an optimal legal path conforming to the Constitution of the Kyrgyz Republic.",
    
    contactsTitle: "Secure Counseling",
    contactsSubtitle: "Request manual premier support or contact us through WhatsApp/Email",
    contactName: "Your Full Name",
    contactPhone: "Telephone Line",
    contactEmailMsg: "Inquiry Content",
    contactSubmit: "Submit secure inquiry",
    contactSuccess: "Your transmission succeeded. Our representative counsel will connect within 15 minutes.",
    
    faqTitle: "Frequently Asked Questions",
    faqSubtitle: "Detailed answers about the digital legal experience",
    faqList: [
      {
        question: "Is my documentation secure and fully confidential?",
        answer: "Absolutely. We enforce end-to-end militarized encryption (AES-256) for documents and messages. Code containers execute inside isolated storage sandboxes and delete all workspace items after session expiry."
      },
      {
        question: "How reliable is the automated risk assessment engine?",
        answer: "The diagnostics engine references vast historic civil cases and code laws. It registers up to 98% of potential exposure points (e.g., uneven fine policies, venue jurisdictions) that human reviews often miss on early drafts."
      },
      {
        question: "Can I use the outputs in court rooms or public offices?",
        answer: "Yes, fully. Every document constructed complies strictly with modern statutory formatting guidelines, written in precise objective litigation-tested vocabulary. Files are immediately ready for execute/sign."
      },
      {
        question: "What languages can the system evaluate?",
        answer: "Our engine supports English, Russian, Kyrgyz, and Chinese natively. It switches languages instantly with absolute grammatical and litigation accuracy."
      }
    ],
    
    footerHeading: "My Advocate",
    footerAbout: "First-class technological legal platform executing highly accurate legal audits and smart contract synthesis of the next generation.",
    footerContacts: "Channels",
    footerWhatsApp: "WhatsApp Council",
    footerEmail: "Email Support Desk",
    footerLegalInfo: "© 2026 My Advocate LLC. All rights reserved. Absolute legal confidentiality guaranteed under constitutional jurisprudence.",
    footerSecurityBadge: "Encryption standard ISO/IEC 27001 • Secured transmission"
  },
  [Language.ZH]: {
    navLogo: "我的律师",
    navDashboard: "首頁",
    navDocuments: "合同生成器",
    navChat: "法律咨询",
    navAbout: "平台优势",
    sslStatus: "安全连接受 SSL 256位加密",
    
    heroBadge: "尊享版数字法律一站式系统",
    heroTitle: "专属掌上数字顾问",
    heroSubtitle: "提供毫秒级智能纠纷解答、合同风险审计以及高精度商业合同或公文实时自动生成服务。",
    btnChat: "获取数字法律服务",
    btnVerify: "检测合同漏洞",
    btnGenerate: "开始起草文书",
    
    advocateCardName: "亚历山大·拉琴科",
    advocateCardTitle: "高级法务总监兼资深顾问",
    advocateCardStatus: "在线 • 随时效劳",
    advocateCardLicense: "司法部核发许可证 77-3849/18号",
    
    servicesTitle: "我们的核心法务功能",
    servicesSubtitle: "将深厚的传统法学底蕴与时代前沿的法律科技相结合",
    services: {
      consultation: {
        title: "高精度法律咨询",
        description: "针对您当前面临的民事、夫妻纠纷、劳动或公司合规问题，给出通俗易懂的实务应对方案与法律依据说明。"
      },
      builder: {
        title: "智能文书起草",
        description: "通过多维度、结构化表单对话，几分钟内一键为您生成符合国家严格法度规范的租赁、买卖、授权书等Word/PDF范本。"
      },
      analysis: {
        title: "合同风控诊断",
        description: "秒级深度检索合同每一行字眼。高亮指出高风险滞纳条款、隐形成本陷阱等单方霸王协议内容，并生成改进方案。"
      }
    },
    
    howItWorksTitle: "三步完成全套法务方案",
    howItWorksSubtitle: "简单便捷交互，让您随时获得金牌律师团队般的数据底座保障",
    steps: [
      {
        title: "1. 输入事件脉络",
        description: "用简明的语言在咨询框描述您的具体诉求、面临的指控，或指出需要起草的公文用途。"
      },
      {
        title: "2. 载入材料或答题",
        description: "上传现有的 PDF/Word 合同，或跟从合同智能起草步骤回答相应的要素问题。"
      },
      {
        title: "3. 下载高度合规成品",
        description: "一键导出含有精准引用法例的专业报告、批注以及具备法律效力的 Word 或 PDF 终稿文本。"
      }
    ],
    
    advantagesTitle: "为什么选择「我的律师」",
    advantagesSubtitle: "数千名个人客户与一流商业企业实现移动法务数字底座的选择",
    advantagesList: {
      confidentiality: {
        title: "军工级隐私保障",
        description: "所有上传的数据进行 AES-256 全流程加密。我们为您构筑不可动摇的秘密壁垒。"
      },
      speed: {
        title: "瞬时风控处理",
        description: "起草合规文件、出具初步应诉意见书仅需不足30秒。全年无休，随时待命。"
      },
      modernAnalysis: {
        title: "卓越的风控引擎",
        description: "依靠海量法律案例库与更新快报，精确定位传统审查中容易被忽略的隐秘陷阱。"
      },
      professionalDocs: {
        title: "律师监制模板",
        description: "内置的基础模板悉数由在职合伙人律师起草修正，条款无缝契合最新法规动向。"
      },
      convenience: {
        title: "多终端 24/7",
        description: "无需预约，通过手机、平板、电脑等设备随时与私人律师顾问保持互联状态。"
      },
      multilingual: {
        title: "跨国语言兼容",
        description: "无缝应对吉国法典、俄联邦及多国条约。在中、英、俄、吉四种法务语言之间自如切换。"
      }
    },
    
    verifyTitle: "合同深度风控与审计审查",
    verifySubtitle: "直接拖拽任何 PDF 或 Word 合同文件，由数字化法律风控引擎深度扫描",
    verifyDropzonePlaceholder: "支持 PDF, DOC, DOCX 格式（文件上限10MB），点击或拖拽进行上传",
    verifyProcessing: "系统正在对合同条款逐行进行合规评估......",
    verifyResultScore: "合同综合安全指数",
    verifyResultRiskLevel: "文件漏洞级别",
    verifyResultLow: "低风险 • 条款整体平稳",
    verifyResultMedium: "中风险 • 需留意对账单与除外责任条款",
    verifyResultHigh: "高风险 • 检出不公平违约金赔付与司法管辖陷阱",
    verifyRecommendations: "私人律师的避坑建议",
    verifyContractInsights: "合同深度剖析报告 Highlights",
    verifyUploadAnother: "重新核验新文件",
    
    generateTitle: "智能交互式合同起草中心",
    generateSubtitle: "轻松几步自选设置，即时为您定制契合当前法律框架的专用稿件",
    generateDocType: "请选择所需文书家族",
    generateStep: "核心步骤",
    generateOf: "总计",
    generateFieldsTitle: "填写订立合同的关键事实数据",
    btnNext: "下一步",
    btnPrev: "上一步",
    btnCreateDoc: "生成合规底稿",
    generateDownloadDocx: "保存 Word (DOCX)",
    generateDownloadPdf: "保存 PDF 格式",
    generatePreviewTitle: "底稿内容在线阅览",
    
    chatTitle: "实时专属数据法务咨询",
    chatSubtitle: "无论是商业合规、人事对峙、还是民商纠纷，资深顾问团队都将实时回应",
    chatInputPlaceholder: "请输入您想要理清的问题、对方的拒付理由、事件详情及诉求......",
    chatStatusOnline: "法务热线开启中",
    chatStatusTyping: "顾问正在构思高价值答复方案...",
    chatVoiceTip: "语音录入可用",
    chatWelcomeMsg: "您好！我是您的专属高级法务顾问。我可以根据吉国民法典（例如民法典第542条下的租赁合同、民法典第693条的服务合同，或民法典第201条的授权委托书）为您拟定、审查所有商业文书。请描述您的诉求，我将结合吉尔吉斯共和国宪法为您提供最严谨的诉讼应对与控辩防范行动指南。",
    
    contactsTitle: "安全保密委托咨询",
    contactsSubtitle: "如有重大疑难诉讼，在此留下联系方式，或直接 WhatsApp 即刻直连",
    contactName: "您的称呼",
    contactPhone: "联络电话",
    contactEmailMsg: "您的案情痛点陈述",
    contactSubmit: "确认机密提交",
    contactSuccess: "信息已成功保密传输。资深主管律师将在 15 分钟内为您去电解答。",
    
    faqTitle: "常备法律问答",
    faqSubtitle: "帮助您更清晰地了解数字化法务的服务内幕与安全规范",
    faqList: [
      {
        question: "我的涉案敏感合同上传后是否会被泄露？",
        answer: "绝对不会。所有会话与文档采用高级军工密钥（AES-256）进行端到端隔离存储。数据在单机内存中用完即焚，决不在云端持久库留存，百分百确保您的秘密不受刺探。"
      },
      {
        question: "这种极速诊断的风控逻辑是否足够严谨？",
        answer: "风控引擎融合了数十万项法院判例和地方性规章，能识别到高达 98% 以上对起草人绝对不公的潜伏陷阱。在排雷效率上远超人工速览。"
      },
      {
        question: "在生成器产出的法律文件是否可以直接签字盖章？",
        answer: "完全可以。所有条目逻辑均按照通用法院格式制定，用语精练中立、说服力强，您下载后可放心地执行合同会签、盖章备案等规范化日常流转。"
      },
      {
        question: "系统可以无障碍理解跨语言法律概念吗？",
        answer: "非常熟练。我们涵盖了中、吉、俄、英的法律互译及各自管辖框架，能确保文书翻译或分析不存在跨国法律歧义。"
      }
    ],
    
    footerHeading: "我的律师",
    footerAbout: "划时代的智库型法律科技系统，为您提供无可挑剔的安全诊断、公文起草以及尊享专属数字律师陪伴体验。",
    footerContacts: "快捷联络",
    footerWhatsApp: "WhatsApp 直连专线",
    footerEmail: "Email 企业服务部",
    footerLegalInfo: "© 2026 我的律师有限公司 版权所有。我们将依法履行客户信息及案情的绝对保密法定义务。",
    footerSecurityBadge: "满足 ISO/IEC 27001 信息安全标准 • 加密互联通道"
  }
};
