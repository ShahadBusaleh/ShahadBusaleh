export type Decision = {
  title: string;
  body: string;
  tradeoff?: string;
};

export type CaseStudyContent = {
  title: string;
  context: string;
  problem: string;
  audience: string;
  role: string;
  decisions: Decision[];
  outcome: string[];
  next: string;
};

export type CaseStudy = {
  slug: string;
  badge: { en: string; ar: string };
  stack: string[];
  links?: { label: string; labelAr: string; href: string }[];
  en: CaseStudyContent;
  ar: CaseStudyContent;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "sada",
    badge: {
      en: "AgentX Hackathon Finalist (3rd Edition)",
      ar: "متأهلة لنهائي هاكاثون AgentX (النسخة الثالثة)",
    },
    stack: [
      "Python",
      "FastAPI",
      "SQLAlchemy",
      "Pydantic",
      "PostgreSQL",
      "React",
      "TypeScript",
      "Tailwind",
      "Gemini",
      "GitHub Actions",
    ],
    links: [
      {
        label: "Try the live dashboard",
        labelAr: "جرّب لوحة صدى المباشرة",
        href: "https://sada-sample-dashboard.onrender.com/",
      },
      {
        label: "Watch demo video",
        labelAr: "شاهد فيديو العرض",
        href: "https://drive.google.com/drive/folders/1uJblFUM-are1fY4ZNa0ChTzXbPMP9QfI",
      },
    ],
    en: {
      title: "Sada (صدى) — Multi-Agent Audience Intelligence",
      context: "AgentX Hackathon · Team of 4 → continued independently",
      problem:
        "Content teams publish across dozens of accounts on YouTube, X and Instagram. Dashboards tell them what happened, not why it happened or what to publish next.",
      audience:
        "Social media and content teams. The first use case: the Saudi Broadcasting Authority's official accounts.",
      role: "Backend, AI agents, and platform API integrations (YouTube, X, Instagram). After the hackathon I continued development on my own: production deployment, authentication, database migrations, and CI.",
      decisions: [
        {
          title: "Built to generalize, not for one client",
          body: "The hardest question was how to make Sada work for any content creator, not only one broadcaster. Every post is measured against its own account's typical performance, so a small account and a national broadcaster can be compared fairly, and the agents adapt their voice to whoever owns the account.",
          tradeoff:
            "More design work up front than hard-coding one organization's accounts.",
        },
        {
          title: "Saudi context and a human evaluation loop",
          body: "Comments are classified by an LLM that reads each one in the context of the post it was written on, with a shared Saudi context layer: dialect cues, sarcasm, club banter, and the Hijri calendar. Ambiguous comments are left unclassified instead of guessed. I built a blind human-review loop, labeling comments without seeing the model's answer, then measured accuracy, macro-F1 and Cohen's κ and refined the prompt against them.",
          tradeoff:
            "Human labeling takes time, but every accuracy claim is backed by evidence.",
        },
        {
          title: "Evidence before eloquence (team principle)",
          body: "A pattern is shown only when it is statistically significant. When there is no evidence for a cause, the agent says so instead of inventing one. Missing data stays empty, never zero.",
          tradeoff: "Fewer insights on screen, but every one can be trusted.",
        },
      ],
      outcome: [
        "Reached the final round of AgentX (3rd Edition)",
        "7 agents running on real data: 15K+ posts from 19 official accounts, including 7.7K YouTube videos with ~95M views",
        "Audience classification measured against blind human labels (accuracy, macro-F1, Cohen's κ)",
        "Privacy by design: aggregated results only, no commenter data stored",
      ],
      next: "Connect a real live-broadcast signal for clip detection, and add TikTok once API access is approved.",
    },
    ar: {
      title: "صدى (Sada) — منصة ذكاء الجمهور متعددة الوكلاء",
      context: "هاكاثون AgentX · فريق من 4 ← استكملتُ تطويره بشكل مستقل",
      problem:
        "فرق المحتوى تنشر عبر عشرات الحسابات على YouTube وX وInstagram. لوحات الإحصاءات تخبرهم بما حدث، لكنها لا تفسّر لماذا حدث ولا ماذا ينشرون بعده.",
      audience:
        "فرق السوشيال ميديا والمحتوى. أول حالة استخدام: الحسابات الرسمية لهيئة الإذاعة والتلفزيون.",
      role: "الخلفية (Backend)، ووكلاء الذكاء الاصطناعي، وتكامل واجهات المنصات البرمجية (YouTube وX وInstagram). بعد الهاكاثون واصلتُ التطوير وحدي: النشر في بيئة الإنتاج، والمصادقة، وترحيلات قاعدة البيانات، والتكامل المستمر (CI).",
      decisions: [
        {
          title: "مبني ليعمل للجميع، لا لعميل واحد",
          body: "أصعب سؤال كان: كيف يعمل صدى لأي صانع محتوى، لا لجهة إعلامية واحدة فقط؟ كل منشور يُقاس مقارنةً بالأداء المعتاد لحسابه نفسه، فتصبح المقارنة عادلة بين حساب صغير وجهة إعلامية وطنية، ويتكيّف أسلوب الوكلاء مع صاحب الحساب.",
          tradeoff: "جهد تصميم أكبر في البداية من بناء النظام على حسابات جهة واحدة.",
        },
        {
          title: "السياق السعودي وحلقة تقييم بشرية",
          body: "تُصنَّف التعليقات بنموذج لغوي يقرأ كل تعليق في سياق المنشور الذي كُتب عليه، مع طبقة سياق سعودي مشتركة: مفردات اللهجة، والسخرية، والمناكفات الرياضية، والتقويم الهجري. التعليق الغامض يبقى بلا تصنيف بدل التخمين. بنيتُ حلقة مراجعة بشرية عمياء، أصنّف فيها التعليقات دون رؤية تصنيف النموذج، ثم قستُ الدقة وmacro-F1 ومعامل كابا، وحسّنتُ الأوامر بناءً عليها.",
          tradeoff: "التصنيف البشري يأخذ وقتًا، لكن كل ادعاء عن الدقة مدعوم بدليل.",
        },
        {
          title: "الدليل قبل البلاغة (مبدأ الفريق)",
          body: "لا يظهر النمط إلا إذا كان ذا دلالة إحصائية. وحين لا يوجد دليل على سبب، يقولها الوكيل بصراحة ولا يختلق تفسيرًا. والبيانات المفقودة تبقى فارغة، لا صفرًا.",
          tradeoff: "رؤى أقل على الشاشة، لكن كل واحدة منها موثوقة.",
        },
      ],
      outcome: [
        "الوصول إلى المرحلة النهائية في هاكاثون AgentX (النسخة الثالثة)",
        "7 وكلاء يعملون على بيانات حقيقية: أكثر من 15 ألف منشور من 19 حسابًا رسميًا، منها 7.7 ألف فيديو على YouTube بنحو 95 مليون مشاهدة",
        "دقة تصنيف الجمهور مقاسة مقابل تصنيفات بشرية عمياء (الدقة، وmacro-F1، ومعامل كابا)",
        "الخصوصية من التصميم: نتائج مجمّعة فقط، دون تخزين أي بيانات عن أصحاب التعليقات",
      ],
      next: "ربط إشارة بث مباشر حقيقية لاكتشاف المقاطع، وإضافة TikTok عند اعتماد الوصول لواجهته البرمجية.",
    },
  },
  {
    slug: "yusor",
    badge: { en: "Bootcamp Capstone", ar: "مشروع تخرج المعسكر" },
    stack: [
      "Python",
      "FastAPI",
      "Streamlit",
      "Qdrant",
      "BM25 hybrid RAG",
      "Groq LLM",
      "SQLite",
      "Docker",
    ],
    links: [
      {
        label: "Watch demo video",
        labelAr: "شاهد فيديو العرض",
        href: "https://drive.google.com/drive/folders/1OD2wvYFTHIAyO9OaUVcE1hvelW9TOnow",
      },
      {
        label: "View on GitHub",
        labelAr: "عرض على GitHub",
        href: "https://github.com/ShahadBusaleh/YusrAgent",
      },
    ],
    en: {
      title: "Yusor (يُسر) — Bilingual Multi-Agent HR Assistant",
      context:
        "Agentic AI Bootcamp Capstone (SDA & WeCloudData) · Team of 4 · Repository owner",
      problem:
        "Employees wait on HR for routine questions such as leave balance, payroll and labor-law rules, and answers are not always consistent with policy. Sensitive changes like bank details need strict control.",
      audience:
        "Employees asking questions in Arabic or English, and HR managers who approve requests.",
      role: "Owned the repository and coordinated how work was split across the team. Co-led the evaluation harness, built the Arabic experience, Team Insights and the payroll feature, and curated the policy knowledge base. With a teammate, turned the policy and labor-law documents into the retrieval layer: chunking, the vector database, and retrieval tuning.",
      decisions: [
        {
          title: "Measure before claiming",
          body: "We built an evaluation harness before polishing features: golden test cases per agent, Ragas metrics for retrieval, and LLM-as-judge. Every quality claim about Yusor comes from it.",
          tradeoff: "Less time on features, but we knew what actually worked.",
        },
        {
          title: "Arabic as a first-class experience",
          body: "Arabic questions get Arabic answers, the interface switches to right-to-left, and retrieval works directly over Arabic labor-law text rather than a translated afterthought.",
        },
        {
          title: "Humans approve anything risky (team principle)",
          body: "Leave, IBAN changes, hires and terminations become proposed actions. Nothing is written until an HR manager approves, with an AI Decision Brief to help. A supervisor agent checks every answer against its sources before the user sees it.",
          tradeoff: "Slower than full automation, but safe for real HR data.",
        },
      ],
      outcome: [
        "Ragas on 29 Consultant questions: faithfulness 0.94, context precision 0.91, context recall 0.91, answer relevancy 0.83, source-id recall 1.00",
        "54/54 golden cases across all four agents (Orchestrator 14, HR 17, Consultant 10, Manager 13) and 158 unit tests passing",
        "LLM-as-judge: the Consultant agent scored 5.00/5 on correctness and groundedness",
        "Hybrid RAG (vector + keyword search) over 176 policy and Saudi Labor Law documents, with cited sources",
      ],
      next: "Pilot it with a real HR team on a narrow use case (policy Q&A first), measure how many questions it resolves without HR, then expand to requests.",
    },
    ar: {
      title: "يُسر (Yusor) — مساعد موارد بشرية متعدد الوكلاء ثنائي اللغة",
      context:
        "مشروع تخرج معسكر Agentic AI (SDA وWeCloudData) · فريق من 4 · مالكة المستودع",
      problem:
        "ينتظر الموظفون الموارد البشرية للإجابة عن أسئلة روتينية مثل رصيد الإجازات والرواتب وأحكام نظام العمل، والإجابات لا تتوافق دائمًا مع السياسات. والتغييرات الحساسة مثل بيانات الحساب البنكي تحتاج ضبطًا صارمًا.",
      audience:
        "الموظفون الذين يسألون بالعربية أو الإنجليزية، ومدراء الموارد البشرية الذين يعتمدون الطلبات.",
      role: "ملكية المستودع وتنسيق توزيع العمل على الفريق. شاركتُ في قيادة منظومة التقييم، وبنيتُ التجربة العربية وميزة رؤى الفريق (Team Insights) وميزة الرواتب، وأعددتُ قاعدة معرفة السياسات. ومع زميلة في الفريق حوّلنا وثائق السياسات ونظام العمل إلى طبقة الاسترجاع: التقطيع، وقاعدة البيانات المتجهية، وتحسين الاسترجاع.",
      decisions: [
        {
          title: "القياس قبل الادعاء",
          body: "بنينا منظومة التقييم قبل تلميع الميزات: حالات اختبار مرجعية لكل وكيل، ومقاييس Ragas للاسترجاع، وتقييم بنموذج لغوي (LLM-as-judge). كل ادعاء عن جودة يُسر مصدره هذه المنظومة.",
          tradeoff: "وقت أقل للميزات، لكننا عرفنا ما الذي يعمل فعلًا.",
        },
        {
          title: "العربية تجربة أساسية لا إضافة",
          body: "السؤال بالعربية يُجاب بالعربية، والواجهة تتحول من اليمين إلى اليسار، والاسترجاع يعمل مباشرة على نصوص نظام العمل العربية لا على ترجمة لاحقة.",
        },
        {
          title: "الإنسان يعتمد أي إجراء حساس (مبدأ الفريق)",
          body: "الإجازات وتغيير الآيبان والتعيين وإنهاء الخدمة تتحول إلى إجراءات مقترحة، ولا يُكتب شيء حتى يعتمده مدير الموارد البشرية بمساعدة ملخص قرار يولّده الذكاء الاصطناعي. ووكيل مشرف يتحقق من كل إجابة مقابل مصادرها قبل أن تصل للمستخدم.",
          tradeoff: "أبطأ من الأتمتة الكاملة، لكنه آمن لبيانات موارد بشرية حقيقية.",
        },
      ],
      outcome: [
        "Ragas على 29 سؤالًا للوكيل المستشار: Faithfulness ‏0.94، وContext precision ‏0.91، وContext recall ‏0.91، وAnswer relevancy ‏0.83، وSource-id recall ‏1.00",
        "نجاح 54/54 حالة مرجعية في الوكلاء الأربعة (المنسّق 14، والموارد البشرية 17، والمستشار 10، والمدير 13)، و158 اختبار وحدة",
        "تقييم LLM-as-judge: حصل الوكيل المستشار على 5.00 من 5 في الصحة والاستناد إلى المصادر",
        "RAG هجين (بحث متجهي + بحث بالكلمات) على 176 وثيقة سياسات ونظام عمل سعودي، مع ذكر المصادر",
      ],
      next: "تجربته مع فريق موارد بشرية حقيقي على حالة استخدام محددة (أسئلة السياسات أولًا)، وقياس عدد الأسئلة التي يحلها دون تدخل الموارد البشرية، ثم التوسع إلى الطلبات.",
    },
  },
  {
    slug: "meeting-assistant",
    badge: { en: "Enterprise · Deployed", ar: "مؤسسي · منشور" },
    stack: ["Next.js", "FastAPI", "ASP.NET", "YARP", "LM Studio", "SQLite", "Microsoft Graph"],
    en: {
      title: "AI Meeting Assistant",
      context: "Khalifa A. Algosaibi Group · Tamheer program",
      problem:
        "Meeting minutes were written by hand, which took time after every meeting. Cloud transcription tools raised privacy concerns for internal meetings and came with a recurring subscription cost.",
      audience:
        "Employees across the Group who run and attend internal meetings, using the corporate IT portal they already work in.",
      role: "Designed and built it end to end: recording and transcription, AI summaries and formal minutes, PDF export, email through Microsoft Graph, and integration into the corporate IT portal.",
      decisions: [
        {
          title: "A local model instead of a cloud API",
          body: "Summaries and minutes run on a local LLM (LM Studio), so meeting content never leaves the company's servers.",
          tradeoff:
            "A smaller model and hardware limits instead of the newest cloud models, in exchange for privacy and no subscription cost.",
        },
        {
          title: "No second login",
          body: "The tool lives inside the existing IT portal. A YARP reverse proxy passes the user's Microsoft Entra ID identity through, so people open it without signing in again, because a separate tool with its own login would not get used.",
          tradeoff:
            "A more complex two-server setup (ASP.NET portal + Next.js/FastAPI) to keep the experience simple.",
        },
        {
          title: "Output people can use as-is",
          body: "Instead of a raw transcript, it produces formal minutes from customizable templates, exports them to PDF, and emails the summary through Microsoft Graph.",
        },
      ],
      outcome: [
        "Deployed inside the corporate IT portal with Entra ID single sign-on",
        "Replaced the need for a paid transcription subscription",
        "Meeting content stays on company infrastructure",
      ],
      next: "Measure the time saved per meeting with regular users, and turn action items in the minutes into tracked follow-ups.",
    },
    ar: {
      title: "مساعد الاجتماعات الذكي",
      context: "مجموعة خليفة أ. القصيبي · برنامج تمهير",
      problem:
        "كانت محاضر الاجتماعات تُكتب يدويًا وتأخذ وقتًا بعد كل اجتماع. وأدوات النسخ السحابية تثير مخاوف خصوصية في الاجتماعات الداخلية، وتأتي باشتراك مدفوع متكرر.",
      audience:
        "موظفو المجموعة الذين يديرون الاجتماعات الداخلية ويحضرونها، من داخل بوابة IT التي يعملون عليها أصلًا.",
      role: "صممتُه وبنيتُه بالكامل: التسجيل والنسخ، والملخصات والمحاضر الرسمية بالذكاء الاصطناعي، وتصدير PDF، والبريد عبر Microsoft Graph، والدمج في بوابة IT المؤسسية.",
      decisions: [
        {
          title: "نموذج محلي بدل واجهة سحابية",
          body: "الملخصات والمحاضر تعمل على نموذج لغوي محلي (LM Studio)، فلا يغادر محتوى الاجتماعات خوادم الشركة.",
          tradeoff: "نموذج أصغر وحدود في العتاد بدل أحدث النماذج السحابية، مقابل الخصوصية وعدم وجود اشتراك.",
        },
        {
          title: "بدون تسجيل دخول ثانٍ",
          body: "الأداة داخل بوابة IT الحالية، ووسيط YARP يمرّر هوية المستخدم من Microsoft Entra ID، فيفتحها الموظف دون تسجيل دخول جديد، لأن أداة منفصلة بحساب مستقل لن تُستخدم.",
          tradeoff: "بنية أعقد على خادمين (بوابة ASP.NET + Next.js/FastAPI) لتبقى التجربة بسيطة.",
        },
        {
          title: "مخرجات جاهزة للاستخدام",
          body: "بدل نص خام، تُنتج محاضر رسمية من قوالب قابلة للتخصيص، وتصدّرها PDF، وترسل الملخص بالبريد عبر Microsoft Graph.",
        },
      ],
      outcome: [
        "منشور داخل بوابة IT المؤسسية مع تسجيل دخول موحد عبر Entra ID",
        "أغنى عن الحاجة إلى اشتراك مدفوع في خدمة نسخ",
        "محتوى الاجتماعات يبقى على بنية الشركة التحتية",
      ],
      next: "قياس الوقت الموفّر في كل اجتماع مع المستخدمين الدائمين، وتحويل المهام في المحاضر إلى متابعات قابلة للتتبع.",
    },
  },
  {
    slug: "travel-in",
    badge: { en: "1st Place · Rkiza V-Camp 2026", ar: "المركز الأول · Rkiza V-Camp 2026" },
    links: [
      {
        label: "Try Travel-In V2 live",
        labelAr: "جرّب Travel-In (النسخة الثانية)",
        href: "https://travelin.blog/",
      },
    ],
    stack: ["Next.js 15", "TypeScript", "Tailwind", "Clerk", "Prisma", "PostgreSQL", "Vercel AI SDK", "Gemini (V1)", "Groq + NVIDIA NIM (V2)", "SerpApi", "Zod", "Vitest"],
    en: {
      title: "Travel-In — AI Travel Concierge",
      context: "V1: Rkiza V-Camp 2026, team of 4, built in 7 days, 1st place · V2: built with Ziyad Tammar (Nov 2026)",
      problem:
        "Planning a trip means jumping between search engines, blogs, hotel sites and flight sites, then stitching it into a plan and a budget by hand. Travellers in Saudi Arabia and the GCC also need things global tools ignore: local events, Hijri dates, prayer times and prices in their own currency.",
      audience:
        "Travellers in Saudi Arabia and the GCC planning a domestic or regional trip, alone, as a couple or with family.",
      role: "In V1 I was the Full Stack Developer and AI System Designer: architecture, API design, AI integration, the database, and turning the Figma designs into UI. In V2, built with Ziyad Tammar, I owned the backend, the AI agents and the APIs: refocusing the product on Saudi and GCC travellers, the events, shortlist and transport features, the LLM fallback chain, search caching and rate limiting. Ziyad handled the frontend, deployment, and the security review and fixes.",
      decisions: [
        {
          title: "Structured output, not free text",
          body: "The model returns a typed itinerary (days, activities, restaurants, cost breakdown) validated with Zod, so the UI can render, edit and price it instead of showing a wall of text.",
          tradeoff: "More prompt and schema work up front, but plans that the rest of the product can use.",
        },
        {
          title: "V2: go local instead of global",
          body: "Instead of competing with global tools on worldwide destinations, V2 focuses on what they do badly: 356 events from the official Saudi Calendar 2026–27 across 7 regions, Hijri dates and prayer times inside the plan, transport advice per route (fly, drive or sea), and prices in SAR, AED, QAR, BHD, OMR or KWD.",
          tradeoff: "A smaller market, but a clear reason to choose Travel-In over a general chatbot.",
        },
        {
          title: "Compare, then book with the provider",
          body: "V2 removed in-app checkout. Users shortlist up to 3 hotels and 3 flights, compare them side by side, and book on the provider's site, so Travel-In never handles payments.",
          tradeoff: "No booking revenue, but far less risk and a simpler, more trustworthy product.",
        },
        {
          title: "Resilient by design",
          body: "Live search falls back across multiple API keys, the LLM falls back from Groq to NVIDIA NIM, and searches are cached and rate-limited in the database, so a single provider outage doesn't break a demo or a trip.",
        },
      ],
      outcome: [
        "V1 won 1st place at Rkiza V-Camp 2026 after a 7-day build",
        "V2: 356 Saudi events, a compare-up-to-3 shortlist, transport advice, Hijri dates and prayer times, 6 GCC currencies",
        "69 unit tests (Vitest), per-IP rate limiting, CSRF checks and Zod validation on every endpoint",
      ],
      next: "Test V2 with real travellers in the Eastern Province and Riyadh, and add itinerary sharing so a group can plan together.",
    },
    ar: {
      title: "Travel-In — مساعد السفر الذكي",
      context: "النسخة الأولى: Rkiza V-Camp 2026، فريق من 4، بُنيت في 7 أيام، المركز الأول · النسخة الثانية: مع زياد تمار (نوفمبر 2026)",
      problem:
        "تخطيط الرحلة يعني التنقل بين محركات البحث والمدونات ومواقع الفنادق والطيران، ثم تجميع كل ذلك في خطة وميزانية يدويًا. والمسافر في السعودية والخليج يحتاج أشياء تتجاهلها الأدوات العالمية: الفعاليات المحلية، والتاريخ الهجري، ومواقيت الصلاة، والأسعار بعملته.",
      audience:
        "المسافرون في السعودية والخليج الذين يخططون لرحلة داخلية أو إقليمية، وحدهم أو مع الشريك أو العائلة.",
      role: "في النسخة الأولى كنتُ مطورة Full Stack ومصممة نظام الذكاء الاصطناعي: البنية، وتصميم الواجهات البرمجية، وتكامل الذكاء الاصطناعي، وقاعدة البيانات، وتحويل تصاميم Figma إلى واجهات. وفي النسخة الثانية، مع زياد تمار، توليتُ الخلفية ووكلاء الذكاء الاصطناعي والواجهات البرمجية: تركيز المنتج على المسافرين في السعودية والخليج، والفعاليات وقائمة المقارنة ونصائح التنقل، وسلسلة النماذج الاحتياطية، والتخزين المؤقت للبحث وتحديد معدل الطلبات. وتولّى زياد الواجهة الأمامية والنشر ومراجعة الأمان وإصلاحها.",
      decisions: [
        {
          title: "مخرجات منظمة لا نص حر",
          body: "يُرجع النموذج خطة رحلة منظمة (أيام، وأنشطة، ومطاعم، وتفصيل تكلفة) يُتحقق منها عبر Zod، فتعرضها الواجهة وتعدّلها وتسعّرها بدل كتلة نص.",
          tradeoff: "عمل أكبر في الأوامر والمخطط مسبقًا، لكن الخطة تصبح قابلة للاستخدام في بقية المنتج.",
        },
        {
          title: "النسخة الثانية: المحلي بدل العالمي",
          body: "بدل منافسة الأدوات العالمية في الوجهات حول العالم، تركّز النسخة الثانية على ما تضعف فيه: 356 فعالية من تقويم السعودية الرسمي 2026–27 في 7 مناطق، والتاريخ الهجري ومواقيت الصلاة داخل الخطة، ونصيحة لكل مسار (طيران أو سيارة أو بحر)، والأسعار بالريال أو الدرهم أو الريال القطري أو الدينار البحريني أو الريال العُماني أو الدينار الكويتي.",
          tradeoff: "سوق أصغر، لكن سبب واضح لاختيار Travel-In بدل روبوت محادثة عام.",
        },
        {
          title: "قارن ثم احجز عند المزوّد",
          body: "أزالت النسخة الثانية الدفع داخل التطبيق. يضيف المستخدم حتى 3 فنادق و3 رحلات إلى قائمة، ويقارنها جنبًا إلى جنب، ثم يحجز من موقع المزوّد، فلا يتعامل Travel-In مع المدفوعات.",
          tradeoff: "لا عائد من الحجز، لكن مخاطر أقل ومنتج أبسط وأكثر موثوقية.",
        },
        {
          title: "مرونة من التصميم",
          body: "البحث الحي يتنقل بين عدة مفاتيح API، والنموذج اللغوي ينتقل من Groq إلى NVIDIA NIM عند الحاجة، ونتائج البحث تُخزَّن مؤقتًا مع تحديد معدل الطلبات في قاعدة البيانات، فلا يعطّل توقف مزوّد واحد العرض أو الرحلة.",
        },
      ],
      outcome: [
        "فازت النسخة الأولى بالمركز الأول في Rkiza V-Camp 2026 بعد بناء استغرق 7 أيام",
        "النسخة الثانية: 356 فعالية سعودية، وقائمة مقارنة حتى 3، ونصائح التنقل، والتاريخ الهجري ومواقيت الصلاة، و6 عملات خليجية",
        "69 اختبار وحدة (Vitest)، وتحديد معدل الطلبات لكل IP، وتحقق CSRF وZod في كل نقطة",
      ],
      next: "اختبار النسخة الثانية مع مسافرين حقيقيين في المنطقة الشرقية والرياض، وإضافة مشاركة الخطة ليخطط الأصدقاء والعائلة معًا.",
    },
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
