export type Lang = "ar" | "en";
export type Platform = "mobile" | "web" | "desktop" | "backend";
export type FilterKey = "all" | Platform;
export type VisualKind =
  | "menu"
  | "gabalawee"
  | "kasherak"
  | "attendance"
  | "saatak"
  | "ai"
  | "finance"
  | "chat"
  | "ecommerce"
  | "quran"
  | "todo";

export type Accent = "lime" | "violet" | "cyan" | "pink" | "amber";

export type LinkKind = "live" | "video" | "github" | "download";

export interface ProjectLink {
  kind: LinkKind;
  url: string;
  videoType?: "youtube" | "drive";
}

export interface ProjectCopy {
  name: string;
  tagline: string;
  description: string;
  highlights?: string[];
  period?: string;
}

export interface Project {
  id: string;
  visual: VisualKind;
  platforms: Platform[];
  tech: string[];
  featured: boolean;
  size: "wide" | "narrow" | "half" | "small";
  accent: Accent;
  links: ProjectLink[];
  en: ProjectCopy;
  ar: ProjectCopy;
}

export const CONTACT = {
  email: "wnasrhossam256@gmail.com",
  phoneRaw: "01096407863",
  phoneIntl: "+201096407863",
  phoneDisplay: "+20 109 640 7863",
  github: "https://github.com/Hos99sam2004",
  linkedin: "https://www.linkedin.com/in/hos99sam2004/",
  whatsapp: "https://wa.me/201096407863",
  telegram: "https://t.me/+201096407863",
  cv: "/Hossam-Elgarhy-CV.pdf",
};

