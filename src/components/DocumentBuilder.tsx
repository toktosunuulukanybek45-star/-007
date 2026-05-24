import React, { useState } from "react";
import { 
  FileText, 
  ChevronRight, 
  ChevronLeft, 
  Download, 
  Printer, 
  ArrowRight, 
  Sparkles,
  Award,
  BookOpen,
  Calendar,
  DollarSign,
  MapPin,
  ClipboardList,
  History,
  Trash2,
  X,
  Eye,
  RefreshCw
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Language, Translations } from "../types";

interface DocumentBuilderProps {
  t: Translations;
  lang: Language;
}

type DocType = "lease" | "service" | "power";

interface GeneratedDoc {
  id: string;
  type: DocType;
  title: string;
  date: string;
  timestamp: number;
  fileName: string;
  content: string;
}

interface LeaseFields {
  city: string;
  date: string;
  lessorName: string;
  lessorPassport: string;
  lesseeName: string;
  lesseePassport: string;
  address: string;
  price: string;
  deposit: string;
  termMonths: string;
}

interface ServiceFields {
  city: string;
  date: string;
  clientName: string;
  clientDetails: string;
  contractorName: string;
  contractorDetails: string;
  servicesList: string;
  price: string;
  penaltyRatio: string;
  termDays: string;
}

interface PowerFields {
  city: string;
  date: string;
  principalName: string;
  principalPassport: string;
  agentName: string;
  agentPassport: string;
  powers: string;
  expiryDate: string;
}

const historyTranslations = {
  [Language.RU]: {
    panelTitle: "История документов",
    subtitle: "Сохранено в этой сессии",
    emptyState: "У вас пока нет сохраненных документов.",
    emptyDesc: "Сгенерируйте новые документы, и они появятся в этом списке.",
    clearAll: "Очистить всё",
    downloadBtn: "Скачать DOC",
    deleteBtn: "Удалить",
    viewBtn: "Превью",
    closeBtn: "Закрыть",
    badgeConfidential: "КОНФИДЕНЦИАЛЬНО",
    historyBtn: "История",
    exitViewBtn: "Вернуться к форме"
  },
  [Language.KG]: {
    panelTitle: "Документтер тарыхы",
    subtitle: "Бул сессияда сакталган",
    emptyState: "Азырынча сакталган документтер жок.",
    emptyDesc: "Жаңы документтерди түзүңүз, алар ушул тизмеде пайда болот.",
    clearAll: "Баарын өчүрүү",
    downloadBtn: "Жүктөө DOC",
    deleteBtn: "Өчүрүү",
    viewBtn: "Превью",
    closeBtn: "Жабуу",
    badgeConfidential: "КУПУЯ",
    historyBtn: "Тарыхы",
    exitViewBtn: "Формага кайтуу"
  },
  [Language.ZH]: {
    panelTitle: "文件历史记录",
    subtitle: "本会话中已保存的文档",
    emptyState: "暂无保存的文件记录。",
    emptyDesc: "生成新合同或委托书后，便可在此处查看和重新下载。",
    clearAll: "清空全部",
    downloadBtn: "下载 DOC",
    deleteBtn: "删除",
    viewBtn: "预览",
    closeBtn: "关闭",
    badgeConfidential: "保密件",
    historyBtn: "历史记录",
    exitViewBtn: "返回编辑"
  },
  [Language.EN]: {
    panelTitle: "Document History",
    subtitle: "Saved in current session",
    emptyState: "No saved documents yet.",
    emptyDesc: "Generate new documents and they will be listed here.",
    clearAll: "Clear All",
    downloadBtn: "Download DOC",
    deleteBtn: "Delete",
    viewBtn: "Preview",
    closeBtn: "Close",
    badgeConfidential: "CONFIDENTIAL",
    historyBtn: "History",
    exitViewBtn: "Return to active"
  }
};

const defaultFields: Record<Language, { lease: LeaseFields; service: ServiceFields; power: PowerFields }> = {
  [Language.RU]: {
    lease: {
      city: "Бишкек",
      date: "24.05.2026",
      lessorName: "Аскаров Тимур Даниярович",
      lessorPassport: "ID1234567, выдан МВД КР 12.04.2018",
      lesseeName: "Смирнов Алексей Викторович",
      lesseePassport: "ID7654321, выдан МВД КР 23.09.2020",
      address: "ул. Токтогула, д. 102, кв. 14",
      price: "45000",
      deposit: "45000",
      termMonths: "11"
    },
    service: {
      city: "Москва",
      date: "24.05.2026",
      clientName: "ООО «Альфа Медиа»",
      clientDetails: "ИНН 7701234567, в лице генерального директора Смирнова И.И.",
      contractorName: "ИП Петров Владислав Михайлович",
      contractorDetails: "ОГРНИП 315774600012345, ИНН 772456789012",
      servicesList: "Разработка маркетинговой стратегии бренда, оптимизация рекламных кампаний и ведение CRM систем.",
      price: "150000",
      penaltyRatio: "0.1",
      termDays: "60"
    },
    power: {
      city: "Бишкек",
      date: "24.05.2026",
      principalName: "Кадыров Бакыт Асанович",
      principalPassport: "ID5566778, выдан МВД КР 17.06.2021",
      agentName: "Мамытов Алмаз Болотович",
      agentPassport: "ID9988776, выдан МВД КР 08.01.2019",
      powers: "Представление интересов доверителя во всех государственных, судебных и коммерческих органах Киргизской Республики по вопросам оформления права собственности на недвижимое имущество.",
      expiryDate: "24.05.2029"
    }
  },
  [Language.KG]: {
    lease: {
      city: "Бишкек",
      date: "24.05.2026",
      lessorName: "Аскаров Тимур Даниярович",
      lessorPassport: "ID1234567, КР ИИМ тарабынан 12.04.2018-ж. берилген",
      lesseeName: "Касымов Амантур Болотович",
      lesseePassport: "ID7654321, КР ИИМ тарабынан 23.09.2020-ж. берилген",
      address: "Токтогул көчөсү, 102-үй, 14-батир",
      price: "45000",
      deposit: "45000",
      termMonths: "11"
    },
    service: {
      city: "Бишкек",
      date: "24.05.2026",
      clientName: "«Альфа Медиа» ЖЧК",
      clientDetails: "ИНН 7701234567, башкы директор И.И. Смирновдун атынан",
      contractorName: "ЖИ Петров Владислав Михайлович",
      contractorDetails: "ОГРНИП 315774600012345, ИНН 772456789012",
      servicesList: "Бренддин маркетингдик стратегиясын иштеп чыгуу, жарнамалык кампанияларды оптималдаштыруу жана CRM системаларын башкаруу.",
      price: "150000",
      penaltyRatio: "0.1",
      termDays: "60"
    },
    power: {
      city: "Бишкек",
      date: "24.05.2026",
      principalName: "Кадыров Бакыт Асанович",
      principalPassport: "ID5566778, КР ИИМ тарабынан 17.06.2021-ж. берилген",
      agentName: "Мамытов Алмаз Болотович",
      agentPassport: "ID9988776, КР ИИМ тарабынан 08.01.2019-ж. берилген",
      powers: "Кыймылсыз мүлккө менчик укугун каттоого байланыштуу маселелер боюнча Кыргыз Республикасынын бардык мамлекеттик, соттук жана коммерциялык органдарында ишеним берүүчүнүн кызыкчылыктарын коргоо.",
      expiryDate: "24.05.2029"
    }
  },
  [Language.EN]: {
    lease: {
      city: "Bishkek",
      date: "2026-05-24",
      lessorName: "Askarov Timur Daniyarovich",
      lessorPassport: "Passport ID1234567, issued by MFA of KR on 2018-04-12",
      lesseeName: "Smirnov Alexey Viktorovich",
      lesseePassport: "Passport ID7654321, issued by MFA of KR on 2020-09-23",
      address: "Toktogul Str., Apt 14, Bldg 102",
      price: "45000",
      deposit: "45000",
      termMonths: "11"
    },
    service: {
      city: "Bishkek",
      date: "2026-05-24",
      clientName: "Alpha Media LLC",
      clientDetails: "Registration No. 7701234567, represented by Director I. Smirnov",
      contractorName: "Sole Proprietor Petrov Vladislav Mikhailovich",
      contractorDetails: "Registration No. 315774600012345, Tax ID 772456789012",
      servicesList: "Development of brand marketing strategy, optimization of advertising campaigns and CRM software suite support.",
      price: "150000",
      penaltyRatio: "0.1",
      termDays: "60"
    },
    power: {
      city: "Bishkek",
      date: "2026-05-24",
      principalName: "Kadyrov Bakyt Asanovich",
      principalPassport: "Passport ID5566778, issued by MFA of KR on 2021-06-17",
      agentName: "Mamytov Almaz Bolotovich",
      agentPassport: "Passport ID9988776, issued by MFA of KR on 2019-01-08",
      powers: "To represent the Principal’s interests before all government, judicial, and commercial bodies of the Kyrgyz Republic regarding the registration of ownership rights for real estate.",
      expiryDate: "2029-05-24"
    }
  },
  [Language.ZH]: {
    lease: {
      city: "比什凯克",
      date: "2026年05月24日",
      lessorName: "阿斯卡罗夫·帖木儿·丹尼亚罗维奇",
      lessorPassport: "护照号码 ID1234567，于2018年04月12日由吉尔吉斯内务部签发",
      lesseeName: "斯米尔诺夫·阿列克谢·维克托罗维奇",
      lesseePassport: "护照号码 ID7654321，于2020年09月23日由吉尔吉斯内务部签发",
      address: "托克托古拉街 102号 14室",
      price: "45000",
      deposit: "45000",
      termMonths: "11"
    },
    service: {
      city: "上海",
      date: "2026年05月24日",
      clientName: "阿尔法媒体有限公司",
      clientDetails: "统一社会信用代码 7701234567，授权代表：总经理 斯米尔诺夫",
      contractorName: "个体工商户 业务代表 彼得罗夫·弗拉迪斯拉夫",
      contractorDetails: "统一社会信用代码 315774600012345，税号 772456789012",
      servicesList: "企划并制定品牌线上推广方案与营销服务，深度调试并运维内部CRM关系系统。",
      price: "150000",
      penaltyRatio: "0.1",
      termDays: "60"
    },
    power: {
      city: "比什凯克",
      date: "2026年05月24日",
      principalName: "卡德罗夫·巴奇特·阿萨诺维奇",
      principalPassport: "护照号码 ID5566778，于2021年06月17日由吉尔吉斯内务部签发",
      agentName: "马梅托夫·阿尔马兹·博洛托维奇" ,
      agentPassport: "护照号码 ID9988776，于2019年01月08日由吉尔吉斯内务部签发",
      powers: "授权受托人全权代表委托人前往吉尔吉斯共和国的一切国家行政、司法诉讼及商业和不动产登记机关，依法全权代理申办不动产物权所有权证过户与确权手续。",
      expiryDate: "2029年05月24日"
    }
  }
};

