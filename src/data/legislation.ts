import { Language } from "../types";

export interface LawItem {
  id: string;
  pattern: RegExp;
  title: Record<Language, string>;
  text: Record<Language, string>;
  source: Record<Language, string>;
}

export const legislationDB: LawItem[] = [
  {
    id: "gk-542",
    pattern: /(ст(атья|\.)?\s*542(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|542-беренесы?|542-берене|article\s*542)/gi,
    title: {
      [Language.RU]: "Статья 542 ГК КР. Договор имущественного найма",
      [Language.KG]: "КР ЖК 542-беренеси. Мүлктүк жалдоо келишими",
      [Language.EN]: "Article 542 CC KR. Lease (Property Rental) Agreement",
      [Language.ZH]: "吉国民法典第542条. 财产租赁（雇佣）合同"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть II)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (II бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part II)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第二部分)"
    },
    text: {
      [Language.RU]: "По договору имущественного найма (аренды) наймодатель обязуется предоставить нанимателю имущество за плату во временное владение и пользование или во временное пользование. Объектами имущественного найма могут быть земельные участки, предприятия, здания, сооружения, оборудование, транспортные средства и другие вещи.",
      [Language.KG]: "Мүлктүк жалдоо (ижара) келишими боюнча мүлк берүүчү жалдоочуга мүлктү акы төлөп убактылуу ээлик кылууга жана пайдаланууга же убактылуу пайдаланууга берүүгө милдеттенет. Жер участоктору, ишканалар, имараттар, курулмалар, жабдуулар, транспорт каражаттары жана башка буюмдар мүлктүк жалдоо объектиси болушу мүмкүн.",
      [Language.EN]: "Under a lease (property rental) agreement, the lessor undertakes to provide the lessee with property for payment for temporary possession and use or for temporary use. Objects of lease can be land plots, enterprises, buildings, structures, equipment, vehicles, and other non-consumable things.",
      [Language.ZH]: "根据财产租赁（租借）合同，出租人承诺向承租人提供有偿的临时占有和使用、或临时使用的财产。租赁标的可以为土地、企业、房屋建筑、构筑物、机器设备、交通运输工具及其他非消耗物。"
    }
  },
  {
    id: "gk-544",
    pattern: /(ст(атья|\.)?\s*544(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|544-беренесы?|544-берене|article\s*544)/gi,
    title: {
      [Language.RU]: "Статья 544 ГК КР. Срок договора имущественного найма",
      [Language.KG]: "КР ЖК 544-беренеси. Мүлктүк жалдоо келишиминин мөөнөтү",
      [Language.EN]: "Article 544 CC KR. Term of the Lease Agreement",
      [Language.ZH]: "吉国民法典第544条. 财产租赁合同期限"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть II)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (II бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part II)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第二部分)"
    },
    text: {
      [Language.RU]: "Договор имущественного найма заключается на срок, определенный договором. Если срок в договоре не определен, договор считается заключенным на неопределенный срок. В этом случае каждая из сторон вправе в любое время отказаться от договора, предупредив другую сторону за один месяц, а при найме недвижимого имущества - за три месяца.",
      [Language.KG]: "Мүлктүк жалдоо келишими келишимде аныкталган мөөнөткө түзүлөт. Эгерде келишимде мөөнөт аныкталбаса, анда ал белгисиз мөөнөткө түзүлдү деп эсептелет. Бул учурда тараптардын ар бири каалаган убакта келишимден баш тартууга укуктуу, мында экинчи тарапка бир ай мурун, ал эми кыймылсыз мүлктү жалдоодо - үч ай мурун алдын ала эскертүү берилиши керек.",
      [Language.EN]: "A lease agreement is concluded for a period determined by the agreement. If the term is not defined, the agreement is considered concluded for an indefinite period. In this case, either party may terminate the agreement at any time by giving one month's prior notice to the other party, or three months' notice for real estate leases.",
      [Language.ZH]: "租赁合同签署期限由合同双方具体约定。若合同未明确约定租赁期限，则视为不定期租赁。在此情况下，任何一方均有权随时解除合同，但应提前一个月书面通知对方；若涉及不动产租赁，则须提前三个月通知。"
    }
  },
  {
    id: "gk-547",
    pattern: /(ст(атья|\.)?\s*547(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|547-беренесы?|547-берене|article\s*547)/gi,
    title: {
      [Language.RU]: "Статья 547 ГК КР. Государственная регистрация аренды",
      [Language.KG]: "КР ЖК 547-беренеси. Ижараны мамлекеттик каттоодон өткөрүү",
      [Language.EN]: "Article 547 CC KR. State Registration of Real Estate Lease",
      [Language.ZH]: "吉国民法典第547条. 租赁合同的登记"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть II)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (II бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part II)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第二部分)"
    },
    text: {
      [Language.RU]: "Договор имущественного найма недвижимого имущества подлежит государственной регистрации в уполномоченном органе (Госрегистр КР), если соглашение заключается на срок не менее трех лет (3 года и более). Договоры на меньший срок регистрируются по желанию сторон.",
      [Language.KG]: "Кыймылсыз мүлктү ижарага алуу келишими үч жылдан кем эмес (3 жыл жана андан ашык) мөөнөткө түзүлгөн болсо, ыйгарым укуктуу органда (КР Мамкаттоо) милдеттүү түрдө мамлекеттик каттоодон өткөрүлүүгө тийиш. Кыска мөөнөттүү келишимдер тараптардын каалоосу боюнча катталат.",
      [Language.EN]: "A lease agreement of real property (immobilis) is subject to compulsory state registration in the authorized institution (Gosregistr) if concluded for a term of at least three years (3 years or more). Shorter term leases are registered upon mutual consent.",
      [Language.ZH]: "不动产租赁合同如果签订期限不少于三年（即满三年及以上），则必须在吉国政府授权登记机关（国家不动产登记局）办理国家登记。三年以下的短期租赁由双方自愿选择办理。"
    }
  },
  {
    id: "gk-554",
    pattern: /(ст(атья|\.)?\s*554(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|554-беренесы?|554-берене|article\s*554)/gi,
    title: {
      [Language.RU]: "Статья 554 ГК КР. Арендная плата",
      [Language.KG]: "КР ЖК 554-беренеси. Ижара акысы",
      [Language.EN]: "Article 554 CC KR. Rental Payments",
      [Language.ZH]: "吉国民法典第554条. 租赁费用及支付"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть II)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (II бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part II)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第二部分)"
    },
    text: {
      [Language.RU]: "Наниматель обязан своевременно вносить плату за пользование имуществом. Порядок, условия и сроки внесения арендной платы определяются договором. Если иное не предусмотрено законом или договором, размер арендной платы может изменяться по соглашению сторон в сроки, предусмотренные договором, но не чаще одного раза в год.",
      [Language.KG]: "Жалдоочу мүлктү пайдалангандыгы үчүн акыны өз убагында төлөөгө милдеттүү. Ижара акысын төлөөнүн тартиби, шарттары жана мөөнөттөрү келишим менен аныкталат. Эгерде мыйзамда же келишимде башкача каралбаса, ижара акысынын өлчөмү тараптардын макулдашуусу боюнча келишимде каралган мөөнөттөрдө, бирок жылына бир жолудан көп эмес өзгөртүлүшү мүмкүн.",
      [Language.EN]: "The lessee is obliged to make payments for the use of property on time. The procedure, conditions, and payment schedule are defined by the contract. Unless otherwise provided by law or the contract, rental rates may be revised by mutual consent no more than once a year.",
      [Language.ZH]: "承租人必须按时缴纳租金（财产使用报酬）。支付租金的程序、条件和期限由合同约定。除非法律或合同另有规定，租金金额可经双方协商依照合同约定调整，但每年不得超过一次。"
    }
  },
  {
    id: "gk-556",
    pattern: /(ст(атья|\.)?\s*556(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|556-беренесы?|556-берене|article\s*556)/gi,
    title: {
      [Language.RU]: "Статья 556 ГК КР. Капитальный ремонт арендованного имущества",
      [Language.KG]: "КР ЖК 556-беренеси. Ижарага алынган мүлктү капиталдык оңдоо",
      [Language.EN]: "Article 556 CC KR. Capital Repairs of Leased Property",
      [Language.ZH]: "吉国民法典第556条. 租赁物大修及大维护职责"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть II)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (II бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part II)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第二部分)"
    },
    text: {
      [Language.RU]: "Наймодатель обязан производить за свой счет капитальный ремонт переданного в наем имущества, если иное не предусмотрено законом или договором. Нарушение этой обязанности дает нанимателю право произвести капитальный ремонт и зачесть его стоимость в счет наемной платы или потребовать уменьшения платы.",
      [Language.KG]: "Эгерде мыйзамда же келишимде башкача каралбаса, мүлк берүүчү жалдоого берилген мүлктү өз эсебинен капиталдык оңдоого милдеттүү. Бул милдеттенменин бузулушу жалдоочуга өз алдынча капиталдык оңдоо жүргүзүүгө жана анын баасын ижара акысынын эсебинен чегерүүгө же ижара акысын убактылуу азайтууну талап кылууга укук берет.",
      [Language.EN]: "The lessor is obliged to perform capital repairs of the leased property at their own expense, unless otherwise provided by law or the agreement. Breach of this duty grants the lessee the right to execute capital repairs and deduct costs from rent, or demand a price reduction.",
      [Language.ZH]: "除非法律另有规定或客体大修有特别约定，出租人应当承担租赁物的资本性大修义务。出租人未履行大修义务的，承租人有权自行大修并将大修成本从租金中扣除，或者要求相应降低租金价格。"
    }
  },
  {
    id: "gk-557",
    pattern: /(ст(атья|\.)?\s*557(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|557-беренесы?|557-берене|article\s*557)/gi,
    title: {
      [Language.RU]: "Статья 557 ГК КР. Обязанности нанимателя по содержанию имущества",
      [Language.KG]: "КР ЖК 557-беренеси. Жалдоочунун мүлктү күтүү милдеттери",
      [Language.EN]: "Article 557 CC KR. Current Maintenance Obligations of the Lessee",
      [Language.ZH]: "吉国民法典第557条. 承租人日常维护与日常营运修缮义务"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть II)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (II бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part II)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第二部分)"
    },
    text: {
      [Language.RU]: "Наниматель обязан поддерживать имущество в исправном состоянии, производить за свой счет текущий ремонт и нести расходы по содержанию имущества, если иное не установлено законом или договором имущественного найма.",
      [Language.KG]: "Эгерде мыйзамда же мүлктүк жалдоо келишиминде башкача каралбаса, жалдоочу мүлктү жарамдуу абалда кармоого, өз эсебинен учурдагы оңдоолорду жүргүзүүгө жана аны күтүүгө кеткен чыгымдарды тартууга милдеттүү.",
      [Language.EN]: "The lessee is obliged to maintain the property in sound condition, perform current minor repairs at their own expense, and bear operation costs of the property, unless otherwise established by law or the contract.",
      [Language.ZH]: "承租人应当保持租赁物完好、处于安全适租状态，自担费用进行日常例行维护修缮，并承担财产的使用/维持费用，除非法律或租赁合同另有相反约定。"
    }
  },
  {
    id: "gk-561",
    pattern: /(ст(атья|\.)?\s*561(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|561-беренесы?|561-берене|article\s*561)/gi,
    title: {
      [Language.RU]: "Статья 561 ГК КР. Возврат имущества наймодателю",
      [Language.KG]: "КР ЖК 561-беренеси. Мүлктү башкы ээсине кайтарып берүү",
      [Language.EN]: "Article 561 CC KR. Return of Property to the Lessor",
      [Language.ZH]: "吉国民法典第561条. 租赁到期返还财产物"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть II)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (II бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part II)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第二部分)"
    },
    text: {
      [Language.RU]: "При прекращении договора имущественного найма наниматель обязан вернуть наймодателю имущество в том состоянии, в котором он его получил, с учетом нормального износа или в состоянии, обусловленном договором. Если наниматель не возвратил нанятое имущество либо возвратил его несвоевременно, наймодатель вправе потребовать внесения платы за все время просрочки.",
      [Language.KG]: "Мүлктүк жалдоо келишими токтотулганда, жалдоочу мүлктү кандай абалда алган болсо, кадимки эскирүүсүн эске алуу менен же келишимде көрсөтүлгөн абалда кайтарып берүүгө милдеттүү. Эгерде жалдоочу мүлктү кайтарбаса же өз убагында кайтарбаса, мүлк ээси кечиктирилген бардык мөөнөт үчүн ижара акысын талап кылууга укуктуу.",
      [Language.EN]: "Upon termination of the lease contract, the lessee is required to return the property to the lessor in the exact condition received, factoring in normal wear and tear or in the state explicitly agreed in the contract. If the lessee fails to return property on time, the lessor has the right to demand rental fees for the entire period of delay.",
      [Language.ZH]: "租赁合同终止时，承租人必须将租赁财产按照收到时的状态（考虑正常合理折旧后的原状，或合同约定的交割状态）返还给出租人。若承租人未归还或逾期归还租赁物，出租人有权就逾期占有期间索取等额或约定的房屋使用费।"
    }
  },
  {
    id: "gk-693",
    pattern: /(ст(атья|\.)?\s*693(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|693-беренесы?|693-берене|article\s*693)/gi,
    title: {
      [Language.RU]: "Статья 693 ГК КР. Договор возмездного оказания услуг",
      [Language.KG]: "КР ЖК 693-беренеси. Акы төлөнүүчү кызмат көрсөтүү келишими",
      [Language.EN]: "Article 693 CC KR. Paid Services Provision Contract",
      [Language.ZH]: "吉国民法典第693条. 有偿服务合同"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть II)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (II бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part II)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第二部分)"
    },
    text: {
      [Language.RU]: "По договору возмездного оказания услуг исполнитель обязуется по заданию заказчика оказать услуги (совершить определенные действия или осуществить определенную деятельность), а заказчик обязуется оплатить эти услуги в сроки и в порядке, которые указаны в договоре.",
      [Language.KG]: "Акы төлөнүүчү кызмат көрсөтүү келишими боюнча аткаруучу буйрутмачынын тапшырмасы менен кызмат көрсөтүүгө (белгилүү бир аракеттерди жасоого же кандайдыр бир ишти жүзөгө ашырууга) милдеттенет, ал эми буйрутмачы келишимде көрсөтүлгөн мөөнөттө жана тартипте аталган кызматтар үчүн акы төлөөгө милдеттенет.",
      [Language.EN]: "Under a contract for the paid provision of services, the contractor undertakes, on the instruction of the client, to render services (to perform certain actions or to carry out certain activities), and the client undertakes to pay for these services within the terms and in the manner specified in the contract.",
      [Language.ZH]: "根据有偿服务合同，托付人（乙方）应当按照委托方（甲方）指示提供服务（完成特定行为或进行特定业务活动），委托方承诺按照合同规定的期限和程序向委托人支付服务报酬。"
    }
  },
  {
    id: "gk-694",
    pattern: /(ст(атья|\.)?\s*694(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|694-беренесы?|694-берене|article\s*694)/gi,
    title: {
      [Language.RU]: "Статья 694 ГК КР. Оплата услуг",
      [Language.KG]: "КР ЖК 694-беренеси. Кызмат көрсөтүүлөр үчүн төлөө",
      [Language.EN]: "Article 694 CC KR. Payment of Services",
      [Language.ZH]: "吉国民法典第694条. 服务付款条目"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть II)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (II бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part II)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第二部分)"
    },
    text: {
      [Language.RU]: "Заказчик обязан оплатить оказанные ему услуги в сроки и в порядке, которые указаны в договоре возмездного оказания услуг. В случае невозможности исполнения, возникшей по вине заказчика, услуги подлежат оплате в полном объеме, если иное не предусмотрено законом или договором.",
      [Language.KG]: "Буйрутмачы ага көрсөтүлгөн кызматтар үчүн келишимде көрсөтүлгөн мөөнөттөрдө жана тартипте акы төлөөгө милдеттүү. Кардардын күнөөсү боюнча милдеттенмени аткаруу мүмкүн болбогон учурда, эгерде мыйзамда же келишимде башкача каралбаса, кызмат көрсөтүүлөрдүн акысы толук көлөмдө төлөнүүгө тийиш.",
      [Language.EN]: "The client is obliged to pay for services rendered within the terms and in the manner specified in the agreement. If performance becomes impossible due to the fault of the client, the contractor is entitled to receive full payment of services, unless otherwise provided by law or the agreement.",
      [Language.ZH]: "委托方应当按照有偿服务合同规定的期限和程序向受托方支付费用。若因委托方自身原因导致服务工作无法开展或者给工作造成阻碍，除非法律或合同另有约定，委托方依然应全额支付合同总价款。"
    }
  },
  {
    id: "gk-697",
    pattern: /(ст(атья|\.)?\s*697(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|697-беренесы?|697-берене|article\s*697)/gi,
    title: {
      [Language.RU]: "Статья 697 ГК КР. Односторонний отказ от исполнения договора услуг",
      [Language.KG]: "КР ЖК 697-беренеси. Кызмат келишимин аткаруудан бир тараптуу баш тартуу",
      [Language.EN]: "Article 697 CC KR. Unilateral Refusal to Execute a Service Contract",
      [Language.ZH]: "吉国民法典第697条. 有偿服务合同单方解除权"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть II)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (II бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part II)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第二部分)"
    },
    text: {
      [Language.RU]: "Заказчик вправе отказаться от исполнения договора возмездного оказания услуг при условии оплаты исполнителю фактически понесенных им расходов. Исполнитель вправе отказаться от исполнения обязательств по договору лишь при условии полного возмещения заказчику убытков.",
      [Language.KG]: "Буйрутмачы аткаруучуга ал тарткан иш жүзүндөгү чыгымдарды гана төлөп берүү шарты менен кызмат укуктуу келишиминен баш тартууга укуктуу. Аткаруучу келишим боюнча милдеттенмелерин аткаруудан буйрутмачыга келтирилген зыяндын ордун толук толтуруп бергенде гана баш тартууга укуктуу.",
      [Language.EN]: "The client has the right to refuse performance of the paid services agreement, provided they compensate the contractor for actual expenses incurred. The contractor has the right to refuse commitments under the contract only under the condition of full indemnification of losses caused to the client.",
      [Language.ZH]: "委托方在向受托方完全结清其实际已产生的合理支出费用的前提下，有权单方解除有偿服务合同。若受托方拟单方向甲方提出退单或解除合同，唯有在此前全额赔偿委托方由此遭受的全部直接与现实利息损失时，才具法律效力。"
    }
  },
  {
    id: "gk-201",
    pattern: /(ст(атья|\.)?\s*201(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|201-беренесы?|201-берене|article\s*201)/gi,
    title: {
      [Language.RU]: "Статья 201 ГК КР. Доверенность",
      [Language.KG]: "КР ЖК 201-беренеси. Ишеним кат",
      [Language.EN]: "Article 201 CC KR. Power of Attorney",
      [Language.ZH]: "吉国民法典第201条. 授权委托书 (Dorverennost)"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть I)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (I бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part I)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第一部分)"
    },
    text: {
      [Language.RU]: "Доверенностью признается письменное полномочие, выдаваемое одним лицом (доверителем) другому лицу (поверенному/представителю) для представительства перед третьими лицами. Доверенность на совершение сделок, требующих нотариальной формы, должна быть нотариально удостоверена.",
      [Language.KG]: "Бир жак (ишеним билдирүүчү) тарабынан экинчи жакка (өкүлгө) үчүнчү жактардын алдында өкүлчүлүк кылуу үчүн жазуу жүзүндө берилген ыйгарым укук ишеним кат деп таанылат. Нотариалдык күбөлөндүрүүнү талап кылган бүтүмдөрдү жасоо үчүн берилген ишеним кат нотариус тарабынан тастыкталууга тийиш.",
      [Language.EN]: "A power of attorney is a written authorization issued by one person (the principal) to another person (the agent/representative) for representation in front of third parties. A power of attorney to execute transactions requiring notarization must be notarized.",
      [Language.ZH]: "授权委托书是指一人（委托人）向另一人（受托代理人/代表人）签发的书面授权书，用以代表其在第三方主体面前行使民事行为。凡进行法律规定必须经由公证程序交易的授权书，应进行强制性强制公证。"
    }
  },
  {
    id: "gk-203",
    pattern: /(ст(атья|\.)?\s*203(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|203-беренесы?|203-берене|article\s*203)/gi,
    title: {
      [Language.RU]: "Статья 203 ГК КР. Срок доверенности",
      [Language.KG]: "КР ЖК 203-беренеси. Ишеним каттын мөөнөтү",
      [Language.EN]: "Article 203 CC KR. Validity Period of Power of Attorney",
      [Language.ZH]: "吉国民法典第203条. 授权委托书的授权期限"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть I)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (I бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part I)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第一部分)"
    },
    text: {
      [Language.RU]: "Срок действия доверенности не может превышать трех лет. Если срок в доверенности не указан, она сохраняет силу в течение одного года со дня ее совершения. Доверенность, в которой не указана дата ее совершения, является ничтожной (недействительной).",
      [Language.KG]: "Ишеним каттын мөөнөтү үч жылдан ашпоого тийиш. Эгерде анда мөөнөтү көрсөтүлбөсө, ал түзүлгөн күндөн тартып бир жыл бою жарактуу сакталат. Түзүлгөн (берилген) күнү көрсөтүлбөгөн ишеним кат жараксыз (күчүн жоготкон) деп эсептелет.",
      [Language.EN]: "The validity period of a power of attorney cannot exceed three years. If no period is specified, it remains valid for exactly one year from the date of execution. A power of attorney with no specified date of execution is null and void.",
      [Language.ZH]: "授权委托书有效期不得超过三年。如果未具体注明有效期，授权自签署之日起整一年内继续有效。未标明具体签署或出具日期的授权委托书属于自始绝对无效公文。"
    }
  },
  {
    id: "gk-320",
    pattern: /(ст(атья|\.)?\s*320(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|320-беренесы?|320-берене|article\s*320)/gi,
    title: {
      [Language.RU]: "Статья 320 ГК КР. Понятие неустойки",
      [Language.KG]: "КР ЖК 320-беренеси. Айып төлөмдүн (неустойканын) түшүнүгү",
      [Language.EN]: "Article 320 CC KR. Liquidated Penalty Concept",
      [Language.ZH]: "吉国民法典第320条. 违约金 (Neustoyka) 的定义"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть I)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (I бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part I)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第一部分)"
    },
    text: {
      [Language.RU]: "Неустойкой (штрафом, пеней) признается определенная законом или договором денежная сумма, которую должник обязан уплатить кредитору в случае неисполнения или ненадлежащего исполнения обязательства, в частности в случае просрочки исполнения. По требованию об уплате неустойки кредитор не обязан доказывать причинение ему убытков.",
      [Language.KG]: "Мыйзам же келишим менен аныкталган, милдеттенмени аткарбаган же талаптагыдай эмес аткарган учурда (убактысын өткөрүп жибергенде) карызкор кредиторго төлөөгө милдеттүү болгон акчалай сумма айып төлөм (штраф, пеня) деп таанылат. Айып төлөмдү талап кылууда кредитор келтирилген зыянды далилдөөгө милдеттүү эмес.",
      [Language.EN]: "A penalty (fine, delay interest) is a sum of money defined by law or the contract which a debtor is obliged to pay to the creditor in case of failure or improper execution of obligations, particularly on delays. The creditor is not required to prove losses to claim it.",
      [Language.ZH]: "违约金（罚金、滞纳金）是指法律规定或合同双方约定的特定的货币数额，债务人若发生不履行、债务履行不符合约定、或者偏离进度时归债权人。对于违约金赔付，债权人无需证明其直接实际遭受了财产利息亏损即可主张物权。"
    }
  },
  {
    id: "gk-386",
    pattern: /(ст(атья|\.)?\s*386(\s*гк\s*кр|\s*гр(ажданского)?\s*кодекса)?|386-беренесы?|386-берене|article\s*386)/gi,
    title: {
      [Language.RU]: "Статья 386 ГК КР. Свобода договора",
      [Language.KG]: "КР ЖК 386-беренеси. Келишимдин эркиндиги",
      [Language.EN]: "Article 386 CC KR. Freedom of Contract",
      [Language.ZH]: "吉国民法典第386条. 契约/合同自由原则"
    },
    source: {
      [Language.RU]: "Гражданский кодекс Кыргызской Республики (Часть I)",
      [Language.KG]: "Кыргыз Республикасынын Жарандык кодекси (I бөлүм)",
      [Language.EN]: "Civil Code of the Kyrgyz Republic (Part I)",
      [Language.ZH]: "吉尔吉斯共和国民法典 (第一部分)"
    },
    text: {
      [Language.RU]: "Граждане и юридические лица свободны в заключении договора. Понуждение к заключению договора не допускается, за исключением случаев, когда обязанность заключить договор предусмотрена настоящим Кодексом, законом или добровольно принятым обязательством. Стороны могут заключить договор как предусмотренный, так и не предусмотренный законом.",
      [Language.KG]: "Жарандар жана юридикалык жактар келишим түзүүдө эркин болушат. Эгерде ушул Кодексте, мыйзамда же ыктыярдуу кабыл алынган милдеттенмеде каралбаса, келишим түзүүгө мажбурлоого жол берилбейт. Тараптар мыйзамда каралган же каралбаган да келишим түзө алышат.",
      [Language.EN]: "Citizens and legal entities are completely free to conclude agreements. Forcible coercion to execute any agreement is strongly prohibited, except when such obligation is directly mandated by this Code, statutes, or voluntarily accepted commitments.",
      [Language.ZH]: "公民及法律实体（法人）签署合同完全自愿独立。明文禁止强迫他人缔结合同，除非吉国民法典、法律法规有强制设立或此前双方有主动承担意愿。当事人既可以订立法律法规已有的有名合同，也可以签署非条文直接提及的无名合同。"
    }
  },
  {
    id: "constitution-kr",
    pattern: /(конституци[ия]\s*кр|конституции\s*кыргызской\s*республики|constitution\s*of\s*the\s*kyrgyz\s*republic)/gi,
    title: {
      [Language.RU]: "Конституция Кыргызской Республики",
      [Language.KG]: "Кыргыз Республикасынын Конституциясы",
      [Language.EN]: "Constitution of the Kyrgyz Republic",
      [Language.ZH]: "吉尔吉斯共和国宪法"
    },
    source: {
      [Language.RU]: "Основной Закон Кыргызской Республики",
      [Language.KG]: "Кыргыз Республикасынын Баш мыйзамы",
      [Language.EN]: "Supreme Law of the Kyrgyz Republic",
      [Language.ZH]: "吉尔吉斯共和国根本大法"
    },
    text: {
      [Language.RU]: "Конституция КР является высшим нормативным правовым актом прямого действия на всей территории республики. Права и свободы человека священны, неотчуждаемы и принадлежат каждому от рождения. Право частной собственности охраняется законом. Каждый имеет право на судебную защиту своих прав и свобод.",
      [Language.KG]: "Баш мыйзам республиканын бүткүл аймагында түз аракеттенүүчү жогорку укуктук күчкө ээ. Адамдын укуктары жана эркиндиктери ажырагыс, ыйык жана ар бир адамга туулганынан таандык. Жеке менчик укугу мыйзам менен корголот. Ар ким өзүнүн укуктарын жана эркиндиктерин соттук коргоого укуктуу.",
      [Language.EN]: "The Constitution is the supreme law of the state with self-executing direct legal effect. Human rights and freedoms are sacred, inalienable, and belong to everyone from birth. Private property rights are fully protected by law. Everyone has the right to prompt judicial protection of their rights.",
      [Language.ZH]: "宪法是吉尔吉斯共和国最高法律，在全国领土内具备最高地位和直接适用法律效力。人权和自由神圣不可侵犯，属于与生俱来。私人财产所有权受吉国法律绝对保护，每一位民事主体均享有平等取得独立司法保护保障的权利。"
    }
  }
];
