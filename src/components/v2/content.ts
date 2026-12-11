// Copy for the v2 design. Sourced from Shahad's profile summary (Dec 2026),
// LinkedIn, the project repos (YusrAgent, Travel-In, AI-Compliance-Platform,
// AI-MeetingAssistantSystem) and the Rafiq solution doc.
// Rules:
// - Yusor: she did NOT deploy the live demo; don't claim it.
// - Travel-In V1 demo is no longer live; the live link (travelin.blog) is V2.
// - The Algosaibi meeting tool is "AI Meeting Assistant" (never its internal name).
// - Never claim BRDs, UAT, Jira, or hands-on Agile experience.

type Version = { label: string; period: string; body: string };

type Featured = {
  id: string;
  art: string;
  title: string;
  tags: string;
  role: string;
  body: string;
  standouts: string[];
  versions?: Version[];
  metric: string;
  chips: string[];
  href?: string;
  repo?: string;
  demo?: string;
  live?: string;
};

type Building = {
  title: string;
  badge: string;
  tagline: string;
  body: string;
  points: string[];
  sources?: string[];
  role?: string;
  chips: string[];
  link?: { label: string; href: string };
};

type More = {
  title: string;
  badge: string;
  body: string;
  link?: { label: string; href: string };
};

const RAFIQ_DEMO = "https://drive.google.com/drive/folders/1sSUzdYbygsCAyiEulFlCqs_lYalpBAQs";