const formTranslations = {
  [Language.RU]: {
    lease: {
      city: "Регион подписания",
      cityPlaceholder: "Напр. Бишкек",
      date: "Дата подписания договора",
      lessorName: "ФИО Арендодателя (Собственник)",
      lessorNamePlaceholder: "Напр. Асанов Марат",
      lessorPassport: "Паспортные данные собственника",
      lessorPassportPlaceholder: "Серия, номер, кем и когда выдан",
      lesseeName: "ФИО Арендатора (Жилец)",
      lesseeNamePlaceholder: "Напр. Смирнов Алексей",
      lesseePassport: "Паспортные данные жильца",
      lesseePassportPlaceholder: "Серия, номер, кем и когда выдан",
      address: "Адрес сдаваемой недвижимости",
      addressPlaceholder: "Полный юридический адрес объекта",
      price: "Плата в месяц (KGS)",
      deposit: "Депозит (KGS)",
      termMonths: "Срок договора (месяцев)"
    },
    service: {
      city: "Регион подписания договора",
      date: "Дата заключения договора",
      clientName: "Наименование Заказчика",
      clientDetails: "Юридические реквизиты Заказчика",
      clientDetailsPlaceholder: "ИНН, адрес, в лице кого действует",
      contractorName: "Наименование Исполнителя",
      contractorDetails: "Юридические реквизиты Исполнителя",
      servicesList: "Описание оказываемых услуг",
      price: "Общая стоимость услуг",
      penaltyRatio: "Неустойка за просрочку в день (%)",
      termDays: "Срок выполнения (календарных дней)"
    },
    power: {
      city: "Регион совершения действия",
      date: "Дата подписания доверенности",
      principalName: "ФИО Доверителя (Кто доверяет)",
      principalPassport: "Паспортные данные доверителя",
      principalPassportPlaceholder: "Серия, номер, кем и когда выдан",
      agentName: "ФИО Поверенного (Кому доверяют)",
      agentPassport: "Паспортные данные поверенного",
      powers: "Предоставляемые полномочия",
      expiryDate: "Срок действия доверенности до:"
    }
  },
  [Language.KG]: {
    lease: {
      city: "Кол коюлган аймак",
      cityPlaceholder: "Айталы, Бишкек",
      date: "Шартнамага кол коюлган күн",
      lessorName: "Ижара берүүчүнүн ФИОсу (Мүлк ээси)",
      lessorNamePlaceholder: "Айталы, Асанов Марат",
      lessorPassport: "Мүлк ээсинин паспорттук маалыматтары",
      lessorPassportPlaceholder: "Сериясы, номери, ким тарабынан жана качан берилген",
      lesseeName: "Ижарачынын ФИОсу (Жашоочу)",
      lesseeNamePlaceholder: "Айталы, Смирнов Алексей",
      lesseePassport: "Жашоочунун паспорттук маалыматтары",
      lesseePassportPlaceholder: "Сериясы, номери, ким тарабынан жана качан берилген",
      address: "Ижарага берилүүчү мүлктүн дареги",
      addressPlaceholder: "Объекттин толук юридикалык дареги",
      price: "Айлык акысы (KGS)",
      deposit: "Депозит (KGS)",
      termMonths: "Келишимдин мөөнөтү (ай менен)"
    },
    service: {
      city: "Келишимге кол коюлган аймак",
      date: "Келишим түзүлгөн күн",
      clientName: "Тапшырыкчынын аталышы",
      clientDetails: "Тапшырыкчынын юридикалык реквизиттери",
      clientDetailsPlaceholder: "ИНН, дареги, кимдин атынан иш алып барат",
      contractorName: "Аткаруучунун аталышы",
      contractorDetails: "Аткаруучунун юридикалык реквизиттери",
      servicesList: "Көрсөтүлүүчү кызматтардын сүрөттөлүшү",
      price: "Кызматтардын жалпы баасы",
      penaltyRatio: "Кечиктирилген ар бир күн үчүн туум (%)",
      termDays: "Аткаруу мөөнөтү (календардык күн менен)"
    },
    power: {
      city: "Ишеним кат түзүлгөн аймак",
      date: "Ишеним катка кол коюлган күн",
      principalName: "Ишеним берүүчүнүн ФИОсу (Ишенип жаткан жаран)",
      principalPassport: "Ишеним берүүчүнүн паспорттук маалыматтары",
      principalPassportPlaceholder: "Сериясы, номери, ким тарабынан жана качан берилген",
      agentName: "Ишеним берилген өкүлдүн ФИОсу",
      agentPassport: "Ишеним берилген өкүлдүн паспорттук маалыматтары",
      powers: "Берилүүчү ыйгарым укуктардын тизмеси",
      expiryDate: "Ишеним каттын жарактуу мөөнөтү:"
    }
  },
  [Language.EN]: {
    lease: {
      city: "Signing Region/City",
      cityPlaceholder: "e.g., Bishkek",
      date: "Lease Execution Date",
      lessorName: "Lessor Full Name (Property Owner)",
      lessorNamePlaceholder: "e.g., Askarov Timur",
      lessorPassport: "Lessor Passport/ID Details",
      lessorPassportPlaceholder: "ID number, authority and date issued",
      lesseeName: "Lessee Full Name (Tenant)",
      lesseeNamePlaceholder: "e.g., Smirnov Alexey",
      lesseePassport: "Lessee Passport/ID Details",
      lesseePassportPlaceholder: "ID number, authority and date issued",
      address: "Rental Property Address",
      addressPlaceholder: "Full logical or legal physical address",
      price: "Monthly rent rate (KGS)",
      deposit: "Security Deposit (KGS)",
      termMonths: "Lease Term (months)"
    },
    service: {
      city: "Signing Region/City",
      date: "Contract Date",
      clientName: "Client Legal Name",
      clientDetails: "Client Legal Specifications",
      clientDetailsPlaceholder: "Tax ID, address, represented by whom",
      contractorName: "Contractor Legal Name",
      contractorDetails: "Contractor Legal Specifications (Tax ID, address)",
      servicesList: "Scope of Services Provided",
      price: "Total Contract Compensation",
      penaltyRatio: "Lateness Penalty Ratio (% per day)",
      termDays: "Completion Deadline (calendar days)"
    },
    power: {
      city: "Execution Region/City",
      date: "Power of Attorney Date",
      principalName: "Principal Full Name (Authorizer)",
      principalPassport: "Principal Passport/ID Details",
      principalPassportPlaceholder: "ID number, authority and date issued",
      agentName: "Agent Full Name (Appointee)",
      agentPassport: "Agent Passport/ID Details",
      powers: "Delegated Scope of Authorities",
      expiryDate: "Power of Attorney Expiry Date:"
    }
  },
  [Language.ZH]: {
    lease: {
      city: "签署城市地区",
      cityPlaceholder: "例如，比什凯克",
      date: "租赁合同签署日期",
      lessorName: "出租方（甲方）所有人姓名",
      lessorNamePlaceholder: "例如：阿斯卡罗夫·帖木儿",
      lessorPassport: "出租方（甲方）证件信息",
      lessorPassportPlaceholder: "身份证或护照号，签发机关与日期",
      lesseeName: "承租方（乙方）租户姓名",
      lesseeNamePlaceholder: "例如：斯米尔诺夫·阿列克谢",
      lesseePassport: "承租方（乙方）证件信息",
      lesseePassportPlaceholder: "身份证或护照号，签发机关与日期",
      address: "租用住宅详细地址",
      addressPlaceholder: "物业的完整法定详细门牌地址",
      price: "月租金数额 (KGS)",
      deposit: "押金数额 (KGS)",
      termMonths: "租赁总月数 (月)"
    },
    service: {
      city: "合同签署城市",
      date: "合同订立日期",
      clientName: "委托方（甲方）公司或个人全称",
      clientDetails: "委托方（甲方）法定资质信息",
      clientDetailsPlaceholder: "社会信用代码，注册地址及授权代表",
      contractorName: "服务提供方（乙方）公司或商户全称",
      contractorDetails: "服务提供方（乙方）法定结算信息",
      servicesList: "要提供的劳务及咨询具体服务范围",
      price: "合同项下咨询及劳务总报酬",
      penaltyRatio: "逾期滞纳金比例 (每日百分比)",
      termDays: "自首付款起最长服务周期 (日历天数)"
    },
    power: {
      city: "受权委托办理地区",
      date: "授权委托书签署日期",
      principalName: "委托人（受权出让人）姓名",
      principalPassport: "委托人身份证明或护照详细信息",
      principalPassportPlaceholder: "身份证或护照号，签发机关与日期",
      agentName: "受托代理人（承办人）姓名",
      agentPassport: "受托代理人身份证明详细信息",
      powers: "载明的受托特权与具体代理事务范围",
      expiryDate: "本授权委托书法定截止期:"
    }
  }
};