export const PROJECTS: Project[] = [
  {
    id: "digital-menu",
    visual: "menu",
    platforms: ["web", "backend"],
    tech: ["Flutter Web", "Supabase", "Firebase Hosting", "SEO"],
    featured: true,
    size: "wide",
    accent: "lime",
    links: [
      { kind: "live", url: "https://digital-menu-h99.web.app/r/nile-cafe-261127" },
    ],
    en: {
      name: "Digital Menu",
      tagline: "QR menu & ordering platform for restaurants and cafés",
      description:
        "A live platform where cafés build a digital menu, share it with a QR code and receive customer orders. Built with Flutter Web and a secure Supabase backend — bilingual, responsive and subscription-ready.",
      highlights: [
        "QR menus, cart, checkout & order tracking",
        "Two-factor-protected admin tools",
        "Subscriptions, referrals & table QR codes",
        "SEO pages, sitemaps, automated tests & safe deploys",
      ],
      period: "Nov 2026 – Present",
    },
    ar: {
      name: "Digital Menu",
      tagline: "منيو رقمي وطلبات أونلاين للمطاعم والكافيهات",
      description:
        "منصة شغّالة Live بتخلي الكافيهات تعمل منيو رقمي، تشاركه بـ QR وتستقبل طلبات العملاء. مبنية بـ Flutter Web وBackend آمن على Supabase — عربي وإنجليزي، متجاوبة، وجاهزة للاشتراكات.",
      highlights: [
        "منيو QR، سلة، Checkout وتتبع الطلبات",
        "لوحة تحكم محمية بخطوتين (2FA)",
        "خطط اشتراك، إحالات وأكواد QR للترابيزات",
        "صفحات SEO وSitemaps واختبارات تلقائية ونشر آمن",
      ],
      period: "نوفمبر 2026 – الآن",
    },
  },
  {
    id: "gabalawee",
    visual: "gabalawee",
    platforms: ["mobile"],
    tech: ["Flutter", "Riverpod", "Drift", "Workmanager", "Ed25519", "PDF / Excel"],
    featured: true,
    size: "narrow",
    accent: "violet",
    links: [
      { kind: "video", url: "https://www.youtube.com/embed/tBL4km42mcU", videoType: "youtube" },
      { kind: "download", url: "https://drive.google.com/file/d/16thKz0nuN4uFI_yTRScTXye-KT4y6xYp/view?usp=sharing" },
    ],
    en: {
      name: "Gabalawee",
      tagline: "Labor & payroll accounting for contractors",
      description:
        "An offline-first Arabic app that helps contractors manage workers, wages, advances, deductions and automated weekly payroll settlements — even in the background.",
      highlights: [
        "Offline-first with Riverpod & Drift (SQLite)",
        "Background payroll runs with Workmanager",
        "Device-bound Ed25519 licensing for contractor & admin apps",
        "Arabic voice search, PDF/Excel reports & auto backups",
      ],
      period: "Dec 2026 – Present",
    },
    ar: {
      name: "جبلاوي",
      tagline: "محاسبة عمال ورواتب للمقاولين",
      description:
        "تطبيق عربي Offline-first بيساعد المقاولين يديروا العمال والأجور والسلف والخصومات، ويسوّوا تسوية رواتب أسبوعية تلقائيًا — حتى في الخلفية.",
      highlights: [
        "Offline-first بـ Riverpod وDrift (SQLite)",
        "تشغيل تسوية الرواتب في الخلفية بـ Workmanager",
        "ترخيص Ed25519 مرتبط بالجهاز لتطبيق المقاول والأدمن",
        "بحث صوتي عربي، تقارير PDF/Excel وباك أب تلقائي",
      ],
      period: "ديسمبر 2026 – الآن",
    },
  },
  {
    id: "kasherak",
    visual: "kasherak",
    platforms: ["desktop", "mobile"],
    tech: ["Flutter", "Dart", "Local DB", "Barcode", "Excel / CSV", "Google Drive API"],
    featured: true,
    size: "narrow",
    accent: "cyan",
    links: [
      { kind: "video", url: "https://www.youtube.com/embed/MlTsszT8nn0", videoType: "youtube" },
    ],
    en: {
      name: "Kasherak",
      tagline: "POS & inventory management for Windows and mobile",
      description:
        "A cross-platform point-of-sale built with Flutter: products, categories, inventory, barcodes, SKUs and sales — fully offline, bilingual, with Excel/CSV import and Google Drive backup.",
      highlights: [
        "Products, categories, inventory & sales",
        "Barcodes, SKU & Excel/CSV import",
        "Google Drive backup & restore across devices",
        "Arabic + English with local storage & offline mode",
      ],
      period: "2026",
    },
    ar: {
      name: "كاشيرك",
      tagline: "نظام كاشير ومخازن لويندوز والموبايل",
      description:
        "نقطة بيع متعددة المنصات بـ Flutter: منتجات، أقسام، مخزون، باركود، SKU ومبيعات — شغّالة Offline بالكامل، عربي وإنجليزي، مع استيراد Excel/CSV وباك أب على Google Drive.",
      highlights: [
        "منتجات، أقسام، مخزون ومبيعات",
        "باركود، SKU واستيراد Excel/CSV",
        "باك أب واسترجاع عبر Google Drive",
        "عربي وإنجليزي ببيانات محلية ووضع Offline",
      ],
      period: "2026",
    },
  },
  {
    id: "attendance",
    visual: "attendance",
    platforms: ["mobile", "backend"],
    tech: ["Flutter", "Node.js", "Express.js", "MongoDB", "BLoC", "QR Code"],
    featured: true,
    size: "wide",
    accent: "pink",
    links: [
      { kind: "video", url: "https://drive.google.com/file/d/1-GBWRW6ZafaBxR2t055K7QmNyE0QUxb4/preview", videoType: "drive" },
      { kind: "github", url: "https://github.com/Hos99sam2004/student_attendans_apps" },
    ],
    en: {
      name: "Attendance App",
      tagline: "QR attendance system for schools & universities",
      description:
        "A full-stack attendance platform that automates student check-in with QR scanning. Role-based access for admins, teachers and students, live session tracking, and Excel reports.",
      highlights: [
        "QR check-in & live attendance sessions",
        "Roles: Admin, Teacher, Student",
        "Node.js + MongoDB REST API",
        "Clean Architecture + BLoC + Excel export",
      ],
      period: "2026",
    },
    ar: {
      name: "تطبيق الحضور",
      tagline: "نظام حضور بـ QR للمدارس والجامعات",
      description:
        "منصة حضور متكاملة بأتمتة تسجيل الطلاب بمسح QR. صلاحيات مختلفة للأدمن والمدرسين والطلاب، تتبع لحظي للجلسات، وتقارير Excel.",
      highlights: [
        "تسجيل حضور بـ QR وجلسات لحظية",
        "أدوار: أدمن، مدرس، طالب",
        "REST API بـ Node.js وMongoDB",
        "Clean Architecture + BLoC + تصدير Excel",
      ],
      period: "2026",
    },
  },
  {
    id: "saatak",
    visual: "saatak",
    platforms: ["mobile"],
    tech: ["Flutter", "Dart", "Custom Painter", "Android Widgets", "Native Alarm"],
    featured: true,
    size: "half",
    accent: "amber",
    links: [
      { kind: "video", url: "https://drive.google.com/file/d/1m8U8KThYzoP_OmtpCXGcwkS0RrE-3qdN/preview", videoType: "drive" },
      { kind: "github", url: "https://github.com/Hos99sam2004/saatak" },
    ],
    en: {
      name: "Saatak — 36-Hour Clock",
      tagline: "A custom-painted 36-hour clock for Android",
      description:
        "A different way to read time: 12, 24 and 36-hour modes, a fully custom-painted analog dial, live home-screen widgets, native alarms and instant light/dark themes.",
      highlights: [
        "36-hour analog dial with custom ticks & numerals",
        "Live Android home-screen widgets",
        "Native alarm system",
        "Instant light/dark theming",
      ],
      period: "2026",
    },
    ar: {
      name: "ساعتك — ساعة 36",
      tagline: "ساعة 36 ساعة مرسومة بالكامل بـ Custom Painter",
      description:
        "طريقة مختلفة لقراءة الوقت: أنظمة 12 و24 و36 ساعة، وواجهة ساعة تناظرية مرسومة بالكامل، وويدجت Live على شاشة أندرويد، ومنبهات Native، وثيمات فاتح/غامق فورية.",
      highlights: [
        "قرص تناظري 36 ساعة بعلامات وأرقام مخصصة",
        "ويدجت Live على شاشة أندرويد الرئيسية",
        "نظام منبهات Native",
        "تبديل فوري بين الثيمات",
      ],
      period: "2026",
    },
  },
  {
    id: "ai-classifier",
    visual: "ai",
    platforms: ["mobile"],
    tech: ["Flutter", "TensorFlow Lite", "Machine Learning"],
    featured: true,
    size: "half",
    accent: "violet",
    links: [
      { kind: "github", url: "https://github.com/Hos99sam2004/More-Apps-" },
    ],
    en: {
      name: "AI Image Classifier",
      tagline: "On-device image classification with TensorFlow Lite",
      description:
        "A Flutter app that runs an image classification model fully on-device in real time — reaching 90% accuracy without sending data to the cloud.",
      highlights: [
        "TensorFlow Lite model inside Flutter",
        "Real-time on-device inference",
        "90% classification accuracy",
      ],
      period: "2026",
    },
    ar: {
      name: "مصنّف الصور بالذكاء الاصطناعي",
      tagline: "تصنيف صور على الجهاز بـ TensorFlow Lite",
      description:
        "تطبيق Flutter بيشغّل موديل تصنيف صور على الجهاز نفسه في الوقت الحقيقي — بدقة 90% من غير ما يبعت البيانات للسحابة.",
      highlights: [
        "موديل TensorFlow Lite جوه Flutter",
        "استدلال لحظي على الجهاز",
        "دقة تصنيف 90%",
      ],
      period: "2026",
    },
  },
  {
    id: "finance",
    visual: "finance",
    platforms: ["mobile"],
    tech: ["Flutter", "Hive", "Clean Architecture"],
    featured: false,
    size: "small",
    accent: "lime",
    links: [{ kind: "github", url: "https://github.com/Hos99sam2004/-Finance-App" }],
    en: {
      name: "Finance Manager",
      tagline: "Personal finance & investment tracker",
      description:
        "Track transactions, budgets and investments with offline Hive storage and a clean, intuitive interface.",
    },
    ar: {
      name: "مدير الأموال",
      tagline: "إدارة أموال وتحليل استثمارات",
      description:
        "تتبّع المعاملات والميزانيات والاستثمارات بتخزين Hive محلي وواجهة بسيطة وسريعة.",
    },
  },
  {
    id: "chit-chat",
    visual: "chat",
    platforms: ["mobile", "backend"],
    tech: ["Flutter", "Firebase Auth", "Firestore", "Supabase"],
    featured: false,
    size: "small",
    accent: "cyan",
    links: [{ kind: "github", url: "https://github.com/Hos99sam2004/Chit-chat" }],
    en: {
      name: "Chit Chat",
      tagline: "Real-time messaging app",
      description:
        "Authentication and instant messaging powered by Firebase Auth, Firestore and Supabase.",
    },
    ar: {
      name: "Chit Chat",
      tagline: "تطبيق محادثات لحظية",
      description: "مصادقة ومراسلة فورية بـ Firebase Auth وFirestore وSupabase.",
    },
  },
  {
    id: "ecommerce",
    visual: "ecommerce",
    platforms: ["mobile"],
    tech: ["Flutter", "Firebase", "State Management"],
    featured: false,
    size: "small",
    accent: "pink",
    links: [{ kind: "github", url: "https://github.com/Hos99sam2004/Complete_Ecommerece_App" }],
    en: {
      name: "Ecommerce App",
      tagline: "Full-featured shopping experience",
      description:
        "Product catalog, cart and authentication built with Flutter and Firebase.",
    },
    ar: {
      name: "متجر إلكتروني",
      tagline: "تجربة تسوّق متكاملة",
      description: "كتالوج منتجات وسلة شراء ومصادقة بـ Flutter وFirebase.",
    },
  },
  {
    id: "quran",
    visual: "quran",
    platforms: ["mobile"],
    tech: ["Flutter", "Dart"],
    featured: false,
    size: "small",
    accent: "amber",
    links: [{ kind: "github", url: "https://github.com/Hos99sam2004/Quran" }],
    en: {
      name: "Quran App",
      tagline: "Read, search and navigate with ease",
      description:
        "A distraction-free reading experience with search and smooth navigation.",
    },
    ar: {
      name: "تطبيق القرآن",
      tagline: "قراءة وبحث وتنقّل سهل",
      description: "تجربة قراءة هادئة مع بحث وتنقّل سلس.",
    },
  },
  {
    id: "todo",
    visual: "todo",
    platforms: ["mobile"],
    tech: ["Flutter", "Local Storage"],
    featured: false,
    size: "small",
    accent: "violet",
    links: [{ kind: "github", url: "https://github.com/Hos99sam2004/dummyprojec/tree/main/lib/ToDoApp" }],
    en: {
      name: "ToDo App",
      tagline: "Task management, simplified",
      description:
        "Task CRUD, status tracking and local persistence with a responsive UI.",
    },
    ar: {
      name: "تطبيق المهام",
      tagline: "إدارة مهام ببساطة",
      description: "إضافة وتعديل ومتابعة حالة المهام مع تخزين محلي وواجهة متجاوبة.",
    },
  },
];

