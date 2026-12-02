// Copy for the v2 design. Sourced from Shahad's profile summary (Dec 2026),
// LinkedIn, and the case studies in src/data. Rules carried over from that summary:
// - Yusor: she did NOT deploy the live demo; don't claim it.
// - Travel-In: the demo is no longer live; no live link.
// - Never claim BRDs, UAT, Jira, or hands-on Agile experience.

type Featured = {
  id: string;
  art: string;
  title: string;
  tags: string;
  role: string;
  body: string;
  metric: string;
  chips: string[];
  href: string;
  repo?: string;
  demo?: string;
};

type More = {
  title: string;
  badge: string;
  body: string;
  link?: { label: string; href: string };
};

const en = {
  nav: {
    subtitle: "AI Product Builder · Agentic AI · Full Stack",
    links: [
      { href: "#work", label: "Work" },
      { href: "#experience", label: "Experience" },
      { href: "#about", label: "About" },
    ],
    talk: "Let's talk",
    classic: "Classic site",
    lang: "عربي",
  },
  hero: {
    eyebrow: "AI Product Builder · Arabic-first · Full stack",
    headlineA: "Building AI",
    headlineB: "people can",
    headlineEm: "trust.",
    sub: [
      "I turn business needs into shipped AI products, owning both the engineering and the product decisions. Every answer is ",
      { u: "cited" },
      ", every risky action needs ",
      { u: "approval" },
      ", and every claim is ",
      { u: "measured" },
      ".",
    ] as (string | { u: string })[],
    ctaWork: "See my work",
    ctaLinkedIn: "LinkedIn profile",
    openTo:
      "Open to IT Product Manager, Technical AI PM & AI Engineer roles · Available now · Eastern Province or Riyadh",
    cards: {
      faithfulness: { value: "0.94", label: "faithfulness", note: "Yusor HR agent" },
      agents: { value: "200+", label: "employees use my tools", note: "Algosaibi Group" },
      award: { value: "1st place", label: "Rkiza V-Camp 2026", note: "Travel-In · built in 7 days" },
      checklistTitle: "My AI…",
      checklist: ["cites its sources", "asks before it acts", "says “I don't know”"],
    },
  },
  pillars: [
    {
      icon: "product",
      title: "Product Thinking",
      items: "Problem framing · Scoping · Success metrics · Human-in-the-loop design",
    },
    {
      icon: "ai",
      title: "AI Engineering",
      items: "Multi-agent systems · Hybrid RAG · LLM evaluation (Ragas) · Local LLMs",
    },
    {
      icon: "enterprise",
      title: "Full Stack & Enterprise",
      items: "Next.js · FastAPI · ASP.NET Core · Entra ID SSO · Microsoft Graph",
    },
  ],
  work: {
    title: "Proof, not promises",
    subtitle: "Real data, measured results, and systems people use.",
    caseStudy: "Read case study",
    myRole: "My role",
    code: "Code",
    demo: "Watch demo",
    featured: [
      {
        id: "yusor",
        art: "yusor",
        title: "Yusor (يُسر)",
        tags: "Bilingual multi-agent HR assistant · Bootcamp capstone",
        role: "Repo owner · co-led evaluation · Arabic experience · Growth Agent",
        body: "Answers employee questions from the HR database and Saudi Labor Law, cites its sources, checks every answer before the user sees it, and holds risky actions for human approval.",
        metric: "Faithfulness 0.94 · context recall 0.91 · 54/54 golden cases · 158 unit tests",
        chips: ["Hybrid RAG", "Qdrant", "FastAPI", "Ragas"],
        href: "/work/yusor/",
        repo: "https://github.com/ShahadBusaleh/YusrAgent",
        demo: "https://drive.google.com/drive/folders/1OD2wvYFTHIAyO9OaUVcE1hvelW9TOnow",
      },
      {
        id: "meeting",
        art: "meeting",
        title: "MOM Platform",
        tags: "AI meeting minutes · Deployed",
        role: "Designed and built end to end",
        body: "Records meetings and turns them into summaries and formal minutes on a local LLM, inside the company IT portal with single sign-on, so meeting content never leaves company servers.",
        metric: "200+ users · replaced a paid transcription subscription",
        chips: ["Next.js", "FastAPI", "LM Studio", "Entra ID"],
        href: "/work/meeting-assistant/",
      },
      {
        id: "sada",
        art: "sada",
        title: "Sada (صدى)",
        tags: "Agentic audience intelligence · AgentX Finalist",
        role: "Agents, backend & API integrations · human labeling",
        body: "Turns audience data from official YouTube, X and Instagram accounts into content decisions: what to post, where, when, and why a post worked.",
        metric: "7 agents · 15K+ posts from 19 official accounts",
        chips: ["Python", "FastAPI", "Gemini", "PostgreSQL"],
        href: "/work/sada/",
        demo: "https://drive.google.com/drive/folders/1uJblFUM-are1fY4ZNa0ChTzXbPMP9QfI",
      },
    ] as Featured[],
    moreTitle: "More work",
    more: [
      {
        title: "Travel-In",
        badge: "1st Place",
        body: "AI travel concierge that won Rkiza V-Camp 2026. Built in 7 days as Full Stack Developer & AI System Designer: architecture, APIs, database and Gemini integration.",
      },
      {
        title: "IT Equipment System",
        badge: "200+ users",
        body: "Digitized IT equipment requests, approvals and returns with multi-role workflows, Microsoft Graph emails and security controls. Deployed on IIS.",
      },
      {
        title: "iTop ITSM & Outlook add-in",
        badge: "Enterprise",
        body: "Added two-level approvals and SSO (token + Azure AD SAML) to iTop, and shipped the KAI Authority Matrix Navigator as an Outlook add-in.",
      },
      {
        title: "Rafiq (رفيق)",
        badge: "In progress",
        body: "AI agents that help wheelchair users get around Riyadh's public transport, re-planning when they report an obstacle. Still in development.",
        link: { label: "Early demo video", href: "https://drive.google.com/drive/folders/1sSUzdYbygsCAyiEulFlCqs_lYalpBAQs" },
      },
      {
        title: "Arabic compliance assistant",
        badge: "In progress",
        body: "An Arabic RAG assistant that helps Saudi businesses answer compliance questions from official sources.",
      },
      {
        title: "Endless Words",
        badge: "Graduation project",
        body: "AI writing platform for idea generation, characters, style feedback and book covers. Flutter, Firebase and OpenAI API.",
      },
    ] as More[],
  },
  experience: {
    title: "Where I've worked",
    items: [
      {
        role: "Software Developer · Tamheer",
        org: "Khalifa A. Algosaibi Group",
        period: "Dec 2025 – Jun 2026",
        body: "Designed and deployed internal systems that automated IT operations: an AI meeting platform on a local LLM, an equipment issuance system, and iTop ITSM workflows. 200+ users.",
      },
      {
        role: ".NET Developer · Trainee & Volunteer",
        org: "IAU, Deanship of Scientific Research",
        period: "Aug 2025 – Jan 2026",
        body: "ASP.NET Core MVC: full Arabic ↔ English localization, routing and upload fixes, and faster EF Core / LINQ queries.",
      },
      {
        role: "IT Trainee · Co-op",
        org: "GAC Saudi Arabia",
        period: "Jun – Aug 2025",
        body: "Analyzed 10 months of IT tickets into Tableau dashboards of peak periods and trends, plus hands-on IT support.",
      },
    ],
  },
  about: {
    titleA: "Engineer by training.",
    titleB: "Product thinker by habit.",
    body: "My degree in Computer Information Systems taught me to see technology through business problems. I start every project by asking who it's for and what it replaces, before I choose a model. Then I build it, measure it, and keep humans in control of anything that matters.",
    principles: [
      { icon: "target", label: "Start from the problem" },
      { icon: "ruler", label: "Measure before claiming" },
      { icon: "hand", label: "Humans stay in control" },
      { icon: "globe", label: "Arabic first, not translated" },
    ],
    recognitionTitle: "Recognition & learning",
    recognition: [
      "1st Place, Rkiza V-Camp 2026",
      "AgentX Hackathon Finalist",
      "Agentic AI Bootcamp, SDA & WeCloudData (Oct 2026)",
      "Product Management Basics, Pendo (Nov 2026)",
      "Microsoft Azure AI Fundamentals",
      "B.S. Computer Information Systems, IAU (2025)",
    ],
    speaking: {
      label: "Community",
      title: "AI Committee member, Saudi Developers Community",
      body: "Co-presented SDC's workshop “Web Without Limits: Building Web Experiences with AI” (Nov 22, 2026).",
      alt: "Poster for the SDC workshop Web Without Limits",
    },
  },
  contact: {
    titleA: "Have a problem worth solving?",
    titleB: "Let's talk.",
    note: "Let's build something people trust",
    freelance: "Also open to freelance projects.",
  },
  footer: "Designed and built by Shahad.",
  previewBanner: "You're viewing the new design preview.",
};