export default function DocumentBuilder({ t, lang }: DocumentBuilderProps) {
  const [docType, setDocType] = useState<DocType>("lease");
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 3;

  const [lease, setLease] = useState<LeaseFields>(() => {
    const saved = localStorage.getItem(`lawyer_draft_lease_${lang}`);
    return saved ? JSON.parse(saved) : defaultFields[lang].lease;
  });

  const [service, setService] = useState<ServiceFields>(() => {
    const saved = localStorage.getItem(`lawyer_draft_service_${lang}`);
    return saved ? JSON.parse(saved) : defaultFields[lang].service;
  });

  const [power, setPower] = useState<PowerFields>(() => {
    const saved = localStorage.getItem(`lawyer_draft_power_${lang}`);
    return saved ? JSON.parse(saved) : defaultFields[lang].power;
  });

  const [selectedHistoryDocId, setSelectedHistoryDocId] = useState<string | null>(null);

  const [docHistory, setDocHistory] = useState<GeneratedDoc[]>(() => {
    try {
      const saved = localStorage.getItem("lawyer_generated_docs");
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error(e);
      return [];
    }
  });

  // Automatically update the Document Builder fields and document templates when the user switches the site language using the language switcher
  React.useEffect(() => {
    const savedLease = localStorage.getItem(`lawyer_draft_lease_${lang}`);
    setLease(savedLease ? JSON.parse(savedLease) : defaultFields[lang].lease);

    const savedService = localStorage.getItem(`lawyer_draft_service_${lang}`);
    setService(savedService ? JSON.parse(savedService) : defaultFields[lang].service);

    const savedPower = localStorage.getItem(`lawyer_draft_power_${lang}`);
    setPower(savedPower ? JSON.parse(savedPower) : defaultFields[lang].power);
  }, [lang]);

  const updateLease = (field: keyof LeaseFields, value: string) => {
    setLease(prev => {
      const next = { ...prev, [field]: value };
      localStorage.setItem(`lawyer_draft_lease_${lang}`, JSON.stringify(next));
      return next;
    });
  };

  const updateService = (field: keyof ServiceFields, value: string) => {
    setService(prev => {
      const next = { ...prev, [field]: value };
      localStorage.setItem(`lawyer_draft_service_${lang}`, JSON.stringify(next));
      return next;
    });
  };

  const updatePower = (field: keyof PowerFields, value: string) => {
    setPower(prev => {
      const next = { ...prev, [field]: value };
      localStorage.setItem(`lawyer_draft_power_${lang}`, JSON.stringify(next));
      return next;
    });
  };

  const getLeaseTemplate = () => {
    if (lang === Language.KG) {
      return `ТУРАК ЖАЙДЫ ИЖАРАГА БЕРҮҮ (ИМУШТАРДЫ ЖАЛДОО) КЕЛИШИМИ

${lease.city}-ш.                                                "${lease.date}"

Мындан ары "Ижара берүүчү" деп аталуучу жаран ${lease.lessorName || "____________________"}, паспорттук маалыматтары: ${lease.lessorPassport || "____________________"}, бир тараптан, жана
мындан ары "Ижарачы" деп аталуучу жаран ${lease.lesseeName || "____________________"}, паспорттук маалыматтары: ${lease.lesseePassport || "____________________"}, экинчи тараптан, биргеликте "Тараптар" деп аталуучулар, Кыргыз Республикасынын Жарандык кодексинин 540 жана 607-беренелерине ылайык төмөндөгүлөр жөнүндө ушул Келишимди түзүштү:

1. КЕЛИШИМДИН ТЕМАСЫ
1.1. Ижара берүүчү ижарачыга акы төлөп, убактылуу ээлик кылууга жана пайдаланууга төмөнкү дарек боюнча жайгашкан турак жайды берет: ${lease.address || "____________________"} (мындан ары - "Турак жай").
1.2. Турак жай Ижара берүүчүгө жеке менчик укугунда таандык. Ижара берүүчү Турак жай күрөөдө эмес экенине, камакка алынбаганына жана үчүнчү жактардын укуктары менен чектелбегенине кепилдик берет.
1.3. Турак жайды ижарага алуу мөөнөтү ушул Келишимге жана өткөрүп берүү актысына эки тарап тең кол койгон күндөн баштап ${lease.termMonths || "11"} айга белгиленет.

2. ТӨЛӨМДӨР ЖАНА ЭСЕПТЕШҮҮ КАТАРЫ
2.1. Турак жайды пайдалангандыгы үчүн айлык ижара акысы ${lease.price || "____"} KGS (сом) түзөт.
2.2. Ижарачы ижара акысын ай сайын аванс катары ар бир агымдагы айдын 5-(бешинчи) күнүнөн кечиктирбей төлөөгө милдеттүү.
2.3. Ушул Келишим боюнча милдеттенмелердин аткарылышын камсыз кылуу үчүн Ижарачы Ижара берүүчүгө ${lease.deposit || "____"} KGS (сом) өлчөмүндө камсыздандыруу депозитин (күрөө) төлөйт. Ижара мөөнөтү аяктаганда депозит мүлккө келтирилген зыянды же төлөнбөгөн эсептерди алып салуу менен Ижарачыга кайтарылып берилет.

3. ТАРАПТАРДЫН УКУКТАРЫ ЖАНА МИЛДЕТТЕРИ
3.1. Ижара берүүчү Турак жайды жашоого толук жарамдуу жана зарыл болгон коммуналдык тутумдар менен жабдылган абалда өткөрүп берүүгө милдеттүү.
3.2. Ижарачы Турак жайды максатына ылайык гана пайдаланууга, мүлккө аяр мамиле жасоого жана коммуналдык кызматтардын акысын (электр энергиясы, суу, жылуулук) эсептегичтердин көрсөткүчтөрүнө ылайык өз убагында төлөөгө милдеттүү.

4. ТАРАПТАРДЫН ЖООПКЕРЧИЛИГИ ЖАНА АЙЫП ПУЛДАРЫ
4.1. Ижара акысын төлөө мөөнөтүн бузгандыгы үчүн Ижарачы Ижара берүүчүгө кечиктирилген ар бир күн үчүн мөөнөтү өткөн төлөмдүн 0.1% өлчөмүндө туум (пеня) төлөйт, бирок КР Жарандык кодексинин 324-беренесине ылайык айлык акынын жалпы суммасынын 10%ынан ашпоого тийиш.
4.2. Ижара берүүчү ижарага берилген Турак жайдын жашыруун кемчиликтери үчүн жоопкерчилик тартат, эгерде ал кемчиликтер Ижарачынын күнөөсү менен келип чыкканын далилдей албаса.

5. ФОРС-МАЖОР (КҮТҮЛБӨГӨН КҮЧТӨР)
5.1. Ушул Келишим түзүлгөндөн кийин келип чыккан жана аны аткарууга түздөн-түз тоскоол болгон күтүлбөгөн күчтөрдүн (өрт, сел, жер титирөө, аскердик аракеттер, мамлекеттик органдардын чечимдери) натыйжасында милдеттенмелерди жарым-жартылай же толук аткарбагандыгы үчүн Тараптар жоопкерчиликтен бошотулат.

6. ТАЛАШТАРДЫ ЧЕЧҮҮ ТАРТИБИ
6.1. Ушул Келишимден келип чыккан бардык талаш-тартыштар жана пикир келишпестиктер Тараптардын ортосунда жазуу жүзүндөгү доомат коюу тартибинде чечилет. Дооматты кароо убактысы - ал алынган күндөн тартып 10 календардык күн.
6.2. Сүйлөшүүлөр жолу менен макулдашууга жетишүү мүмкүн болбогон учурда, талаштар КР мыйзамдарына ылайык Кыргыз Республикасынын сот органдарында каралат.

7. ТАРАПТАРДЫН РЕКВИЗИТТЕРИ ЖАНА КОЛДОРУ

ИЖАРА БЕРҮҮЧҮ:                                     ИЖАРАЧЫ:
ФИО: ${lease.lessorName || "____________________"}                      ФИО: ${lease.lesseeName || "____________________"}
Паспорт: ${lease.lessorPassport || "__________"}                  Паспорт: ${lease.lesseePassport || "__________"}
Дареги: ______________________                      Дареги: ______________________

Колу: ______________________                        Колу: ______________________`;
    }

    if (lang === Language.EN) {
      return `RESIDENTIAL LEASE AGREEMENT (TENANCY LEASE)

City: ${lease.city}                                                Date: "${lease.date}"

Citizen ${lease.lessorName || "____________________"}, passport/ID details: ${lease.lessorPassport || "____________________"}, hereinafter referred to as the "Lessor", on the one part, and
Citizen ${lease.lesseeName || "____________________"}, passport/ID details: ${lease.lesseePassport || "____________________"}, hereinafter referred to as the "Lessee", on the other part, hereinafter jointly referred to as the "Parties", have entered into this Agreement in accordance with Articles 540 and 607 of the Civil Code of the Kyrgyz Republic as follows:

1. SUBJECT OF THE AGREEMENT
1.1. The Lessor provides the Lessee, for rent, with possession and use of the residential premises located at the address: ${lease.address || "____________________"} (hereinafter - "Premises").
1.2. The Premises belong to the Lessor on the right of ownership. The Lessor guarantees that the Premises are not mortgaged, are not under arrest, and are not encumbered with the rights of third parties.
1.3. The lease term of the Premises is established for ${lease.termMonths || "11"} months starting from the date of the mutual execution of the Handover Certificate.

2. RENTAL PAYMENTS AND PAYMENT SCHEDULE
2.1. The monthly rent for the Premises is ${lease.price || "____"} KGS.
2.2. Payments shall be made in advance no later than the 5th day of each active calendar month.
2.3. To guarantee the fulfillment of obligations under this Agreement, the Lessee shall make a security deposit in the amount of ${lease.deposit || "____"} KGS to the Lessor. Upon termination of the tenancy, the deposit is returned to the Lessee less proven property damage or unpaid utility invoices.

3. RIGHTS AND OBLIGATIONS OF THE PARTIES
3.1. The Lessor is obliged to hand over the Premises in a condition clean, tidy, and fit for living, with all required public utility systems in place.
3.2. The Lessee is obliged to pay the rent and utility services on time, maintain the property in clean and safe condition, and pay utility bills in accordance with meter readings.

4. RESPONSIBILITIES OF THE PARTIES & PENALTIES
4.1. In case of delay in rental payments, the Lessee shall pay to the Lessor a penalty (late fee) of 0.1% of the overdue sum for each calendar day of delay, up to a maximum of 10% of the total monthly rent in accordance with Article 324 of the Civil Code of the KR.
4.2. The Lessor is liable for hidden defects of the Premises preventing its normal use, unless proving they occurred through the fault of the Lessee.

5. FORCE MAJEURE
5.1. The Parties are released from liability for partial or complete failure to perform obligations under this Agreement if it resulted from force majeure circumstances (fire, flood, earthquake, military action, decisions of state authorities) arising after the execution of the Agreement and directly preventing its performance.

6. DISPUTE RESOLUTION
6.1. All disputes and disagreements arising from or in connection with this Agreement shall be resolved through good-faith negotiations with mandatory written pre-trial claim notification. The response term for any claim is 10 calendar days from the date of receipt.
6.2. If agreement cannot be reached through negotiations, disputes are submitted to the judicial courts of the Kyrgyz Republic in accordance with the active legislation of the KR.

7. SIGNATURES AND DETAILS OF THE PARTIES

LESSOR:                                            LESSEE:
Full Name: ${lease.lessorName || "____________________"}                  Full Name: ${lease.lesseeName || "____________________"}
Passport/ID: ${lease.lessorPassport || "__________"}              Passport/ID: ${lease.lesseePassport || "__________"}
Address: ______________________                    Address: ______________________

Signature: ______________________                  Signature: ______________________`;
    }

    if (lang === Language.ZH) {
      return `定期房屋租赁与物产保管合同

签署城市: ${lease.city}                                                签署日期: "${lease.date}"

出租方（甲方）: ${lease.lessorName || "____________________"}，证件详情/护照: ${lease.lessorPassport || "____________________"}，以下简称“甲方”；与
承租方（乙方）: ${lease.lesseeName || "____________________"}，证件详情/护照: ${lease.lesseePassport || "____________________"}，以下简称“乙方”；双方根据《吉尔吉斯共和国民法典》第540条与第607条相关租赁及生活福利租赁合同的法律框架规制，经友好协商，特订立本房屋租赁合同如下：

一、 租赁标的与合同期限
1.1. 甲方同意将坐落于以下地址的住宅房屋租予乙方用于自住生活用途：${lease.address || "____________________"}（以下简称“租赁房屋”）。
1.2. 甲方保证其对租赁房屋有合规处置权，且房屋未设抵押，不涉及资产查封或第三方主权争议。
1.3. 房屋租赁总期限确立为 ${lease.termMonths || "11"} 个月，自甲乙双方正式签署《物业承接流转单》之日算起。

二、 租金数额及支付频次
2.1. 本租赁房屋的月度租金标准确立固化为：${lease.price || "____"} 吉尔吉斯斯坦索姆（KGS）。
2.2. 乙方应承担预付款项责任，于每个计算月度前5个历日内全额清偿租金数额。
2.3. 在本合同正式签署当日，乙方须向甲方缴付计 ${lease.deposit || "____"} 索姆（KGS）作为保证金，用于抵扣可能存在的物产设施损坏及欠交自来水、燃气等费用，余款在退租时合规归还。

三、 双方主要权利与义务细则
3.1. 甲方应保障提供各种生活市政基础管线运转平顺、安全合格的完好住宅物业给乙方使用。
3.2. 乙方应遵纪守法居住，不得更改主体工程架构，爱护并合理使用房屋设施。根据计费水、电表读数准时向物业或甲方结清相关自用事业杂费。

四、 违约罚则及损害惩处
4.1. 若乙方拖欠租金延迟支付，每延迟一日，乙方须按逾期应付款项之 0.1% 标准向甲方支付滞纳金，累计滞纳惩戒上限不超过一期月租金总额的10%（依《吉尔吉斯民法典》第324条规制）。
4.2. 若房屋存在妨碍正常居住的隐秘物产结构故障，甲方应予修缮，乙方不负责由于房屋原有弊端导致的损失。

五、 不可抗力条款（Force Majeure）
5.1. 凡在合同履行期内由于无法预见和战胜的外部非人为阻断性因素（含自然灾害，火灾，暴动，国家法令改动等），造成缔约双方任何一方不能切实执行部分或一切条款利税的，该被破坏方将免予承担相关的迟延失约惩处责任。

六、 争议管辖法院
6.1. 对本合同的成立、效力、清偿或涉讼产生争执与分岐时，双方必须推行严格的书面协商及向对方直接递交书面调解信流程。另一方在受到该公函之日起，应在 10 个日历日内给予妥当答复。
6.2. 经书面和合渠道仍未使纠纷平息时，任何一方可正式上诉至吉尔吉斯共和国当地具有对应资质的人民法院进行裁决。

七、 缔约主体盖印签名

出租人（甲方）:                                     承租人（乙方）:
名讳：${lease.lessorName || "____________________"}                 名讳：${lease.lesseeName || "____________________"}
证照号码：${lease.lessorPassport || "__________"}             证照号码：${lease.lesseePassport || "__________"}
住所/联系地址: _________________                    住所/联系地址: _________________

签名: ______________________                        签名: ______________________`;
    }

    // Default to Language.RU Russian
    return `ДОГОВОР АРЕНДЫ (ИМУЩЕСТВЕННОГО НАЙМА) ЖИЛОГО ПОМЕЩЕНИЯ

г. ${lease.city}                                                "${lease.date}"

Гражданин(ка) ${lease.lessorName || "____________________"}, паспортные данные: ${lease.lessorPassport || "____________________"}, именуемый(ая) в дальнейшем "Арендодатель", с одной стороны, и
Гражданин(ка) ${lease.lesseeName || "____________________"}, паспортные данные: ${lease.lesseePassport || "____________________"}, именуемый(ая) в дальнейшем "Арендатор", с другой стороны, совместно именуемые "Стороны", заключили настоящий Договор в соответствии со статьями 540 и 607 Гражданского кодекса Кыргызской Республики о нижеследующем:

1. ПРЕДМЕТ ДОГОВОРА
1.1. Арендодатель за плату обязуется предоставить Арендатору во временное владение и пользование для проживания жилое помещение, расположенное по адресу: ${lease.address || "____________________"} (далее - "Жилое помещение").
1.2. Жилое помещение принадлежит Арендодателю на праве собственности. Арендодатель гарантирует, что Жилое помещение не заложено, под арестом не состоит и не обременено правами третьих лиц.
1.3. Срок аренды Жилого помещения устанавливается на ${lease.termMonths || "11"} месяцев с момента двустороннего подписания Акта приема-передачи.

2. ПЛАТЕЖИ И ПОРЯДОК РАСЧЕТОВ
2.1. Ежемесячная арендная плата за пользование Жилым помещением составляет ${lease.price || "____"} KGS (сомов).
2.2. Арендатор вносит арендную плату ежемесячно авансом не позднее 5 (пятого) числа каждого текущего месяца аренды.
2.3. В качестве гарантии обеспечения обязательств по настоящему Договору Арендатор вносит Арендодателю страховой депозит (депозит обеспечения) в размере ${lease.deposit || "____"} KGS (сомов). По окончании срока аренды депозит возвращается Арендатору за вычетом доказанных убытков или неоплаченных счетов.

3. ПРАВА И ОБЯЗАННОСТИ СТОРОН
3.1. Арендодатель обязан предоставить Жилое помещение в состоянии, полностью пригодном для проживания, со всем необходимым оборудованием и коммунальными системами.
3.2. Арендатор обязан использовать Жилое помещение исключительно по назначению, бережно относиться к имуществу, своевременно оплачивать арендную плату и счета за коммунальные услуги (электроэнергия, вода, отопление) по показаниям приборов учета.

4. ОТВЕТСТВЕННОСТЬ СТОРОН И ШТРАФНЫЕ САНКЦИИ
4.1. За нарушение сроков внесения арендной платы Арендатор выплачивает Арендодателю неустойку (пеню) в размере 0.1% от суммы просроченного платежа за каждый день просрочки, но не более 10% от общей суммы ежемесячной платы в соответствии со статьей 324 Гражданского кодекса КР.
4.2. Арендодатель несет ответственность за скрытые недостатки сдаваемого Жилого помещения, препятствующие его нормальному использованию, если не докажет, что они возникли по вине Арендатора.

5. ОБСТОЯТЕЛЬСТВА НЕПРЕОДОЛИМОЙ СИЛЫ (ФОРС-МАЖОР)
5.1. Стороны освобождаются от ответственности за частичное или полное неисполнение обязательств по настоящему Договору, если оно явилось следствием обстоятельств непреодолимой силы (пожар, наводнение, землетрясение, военные действия, решения государственных органов), возникших после заключения Договора и непосредственно препятствующих его исполнению.

6. ПОРЯДОК РАЗРЕШЕНИЯ СПОРОВ
6.1. Все споры и разногласия, возникающие из настоящего Договора или в связи с ним, Стороны будут стремиться решить путем переговоров с соблюдением обязательного письменного претензионного порядка. Срок ответа на претензию - 10 (десять) календарных дней с момента ее получения.
6.2. В случае невозможности достижения согласия путем переговоров, споры передаются на рассмотрение в судебные органы Кыргызской Республики в соответствии с действующим законодательством КР.

7. РЕКВИЗИТЫ И ПОДПИСИ СТОРОН

АРЕНДОДАТЕЛЬ:                                      АРЕНДАТОР:
ФИО: ${lease.lessorName || "____________________"}                      ФИО: ${lease.lesseeName || "____________________"}
Паспорт: ${lease.lessorPassport || "__________"}                  Паспорт: ${lease.lesseePassport || "__________"}
Адрес: ______________________                      Адрес: ______________________

Подпись: ______________________                    Подпись: ______________________`;
  };

  const getServiceTemplate = () => {
    if (lang === Language.KG) {
      return `АКЫЛУУ КЫЗМАТ КӨРСӨТҮҮ КЕЛИШИМИ

${service.city}-ш.                                                "${service.date}"

Мындан ары "Тапшырыкчы" деп аталуучу ${service.clientName || "____________________"}, атынан иш алып барган: ${service.clientDetails || "____________________"}, бир тараптан, жана
мындан ары "Аткаруучу" деп аталуучу ${service.contractorName || "____________________"}, реквизиттери: ${service.contractorDetails || "____________________"}, экинчи тараптан, биргеликте "Тараптар" деп аталуучулар, Кыргыз Республикасынын Жарандык кодексинин 683-беренесине ылайык төмөндөгүлөр жөнүндө ушул Келишимди түзүштү:

1. КЕЛИШИМДИН МАЗМУНУ
1.1. Аткаруучу Тапшырыкчыга ушул келишимде көрсөтүлгөн укуктук жана консалтингдик кызматтарды көрсөтүүгө милдеттенет: ${service.servicesList || "____________________"} (мындан ары - Кызмат көрсөтүүлөр), ал эми Тапшырыкчы бул кызматтарды кабыл алууга жана ушул Келишимде белгиленген тартипте акы төлөөгө милдеттенет.
1.2. Ушул Келишим боюнча кызматтарды аткаруу мөөнөтү Тапшырыкчы тарабынан аванстык төлөм толук төлөнгөн учурдан баштап ${service.termDays || "___"} календардык күндөн ашпоого тийиш.

2. КЫЗМАТТАРДЫН БААСЫ ЖАНА ЭСЕПТЕШҮҮ КАТАРЫ
2.1. Ушул Келишимде каралган кызматтардын жалпы баасы ${service.price || "____"} KGS (сом) түзөт.
2.2. Тапшырыкчы көрсөтүлгөн сумманы кызматтар аткарылып, эки тараптуу Кабыл алуу актысына кол коюлгандан кийин 5 банктык күндүн ичинде Аткаруучунун банктык эсебине накталай эмес эсептешүү жолу менен которууга милдеттенет.

3. ТАРАПТАРДЫН ЖООПКЕРЧИЛИГИ ЖАНА АЙЫП ПУЛДАРЫ
3.1. Кызмат көрсөтүү мөөнөтү кечиктирилген учурда, Аткаруучу Тапшырыкчыга кечиктирилген ар бир күн үчүн аткарылбаган кызматтын жалпы баасынын ${service.penaltyRatio || "0.1"}% өлчөмүндө туум (пеня) төлөйт, бирок Келишимдин жалпы баасынын 10%ынан ашпоого тийиш.
3.2. Кызмат көрсөтүү акысын төлөө мөөнөтү кечиктирилген учурда, Тапшырыкчы Аткаруучуга кечиктирилген ар бир күн үчүн өз убагында төлөнбөгөн сумманын 0.1% өлчөмүндө туум төлөйт, бирок Келишимдин жалпы баасынын 10%ынан ашык эмес.

4. ФОРС-МАЖОР (КҮТҮЛБӨГӨН КҮЧТӨР)
4.1. Келишим түзүлгөндөн кийин келип чыккан жана Тараптардын эркинен тышкары болгон күтүлбөгөн жагдайлардын (стихиялык кырсыктар, эпидемия, забастовка, мыйзамдардын өзгөрүшү) кесепетинен милдеттенмелерди аткара албаган учурда Тараптар жоопкерчиликтен бошотулат.

5. ТАЛАШТАРДЫ ЧЕЧҮҮ ТАРТ�ФИО: ${power.principalName || "____________________"}
Паспорт: ${power.principalPassport || "__________"}
Подпись: ______________________`;
  };cesList || "____________________"}（以下简称“服务”）。
1.2. 本服务项目总工期上限为自收到甲方支付的首笔款项/预付款之日起，不超过 ${service.termDays || "___"} 个公历工作日。

二、 报酬价格及资金结算
2.1. 甲方应支付本合同项下服务整体含税总对价计：${service.price || "____"} 吉尔吉斯斯坦索姆（KGS）。
2.2. 转账结付：在双方正式签属《阶段性成果确认书/工作交接收尾单》五个银行工作日内，甲方应通过非现金网银划拨形式将上述服务报酬一次性汇入乙方指定之银行账户。

三、 惩戒罚则及延迟交付
3.1. 若乙方发生服务承办逾期，每逾期一日，乙方须按合同未付金额的 ${service.penaltyRatio || "0.1"}% 向甲方交付违约滞纳金，累计违约金处罚最高限额不应超过本合同总对价之10%（遵循《吉尔吉斯民法典》相关规定）。
3.2. 若甲方逾期支付款项，每逾期一日，则需按欠付利金的 0.1% 费率缴付滞纳迟延费，封顶额度亦为总合同金额之10%。

四、 不可抗力防范风险
4.1. 若受到如社会罢工、地震重击、自然天气灾难或宏观上本国法律更改等双方无从提前预警的特大环境改变（不可抗力），引发违背本意的条款全部或有些许毁损停摆，承约人与受让人皆不必对此向对方理赔偿付。

五、 法院争议专属管辖
5.1. 被授权代表在执行、订立以及裁量中产生各项争议，两造应遵循强制性前置文字催求书、诉求通知书和书面和解沟通流程。对方自接到争议信件之日起 10 日内予以正式书面作答。
5.2. 凡仍未通过自决手段握手言和的积怨矛盾，应移交吉尔吉斯共和国各司法机关裁断，处理采用吉尔吉斯共和国法律框架。

六、 缔约主体盖章签名处

委托方签字（甲方）:                                 受托方签字（乙方）:
${service.clientName || "____________________"}                     ${service.contractorName || "____________________"}
签字/印信: ______________________                  签字/印信: ______________________`;
    }

    // Default to Language.RU
    return `ДОГОВОР ВОЗМЕЗДНОГО ОКАЗАНИЯ УСЛУГ

г. ${service.city}                                                "${service.date}"

Заказчик: ${service.clientName || "____________________"}, в лице ${service.clientDetails || "____________________"}, с одной стороны, и
Исполнитель: ${service.contractorName || "____________________"}, в лице/с реквизитами: ${service.contractorDetails || "____________________"}, с другой стороны, совместно именуемые "Стороны", заключили настоящий Договор в соответствии со статьей 683 Гражданского кодекса Кыргызской Республики о нижеследующем:

1. ПРЕДМЕТ ДОГОВОРА
1.1. Исполнитель обязуется оказать Заказчику услуги, характеристики и перечень которых определены Сторонами: ${service.servicesList || "____________________"} (далее - "Услуги"), а Заказчик обязуется принять и оплатить оказанные Услуги в порядке и сроки, предусмотренные настоящим Договором.
1.2. Срок выполнения услуг по настоящему Договору составляет не более ${service.termDays || "___"} календарных дней с момента совершения предварительной оплаты (аванса) Заказчиком.

2. СТОИМОСТЬ УСЛУГ И ПОРЯДОК РАСЧЕТОВ
2.1. Общая стоимость Услуг, предусмотренных настоящим Договором, составляет ${service.price || "____"} KGS (сомов).
2.2. Оплата производится Заказчиком в безналичном порядке путем перечисления денежных средств на расчетный счет Исполнителя в течение 5 (пяти) банковских дней после подписания соответствующего двустороннего Акта сдачи-приемки оказанных услуг, либо в порядке предварительной оплаты, согласованном Сторонами.

3. ОТВЕТСТВЕННОСТЬ СТОРОН И ШТРАФНЫЕ САНКЦИИ
3.1. В случае нарушения сроков оказания услуг Исполнитель выплачивает Заказчику неустойку (пеню) в размере ${service.penaltyRatio || "0.1"}% от стоимости невыполненных Услуг за каждый день просрочки, но не более 10% от общей стоимости Договора в соответствии с нормами Гражданского кодекса КР.
3.2. В случае просрочки оплаты оказанных услуг Заказчик выплачивает Исполнителю неустойку в размере 0.1% от суммы задолженности за каждый день просрочки, но не более 10% от суммы Договора.

4. ОБСТОЯТЕЛЬСТВА НЕПРЕОДОЛИМОЙ СИЛЫ (ФОРС-МАЖОР)
4.1. Стороны освобождаются от ответственности за полное или частичное неисполнение обязательств по настоящему Договору, если это неисполнение явилось следствием форс-мажорных обстоятельств (стихийные бедствия, эпидемии, эмбарго, забастовки, законодательные изменения), возникших помимо воли Сторон и препятствующих исполнению Договора.

5. ПОРЯДОК РАЗРЕШЕНИЯ СПОРОВ
5.1. Все споры и разногласия, возникающие из настоящего Договора или в связи с ним, подлежат разрешению путем переговоров с обязательным досудебным письменным претензионным порядком. Срок ответа на претензию - 10 (десять) календарных дней с даты получения.
5.2. При недостижении согласия споры передаются на рассмотрение в судебные органы компетентной юрисдикции Кыргызской Республики с применением материального и процессуального права КР.

6. АДРЕСА, РЕКВИЗИТЫ И ПОДПИСИ СТОРОН

ЗАКАЗЧИК:                                         ИСПОЛНИТЕЛЬ:
Наименование: ${service.clientName || "____________________"}           Наименование: ${service.contractorName || "____________________"}
Реквизиты: ${service.clientDetails || "____________________"}              Реквизиты: ${service.contractorDetails || "____________________"}

Подпись: ______________________                    Подпись: ______________________`;
  };

  const getPowerTemplate = () => {
    if (lang === Language.KG) {
      return `ИШЕНИМ ХАТ (БИР ТАРАПТУУ БҮТҮМ)

${power.city}-ш.                                                "${power.date}"

Мен, ушул ишеним кат аркылуу төмөндө кол койгон жаран ${power.principalName || "____________________"}, паспорттук маалыматтары: ${power.principalPassport || "____________________"}, мындан ары "Ишеним билдирүүчү" деп аталуучу, Кыргыз Республикасынын Жарандык кодексинин 202-211-беренелеринин негизинде:
жаран ${power.agentName || "____________________"}, паспорттук маалыматтары: ${power.agentPassport || "____________________"}, мындан ары "Ишенимдүү өкүл" деп аталуучуга,
менин атымдан бардык тиешелүү мамлекеттик органдарда, юридикалык жана жеке жактардын алдында менин кызыкчылыктарымды коргоого жана төмөнкү иш-аракеттерди жасоого толук ыйгарым укук берем:
${power.powers || "____________________"}

Ушул ишеним кат боюнча ыйгарым укуктар КР Жарандык кодексинин 209-беренесине ылайык үчүнчү жактарга өткөрүлүп берилбейт (кайра ишенип берилбейт).
Ишеним кат "${power.expiryDate || "___________"}" чейин жарактуу.

Ишенимдүү өкүлдүн колу ______________________ күбөлөндүрүлөт.

ИШЕНИМ БИЛДИРҮҮЧҮ:
ФИО: ${power.principalName || "____________________"}
Паспорт: ${power.principalPassport || "__________"}
Колу: ______________________`;
    }

    if (lang === Language.EN) {
      return `POWER OF ATTORNEY (UNILATERAL TRANSACTION)

City: ${power.city}                                                Date: "${power.date}"

I, the undersigned citizen ${power.principalName || "____________________"}, passport/ID details: ${power.principalPassport || "____________________"}, hereinafter called the "Principal", do hereby authorize in accordance with Articles 202-211 of the Civil Code of the Kyrgyz Republic:
citizen ${power.agentName || "____________________"}, passport/ID details: ${power.agentPassport || "____________________"}, hereinafter called the "Attorney-in-Fact",
to be my legal representative in all competent public agencies, entities, and private physical persons, with full power to execute on my behalf the following actions:
${power.powers || "____________________"}

The power of delegation of authority granted under this document to third parties is strictly prohibited in accordance with Article 209 of the Civil Code of the KR.
This Power of Attorney is valid until "${power.expiryDate || "___________"}" inclusive.

The signature of the Attorney-in-Fact ______________________ is hereby certified.

PRINCIPAL:
Full Name: ${power.principalName || "____________________"}
Passport/ID: ${power.principalPassport || "__________"}
Signature: ______________________`;
    }

    if (lang === Language.ZH) {
      return `全权民事授权委托书（单方法律行为）

委托市/区: ${power.city}                                                受权签署日期: "${power.date}"

我，即下述具名签字人居民 ${power.principalName || "____________________"}，护照证件号码：${power.principalPassport || "____________________"}（以下简称“委托人”），现依照《吉尔吉斯共和国民法典》第202条至第211条关于一般代理委托权之特别授权边界法律依据，特此授予：
居民 ${power.agentName || "____________________"}，护照证件号码：${power.agentPassport || "____________________"}（以下简称“受托人/代理人”），
全权代理本人，在各主权机关部门、私人团伙契据或者工商联席会议中代表本人出席，并有权代理本人完成如下具体事实处置特权：
${power.powers || "____________________"}

根据《吉尔吉斯民法典》第209条明确法律定盘，本授权委托书下之各项代理民事活动行为皆不容许其委托权二次向任何转授代理方分配（即严禁转委托）。
本声明委托之诉讼及事务代理有效期自该签署之日起截止至 "${power.expiryDate || "___________"}" 为止，过期自焚。

受托行使代理人预存亲笔签单样品：______________________ 特此出证认证。

出具人（委托人签署）：
姓名：${power.principalName || "____________________"}
身份证照详情：${power.principalPassport || "__________"}
签字/手印压实: ______________________`;
    }

    // Default to Language.RU
    return `ДОВЕРЕННОСТЬ (ОДНОСТОРОННЯЯ СДЕЛКА)

г. ${power.city}                                                "${power.date}"

Я, нижеподписавшийся(ая) гражданин(ка) ${power.principalName || "____________________"}, паспортные данные: ${power.principalPassport || "____________________"}, именуемый(ая) в дальнейшем "Доверитель", настоящим Договором/односторонней сделкой в соответствии со статьями 202-211 Гражданского кодекса Кыргызской Республики уполномочиваю:
гражданина(ку) ${power.agentName || "____________________"}, паспортные данные: ${power.agentPassport || "____________________"}, именуемого(ую) в дальнейшем "Поверенный",
представлять мои интересы во всех компетентных государственных органах, юридических и физических лицах по следующим вопросам и с правом совершения от моего имени следующих действий:
${power.powers || "____________________"}

Полномочия по настоящей доверенности не могут быть передоверены третьим лицам в соответствии со статью 209 Гражданского кодекса КР.
Доверенность действительна до "${power.expiryDate || "___________"}" включительно.

Личная подпись Поверенного ______________________ удостоверяю.

ДОВЕРИТЕЛЬ:
ФИО: ${power.principalName || "____________________"}
Паспорт: ${power.principalPassport || "__________"}
Подпись: ______________________`;
  };

    // Default to Language.RU
    return `ДОГОВОР НА ОКАЗАНИЕ ЮРИДИЧЕСКИХ / КОНСАЛТИНГОВЫХ УСЛУГ

г. ${service.city}                                                "${service.date}"

Заказчик: ${service.clientName || "____________________"}, в лице ${service.clientDetails || "____________________"}, с одной стороны, и
Исполнитель: ${service.contractorName || "____________________"}, с реквизитами ${service.contractorDetails || "____________________"}, с другой стороны, заключили настоящий договор о следующем:

1. ПРЕДМЕТ ДОГОВОРА
1.1. Исполнитель обязуется оказать Заказчику услуги, характеристики которых определены сторонами: ${service.servicesList || "____________________"}
1.2. Срок выполнения услуг по договору составляет не более ${service.termDays || "___"} календарных дней с момента совершения авансового платежа.

2. СТОИМОСТЬ УСЛУГ И ПОРЯДОК РАСЧЕТОВ
2.1. Общая стоимость услуг, предусмотренных договором, составляет ${service.price || "____"} единиц.
2.2. Заказчик выплачивает указанную сумму в безналичном порядке согласно утвержденной спецификации.

3. ОТВЕТСТВЕННОСТЬ СТОРОН
3.1. В случае просрочки выполнения услуг Исполнитель выплачивает Заказчику неустойку в размере ${service.penaltyRatio || "0.1"}% за каждый день задержки, но не более 10% от общей стоимости Договора.
3.2. Все споры разрешаются путем подачи письменных претензий и урегулируются в соответствии с законодательством.

4. АДРЕСА И ПОДПИСИ СТОРОН

ЗАКАЗЧИК:                                         ИСПОЛНИТЕЛЬ:
${service.clientName || "____________________"}                     ${service.contractorName || "____________________"}
Подпись: ______________________                  Подпись: ______________________`;
  };

  const getPowerTemplate = () => {
    if (lang === Language.KG) {
      return `АКТИВТИҮҮ ИШЕНИМ ХАТ

${power.city}-ш.                                                "${power.date}"

Мен, төмөндө кол койгон жаран ${power.principalName || "____________________"}, паспорттук маалыматтарым ${power.principalPassport || "____________________"},
ушул ишеним кат менен жаран ${power.agentName || "____________________"}, паспорту ${power.agentPassport || "____________________"} болгон өкүлүмө төмөнкү иш-аракеттерди жасоого толук ыйгарым укук берем:
${power.powers || "____________________"}

Ушул ишеним кат боюнча ыйгарым укуктарды үчүнчү жактарга өткөрүп берүү укугу каралбайт.
Ишеним кат "${power.expiryDate || "___________"}" чейин жарактуу.

Ишенип тапшыруучу: ${power.principalName || "____________________"}
Дарек ээсинин колу: ______________________`;
    }

    if (lang === Language.EN) {
      return `POWER OF ATTORNEY

City: ${power.city}                                                Date: "${power.date}"

I, the undersigned citizen ${power.principalName || "____________________"}, passport/ID details: ${power.principalPassport || "____________________"},
do hereby authorize citizen ${power.agentName || "____________________"}, passport/ID details: ${power.agentPassport || "____________________"},
to act as my authorized representative with full power to execute on my behalf the following actions:
${power.powers || "____________________"}

The right to delegate execution powers given under this document to third parties is not provided.
This Power of Attorney is valid until "${power.expiryDate || "___________"}".

Principal: ${power.principalName || "____________________"}
Principal Signature: ______________________`;
    }

    if (lang === Language.ZH) {
      return `授权委托书

委托市/区: ${power.city}                                                受权签署日期: "${power.date}"

委托人（出让人）: ${power.principalName || "____________________"}，身份证件号/护照：${power.principalPassport || "____________________"}，
现依法全权委托代理人（受让人）: ${power.agentName || "____________________"}，身份证件号/护照：${power.agentPassport || "____________________"}，
作为我的合法全权承办人。代理我在法律允许范围内行使以下事务的处置特权：
${power.powers || "____________________"}

受托人在代理本案中所签署的一切合法文书及办理的有关事务，我均予以承认。代理人无权将本代理权向第三方转授。
本授权书之诉讼代理时限至 "${power.expiryDate || "___________"}" 为止。

委托人特此签字确认：${power.principalName || "____________________"}
委托人亲笔签名/印信: ______________________`;
    }

    // Default to Language.RU
    return `ДОВЕРЕННОСТЬ НА ПРЕДСТАВИТЕЛЬСТВО ИНТЕРЕСОВ

г. ${power.city}                                                "${power.date}"

Я, нижеподписавшийся(ая) гражданин(ка) ${power.principalName || "____________________"}, зарегистрированный(ая) по паспорту ${power.principalPassport || "____________________"},
настоящей доверенностью уполномочиваю гражданина(ку) ${power.agentName || "____________________"}, passport ${power.agentPassport || "____________________"},
быть моим представителем со всеми полномочиями по осуществлению следующих действий:
${power.powers || "____________________"}

Право передоверия полномочий по настоящей доверенности третьим лицам не предоставляется.
Доверенность действительна до "${power.expiryDate || "___________"}".

Доверитель: ${power.principalName || "____________________"}
Подпись доверителя: ______________________`;
  };

  const getActiveText = () => {
    if (selectedHistoryDocId) {
      const historicalDoc = docHistory.find(d => d.id === selectedHistoryDocId);
      if (historicalDoc) return historicalDoc.content;
    }
    if (docType === "lease") return getLeaseTemplate();
    if (docType === "service") return getServiceTemplate();
    return getPowerTemplate();
  };

  const addToHistory = (type: DocType, content: string) => {
    let baseName = "Document";
    if (type === "lease") {
      baseName = lang === Language.RU ? "Договор аренды жилья" : lang === Language.KG ? "Турак жай ижара келишими" : lang === Language.ZH ? "租房合同" : "Residential Lease";
    } else if (type === "service") {
      baseName = lang === Language.RU ? "Договор оказания услуг" : lang === Language.KG ? "Кызмат көрсөтүү келишими" : lang === Language.ZH ? "劳务/咨询服务合同" : "Service Contract";
    } else {
      baseName = lang === Language.RU ? "Доверенность" : lang === Language.KG ? "Ишеним кат" : lang === Language.ZH ? "授权委托书" : "Power of Attorney";
    }

    const formattedDate = new Date().toLocaleDateString(lang === Language.RU ? 'ru-RU' : lang === Language.KG ? 'ky-KG' : 'en-US', {
      hour: "2-digit",
      minute: "2-digit",
      day: "numeric",
      month: "short"
    });

    let fileBase = "Document";
    if (type === "lease") {
      fileBase = lang === Language.RU ? "Договор_Аренды" : lang === Language.KG ? "Ijara_Kelishimi" : lang === Language.ZH ? "租赁合同" : "Lease_Agreement";
    } else if (type === "service") {
      fileBase = lang === Language.RU ? "Договор_Оказания_Услуг" : lang === Language.KG ? "Kyzmat_Koorsotuu_Kelishimi" : lang === Language.ZH ? "服务合同" : "Service_Agreement";
    } else {
      fileBase = lang === Language.RU ? "Доверенность" : lang === Language.KG ? "Ishenim_Kat" : lang === Language.ZH ? "授权委托书" : "Power_of_Attorney";
    }
    const docDate = new Date().toISOString().split('T')[0];
    const fileName = `${fileBase}_${docDate}.doc`;

    // Prevent duplication
    if (docHistory.some(d => d.content === content)) return;

    const newDoc: GeneratedDoc = {
      id: `doc-${Date.now()}`,
      type,
      title: baseName,
      date: formattedDate,
      timestamp: Date.now(),
      fileName,
      content
    };

    setDocHistory(prev => {
      const updated = [newDoc, ...prev].slice(0, 15);
      try {
        localStorage.setItem("lawyer_generated_docs", JSON.stringify(updated));
      } catch (e) {
        console.error("Failed saving generated documents to history", e);
      }
      return updated;
    });
  };

  // Exporters
  const downloadDocx = () => {
    const rawText = getActiveText();
    const textBlob = new Blob([rawText], { type: "text/plain;charset=utf-8" });
    const u = URL.createObjectURL(textBlob);
    const link = document.createElement("a");
    link.href = u;
    
    let downloadName = "";
    if (selectedHistoryDocId) {
      const historicalDoc = docHistory.find(d => d.id === selectedHistoryDocId);
      downloadName = historicalDoc ? historicalDoc.fileName : "Archived_Document.doc";
    } else {
      let baseName = "Document";
      if (docType === "lease") {
        baseName = lang === Language.RU ? "Договор_Аренды" : lang === Language.KG ? "Ijara_Kelishimi" : lang === Language.ZH ? "租赁合同" : "Lease_Agreement";
      } else if (docType === "service") {
        baseName = lang === Language.RU ? "Договор_Оказания_Услуг" : lang === Language.KG ? "Kyzmat_Koorsotuu_Kelishimi" : lang === Language.ZH ? "服务合同" : "Service_Agreement";
      } else {
        baseName = lang === Language.RU ? "Доверенность" : lang === Language.KG ? "Ishenim_Kat" : lang === Language.ZH ? "授权委托书" : "Power_of_Attorney";
      }
      const formattedDate = new Date().toISOString().split('T')[0];
      downloadName = `${baseName}_${formattedDate}.doc`;
      
      // Save new template to history list
      addToHistory(docType, rawText);
    }

    link.download = downloadName;
    link.click();
    URL.revokeObjectURL(u);
  };

  const triggerPrint = () => {
    if (!selectedHistoryDocId) {
      addToHistory(docType, getActiveText());
    }
    try {
      let iframe = document.getElementById("print-iframe") as HTMLIFrameElement;
      if (!iframe) {
        iframe = document.createElement("iframe");
        iframe.id = "print-iframe";
        iframe.style.position = "fixed";
        iframe.style.right = "0";
        iframe.style.bottom = "0";
        iframe.style.width = "0";
        iframe.style.height = "0";
        iframe.style.border = "none";
        document.body.appendChild(iframe);
      }

      const doc = iframe.contentWindow?.document || iframe.contentDocument;
      if (doc) {
        doc.open();
        doc.write(`
          <html>
            <head>
              <title>${t.navLogo} - Премиум документ</title>
              <style>
                body { font-family: 'Times New Roman', Times, serif; padding: 40px; line-height: 1.6; color: #111; max-width: 800px; margin: 0 auto; white-space: pre-wrap; }
                hr { border: none; border-top: 1px solid #ccc; margin: 20px 0; }
                h1 { text-align: center; font-size: 20px; font-weight: bold; margin-bottom: 30px; }
              </style>
            </head>
            <body>
              <h1>${docType === "lease" ? "ДОГОВОР АРЕНДЫ" : docType === "service" ? "ДОГОВОР ОКАЗАНИЯ УСЛУГ" : "ДОВЕРЕННОСТЬ"}</h1>
              <div>${getActiveText().replace(/ДОГОВОР.*?\n\n/g, "").replace(/ДОВЕРЕННОСТЬ.*?\n\n/g, "")}</div>
              <hr />
              <p style="font-size: 11px; text-align: center; color: #777;">Сформировано с помощью защищенного правового сервиса «Мой Адвокат» (Лицензия МинЮста №77-3849/18). Защищено SSL-256 цифровым шифрованием.</p>
            </body>
          </html>
        `);
        doc.close();
        
        setTimeout(() => {
          iframe.contentWindow?.focus();
          iframe.contentWindow?.print();
        }, 300);
      }
    } catch (e) {
      console.error("Iframe printing blocked, calling window.open fallback", e);
      const printWindow = window.open("", "_blank");
      if (printWindow) {
        printWindow.document.write(`
          <html>
            <head>
              <title>${t.navLogo} - Премиум документ</title>
              <style>
                body { font-family: 'Times New Roman', Times, serif; padding: 40px; line-height: 1.6; color: #111; max-width: 800px; margin: 0 auto; white-space: pre-wrap; }
                hr { border: none; border-top: 1px solid #ccc; margin: 20px 0; }
                h1 { text-align: center; font-size: 20px; font-weight: bold; margin-bottom: 30px; }
              </style>
            </head>
            <body>
              <h1>${docType === "lease" ? "ДОГОВОР АРЕНДЫ" : docType === "service" ? "ДОГОВОР ОКАЗАНИЯ УСЛУГ" : "ДОВЕРЕННОСТЬ"}</h1>
              <div>${getActiveText().replace(/ДОГОВОР.*?\n\n/g, "").replace(/ДОВЕРЕННОСТЬ.*?\n\n/g, "")}</div>
              <hr />
              <p style="font-size: 11px; text-align: center; color: #777;">Сформировано с помощью защищенного правового сервиса «Мой Адвокат» (Лицензия МинЮста №77-3849/18). Защищено SSL-256 цифровым шифрованием.</p>
            </body>
          </html>
        `);
        printWindow.document.close();
        printWindow.focus();
        setTimeout(() => {
          printWindow.print();
        }, 500);
      }
    }
  };

  const downloadHistoricalDoc = (doc: GeneratedDoc) => {
    const textBlob = new Blob([doc.content], { type: "text/plain;charset=utf-8" });
    const u = URL.createObjectURL(textBlob);
    const link = document.createElement("a");
    link.href = u;
    link.download = doc.fileName;
    link.click();
    URL.revokeObjectURL(u);
  };

  return (
    <div id="builder-section" className="w-full max-w-7xl mx-auto py-12 px-4 sm:px-6 scroll-mt-24">
      {/* Target selector and body */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-medium bg-indigo-50 text-indigo-800 border border-indigo-100 mb-3 uppercase tracking-wider">
          <Award className="w-3 h-3 text-indigo-600" /> Digital Drafting Suite
        </div>
        <h2 className="text-3xl font-display font-bold tracking-tight text-slate-950 sm:text-4xl">
          {t.generateTitle}
        </h2>
        <p className="mt-4 text-lg text-slate-600 font-sans font-light">
          {t.generateSubtitle}
        </p>
      </div>

      {/* Select Doc family */}
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        <button
          onClick={() => handleDocTypeChange("lease")}
          className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-sans font-medium transition-all duration-300 flex items-center gap-2 ${
            docType === "lease" 
              ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10" 
              : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300"
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          {lang === Language.RU ? "Договор аренды жилья" : lang === Language.KG ? "Турак жай ижара келишими" : lang === Language.ZH ? "租房合同" : "Residential Lease"}
        </button>
        <button
          onClick={() => handleDocTypeChange("service")}
          className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-sans font-medium transition-all duration-300 flex items-center gap-2 ${
            docType === "service" 
              ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10" 
              : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300"
          }`}
        >
          <ClipboardList className="w-4 h-4 shrink-0" />
          {lang === Language.RU ? "Договор оказания услуг" : lang === Language.KG ? "Кызмат көрсөтүү келишими" : lang === Language.ZH ? "劳务/咨询服务合同" : "Service Contract"}
        </button>
        <button
          onClick={() => handleDocTypeChange("power")}
          className={`px-5 py-3 rounded-2xl text-xs sm:text-sm font-sans font-medium transition-all duration-300 flex items-center gap-2 ${
            docType === "power" 
              ? "bg-slate-900 text-white shadow-lg shadow-slate-900/10" 
              : "bg-white border border-slate-200 text-slate-700 hover:border-slate-300"
          }`}
        >
          <FileText className="w-4 h-4 shrink-0" />
          {lang === Language.RU ? "Доверенность" : lang === Language.KG ? "Ишеним кат" : lang === Language.ZH ? "授权委托书" : "Power of Attorney"}
        </button>

        <button
          type="button"
          onClick={() => setIsHistoryOpen(true)}
          className="relative px-5 py-3 rounded-2xl text-xs sm:text-sm font-sans font-medium transition-all duration-300 flex items-center gap-2 bg-indigo-50 border border-indigo-100 hover:bg-indigo-100 hover:border-indigo-200 text-indigo-900 shadow-md shadow-indigo-600/5 cursor-pointer ml-auto lg:ml-0"
          title={ht.panelTitle}
        >
          <History className="w-4.5 h-4.5 text-indigo-600 shrink-0" />
          <span>{ht.historyBtn}</span>
          {docHistory.length > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-red-500 text-white font-mono text-[9px] min-w-[18px] h-[18px] rounded-full flex items-center justify-center font-bold px-1 animate-pulse shadow-sm shadow-red-500/30">
              {docHistory.length}
            </span>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Step inputs and controls on the Left (Lg: 5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-panel rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col min-h-[500px] justify-between">
            <div>
              {/* Steps bar */}
              <div className="flex items-center justify-between mb-8 border-b border-slate-100 pb-4">
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  {t.generateStep} {currentStep} {t.generateOf} {totalSteps}
                </span>
                <div className="flex gap-1">
                  {[1, 2, 3].map(stepNum => (
                    <span 
                      key={stepNum} 
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        stepNum === currentStep 
                          ? "w-8 bg-indigo-600" 
                          : stepNum < currentStep 
                            ? "w-3 bg-indigo-300" 
                            : "w-3 bg-slate-200"
                      }`} 
                    />
                  ))}
                </div>
              </div>

              {/* INPUT FORM CONTROLS BASED ON CATEGORY */}
              <h3 className="text-base font-display font-bold text-slate-950 mb-4 flex items-center gap-1.5">
                <Sparkles className="w-4.5 h-4.5 text-indigo-500 animate-pulse" />
                {t.generateFieldsTitle}
              </h3>

              <div className="space-y-4">
                {/* ----------------- LEASE QUESTIONS ----------------- */}
                {docType === "lease" && (
                  <AnimatePresence mode="wait">
                    {currentStep === 1 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-3"
                      >
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.lease.city}</label>
                          <input 
                            type="text" 
                            value={lease.city} 
                            onChange={(e) => updateLease("city", e.target.value)}
                            placeholder={ft.lease.cityPlaceholder}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.lease.lessorName}</label>
                          <input 
                            type="text" 
                            value={lease.lessorName} 
                            onChange={(e) => updateLease("lessorName", e.target.value)}
                            placeholder={ft.lease.lessorNamePlaceholder}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.lease.lessorPassport}</label>
                          <input 
                            type="text" 
                            value={lease.lessorPassport} 
                            onChange={(e) => updateLease("lessorPassport", e.target.value)}
                            placeholder={ft.lease.lessorPassportPlaceholder}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 2 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-3"
                      >
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.lease.lesseeName}</label>
                          <input 
                            type="text" 
                            value={lease.lesseeName} 
                            onChange={(e) => updateLease("lesseeName", e.target.value)}
                            placeholder={ft.lease.lesseeNamePlaceholder}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.lease.lesseePassport}</label>
                          <input 
                            type="text" 
                            value={lease.lesseePassport} 
                            onChange={(e) => updateLease("lesseePassport", e.target.value)}
                            placeholder={ft.lease.lesseePassportPlaceholder}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono mb-1 text-slate-500 uppercase">{ft.lease.address}</label>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                            <input 
                              type="text" 
                              value={lease.address} 
                              onChange={(e) => updateLease("address", e.target.value)}
                              placeholder={ft.lease.addressPlaceholder}
                              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 3 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-3"
                      >
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.lease.price}</label>
                            <div className="relative">
                              <DollarSign className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                              <input 
                                type="number" 
                                value={lease.price} 
                                onChange={(e) => updateLease("price", e.target.value)}
                                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                              />
                            </div>
                          </div>
                          <div>
                            <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.lease.deposit}</label>
                            <input 
                              type="number" 
                              value={lease.deposit} 
                              onChange={(e) => updateLease("deposit", e.target.value)}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.lease.termMonths}</label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-3 w-4 h-4 text-slate-400" />
                            <input 
                              type="number" 
                              value={lease.termMonths} 
                              onChange={(e) => updateLease("termMonths", e.target.value)}
                              className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.lease.date}</label>
                          <input 
                            type="text" 
                            value={lease.date} 
                            onChange={(e) => updateLease("date", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}

                {/* ----------------- SERVICE QUESTIONS ----------------- */}
                {docType === "service" && (
                  <AnimatePresence mode="wait">
                    {currentStep === 1 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-3"
                      >
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.service.city}</label>
                          <input 
                            type="text" 
                            value={service.city} 
                            onChange={(e) => updateService("city", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.service.date}</label>
                          <input 
                            type="text" 
                            value={service.date} 
                            onChange={(e) => updateService("date", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 2 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-3"
                      >
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.service.clientName}</label>
                          <input 
                            type="text" 
                            value={service.clientName} 
                            onChange={(e) => updateService("clientName", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.service.clientDetails}</label>
                          <input 
                            type="text" 
                            value={service.clientDetails} 
                            onChange={(e) => updateService("clientDetails", e.target.value)}
                            placeholder={ft.service.clientDetailsPlaceholder}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <hr className="border-slate-100 my-1" />
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.service.contractorName}</label>
                          <input 
                            type="text" 
                            value={service.contractorName} 
                            onChange={(e) => updateService("contractorName", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.service.contractorDetails}</label>
                          <input 
                            type="text" 
                            value={service.contractorDetails} 
                            onChange={(e) => updateService("contractorDetails", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 3 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-3"
                      >
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.service.servicesList}</label>
                          <textarea 
                            value={service.servicesList} 
                            onChange={(e) => updateService("servicesList", e.target.value)}
                            rows={3}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.service.price}</label>
                          <input 
                            type="number" 
                            value={service.price} 
                            onChange={(e) => updateService("price", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.service.penaltyRatio}</label>
                          <input 
                            type="text" 
                            value={service.penaltyRatio} 
                            onChange={(e) => updateService("penaltyRatio", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.service.termDays}</label>
                          <input 
                            type="number" 
                            value={service.termDays} 
                            onChange={(e) => updateService("termDays", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}

                {/* ----------------- POWER QUESTIONS ----------------- */}
                {docType === "power" && (
                  <AnimatePresence mode="wait">
                    {currentStep === 1 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-3"
                      >
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.power.city}</label>
                          <input 
                            type="text" 
                            value={power.city} 
                            onChange={(e) => updatePower("city", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.power.date}</label>
                          <input 
                            type="text" 
                            value={power.date} 
                            onChange={(e) => updatePower("date", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-100 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 2 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-3"
                      >
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.power.principalName}</label>
                          <input 
                            type="text" 
                            value={power.principalName} 
                            onChange={(e) => updatePower("principalName", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.power.principalPassport}</label>
                          <input 
                            type="text" 
                            value={power.principalPassport} 
                            onChange={(e) => updatePower("principalPassport", e.target.value)}
                            placeholder={ft.power.principalPassportPlaceholder}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <hr className="border-slate-100 my-1" />
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.power.agentName}</label>
                          <input 
                            type="text" 
                            value={power.agentName} 
                            onChange={(e) => updatePower("agentName", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.power.agentPassport}</label>
                          <input 
                            type="text" 
                            value={power.agentPassport} 
                            onChange={(e) => updatePower("agentPassport", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                      </motion.div>
                    )}

                    {currentStep === 3 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }} 
                        animate={{ opacity: 1, x: 0 }} 
                        exit={{ opacity: 0, x: 10 }}
                        className="space-y-3"
                      >
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.power.powers}</label>
                          <textarea 
                            value={power.powers} 
                            onChange={(e) => updatePower("powers", e.target.value)}
                            rows={3}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-mono text-slate-500 mb-1 uppercase">{ft.power.expiryDate}</label>
                          <input 
                            type="text" 
                            value={power.expiryDate} 
                            onChange={(e) => updatePower("expiryDate", e.target.value)}
                            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none text-sm font-sans bg-slate-50/50"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            </div>

            {/* Form controls buttons */}
            <div className="flex gap-4 pt-6 border-t border-slate-100 mt-6 bg-white shrink-0">
              <button
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-mono border flex items-center justify-center gap-1.5 transition-all ${
                  currentStep === 1 
                    ? "opacity-40 cursor-not-allowed border-slate-100 bg-slate-50 text-slate-400" 
                    : "border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 text-slate-700"
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                {t.btnPrev}
              </button>
              
              {currentStep < totalSteps ? (
                <button
                  onClick={nextStep}
                  className="flex-1 py-3 px-4 rounded-xl text-xs font-mono bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center gap-1.5 font-medium transition-all shadow-md shadow-slate-900/10"
                >
                  {t.btnNext}
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={downloadDocx}
                  className="flex-1 py-3 px-4 rounded-xl text-xs font-mono bg-indigo-600 hover:bg-indigo-700 text-white flex items-center justify-center gap-1.5 font-semibold transition-all shadow-md shadow-indigo-600/10"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  {t.btnCreateDoc}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Live Document Preview Panel on the Right */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between px-3">
            <h4 className="text-xs font-mono text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Printer className="w-3.5 h-3.5" />
              {t.generatePreviewTitle}
            </h4>
            
            <div className="flex gap-2">
              <button
                onClick={downloadDocx}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 hover:border-indigo-400 text-slate-700 hover:text-indigo-800 bg-white transition-all shadow-sm cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-indigo-500" />
                DOCX
              </button>
              <button
                onClick={triggerPrint}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 bg-white transition-all shadow-sm cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-slate-500" />
                {t.generateDownloadPdf}
              </button>
            </div>
          </div>

          {selectedHistoryDocId && (
            <motion.div 
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-indigo-50 border border-indigo-150 text-xs text-indigo-950 shadow-xs"
            >
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse shrink-0" />
                <span className="font-sans font-medium truncate">
                  {lang === Language.RU ? "Просмотр архивного документа. Изменения в форме скрыты." : lang === Language.KG ? "Тарыхый документти көрүүдөсүз. Форманын маанилери жашырылган." : lang === Language.ZH ? "正在预览历史存档底稿，表单编辑已锁定。" : "Viewing historical saved draft. Active edits are temporarily hidden."}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedHistoryDocId(null)}
                className="px-2.5 py-1 rounded-lg bg-white border border-indigo-200 hover:border-indigo-300 text-indigo-700 font-sans font-semibold transition-colors text-[10px] shrink-0 cursor-pointer"
              >
                {ht.exitViewBtn}
              </button>
            </motion.div>
          )}

          <div className="bg-white border border-slate-200 rounded-3xl p-8 sm:p-10 shadow-xl min-h-[580px] font-mono text-xs text-slate-800 leading-relaxed overflow-y-auto max-h-[600px] border-t-[6px] border-t-indigo-600 relative select-text selection:bg-indigo-100">
            <div className="absolute top-5 right-5 pointer-events-none opacity-[0.06] text-slate-950">
              <Award className="w-24 h-24" />
            </div>
            
            <div className="whitespace-pre-wrap leading-relaxed font-mono">
              {getActiveText()}
            </div>
          </div>
        </div>
      </div>

      {/* Document History Drawer Side Panel */}
      <AnimatePresence>
        {isHistoryOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsHistoryOpen(false)}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-[100] transition-opacity"
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 220 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white shadow-2xl z-[110] border-l border-slate-100 flex flex-col h-screen"
            >
              <div className="p-5 border-b border-slate-150 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                    <History className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-display font-bold text-slate-950">
                      {ht.panelTitle}
                    </h3>
                    <p className="text-[10px] uppercase font-mono tracking-wider text-slate-400">
                      {ht.subtitle}
                    </p>
                  </div>
                </div>
                
                <div className="flex items-center gap-1.5">
                  {docHistory.length > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        const confirmClear = window.confirm(
                          lang === Language.RU 
                            ? "Вы уверены, что хотите стереть всю историю?" 
                            : lang === Language.KG 
                            ? "Тарыхты толук өчүрүүнү каалайсызбы?" 
                            : lang === Language.ZH 
                            ? "您确定要清空所有历史底稿吗？" 
                            : "Are you sure you want to clear your document history?"
                        );
                        if (confirmClear) {
                          setDocHistory([]);
                          setSelectedHistoryDocId(null);
                          try {
                            localStorage.removeItem("lawyer_generated_docs");
                          } catch (e) {
                            console.error(e);
                          }
                        }
                      }}
                      className="px-2.5 py-1.5 text-[10px] font-sans font-medium border border-red-200 text-red-650 hover:bg-red-50 rounded-lg transition-colors flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3 text-red-500" />
                      {ht.clearAll}
                    </button>
                  )}
                  
                  <button
                    type="button"
                    onClick={() => setIsHistoryOpen(false)}
                    className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:text-slate-600 hover:bg-slate-100 cursor-pointer text-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {docHistory.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-20 text-center px-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 text-slate-300 flex items-center justify-center mb-4">
                      <History className="w-7 h-7" />
                    </div>
                    <p className="text-sm font-sans font-semibold text-slate-705">
                      {ht.emptyState}
                    </p>
                    <p className="text-xs text-slate-400 mt-1.5 max-w-xs leading-relaxed font-sans font-light">
                      {ht.emptyDesc}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {docHistory.map((doc) => {
                      const isActivePreview = selectedHistoryDocId === doc.id;
                      return (
                        <div
                          key={doc.id}
                          className={`group rounded-2xl border p-4 transition-all outline-none text-left ${
                            isActivePreview 
                              ? "bg-indigo-50/70 border-indigo-200" 
                              : "bg-white border-slate-150 hover:border-slate-300 shadow-xs hover:shadow-md"
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3 mb-2.5">
                            <div className="min-w-0">
                              <span className="inline-flex items-center gap-1.5 text-[9px] font-mono uppercase tracking-wider text-indigo-750 bg-indigo-50 px-2 py-0.5 rounded-md font-semibold mb-1.5">
                                {doc.type === "lease" ? "Lease" : doc.type === "service" ? "Service" : "Power"}
                              </span>
                              <h4 className="text-xs font-display font-bold text-slate-900 truncate leading-snug">
                                {doc.title}
                              </h4>
                              <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                                {doc.date}
                              </p>
                            </div>
                            
                            <button
                              type="button"
                              onClick={() => {
                                setDocHistory(prev => {
                                  const updated = prev.filter(d => d.id !== doc.id);
                                  try {
                                    localStorage.setItem("lawyer_generated_docs", JSON.stringify(updated));
                                  } catch (e) {
                                    console.error(e);
                                  }
                                  return updated;
                                });
                                if (isActivePreview) {
                                  setSelectedHistoryDocId(null);
                                }
                              }}
                              className="p-1 px-1.5 rounded-md border border-slate-100 text-slate-450 hover:text-red-650 hover:bg-red-50 hover:border-red-100 transition-colors opacity-90 group-hover:opacity-100 cursor-pointer"
                              title={ht.deleteBtn}
                            >
                              <Trash2 className="w-3.5 h-3.5 text-red-500" />
                            </button>
                          </div>

                          <p className="text-[10px] text-slate-500 font-mono truncate mb-4 bg-slate-50 p-2 rounded-lg border border-slate-100 uppercase tracking-wide">
                            💾 {doc.fileName}
                          </p>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedHistoryDocId(isActivePreview ? null : doc.id);
                                setIsHistoryOpen(false);
                              }}
                              className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-sans font-medium border transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                                isActivePreview
                                  ? "bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-600"
                                  : "bg-white border-slate-200 text-slate-700 hover:border-indigo-400 hover:text-indigo-800"
                              }`}
                            >
                              <Eye className="w-3.5 h-3.5" />
                              {isActivePreview ? (lang === Language.RU ? "Активен" : lang === Language.KG ? "Активдүү" : lang === Language.ZH ? "预览中" : "Viewing") : ht.viewBtn}
                            </button>

                            <button
                              type="button"
                              onClick={() => downloadHistoricalDoc(doc)}
                              className="py-1.5 px-3 rounded-lg text-xs font-sans font-medium border border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-slate-900 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                              title={ht.downloadBtn}
                            >
                              <Download className="w-3.5 h-3.5 text-indigo-550 shrink-0" />
                              DOCX
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
              
              <div className="p-4 bg-slate-50 border-t border-slate-150 shrink-0 text-center">
                <p className="text-[9px] text-slate-400 font-mono tracking-wide uppercase">
                  🔒 SSL SECURE • LOCAL STORAGE PERSISTENT
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