export type IconKey =
  | "mail"
  | "whatsapp"
  | "telegram"
  | "phone"
  | "location"
  | "github"
  | "linkedin"
  | "download"
  | "arrow"
  | "layers"
  | "cloud"
  | "database"
  | "sparkles"
  | "workflow"
  | "shield"
  | "brain"
  | "file"
  | "qr"
  | "rocket"
  | "briefcase"
  | "award"
  | "cap"
  | "folder";

export interface SkillExtra {
  icon: IconKey;
  title: string;
  sub: string;
}

export interface SkillCard {
  key: "flutter" | "architecture" | "backend" | "storage" | "extras";
  title: string;
  tagline: string;
  description?: string;
  tags?: string[];
  extras?: SkillExtra[];
}

export interface Channel {
  id: "email" | "whatsapp" | "telegram" | "location";
  label: string;
  value: string;
  note: string;
}

export interface SiteContent {
  dir: "rtl" | "ltr";
  langLabel: string;
  switchLabel: string;
  nav: {
    links: { id: string; label: string }[];
    cta: string;
    menu: string;
    close: string;
  };
  hero: {
    availability: string;
    greeting: string;
    title: { text: string; accent?: boolean }[];
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaTertiary: string;
    stats: { value: string; label: string }[];
    phone: {
      brand: string;
      location: string;
      search: string;
      categories: string[];
      promoTag: string;
      promoTitle: string;
      promoSub: string;
      promoPrice: string;
      popularTitle: string;
      products: { name: string; price: string; emoji: string }[];
      nav: string[];
    };
    cards: {
      live: { kicker: string; title: string; sub: string };
      stack: { kicker: string; title: string };
    };
    sticker: string[];
    scroll: string;
    names: { mobile: string; web: string; desktop: string };
  };
  marquee: string[];
  about: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    p1: string;
    p2: string;
    facts: { value: string; label: string }[];
    chips: string[];
    photoKicker: string;
    photoBadge: string;
    photoCard: string;
    cvCta: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    cards: SkillCard[];
    platformsLabel: string;
    codeLine: string;
  };
  work: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    filters: { key: FilterKey; label: string }[];
    platformNames: Record<Platform, string>;
    liveBadge: string;
    featuredLabel: string;
    highlightsLabel: string;
    viewLive: string;
    watchVideo: string;
    viewCode: string;
    download: string;
    close: string;
    videoModalTitle: string;
    moreLabel: string;
    moreSub: string;
    moreOnGithub: string;
    noResults: string;
  };
  journey: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    experienceTitle: string;
    certificationsTitle: string;
    educationTitle: string;
    work: {
      role: string;
      company: string;
      location: string;
      period: string;
      bullets: string[];
      badge: string;
    };
    certifications: { title: string; issuer: string; period: string }[];
    education: {
      degree: string;
      school: string;
      place: string;
      period: string;
      badge: string;
    };
    cvCard: { kicker: string; title: string; sub: string; cta: string };
  };
  contact: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    availability: string;
    channels: Channel[];
    copy: string;
    copied: string;
    socialLabel: string;
    ctaKicker: string;
  };
  footer: {
    rights: string;
    builtWith: string;
    backToTop: string;
    tagline: string;
  };
  ui: {
    copyEmail: string;
    copiedEmail: string;
    loadingScene: string;
  };
}