export type V2Content = typeof en;

const ar: V2Content = {
  nav: {
    subtitle: "بانية منتجات ذكاء اصطناعي · وكلاء ذكيون · Full Stack",
    links: [
      { href: "#work", label: "الأعمال" },
      { href: "#experience", label: "الخبرة" },
      { href: "#about", label: "عني" },
    ],
    talk: "لنتحدث",
    classic: "التصميم الكلاسيكي",
    lang: "EN",
  },
  hero: {
    eyebrow: "بانية منتجات ذكاء اصطناعي · العربية أولًا · Full Stack",
    headlineA: "أبني ذكاءً اصطناعيًا",
    headlineB: "يمكن",
    headlineEm: "الوثوق به.",
    sub: [
      "أحوّل احتياجات الأعمال إلى منتجات ذكاء اصطناعي منشورة، وأتولى قراراتها الهندسية والمنتجية معًا. كل إجابة ",
      { u: "بمصدرها" },
      "، وكل إجراء حساس ",
      { u: "بموافقة" },
      "، وكل ادعاء ",
      { u: "مُقاس" },
      ".",
    ],
    ctaWork: "شاهد أعمالي",
    ctaLinkedIn: "حسابي على LinkedIn",
    openTo:
      "متاحة لفرص إدارة منتجات تقنية المعلومات، وإدارة منتجات الذكاء الاصطناعي، وهندسة الذكاء الاصطناعي · فورًا · المنطقة الشرقية أو الرياض",
    cards: {
      faithfulness: { value: "0.94", label: "Faithfulness", note: "مساعد يُسر" },
      agents: { value: "+200", label: "موظف يستخدمون أدواتي", note: "مجموعة القصيبي" },
      award: { value: "المركز الأول", label: "Rkiza V-Camp 2026", note: "Travel-In · في 7 أيام" },
      checklistTitle: "الذكاء الاصطناعي الذي أبنيه…",
      checklist: ["يذكر مصادره", "يستأذن قبل أن يتصرف", "يقول «لا أعرف»"],
    },
  },
  pillars: [
    {
      icon: "product",
      title: "التفكير المنتجي",
      items: "صياغة المشكلة · تحديد النطاق · مؤشرات النجاح · تصميم بإشراف بشري",
    },
    {
      icon: "ai",
      title: "هندسة الذكاء الاصطناعي",
      items: "أنظمة متعددة الوكلاء · RAG هجين · تقييم النماذج (Ragas) · نماذج محلية",
    },
    {
      icon: "enterprise",
      title: "Full Stack والأنظمة المؤسسية",
      items: "Next.js · FastAPI · ASP.NET Core · Entra ID SSO · Microsoft Graph",
    },
  ],
  work: {
    title: "إثباتات، لا وعود",
    subtitle: "بيانات حقيقية، ونتائج مُقاسة، وأنظمة يستخدمها الناس.",
    caseStudy: "اقرأ دراسة الحالة",
    myRole: "دوري",
    code: "الكود",
    demo: "شاهد العرض",
    featured: [
      {
        id: "yusor",
        art: "yusor",
        title: "يُسر (Yusor)",
        tags: "مساعد موارد بشرية متعدد الوكلاء ثنائي اللغة · مشروع تخرج المعسكر",
        role: "مالكة المستودع · شاركتُ في قيادة التقييم · التجربة العربية · وكيل النمو",
        body: "يجيب عن أسئلة الموظفين من قاعدة بيانات الموارد البشرية ونظام العمل السعودي، ويذكر مصادره، ويتحقق من كل إجابة قبل وصولها للمستخدم، ويُبقي الإجراءات الحساسة بانتظار موافقة بشرية.",
        metric: "Faithfulness ‏0.94 · Context recall ‏0.91 · نجاح 54/54 حالة · 158 اختبار وحدة",
        chips: ["Hybrid RAG", "Qdrant", "FastAPI", "Ragas"],
        href: "/work/yusor/",
        repo: "https://github.com/ShahadBusaleh/YusrAgent",
        demo: "https://drive.google.com/drive/folders/1OD2wvYFTHIAyO9OaUVcE1hvelW9TOnow",
      },
      {
        id: "meeting",
        art: "meeting",
        title: "منصة محاضر الاجتماعات (MOM)",
        tags: "محاضر اجتماعات بالذكاء الاصطناعي · منشورة",
        role: "تصميم وبناء كامل",
        body: "تسجّل الاجتماعات وتحوّلها إلى ملخصات ومحاضر رسمية بنموذج لغوي محلي، داخل بوابة IT المؤسسية بتسجيل دخول موحد، فلا يغادر محتوى الاجتماعات خوادم الشركة.",
        metric: "أكثر من 200 مستخدم · أغنت عن اشتراك مدفوع في خدمة نسخ",
        chips: ["Next.js", "FastAPI", "LM Studio", "Entra ID"],
        href: "/work/meeting-assistant/",
      },
      {
        id: "sada",
        art: "sada",
        title: "صدى (Sada)",
        tags: "منصة وكلاء لذكاء الجمهور · متأهلة لنهائي AgentX",
        role: "الوكلاء والخلفية وتكامل الواجهات · التصنيف البشري",
        body: "تحوّل بيانات الجمهور من الحسابات الرسمية على YouTube وX وInstagram إلى قرارات محتوى: ماذا يُنشر، وأين، ومتى، ولماذا نجح المنشور.",
        metric: "7 وكلاء · أكثر من 15 ألف منشور من 19 حسابًا رسميًا",
        chips: ["Python", "FastAPI", "Gemini", "PostgreSQL"],
        href: "/work/sada/",
        demo: "https://drive.google.com/drive/folders/1uJblFUM-are1fY4ZNa0ChTzXbPMP9QfI",
      },
    ],
    moreTitle: "أعمال أخرى",
    more: [
      {
        title: "Travel-In",
        badge: "المركز الأول",
        body: "مساعد سفر ذكي فاز بالمركز الأول في Rkiza V-Camp 2026. بنيناه في 7 أيام، وكنتُ مطورة Full Stack ومصممة نظام الذكاء الاصطناعي: البنية والواجهات البرمجية وقاعدة البيانات وتكامل Gemini.",
      },
      {
        title: "نظام صرف معدات IT",
        badge: "+200 مستخدم",
        body: "رقمنة طلبات المعدات وموافقاتها وإرجاعها بسير عمل متعدد الأدوار، وإشعارات Microsoft Graph، وضوابط أمنية. منشور على IIS.",
      },
      {
        title: "iTop ITSM وإضافة Outlook",
        badge: "مؤسسي",
        body: "أضفتُ موافقات على مستويين وتسجيل دخول موحد (Token وSAML عبر Azure AD) إلى iTop، وأطلقتُ متصفح مصفوفة الصلاحيات KAI كإضافة في Outlook.",
      },
      {
        title: "رفيق (Rafiq)",
        badge: "قيد التطوير",
        body: "وكلاء ذكاء اصطناعي يساعدون مستخدمي الكراسي المتحركة على التنقل في النقل العام بالرياض، ويعيدون التخطيط عند الإبلاغ عن عائق. ما زال قيد التطوير.",
        link: { label: "فيديو عرض مبدئي", href: "https://drive.google.com/drive/folders/1sSUzdYbygsCAyiEulFlCqs_lYalpBAQs" },
      },
      {
        title: "مساعد امتثال عربي",
        badge: "قيد التطوير",
        body: "مساعد RAG بالعربية يساعد المنشآت السعودية في الإجابة عن أسئلة الامتثال من المصادر الرسمية.",
      },
      {
        title: "Endless Words",
        badge: "مشروع التخرج",
        body: "منصة كتابة بالذكاء الاصطناعي لتوليد الأفكار والشخصيات وملاحظات الأسلوب وأغلفة الكتب. Flutter وFirebase وOpenAI API.",
      },
    ],
  },
  experience: {
    title: "أين عملت",
    items: [
      {
        role: "مطورة برمجيات · تمهير",
        org: "مجموعة خليفة أ. القصيبي",
        period: "ديسمبر 2025 – يونيو 2026",
        body: "صمّمتُ ونشرتُ أنظمة داخلية أتمتت عمليات تقنية المعلومات: منصة اجتماعات بنموذج لغوي محلي، ونظام صرف معدات، وسير عمل iTop ITSM. أكثر من 200 مستخدم.",
      },
      {
        role: "مطورة .NET · متدربة ومتطوعة",
        org: "جامعة الإمام عبدالرحمن بن فيصل، عمادة البحث العلمي",
        period: "أغسطس 2025 – يناير 2026",
        body: "ASP.NET Core MVC: تعريب كامل عربي ↔ إنجليزي، وإصلاح التوجيه ورفع الملفات، واستعلامات EF Core وLINQ أسرع.",
      },
      {
        role: "متدربة IT · تدريب تعاوني",
        org: "GAC السعودية",
        period: "يونيو – أغسطس 2025",
        body: "حللتُ 10 أشهر من تذاكر الدعم الفني في لوحات Tableau لفترات الذروة والاتجاهات، مع دعم فني ميداني.",
      },
    ],
  },
  about: {
    titleA: "مهندسة بالتدريب.",
    titleB: "مفكّرة منتجات بالعادة.",
    body: "علّمني تخصص نظم المعلومات الحاسوبية أن أرى التقنية من خلال مشكلات الأعمال. أبدأ كل مشروع بسؤال: لمن هو؟ وما الذي يستبدله؟ قبل أن أختار النموذج. ثم أبنيه، وأقيسه، وأُبقي الإنسان صاحب القرار في كل ما يهم.",
    principles: [
      { icon: "target", label: "أبدأ من المشكلة" },
      { icon: "ruler", label: "أقيس قبل أن أدّعي" },
      { icon: "hand", label: "الإنسان صاحب القرار" },
      { icon: "globe", label: "العربية أولًا، لا ترجمة" },
    ],
    recognitionTitle: "التقدير والتعلّم",
    recognition: [
      "المركز الأول، Rkiza V-Camp 2026",
      "متأهلة لنهائي هاكاثون AgentX",
      "معسكر Agentic AI، الأكاديمية السعودية الرقمية وWeCloudData (أكتوبر 2026)",
      "Product Management Basics، ‏Pendo (نوفمبر 2026)",
      "Microsoft Azure AI Fundamentals",
      "بكالوريوس نظم المعلومات الحاسوبية، جامعة الإمام عبدالرحمن بن فيصل (2025)",
    ],
    speaking: {
      label: "المجتمع",
      title: "عضوة لجنة الذكاء الاصطناعي، المجتمع السعودي للمطورين",
      body: "شاركتُ في تقديم ورشة «ويب بلا حدود: بناء تجارب الويب بالذكاء الاصطناعي» (22 نوفمبر 2026).",
      alt: "ملصق ورشة ويب بلا حدود من المجتمع السعودي للمطورين",
    },
  },
  contact: {
    titleA: "عندك مشكلة تستحق الحل؟",
    titleB: "لنتحدث.",
    note: "لنبنِ شيئًا يثق به الناس",
    freelance: "متاحة أيضًا للمشاريع الحرة.",
  },
  footer: "صمّمته وبنته شهد.",
  previewBanner: "أنت تشاهد معاينة التصميم الجديد.",
};

export const v2Content = { en, ar };