const en = {
  nav: {
    subtitle: "AI Product Builder · Agentic AI · Full Stack",
    links: [
      { href: "#work", label: "Work" },
      { href: "#experience", label: "Experience" },
      { href: "#about", label: "About" },
    ],
    talk: "Let's talk",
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
    standouts: "Competitive edge",
    code: "Code",
    demo: "Watch demo",
    live: "Live demo",
    featured: [
      {
        id: "yusor",
        art: "yusor",
        title: "Yusor (يُسر)",
        tags: "Bilingual multi-agent HR assistant · Bootcamp capstone",
        role: "Repo owner & coordinator · co-led the evaluation harness · Arabic experience, Team Insights, payroll, Growth Agent, first API backend",
        body: "Employees ask HR questions and submit requests in Arabic or English. Four agents answer from the HR database and Saudi Labor Law, a supervisor agent checks every answer before the user sees it, and risky actions wait for an HR manager.",
        standouts: [
          "Answers grounded in Saudi Labor Law and company policy, with a citation on every answer (hybrid RAG over 176 documents)",
          "Regulation Update Agent keeps the knowledge base in step with official law changes (BOE, HRSD), after four-eyes approval",
          "Employees ask and file requests in plain Arabic chat instead of forms, and get Arabic answers",
          "AI Decision Brief gives approvers the employee's context, precedent and the policy article",
          "End-of-service settlement per the Labor Law, CV auto-fill for new hires, and CV-based growth plans",
          "Trust built in: prompt-injection detection, PII masking, role-based access and an audit log",
        ],
        metric: "54/54 golden cases · Ragas faithfulness 0.94 · context precision & recall 0.91 · 158 unit tests",
        chips: ["FastAPI", "Qdrant", "Ragas", "Streamlit", "Docker"],
        href: "/work/yusor/",
        repo: "https://github.com/ShahadBusaleh/YusrAgent",
        demo: "https://drive.google.com/drive/folders/1OD2wvYFTHIAyO9OaUVcE1hvelW9TOnow",
      },
      {
        id: "meeting",
        art: "meeting",
        title: "AI Meeting Assistant",
        tags: "Enterprise · Deployed at Algosaibi Group",
        role: "Designed and built end to end",
        body: "Records meetings in the browser and turns them into summaries and formal minutes with a local LLM. It runs inside the company IT portal with single sign-on, so meeting content never leaves company servers.",
        standouts: [
          "Meeting content never leaves the company: a local LLM, and transcription in the employee's browser (Whisper on WebAssembly) with zero server load",
          "No new login or install: it opens inside the IT portal with Microsoft single sign-on",
          "Works with what staff already use: pulls attendees from the Outlook meeting, emails each person their action items, and adds them to Microsoft To Do",
          "Formal minutes from company templates, PDF export, and search across every transcript",
        ],
        metric: "200+ users · replaced a paid transcription subscription",
        chips: ["Next.js", "FastAPI", "Whisper WASM", "LM Studio", "MS Graph"],
        href: "/work/meeting-assistant/",
      },
      {
        id: "travel",
        art: "travel",
        title: "Travel-In",
        tags: "AI travel concierge · 1st Place, Rkiza V-Camp 2026",
        role: "V1: Full Stack Developer & AI System Designer in a team of 4 · V2: backend, AI agents and APIs, with Ziyad Tammar on frontend, deployment and security",
        body: "Describe where you want to go, your dates, budget and group, and Travel-In builds a day-by-day itinerary with restaurants, local tips and an itemised cost, then lets you compare live hotels and flights.",
        standouts: [],
        versions: [
          {
            label: "V1",
            period: "Mar 2026 · competition build",
            body: "Built in 7 days and won 1st place: Gemini-generated itineraries for destinations worldwide, live flight and hotel search with multi-key API failover, Clerk accounts, and rate limiting, CSRF checks and Zod validation on every endpoint.",
          },
          {
            label: "V2",
            period: "Nov 2026 · Saudi & GCC focus",
            body: "Refocused on Saudi and GCC travellers: 356 events from the official Saudi Calendar 2026–27 across 7 regions, a side-by-side shortlist of up to 3 hotels and 3 flights, fly/drive/sea advice per route, Hijri dates and prayer times in the plan, prices in 6 GCC currencies, a backup LLM provider, and 69 unit tests.",
          },
        ],
        metric: "Built in 7 days · 1st place · 356 Saudi events in V2",
        chips: ["Next.js 15", "Prisma", "PostgreSQL", "SerpApi", "Groq"],
        href: "/work/travel-in/",
        live: "https://travelin.blog/",
      },
      {
        id: "sada",
        art: "sada",
        title: "Sada (صدى)",
        tags: "Agentic audience intelligence · AgentX Hackathon Finalist (3rd edition)",
        role: "Agents, backend & API integrations · human labeling for evaluation",
        body: "Turns audience data from official YouTube, X and Instagram accounts into content decisions: what to post, where, when, and why a post worked.",
        standouts: [
          "Built for Saudi audiences: reads dialect, sarcasm and club banter in the context of each post",
          "Evidence first: reports only statistically significant patterns, never invented causes",
          "Answers the questions a content team acts on: what to post, where, when, and why it worked",
          "Accuracy proven against blind human labels (macro-F1, Cohen's κ)",
        ],
        metric: "7 agents · 15K+ posts from 19 official accounts",
        chips: ["Python", "FastAPI", "Gemini", "PostgreSQL"],
        href: "/work/sada/",
        demo: "https://drive.google.com/drive/folders/1uJblFUM-are1fY4ZNa0ChTzXbPMP9QfI",
        live: "https://sada-sample-dashboard.onrender.com/",
      },
    ] as Featured[],
    buildingTitle: "Building now",
    building: [
      {
        title: "Rafiq (رفيق)",
        badge: "AgentX Hackathon · 4th edition",
        tagline: "A voice-first AI companion for riding Riyadh's metro and buses without a companion.",
        body: "Wheelchair users and blind riders can't trust that a public-transport trip will work door to door, so they rely on a driver or a companion. Rafiq plans the trip around the rider's ability, stays with them during it, and gets help when something breaks.",
        points: [
          "Plans by ability, not the shortest route: a wheelchair user and a blind rider get different paths",
          "Every obstacle a rider reports becomes an alert for the next rider, so accessibility data grows from use",
          "A help ladder: the agent re-plans, then a remote volunteer on a video call, then verified in-person help",
          "Adapts to the disability: voice only, text with vibration, or spoken phrases",
          "Nothing is reported or requested without the rider's consent, through a dedicated privacy agent",
        ],
        role: "Problem research, solution design and the multi-agent architecture · still building it with my team after the hackathon",
        chips: ["React Native", "Expo", "Supabase", "Tool calling"],
        link: { label: "Early demo video", href: RAFIQ_DEMO },
      },
      {
        title: "Tawafuq (توافق)",
        badge: "Compliance assistant · in progress",
        tagline: "Helps small businesses and startups in Saudi Arabia comply from day one and avoid fines.",
        body: "Founders describe their business in Arabic or English, for example a cloud kitchen in Riyadh with 5 employees. Tawafuq classifies the business, maps which agencies and laws apply, and returns a week-by-week licensing roadmap with a checklist, required documents, estimated fees and risk warnings.",
        points: [
          "Not a chat-over-PDFs bot: a classifier, a compliance graph and 18 deterministic rules decide what applies, and retrieval only explains it",
          "Every requirement links to the official portal, with its required documents and estimated fee in SAR",
          "Warns about penalties, such as missing VAT registration or e-invoicing deadlines",
          "Arabic by default, with input-language detection and a curated bilingual catalog",
        ],
        sources: ["Ministry of Commerce", "ZATCA", "HRSD", "Balady (Municipality)", "Saudi Business Center", "SDAIA", "SFDA"],
        chips: ["FastAPI", "Next.js", "NetworkX", "RAG"],
      },
    ] as Building[],
    sourcesLabel: "Grounded in",
    moreTitle: "More work",
    more: [
      {
        title: "IT Equipment System",
        badge: "200+ users",
        body: "Digitized IT equipment requests, approvals and returns with multi-role workflows, Microsoft Graph emails, and CSRF and injection protection. Deployed on IIS.",
      },
      {
        title: "iTop ITSM & Outlook add-in",
        badge: "Enterprise",
        body: "Added two-level approvals and email notifications to iTop ITSM, with SSO by portal token and Azure AD SAML. Also deployed an HTML tool built by a senior executive officer in another department as an Outlook add-in, so staff open it inside Outlook.",
      },
      {
        title: "Endless Words",
        badge: "Graduation project",
        body: "A mobile platform where writers get AI help with ideas, characters, style and book covers, then publish their work and receive ratings and comments from readers. Flutter, Firebase and the OpenAI API.",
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
        body: "Designed and deployed internal systems that automated IT operations: the AI Meeting Assistant on a local LLM, an equipment issuance system, and iTop ITSM workflows. 200+ users.",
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
      "AgentX Hackathon Finalist (3rd edition)",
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
  caseStudy: {
    back: "All work",
    problem: "The problem",
    audience: "Who it's for",
    role: "My role",
    decisions: "Key decisions",
    tradeoff: "Trade-off",
    outcome: "Outcome",
    next: "What I'd do next",
    stack: "Stack",
    moreWork: "More case studies",
  },
  footer: "Designed and built by Shahad.",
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
    standouts: "الميزة التنافسية",
    code: "الكود",
    demo: "شاهد العرض",
    live: "جرّب المنصة",
    featured: [
      {
        id: "yusor",
        art: "yusor",
        title: "يُسر (Yusor)",
        tags: "مساعد موارد بشرية متعدد الوكلاء ثنائي اللغة · مشروع تخرج المعسكر",
        role: "مالكة المستودع ومنسّقة العمل · شاركتُ في قيادة منظومة التقييم · التجربة العربية، ورؤى الفريق، والرواتب، ووكيل النمو، وأول واجهة برمجية",
        body: "يسأل الموظفون ويقدّمون طلباتهم بالعربية أو الإنجليزية. أربعة وكلاء يجيبون من قاعدة بيانات الموارد البشرية ونظام العمل السعودي، ووكيل مشرف يتحقق من كل إجابة قبل وصولها للمستخدم، والإجراءات الحساسة تنتظر موافقة مدير الموارد البشرية.",
        standouts: [
          "إجابات مستندة إلى نظام العمل السعودي وسياسات الشركة، وكل إجابة بمصدرها (RAG هجين على 176 وثيقة)",
          "وكيل تحديث الأنظمة يُبقي قاعدة المعرفة متوافقة مع تعديلات الأنظمة الرسمية (هيئة الخبراء، ووزارة الموارد البشرية) بعد موافقة شخصين",
          "يسأل الموظف ويقدّم طلباته بمحادثة عربية بدل النماذج، ويتلقى الإجابة بالعربية",
          "ملخص قرار ذكي يعطي المعتمِد سياق الموظف والسوابق والمادة النظامية",
          "حساب مكافأة نهاية الخدمة حسب نظام العمل، وتعبئة بيانات الموظف الجديد من سيرته، وخطط نمو مبنية على السيرة",
          "ثقة مدمجة: كشف حقن الأوامر، وإخفاء البيانات الشخصية، وصلاحيات حسب الدور، وسجل تدقيق",
        ],
        metric: "نجاح 54/54 حالة · Faithfulness ‏0.94 · Context precision وrecall ‏0.91 · 158 اختبار وحدة",
        chips: ["FastAPI", "Qdrant", "Ragas", "Streamlit", "Docker"],
        href: "/work/yusor/",
        repo: "https://github.com/ShahadBusaleh/YusrAgent",
        demo: "https://drive.google.com/drive/folders/1OD2wvYFTHIAyO9OaUVcE1hvelW9TOnow",
      },
      {
        id: "meeting",
        art: "meeting",
        title: "مساعد الاجتماعات الذكي",
        tags: "مؤسسي · منشور في مجموعة القصيبي",
        role: "تصميم وبناء كامل",
        body: "يسجّل الاجتماعات من المتصفح ويحوّلها إلى ملخصات ومحاضر رسمية بنموذج لغوي محلي، داخل بوابة IT المؤسسية بتسجيل دخول موحد، فلا يغادر محتوى الاجتماعات خوادم الشركة.",
        standouts: [
          "محتوى الاجتماعات لا يغادر الشركة: نموذج لغوي محلي، ونسخ صوتي داخل متصفح الموظف (Whisper عبر WebAssembly) دون أي عبء على الخادم",
          "بلا تسجيل دخول جديد ولا تثبيت: يفتح من داخل بوابة IT بتسجيل الدخول الموحد من Microsoft",
          "يعمل مع ما يستخدمه الموظفون أصلًا: يجلب الحضور من اجتماع Outlook، ويرسل لكل شخص مهامه بالبريد، ويضيفها إلى Microsoft To Do",
          "محاضر رسمية من قوالب الشركة، وتصدير PDF، وبحث في كل النصوص",
        ],
        metric: "أكثر من 200 مستخدم · أغنى عن اشتراك مدفوع في خدمة نسخ",
        chips: ["Next.js", "FastAPI", "Whisper WASM", "LM Studio", "MS Graph"],
        href: "/work/meeting-assistant/",
      },
      {
        id: "travel",
        art: "travel",
        title: "Travel-In",
        tags: "مساعد سفر ذكي · المركز الأول في Rkiza V-Camp 2026",
        role: "النسخة الأولى: مطورة Full Stack ومصممة نظام الذكاء الاصطناعي ضمن فريق من 4 · النسخة الثانية: الخلفية ووكلاء الذكاء الاصطناعي والواجهات البرمجية، مع زياد تمار في الواجهة الأمامية والنشر والأمان",
        body: "صِف وجهتك وتواريخك وميزانيتك ومن معك، ويبني Travel-In خطة يومية بالمطاعم والنصائح المحلية وتكلفة مفصّلة، ثم تقارن الفنادق والرحلات بأسعار حية.",
        standouts: [],
        versions: [
          {
            label: "V1",
            period: "مارس 2026 · نسخة المسابقة",
            body: "بُنيت في 7 أيام وفازت بالمركز الأول: خطط رحلات يولّدها Gemini لوجهات حول العالم، وبحث حي عن الرحلات والفنادق مع تبديل تلقائي بين مفاتيح API، وحسابات Clerk، وتحديد معدل الطلبات وتحقق CSRF وZod في كل نقطة.",
          },
          {
            label: "V2",
            period: "نوفمبر 2026 · للسعودية والخليج",
            body: "ركّزتُها على المسافرين في السعودية والخليج: 356 فعالية من تقويم السعودية الرسمي 2026–27 في 7 مناطق، وقائمة مقارنة لـ3 فنادق و3 رحلات جنبًا إلى جنب، ونصيحة لكل مسار (طيران أو سيارة أو بحر)، والتاريخ الهجري ومواقيت الصلاة في الخطة، والأسعار بـ6 عملات خليجية، ومزوّد نماذج احتياطي، و69 اختبار وحدة.",
          },
        ],
        metric: "بُنيت في 7 أيام · المركز الأول · 356 فعالية سعودية في V2",
        chips: ["Next.js 15", "Prisma", "PostgreSQL", "SerpApi", "Groq"],
        href: "/work/travel-in/",
        live: "https://travelin.blog/",
      },
      {
        id: "sada",
        art: "sada",
        title: "صدى (Sada)",
        tags: "منصة وكلاء لذكاء الجمهور · متأهلة لنهائي هاكاثون AgentX (النسخة الثالثة)",
        role: "الوكلاء والخلفية وتكامل الواجهات · التصنيف البشري للتقييم",
        body: "تحوّل بيانات الجمهور من الحسابات الرسمية على YouTube وX وInstagram إلى قرارات محتوى: ماذا يُنشر، وأين، ومتى، ولماذا نجح المنشور.",
        standouts: [
          "مبنية للجمهور السعودي: تفهم اللهجة والسخرية ومناكفات الأندية في سياق كل منشور",
          "الدليل أولًا: لا تعرض إلا الأنماط ذات الدلالة الإحصائية، ولا تختلق أسبابًا",
          "تجيب عن الأسئلة التي يعمل عليها فريق المحتوى: ماذا يُنشر، وأين، ومتى، ولماذا نجح",
          "دقتها مثبتة مقابل تصنيفات بشرية عمياء (macro-F1 وCohen's κ)",
        ],
        metric: "7 وكلاء · أكثر من 15 ألف منشور من 19 حسابًا رسميًا",
        chips: ["Python", "FastAPI", "Gemini", "PostgreSQL"],
        href: "/work/sada/",
        demo: "https://drive.google.com/drive/folders/1uJblFUM-are1fY4ZNa0ChTzXbPMP9QfI",
        live: "https://sada-sample-dashboard.onrender.com/",
      },
    ],
    buildingTitle: "أعمل عليه الآن",
    building: [
      {
        title: "رفيق (Rafiq)",
        badge: "هاكاثون AgentX · النسخة الرابعة",
        tagline: "رفيق ذكي يعمل بالصوت أولًا، يرافقك في مترو الرياض وحافلاتها دون حاجة لمرافق.",
        body: "مستخدمو الكراسي المتحركة والمكفوفون لا يثقون بأن رحلتهم بالنقل العام ستكتمل من الباب إلى الباب، فيعتمدون على سائق أو مرافق. رفيق يخطط الرحلة حسب قدرة المستخدم، ويبقى معه أثناءها، ويطلب المساعدة عندما يتعطل شيء.",
        points: [
          "يخطط حسب القدرة لا أقصر طريق: مستخدم الكرسي والكفيف يحصلان على مسارين مختلفين",
          "كل عائق يبلّغ عنه مستخدم يصبح تنبيهًا لمن بعده، فتنمو بيانات الإتاحة من الاستخدام",
          "سلّم مساعدة: الوكيل يعيد التخطيط، ثم متطوع عن بُعد بمكالمة فيديو، ثم مساعدة حاضرة موثّقة",
          "يتكيّف مع الإعاقة: صوت فقط، أو نص مع اهتزاز، أو نطق آلي للعبارات",
          "لا يُرسَل بلاغ ولا طلب دون موافقة المستخدم، عبر وكيل خصوصية مخصص",
        ],
        role: "بحث المشكلة، وتصميم الحل، وبنية الوكلاء · ونواصل تطويره كفريق بعد الهاكاثون",
        chips: ["React Native", "Expo", "Supabase", "Tool calling"],
        link: { label: "فيديو عرض مبدئي", href: RAFIQ_DEMO },
      },
      {
        title: "توافق (Tawafuq)",
        badge: "مساعد امتثال · قيد التطوير",
        tagline: "يساعد المنشآت الصغيرة والناشئة في السعودية على الامتثال من اليوم الأول وتجنّب الغرامات.",
        body: "يصف المؤسس نشاطه بالعربية أو الإنجليزية، مثل مطبخ سحابي في الرياض بخمسة موظفين. فيصنّف توافق النشاط، ويحدد الجهات والأنظمة التي تنطبق عليه، ويعطيه خارطة تراخيص أسبوعًا بأسبوع مع قائمة تحقق، والمستندات المطلوبة، والرسوم التقديرية، وتحذيرات المخاطر.",
        points: [
          "ليس بوت محادثة فوق ملفات PDF: مصنّف، وخريطة امتثال، و18 قاعدة ثابتة تحدد ما ينطبق، والاسترجاع يشرح فقط",
          "كل متطلب مربوط بالبوابة الرسمية، مع مستنداته ورسومه التقديرية بالريال",
          "ينبّه إلى الغرامات، مثل التأخر في تسجيل ضريبة القيمة المضافة أو الفوترة الإلكترونية",
          "العربية افتراضيًا، مع اكتشاف لغة الإدخال وفهرس مصطلحات ثنائي اللغة",
        ],
        sources: ["وزارة التجارة", "هيئة الزكاة والضريبة والجمارك", "وزارة الموارد البشرية", "بلدي (البلدية)", "المركز السعودي للأعمال", "سدايا", "هيئة الغذاء والدواء"],
        chips: ["FastAPI", "Next.js", "NetworkX", "RAG"],
      },
    ],
    sourcesLabel: "مبني على",
    moreTitle: "أعمال أخرى",
    more: [
      {
        title: "نظام صرف معدات IT",
        badge: "+200 مستخدم",
        body: "رقمنة طلبات المعدات وموافقاتها وإرجاعها بسير عمل متعدد الأدوار، وإشعارات Microsoft Graph، وحماية من CSRF والحقن. منشور على IIS.",
      },
      {
        title: "iTop ITSM وإضافة Outlook",
        badge: "مؤسسي",
        body: "أضفتُ موافقات على مستويين وإشعارات بريد إلى iTop ITSM، مع تسجيل دخول موحد عبر رمز البوابة وSAML من Azure AD. ونشرتُ أداة HTML بناها مسؤول تنفيذي أول في إدارة أخرى كإضافة في Outlook، ليفتحها الموظفون من داخل Outlook.",
      },
      {
        title: "Endless Words",
        badge: "مشروع التخرج",
        body: "منصة جوال يحصل فيها الكاتب على مساعدة الذكاء الاصطناعي في الأفكار والشخصيات والأسلوب وأغلفة الكتب، ثم ينشر عمله ويتلقى تقييمات القرّاء وتعليقاتهم. Flutter وFirebase وOpenAI API.",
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
        body: "صمّمتُ ونشرتُ أنظمة داخلية أتمتت عمليات تقنية المعلومات: مساعد الاجتماعات الذكي بنموذج لغوي محلي، ونظام صرف معدات، وسير عمل iTop ITSM. أكثر من 200 مستخدم.",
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
      "متأهلة لنهائي هاكاثون AgentX (النسخة الثالثة)",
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
  caseStudy: {
    back: "كل الأعمال",
    problem: "المشكلة",
    audience: "لمن هو",
    role: "دوري",
    decisions: "القرارات الرئيسية",
    tradeoff: "المقايضة",
    outcome: "النتيجة",
    next: "ما سأفعله لاحقًا",
    stack: "التقنيات",
    moreWork: "دراسات حالة أخرى",
  },
  footer: "صمّمته وبنته شهد.",
};

export const v2Content = { en, ar };