export const CONTENT: Record<Lang, SiteContent> = {
  en: {
    dir: "ltr",
    langLabel: "EN",
    switchLabel: "التبديل للعربية",
    nav: {
      links: [
        { id: "about", label: "About" },
        { id: "skills", label: "Skills" },
        { id: "work", label: "Work" },
        { id: "journey", label: "Journey" },
        { id: "contact", label: "Contact" },
      ],
      cta: "Let's talk",
      menu: "Open menu",
      close: "Close menu",
    },
    hero: {
      availability: "Open to work · Remote",
      greeting: "Hi, I'm Hossam Elgarhy",
      title: [
        { text: "Flutter apps" },
        { text: "that run" },
        { text: "everywhere.", accent: true },
      ],
      description:
        "I turn ideas into fast, polished apps for Android, iOS, Web & Desktop — from a single Flutter codebase, backed by clean architecture and backends that just work.",
      ctaPrimary: "Explore my work",
      ctaSecondary: "Download CV",
      ctaTertiary: "Let's talk",
      stats: [
        { value: "11+", label: "Projects built" },
        { value: "4", label: "Platforms, one codebase" },
        { value: "1", label: "Live platform" },
      ],
      phone: {
        brand: "Nile Café",
        location: "Cairo, Egypt",
        search: "Search your favorite…",
        categories: ["All", "Coffee", "Juices", "Meals"],
        promoTag: "Buy 1 Get 1 Free",
        promoTitle: "Shawarma Box",
        promoSub: "Grilled chicken · garlic sauce",
        promoPrice: "EGP 100",
        popularTitle: "Popular now",
        products: [
          { name: "Frappe", price: "EGP 130", emoji: "☕" },
          { name: "Mango Juice", price: "EGP 70", emoji: "🥭" },
        ],
        nav: ["Home", "Menu", "Orders", "Profile"],
      },
      cards: {
        live: { kicker: "LIVE NOW", title: "Digital Menu", sub: "QR ordering for cafés" },
        stack: { kicker: "ONE CODEBASE", title: "Flutter · 4 platforms" },
      },
      sticker: ["OPEN TO WORK", "REMOTE", "FLUTTER DEV", "AVAILABLE"],
      scroll: "Scroll to explore",
      names: { mobile: "Mobile", web: "Web", desktop: "Desktop" },
    },
    marquee: [
      "FLUTTER",
      "DART",
      "MOBILE APPS",
      "WEB APPS",
      "DESKTOP APPS",
      "CLEAN ARCHITECTURE",
      "BLOC / CUBIT",
      "RIVERPOD",
      "FIREBASE",
      "SUPABASE",
      "NODE.JS",
      "OFFLINE-FIRST",
    ],
    about: {
      eyebrow: "About",
      title: "From a rough idea to an app on",
      titleAccent: "every screen.",
      p1: "I'm Hossam, a Flutter developer from Egypt who loves turning complex problems into simple, beautiful apps. I work across the whole stack — from pixel-perfect Flutter UIs and clean architecture to Supabase, Firebase and Node.js APIs.",
      p2: "I've shipped a live QR menu platform, an offline-first payroll app with signed licensing, and a Windows POS system. I care about clean code, real performance, and the details users can feel.",
      facts: [
        { value: "11+", label: "Projects built & shipped" },
        { value: "4", label: "Platforms: Android · iOS · Web · Desktop" },
        { value: "1", label: "Live product in production" },
        { value: "90%", label: "On-device ML accuracy" },
      ],
      chips: ["Based in Egypt", "Open to remote", "BSc Computer Science '26"],
      photoKicker: "NICE TO MEET YOU",
      photoBadge: "Flutter Developer",
      photoCard: "Hossam Elgarhy — Egypt",
      cvCta: "Download my CV",
    },
    skills: {
      eyebrow: "Skills",
      title: "A toolbox built for",
      titleAccent: "shipping.",
      subtitle:
        "One language, four platforms, and the backend and tooling to take an app from idea to production.",
      platformsLabel: "One codebase, four targets",
      codeLine: "$ flutter build apk --release   ✓",
      cards: [
        {
          key: "flutter",
          title: "Flutter & Dart",
          tagline: "One codebase. Four platforms.",
          description:
            "Cross-platform apps with a native feel and pixel-perfect UI on every screen size.",
          tags: ["Flutter", "Dart", "Responsive UI", "Material 3", "Custom Painting"],
        },
        {
          key: "architecture",
          title: "Architecture & State",
          tagline: "Predictable apps that scale.",
          tags: ["Clean Architecture", "Bloc / Cubit", "Riverpod", "OOP", "Unit & Widget Tests"],
        },
        {
          key: "backend",
          title: "Backend & Cloud",
          tagline: "APIs, auth, data & realtime.",
          tags: [
            "Firebase",
            "Supabase",
            "Node.js",
            "Express.js",
            "REST APIs",
            "Dio / HTTP",
            "MongoDB",
            "Google Maps API",
          ],
        },
        {
          key: "storage",
          title: "Local Storage",
          tagline: "Offline-first by design.",
          tags: ["Drift (SQLite)", "SQFLite", "Hive", "Shared Preferences"],
        },
        {
          key: "extras",
          title: "Beyond the UI",
          tagline: "The details that make it production-ready.",
          extras: [
            { icon: "workflow", title: "Background jobs", sub: "Workmanager payroll sync" },
            { icon: "shield", title: "Licensing", sub: "Ed25519 signed licenses" },
            { icon: "brain", title: "On-device ML", sub: "TensorFlow Lite · 90%" },
            { icon: "file", title: "Reports", sub: "PDF & Excel exports" },
            { icon: "qr", title: "QR & Barcodes", sub: "Scanning & generation" },
            { icon: "rocket", title: "Testing & deploys", sub: "Automated tests · SEO · Hosting" },
          ],
        },
      ],
    },
    work: {
      eyebrow: "Selected work",
      title: "Real apps, built and",
      titleAccent: "running.",
      subtitle:
        "From a live QR menu platform to offline-first payroll and POS systems — a selection of products I've designed, built and shipped.",
      filters: [
        { key: "all", label: "All" },
        { key: "mobile", label: "Mobile" },
        { key: "web", label: "Web" },
        { key: "desktop", label: "Desktop" },
        { key: "backend", label: "Backend" },
      ],
      platformNames: {
        mobile: "Mobile",
        web: "Web",
        desktop: "Desktop",
        backend: "Backend",
      },
      liveBadge: "LIVE",
      featuredLabel: "Featured",
      highlightsLabel: "What's inside",
      viewLive: "Live demo",
      watchVideo: "Watch demo",
      viewCode: "View code",
      download: "Download",
      close: "Close",
      videoModalTitle: "Project demo",
      moreLabel: "More projects",
      moreSub: "Smaller builds, experiments and learning projects — all on GitHub.",
      moreOnGithub: "Explore more on GitHub",
      noResults: "No projects in this filter yet.",
    },
    journey: {
      eyebrow: "Journey",
      title: "Experience &",
      titleAccent: "education.",
      subtitle:
        "Internships, training and a computer science degree — the foundation behind the projects.",
      experienceTitle: "Work experience",
      certificationsTitle: "Certifications & training",
      educationTitle: "Education",
      work: {
        role: "Flutter Developer Intern",
        company: "NOFAL SEO Company",
        location: "Menouf, Egypt",
        period: "Oct 2025 – Nov 2025",
        bullets: [
          "Built mobile UI components using Flutter",
          "Integrated REST APIs for backend communication",
          "Fixed bugs and improved app performance",
        ],
        badge: "Internship",
      },
      certifications: [
        {
          title: "ITI Flutter Development Internship",
          issuer: "Information Technology Institute (ITI)",
          period: "Jul 2025 – Sep 2025",
        },
        {
          title: "Flutter Development Course",
          issuer: "CS Academy",
          period: "Apr 2025 – Jul 2025",
        },
        {
          title: "ITI Flutter Development Internship",
          issuer: "Information Technology Institute (ITI)",
          period: "Jul 2023",
        },
      ],
      education: {
        degree: "BSc in Computer Science",
        school: "Faculty of Computers and Artificial Intelligence",
        place: "Sadat City, Egypt",
        period: "Oct 2022 – Jun 2026",
        badge: "Class of 2026",
      },
      cvCard: {
        kicker: "THE FULL STORY",
        title: "Want the classic one-pager?",
        sub: "Roles, projects and training — neatly packed into one PDF.",
        cta: "Download my CV",
      },
    },
    contact: {
      eyebrow: "Contact",
      title: "Have an idea? Let's build something",
      titleAccent: "people love.",
      subtitle:
        "I'm open to remote Flutter roles and freelance projects — mobile, web, desktop, or all three. Send a message and I'll get back to you soon.",
      availability: "Available for remote work",
      channels: [
        {
          id: "email",
          label: "Email",
          value: CONTACT.email,
          note: "Best for detailed briefs",
        },
        {
          id: "whatsapp",
          label: "WhatsApp",
          value: CONTACT.phoneDisplay,
          note: "For quick chats",
        },
        {
          id: "telegram",
          label: "Telegram",
          value: CONTACT.phoneDisplay,
          note: "Same number",
        },
        {
          id: "location",
          label: "Location",
          value: "Egypt · Remote worldwide",
          note: "Working with teams everywhere",
        },
      ],
      copy: "Copy",
      copied: "Copied!",
      socialLabel: "Or find me online",
      ctaKicker: "LET'S TALK",
    },
    footer: {
      rights: "© 2026 Hossam Elgarhy. All rights reserved.",
      builtWith: "Built with Next.js, Three.js & a lot of coffee.",
      backToTop: "Back to top",
      tagline: "Flutter Developer — Mobile · Web · Desktop",
    },
    ui: {
      copyEmail: "Copy email",
      copiedEmail: "Email copied to clipboard!",
      loadingScene: "Loading 3D scene",
    },
  },
  ar: {
    dir: "rtl",
    langLabel: "ع",
    switchLabel: "Switch to English",
    nav: {
      links: [
        { id: "about", label: "عني" },
        { id: "skills", label: "المهارات" },
        { id: "work", label: "المشاريع" },
        { id: "journey", label: "المسيرة" },
        { id: "contact", label: "تواصل" },
      ],
      cta: "خلّينا نتكلم",
      menu: "افتح القائمة",
      close: "اقفل القائمة",
    },
    hero: {
      availability: "متاح للعمل عن بُعد",
      greeting: "أهلًا، أنا حسام الجارحي",
      title: [
        { text: "تطبيقات Flutter" },
        { text: "بتشتغل على" },
        { text: "كل الشاشات.", accent: true },
      ],
      description:
        "بحوّل الأفكار لتطبيقات سريعة وشكلها حلو على Android وiOS والويب والديسكتوب — من كود واحد، بمعمارية نظيفة وBackend بيشتغل صح.",
      ctaPrimary: "شوف شغلي",
      ctaSecondary: "حمّل الـ CV",
      ctaTertiary: "تواصل معايا",
      stats: [
        { value: "+11", label: "مشروع اتبنى" },
        { value: "4", label: "منصات بكود واحد" },
        { value: "1", label: "منصة Live" },
      ],
      phone: {
        brand: "Nile Café",
        location: "القاهرة، مصر",
        search: "تدور على إيه النهارده؟",
        categories: ["الكل", "قهوة", "عصائر", "وجبات"],
        promoTag: "اشتري 1 والثانية هدية",
        promoTitle: "بوكس شاورما",
        promoSub: "فراخ مشوية · صوص تومية",
        promoPrice: "100 ج.م",
        popularTitle: "الأكثر طلبًا",
        products: [
          { name: "فرابتشينو", price: "130 ج.م", emoji: "☕" },
          { name: "مانجو فريش", price: "70 ج.م", emoji: "🥭" },
        ],
        nav: ["الرئيسية", "المنيو", "الطلبات", "حسابي"],
      },
      cards: {
        live: { kicker: "لايف دلوقتي", title: "Digital Menu", sub: "منيو QR للمطاعم والكافيهات" },
        stack: { kicker: "كود واحد", title: "Flutter · 4 منصات" },
      },
      sticker: ["متاح للعمل", "عن بُعد", "FLUTTER DEV", "OPEN TO WORK"],
      scroll: "انزل اكتشف",
      names: { mobile: "موبايل", web: "ويب", desktop: "ديسكتوب" },
    },
    marquee: [
      "FLUTTER",
      "DART",
      "MOBILE APPS",
      "WEB APPS",
      "DESKTOP APPS",
      "CLEAN ARCHITECTURE",
      "BLOC / CUBIT",
      "RIVERPOD",
      "FIREBASE",
      "SUPABASE",
      "NODE.JS",
      "OFFLINE-FIRST",
    ],
    about: {
      eyebrow: "عني",
      title: "من فكرة على ورقة… لتطبيق على",
      titleAccent: "كل الشاشات.",
      p1: "أنا حسام، مطوّر Flutter من مصر بحب أحوّل المشاكل المعقدة لتطبيقات بسيطة وشكلها حلو. بشتغل على الـ Stack كله — من واجهات Flutter الدقيقة والـ Clean Architecture، لحد Supabase وFirebase وNode.js.",
      p2: "نشرت منصة منيو رقمي شغّالة Live، وطوّرت تطبيق محاسبة Offline-first بنظام ترخيص موقّع، ونظام POS لويندوز. يهمني الكود النظيف والأداء الحقيقي والتفاصيل اللي المستخدم بيحسها.",
      facts: [
        { value: "+11", label: "مشروع اتبنى واتنشر" },
        { value: "4", label: "منصات: Android · iOS · Web · Desktop" },
        { value: "1", label: "منتج Live في الإنتاج" },
        { value: "90%", label: "دقة موديل ML على الجهاز" },
      ],
      chips: ["مقيم في مصر", "متاح للعمل عن بُعد", "بكالوريوس علوم حاسب 2026"],
      photoKicker: "اتفضل اتعرّف عليّا",
      photoBadge: "Flutter Developer",
      photoCard: "حسام الجارحي — مصر",
      cvCta: "حمّل الـ CV",
    },
    skills: {
      eyebrow: "المهارات",
      title: "عدّة شغل مبنية",
      titleAccent: "للنشر.",
      subtitle:
        "لغة واحدة، أربع منصات، ومعاهم Backend وأدوات توصّل التطبيق من الفكرة للإنتاج.",
      platformsLabel: "كود واحد، أربع منصات",
      codeLine: "$ flutter build apk --release   ✓",
      cards: [
        {
          key: "flutter",
          title: "Flutter & Dart",
          tagline: "كود واحد. أربع منصات.",
          description:
            "تطبيقات Cross-platform بإحساس Native وواجهة مدروسة لكل بكسل وكل مقاس شاشة.",
          tags: ["Flutter", "Dart", "Responsive UI", "Material 3", "Custom Painting"],
        },
        {
          key: "architecture",
          title: "المعمارية وإدارة الحالة",
          tagline: "تطبيقات منظمة وقابلة للتوسع.",
          tags: ["Clean Architecture", "Bloc / Cubit", "Riverpod", "OOP", "Unit & Widget Tests"],
        },
        {
          key: "backend",
          title: "الباك إند والسحابة",
          tagline: "APIs، مصادقة، بيانات وRealtime.",
          tags: [
            "Firebase",
            "Supabase",
            "Node.js",
            "Express.js",
            "REST APIs",
            "Dio / HTTP",
            "MongoDB",
            "Google Maps API",
          ],
        },
        {
          key: "storage",
          title: "التخزين المحلي",
          tagline: "Offline-first من الأساس.",
          tags: ["Drift (SQLite)", "SQFLite", "Hive", "Shared Preferences"],
        },
        {
          key: "extras",
          title: "أبعد من الواجهة",
          tagline: "تفاصيل بتخلي التطبيق جاهز للإنتاج.",
          extras: [
            { icon: "workflow", title: "مهام في الخلفية", sub: "مزامنة رواتب بـ Workmanager" },
            { icon: "shield", title: "نظام ترخيص", sub: "تراخيص موقّعة بـ Ed25519" },
            { icon: "brain", title: "ذكاء اصطناعي على الجهاز", sub: "TensorFlow Lite · دقة 90%" },
            { icon: "file", title: "تقارير", sub: "تصدير PDF وExcel" },
            { icon: "qr", title: "QR وباركود", sub: "مسح وتوليد" },
            { icon: "rocket", title: "اختبارات ونشر", sub: "اختبارات تلقائية · SEO · استضافة" },
          ],
        },
      ],
    },
    work: {
      eyebrow: "مشاريع مختارة",
      title: "تطبيقات حقيقية —",
      titleAccent: "لايف وشغّالة.",
      subtitle:
        "من منصة منيو QR شغّالة Live، لتطبيق محاسبة ورواتب Offline-first، لنظام كاشير — مجموعة من المنتجات اللي صممتها وبنيتها ونشرتها.",
      filters: [
        { key: "all", label: "الكل" },
        { key: "mobile", label: "موبايل" },
        { key: "web", label: "ويب" },
        { key: "desktop", label: "ديسكتوب" },
        { key: "backend", label: "باك إند" },
      ],
      platformNames: {
        mobile: "موبايل",
        web: "ويب",
        desktop: "ديسكتوب",
        backend: "باك إند",
      },
      liveBadge: "LIVE",
      featuredLabel: "مميز",
      highlightsLabel: "أهم المميزات",
      viewLive: "افتح الديمو",
      watchVideo: "شوف الفيديو",
      viewCode: "الكود",
      download: "تحميل",
      close: "إغلاق",
      videoModalTitle: "فيديو المشروع",
      moreLabel: "مشاريع تانية",
      moreSub: "تجارب ومشاريع أصغر — كلها على GitHub.",
      moreOnGithub: "شوف المزيد على GitHub",
      noResults: "لسه مفيش مشاريع في التصنيف ده.",
    },
    journey: {
      eyebrow: "المسيرة",
      title: "الخبرة و",
      titleAccent: "التعليم.",
      subtitle:
        "تدريبات وشهادات وبكالوريوس علوم حاسب — الأساس اللي ورا كل مشروع.",
      experienceTitle: "الخبرة العملية",
      certificationsTitle: "الشهادات والتدريبات",
      educationTitle: "التعليم",
      work: {
        role: "Flutter Developer Intern",
        company: "شركة NOFAL SEO",
        location: "منوف، مصر",
        period: "أكتوبر 2025 – نوفمبر 2025",
        bullets: [
          "تطوير مكوّنات واجهات الموبايل باستخدام Flutter",
          "ربط REST APIs للتواصل مع الـ Backend",
          "إصلاح الأخطاء وتحسين أداء التطبيق",
        ],
        badge: "Internship",
      },
      certifications: [
        {
          title: "تدريب Flutter Development",
          issuer: "معهد تكنولوجيا المعلومات (ITI)",
          period: "يوليو 2025 – سبتمبر 2025",
        },
        {
          title: "كورس Flutter Development",
          issuer: "CS Academy",
          period: "أبريل 2025 – يوليو 2025",
        },
        {
          title: "تدريب Flutter Development",
          issuer: "معهد تكنولوجيا المعلومات (ITI)",
          period: "يوليو 2023",
        },
      ],
      education: {
        degree: "بكالوريوس علوم الحاسب",
        school: "كلية الحاسبات والذكاء الاصطناعي",
        place: "مدينة السادات، مصر",
        period: "أكتوبر 2022 – يونيو 2026",
        badge: "دفعة 2026",
      },
      cvCard: {
        kicker: "القصة كاملة",
        title: "عايز النسخة المختصرة؟",
        sub: "الخبرات والمشاريع والتدريبات — كلها في PDF واحد.",
        cta: "حمّل الـ CV",
      },
    },
    contact: {
      eyebrow: "تواصل",
      title: "عندك فكرة؟ خلّينا نبني حاجة",
      titleAccent: "الناس تحبها.",
      subtitle:
        "متاح حاليًا لفرص عمل عن بُعد ومشاريع Freelance — موبايل، ويب، ديسكتوب، أو التلاتة مع بعض. ابعتلي وهرد عليك في أقرب وقت.",
      availability: "متاح للعمل عن بُعد",
      channels: [
        {
          id: "email",
          label: "الإيميل",
          value: CONTACT.email,
          note: "الأفضل للتفاصيل والمشاريع",
        },
        {
          id: "whatsapp",
          label: "واتساب",
          value: CONTACT.phoneDisplay,
          note: "للكلام السريع",
        },
        {
          id: "telegram",
          label: "تيليجرام",
          value: CONTACT.phoneDisplay,
          note: "بنفس الرقم",
        },
        {
          id: "location",
          label: "المكان",
          value: "مصر · شغل عن بُعد مع العالم",
          note: "بشتغل مع فرق في أي مكان",
        },
      ],
      copy: "انسخ",
      copied: "تم النسخ!",
      socialLabel: "أو على السوشيال",
      ctaKicker: "خلّينا نتكلم",
    },
    footer: {
      rights: "© 2026 حسام الجارحي. جميع الحقوق محفوظة.",
      builtWith: "مبني بـ Next.js وThree.js وكوباية قهوة كويسة.",
      backToTop: "للأعلى",
      tagline: "Flutter Developer — Mobile · Web · Desktop",
    },
    ui: {
      copyEmail: "انسخ الإيميل",
      copiedEmail: "تم نسخ الإيميل!",
      loadingScene: "جاري تحميل المشهد ثلاثي الأبعاد",
    },
  },
};

export const TAG_ICONS: Record<string, string> = {
  Flutter: "/icons/flutter.svg",
  Dart: "/icons/dart.svg",
  Firebase: "/icons/firebase.svg",
  Supabase: "/icons/supabase.svg",
  "Node.js": "/icons/nodedotjs.svg",
  "Express.js": "/icons/express.svg",
  MongoDB: "/icons/mongodb.svg",
  "Google Maps API": "/icons/googlemaps.svg",
  "Drift (SQLite)": "/icons/sqlite.svg",
  SQFLite: "/icons/sqlite.svg",
  "TensorFlow Lite": "/icons/tensorflow.svg",
  "Flutter Web": "/icons/flutter.svg",
};
