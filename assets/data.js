/* AMER — Microsoft Track. Program data verified against official Microsoft pages.
   Every record carries the exact source URL and the date it was checked. */

const VERIFIED = "1 يناير 2027";

const PROFILE_DEFAULT = {
  name: "عامر كريم",
  age: 24,
  country: "EG",
  stage: "secondary",          // secondary | university | graduate
  universityEmail: false,
  company: false,
  github: "amerkarim888"
};

/* status logic keys:
   university  -> needs enrolment at an accredited college/university
   uniEmail    -> needs an institution email address
   company     -> needs a registered legal entity
   nominations -> needs an MVP/Microsoft employee nomination
   internship  -> needs final-year university enrolment + STEM
*/
const PROGRAMS = [
  {
    id: "learn",
    en: "Microsoft Learn + Student Hub",
    ar: "التعلّم المجاني على Microsoft Learn",
    cat: "تعلّم",
    status: "now",
    requires: [],
    cost: "مجاني",
    deadline: null,
    why: "مسارات كاملة على AZ-900 و AI-901 و Copilot و GitHub Copilot، بدون أي شرط سن أو دراسة.",
    rules: [
      "حساب Microsoft مجاني، مفيش شرط سن ولا شرط دراسة.",
      "صفحة Student Hub بتجمع المسارات وروابط Azure for Students و GitHub Education.",
      "اختيار «Student» في Interest Survey بيفتح الخصم الأكاديمي للامتحانات فقط لو التحقق من الدراسة نجح."
    ],
    evidence: "حساب Learn + شهادة إتمام المسار (Badge) + رقم الدورة في بروفايلك.",
    next: "افتح المسار وابدأ الوحدة الأولى النهاردة.",
    source: "https://learn.microsoft.com/en-us/training/student-hub/",
    sourceLabel: "Microsoft Learn — Student Hub",
    extra: [{ label: "Student Credentials", url: "https://learn.microsoft.com/en-us/training/student-hub/credentials" }]
  },
  {
    id: "certs",
    en: "Microsoft Certifications — Fundamentals",
    ar: "شهادات الأساسيات (AZ-900 و AI-901)",
    cat: "شهادة",
    status: "now",
    requires: [],
    cost: "50 دولار للامتحان في مصر",
    deadline: null,
    why: "مفيش شرط سن أو دراسة للامتحان نفسه. السعر في مصر 50 دولار، والخصم الأكاديمي مش متاح قبل الجامعة.",
    rules: [
      "امتحانات Fundamentals: 45 دقيقة، درجة النجاح 700.",
      "السعر بيتحدد حسب الدولة؛ في مصر ظهر 50 دولار لـ AZ-900 و AI-901 (اتأكدت من صفحة الامتحان باختيار Egypt).",
      "الخصم الأكاديمي متاح في أغلب الدول ما عدا الهند والصين، لكنه محتاج تحقق من حالة دراسية جامعية.",
      "الحجز من Pearson VUE أو Certiport (Certiport للطلبة والمدرّسين)، وبحد أقصى 90 يوم قدام.",
      "لو رسبت: إعادة بعد 24 ساعة، وبعدها المواعيد بتختلف."
    ],
    evidence: "شهادة Microsoft موثقة في بروفايل Learn + رقم الامتحان + تاريخه.",
    next: "ذاكر المسار مجانًا الأول، وبعد الامتحان التجريبي قرر الدفع.",
    source: "https://learn.microsoft.com/en-us/credentials/certifications/exams/az-900/",
    sourceLabel: "Exam AZ-900 (Microsoft Learn)",
    extra: [
      { label: "Exam AI-901", url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/ai-901/" },
      { label: "أسعار وخصم الطلبة", url: "https://learn.microsoft.com/en-us/credentials/certifications/student-discounts" }
    ]
  },
  {
    id: "applied",
    en: "Microsoft Applied Skills",
    ar: "الاعتمادات العملية (Applied Skills)",
    cat: "اعتماد عملي",
    status: "now",
    requires: [],
    cost: "السعر غير معلن — تحقق قبل الحجز",
    deadline: null,
    why: "اعتماد بمعمل تفاعلي مش امتحان اختيار من متعدد، ومفيش شرط سن أو دراسة معلن. التكلفة مش منشورة على الصفحات الرسمية.",
    rules: [
      "بتنفّذ مهام حقيقية في بيئة Azure أو Microsoft 365 أو Power Platform.",
      "المدة: 30 دقيقة للمستوى Beginner، و45 دقيقة لـ Intermediate أو Expert.",
      "النتيجة بتظهر في دقايق، ولحد 24 ساعة في بروفايل Learn.",
      "8 اعتمادات Beginner معروضة حاليًا، منها Create an AI agent و Get started with classes, properties, and methods in C#.",
      "السعر مش منشور على صفحات المسار اللي راجعتها — متعتبرهاش مجانية قبل ما تشوف صفحة الاعتماد."
    ],
    evidence: "شارة الاعتماد + اسم المعمل + تاريخ الحصول عليه.",
    next: "افتح صفحة Create an AI agent واقرأ المهارات المقاسة قبل أي حجز.",
    source: "https://learn.microsoft.com/en-us/credentials/applied-skills/",
    sourceLabel: "Microsoft Applied Skills",
    extra: [
      { label: "Create an AI agent", url: "https://learn.microsoft.com/en-us/credentials/applied-skills/create-an-ai-agent/" },
      { label: "Assessment lab FAQ", url: "https://learn.microsoft.com/en-us/credentials/support/assessment-lab-frequently-asked-questions" }
    ]
  },
  {
    id: "reactor",
    en: "Microsoft Reactor",
    ar: "فعاليات Reactor المباشرة",
    cat: "فعالية",
    status: "now",
    requires: [],
    cost: "التسجيل من الموقع",
    deadline: null,
    why: "95 جلسة معروضة في 31 ديسمبر 2026، الوقت معروض بتوقيت القاهرة، والتسجيل لكل جلسة من صفحتها.",
    rules: [
      "مفيش شرط سن أو دراسة معلن.",
      "الجلسات أونلاين ومباشرة على قناة Reactor على يوتيوب.",
      "رابط /reactor/events بيرجع 404 دلوقتي؛ الجدول على الصفحة الرئيسية.",
      "مفيش سعر معلن على الصفحة."
    ],
    evidence: "سجل حضورك لجلسة + لينك الجلسة + ملاحظاتك.",
    next: "اختار جلسة واحدة في يناير وسجّل فيها.",
    source: "https://developer.microsoft.com/en-us/reactor/",
    sourceLabel: "Microsoft Reactor"
  },
  {
    id: "csc",
    en: "Microsoft Learn Cloud Skills Challenge",
    ar: "تحديات Learn (Cloud Skills Challenge)",
    cat: "تحدي",
    status: "now",
    requires: [],
    cost: "مجاني",
    deadline: "1 مارس 2027",
    why: "متاح دلوقتي، لكن مايكروسوفت بتقفل Plans و Challenges في 1 مارس 2027، والإنشاء الجديد بيتوقف 15 يناير 2027.",
    rules: [
      "تحدي على مجموعة محتوى على Learn مع leaderboard.",
      "من 15 يناير 2027 مفيش إنشاء خطط أو تحديات جديدة.",
      "من 1 مارس 2027 التحديات مش متاحة خالص."
    ],
    evidence: "لقطة من نتيجة التحدي + تاريخه.",
    next: "لو هتعمله، اعمله قبل 15 يناير.",
    source: "https://learn.microsoft.com/en-us/training/challenges",
    sourceLabel: "Cloud Skills Challenge",
    extra: [{ label: "إعلان التقاعد", url: "https://learn.microsoft.com/en-us/training/support/plans-and-challenges-retirement" }]
  },
  {
    id: "ambassadors",
    en: "Microsoft Student Ambassadors",
    ar: "سفراء الطلبة",
    cat: "مجتمع",
    status: "later",
    requires: ["university"],
    cost: "مجاني",
    deadline: null,
    why: "شرطه الرسمي: 18 سنة أو أكتر + تسجيل في كلية أو جامعة معتمدة. أنت في ثانوية عامة، فالشرط التاني لسه مش متحقق.",
    rules: [
      "18 سنة على الأقل وقت التسجيل.",
      "طالب مسجّل في كلية أو جامعة معتمدة، أي تخصص وأي مستوى، بدوام كامل أو جزئي.",
      "مش مسجّل قبل كده واتشال من البرنامج، ومش موظف أو متدرب أو متعاقد مع مايكروسوفت.",
      "التسجيل مفتوح على مدار السنة ومفيش تقديم — التسجيل نفسه أقل من 5 دقايق.",
      "بعد التسجيل بتكمّل أنشطة (محتوى أو جلسات تعلّم) وتوصلك دعوة للانضمام.",
      "دول مستثناة: كوبا، إيران، كوريا الشمالية، سوريا، القرم ودونيتسك ولوهانسك. مصر مش في القائمة."
    ],
    evidence: "إثبات تسجيل جامعي (إيميل الجامعة أو إثبات قيد) + أنشطة منشورة.",
    next: "أجّله لحد ما تستلم إثبات القيد الجامعي.",
    source: "https://mvp.microsoft.com/en-US/studentambassadors/faq",
    sourceLabel: "Student Ambassadors FAQ"
  },
  {
    id: "azure-students",
    en: "Azure for Students",
    ar: "Azure للطلبة",
    cat: "أدوات",
    status: "later",
    requires: ["university", "uniEmail"],
    cost: "مجاني (100 دولار كريدت/سنة)",
    deadline: null,
    why: "شرطه: 18+ وطالب بدوام كامل في مؤسسة تعليم عالي معتمدة، والتحقق بإيميل المؤسسة. الاتنين لسه مش متحققين.",
    rules: [
      "18 سنة على الأقل.",
      "طالب بدوام كامل في مؤسسة تعليمية معتمدة تمنح درجات علمية.",
      "التحقق من الحالة الدراسية بإيميل المؤسسة.",
      "100 دولار كريدت لمدة سنة، بدون كارت بنكي، وبيتجدد كل سنة طول ما أنت طالب.",
      "مش متاح لمسارات MOOC أو تدريب مهني من جهات ربحية."
    ],
    evidence: "إيميل الجامعة + تفعيل الاشتراك.",
    next: "أجّله لحد الجامعة.",
    source: "https://learn.microsoft.com/en-us/azure/education-hub/about-azure-for-students",
    sourceLabel: "What is Azure for Students?"
  },
  {
    id: "imaginecup",
    en: "Imagine Cup 2027",
    ar: "كأس الخيال 2027",
    cat: "مسابقة",
    status: "later",
    requires: ["company"],
    cost: "مجاني",
    deadline: "28 فبراير 2027",
    why: "المسابقة بقت مسابقة شركات: محتاجة كيان قانوني متأسس بعد 2 نوفمبر 2024 ومؤهل لبرنامج Microsoft for Startups.",
    rules: [
      "18 سنة على الأقل وقت التقديم.",
      "شركة كيان قانوني متأسس في أو بعد 2 نوفمبر 2024.",
      "منتج أو خدمة Software-based قابلة للتقييم.",
      "مؤهلة لـ Microsoft for Startups: من pre-seed لـ Series B، خاصة للربح، مقرها في دولة فيها Azure، وأقل من 350 ألف دولار كريدت مجاني.",
      "فئة Student Startup: كل المؤسسين طلبة مسجّلين بين 30 سبتمبر 2026 و31 مايو 2027.",
      "أقصى عدد أعضاء الفريق: 4.",
      "شرط Azure: دولار واحد على 10 خدمات مختلفة بحلول 28 فبراير 2027.",
      "التقديم من 2 نوفمبر 2026 لحد 28 فبراير 2027."
    ],
    evidence: "سجل تجاري + حساب Microsoft for Startups + اشتراك Azure فيه صرف فعلي.",
    next: "مش متاح قبل تسجيل شركة. سجّله في الخطة بعيد المدى.",
    source: "https://imaginecup.microsoft.com/en-us/support/faq",
    sourceLabel: "Imagine Cup 2027 FAQ"
  },
  {
    id: "startups",
    en: "Microsoft for Startups",
    ar: "مايكروسوفت للشركات الناشئة",
    cat: "شركات",
    status: "later",
    requires: ["company"],
    cost: "مجاني (كريدت)",
    deadline: null,
    why: "بيحتاج شركة مسجّلة باسم مطابق للأوراق القانونية، ومنتج مملوك للشركة.",
    rules: [
      "شركة خاصة للربح، مقرها في دولة فيها Azure.",
      "منتج Software-based مملوك للشركة.",
      "أقل من 350 ألف دولار كريدت مجاني، ومش Series C أو بعدها.",
      "مش جهة تعليمية أو حكومية أو استشارية، ومش تعدين عملات رقمية.",
      "لحد 150 ألف دولار كريدت Azure، وAzure for Startups بيدي 1000 دولار فورًا من غير تقديم."
    ],
    evidence: "أوراق الشركة + حساب Microsoft + بيانات دفع.",
    next: "أجّله لحد ما يكون فيه شركة.",
    source: "https://learn.microsoft.com/en-us/startups/microsoft-for-startups/application",
    sourceLabel: "How to Apply — Microsoft for Startups"
  },
  {
    id: "mvp",
    en: "Microsoft MVP",
    ar: "برنامج MVP",
    cat: "تقدير",
    status: "later",
    requires: ["nominations"],
    cost: "مجاني",
    deadline: null,
    why: "مفيش تقديم مباشر: لازم ترشيح من MVP حالي أو موظف مايكروسوفت، ومساهمات موثقة في آخر 12 شهر.",
    rules: [
      "ترشيح من MVP حالي أو موظف مايكروسوفت بدوام كامل.",
      "18+، شخص طبيعي، مش موظف مايكروسوفت ولا متعاقد شغال معاها.",
      "مساهمات مؤثرة في مجتمع مايكروسوفت التقني في آخر 12 شهر.",
      "القرار بياخد لحد 90 يوم."
    ],
    evidence: "سجل مساهمات عام لمدة سنة: محتوى، محاضرات، مساهمات في مستودعات مفتوحة.",
    next: "ده هدف سنة أو سنتين، مش هدف السنة دي.",
    source: "https://mvp.microsoft.com/en-US/faq?section=mvp",
    sourceLabel: "MVP FAQ"
  },
  {
    id: "internships",
    en: "Microsoft University Internships (Egypt)",
    ar: "التدريب الجامعي في مصر",
    cat: "تدريب",
    status: "later",
    requires: ["internship"],
    cost: "مدفوع (تدريب)",
    deadline: null,
    why: "شرط مصر: طالب جامعي بدوام كامل في السنة الأخيرة أو خلال 12 شهر من التخرج، تخصص STEM. وكمان مفيش وظائف تدريب عامة مفتوحة لمصر النهاردة.",
    rules: [
      "طالب جامعي بدوام كامل في السنة الأخيرة أو خلال 12 شهر من التخرج.",
      "تخصص STEM.",
      "متاح لجدول تدريب دوام كامل، وعندك حق قانوني للعمل في مصر.",
      "طلاقة في اللغة المحلية مطلوبة في بعض الوظائف اللي بتتعامل مع العملاء.",
      "آخر فحص في 1 يناير 2027: وظيفتين تدريب بس لمصر، والاتنين تحت Ignite Program لأصحاب الإعاقات (نُشروا 18 ديسمبر 2026). صفر وظائف في الإمارات.",
      "برامج Discovery و Explore مقرها أمريكا فقط."
    ],
    evidence: "إثبات قيد جامعي + سيرة ذاتية + مشاريع موثقة.",
    next: "أجّله لحد الجامعة، وفعّل تنبيه وظائف من الآن.",
    source: "https://careers.microsoft.com/v2/global/en/internship_eligibility",
    sourceLabel: "Internship Eligibility — Microsoft Careers",
    extra: [{ label: "وظائف التدريب في مصر", url: "https://apply.careers.microsoft.com/careers?query=intern&location=Egypt" }]
  }
];

/* Evidence rows. Only URLs that answered 200 on 1 Jan 2027 are marked verified. */
const EVIDENCE = [
  {
    id: "ev-studio",
    cap: "استوديو مشاهد ثلاثية الأبعاد بواجهة عربية",
    domain: "تطوير ويب",
    cred: "AZ-900",
    match: "تقريبي",
    url: "https://amerkarim888.github.io/amer-studio/",
    label: "amer-studio",
    verified: true
  },
  {
    id: "ev-hadithi",
    cap: "منصة محتوى عربي ببيانات كبيرة وفهرسة",
    domain: "بيانات",
    cred: "DP-900",
    match: "تقريبي",
    url: "https://amerkarim888.github.io/hadithi/",
    label: "hadithi",
    verified: true
  },
  {
    id: "ev-reading",
    cap: "تجربة تعلّم باختبارات ودرجات وشهادة",
    domain: "تجربة تعلّم",
    cred: "AI-901",
    match: "تقريبي",
    url: "https://amerkarim888.github.io/amer-reading/",
    label: "amer-reading",
    verified: true
  },
  {
    id: "ev-aei",
    cap: "نظام هندسي بمحرك معادلات واختبارات آلية",
    domain: "هندسة برمجيات",
    cred: "Applied Skills: Create an AI agent",
    match: "تقريبي",
    url: "https://github.com/amerkarim888/AMER-Engineering-Intelligence",
    label: "AMER-Engineering-Intelligence",
    verified: true
  },
  {
    id: "ev-gallery",
    cap: "فهرس مشاريع بحالة فحص HTTP لكل لينك",
    domain: "تطوير ويب",
    cred: "—",
    match: "لا يوجد اعتماد مطابق",
    url: "https://eng-amer-karim.pages.dev/gallery/index.html",
    label: "gallery",
    verified: true
  },
  {
    id: "ev-site",
    cap: "الموقع الشخصي ومساحات المشاريع",
    domain: "تطوير ويب",
    cred: "—",
    match: "لا يوجد اعتماد مطابق",
    url: "https://eng-amer-karim.pages.dev/",
    label: "eng-amer-karim",
    verified: true
  },
  {
    id: "ev-appinventor",
    cap: "تطبيقات أندرويد في MIT App Inventor (لعبة سوبر ماركت و diggame)",
    domain: "تطبيقات موبايل",
    cred: "—",
    match: "لا يوجد اعتماد مطابق",
    url: null,
    label: "بدون لينك عام",
    verified: false
  },
  {
    id: "ev-cisco",
    cap: "شهادة Cisco",
    domain: "شبكات",
    cred: "—",
    match: "مش شهادة مايكروسوفت",
    url: null,
    label: "بدون لينك عام",
    verified: false
  },
  {
    id: "ev-digiteach",
    cap: "شهادة Digiteach",
    domain: "تدريب عام",
    cred: "—",
    match: "مش شهادة مايكروسوفت",
    url: null,
    label: "بدون لينك عام",
    verified: false
  }
];

/* Things that changed and invalidate older advice. */
const CHANGES = [
  {
    what: "AI-900 اتقفل واستُبدل بـ AI-901",
    when: "30 يونيو 2026",
    detail: "أي مصدر بيقول «ذاكر AI-900» بقى قديم. الامتحان الحالي AI-901، والسعر في مصر 50 دولار.",
    url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/ai-901/"
  },
  {
    what: "MS-900 اتقفل واستُبدل بـ AB-900",
    when: "31 مارس 2026",
    detail: "البديل هو Microsoft 365 Certified: Copilot and Agent Administration Fundamentals.",
    url: "https://learn.microsoft.com/en-us/credentials/certifications/exams/ab-900/"
  },
  {
    what: "Imagine Cup بقت مسابقة شركات",
    when: "قواعد 4 نوفمبر 2026",
    detail: "مش مسابقة طلبة بس: كيان قانوني مسجّل شرط أساسي، وفيه فئة Student Startup جواها.",
    url: "https://imaginecup.microsoft.com/en-us/support/faq"
  },
  {
    what: "خطط وتحديات Learn بتتقفل",
    when: "1 مارس 2027",
    detail: "من 15 يناير 2027 مفيش إنشاء جديد، ومن 1 مارس مفيش استخدام خالص.",
    url: "https://learn.microsoft.com/en-us/training/support/plans-and-challenges-retirement"
  },
  {
    what: "Student Ambassadors بقت تسجيل بدون تقديم",
    when: "محدث 2026",
    detail: "مفيش تقديم ولا فلترة: تسجيل 5 دقايق، وبعدين أنشطة، وبعدين دعوة.",
    url: "https://mvp.microsoft.com/en-US/studentambassadors/faq"
  }
];

/* Next actions. `when` is a function of the profile; done state lives in localStorage. */
const ACTIONS = [
  { id: "a1", t: "افتح Microsoft Learn واختار المسار الأول (AZ-900)", d: "مجاني، ومش محتاج أي شرط.", when: () => true },
  { id: "a2", t: "امتحان تجريبي (Practice Assessment) قبل أي حجز", d: "مجاني على صفحة الامتحان.", when: () => true },
  { id: "a3", t: "قرر موضوع الـ 50 دولار لامتحان AZ-900", d: "الدفع قرارك أنت، مش قرار تلقائي.", when: () => true },
  { id: "a4", t: "احضر جلسة Reactor واحدة", d: "التسجيل من صفحة الجلسة، والجدول بتوقيت القاهرة.", when: () => true },
  { id: "a5", t: "اقرأ المهارات المقاسة في Create an AI agent", d: "قبل أي حجز اعرف السعر من صفحة الاعتماد.", when: () => true },
  { id: "a6", t: "سجّل أول مساهمة في سجل المساهمات", d: "أي مقال أو ورشة أو مساهمة مفتوحة، بالتاريخ واللينك.", when: () => true },
  { id: "a7", t: "فعّل تنبيه وظائف Microsoft Careers لمصر", d: "مفيش تدريب عام مفتوح لمصر دلوقتي، فالتنبيه هو اللي بيجيب الخبر.", when: () => true },
  { id: "a8", t: "بعد استلام إثبات القيد الجامعي: سجّل Student Ambassadors", d: "الشرط الوحيد الناقص هو التسجيل الجامعي.", when: (p) => p.stage === "university" },
  { id: "a9", t: "بعد التحقق بإيميل الجامعة: فعّل Azure for Students", d: "100 دولار كريدت سنة بدون كارت.", when: (p) => p.stage === "university" && p.universityEmail }
];
