import { RiasecCode, LocalizedText } from "./riasec";

export interface Specialization {
  id: string;
  code: RiasecCode[]; // Holland code, ordered by relevance (2–3 letters)
  name: LocalizedText;
  description: LocalizedText;
}

export const SPECIALIZATIONS: Specialization[] = [
  {
    id: "cs",
    code: ["I", "R", "C"],
    name: { ar: "علوم الحاسوب وهندسة البرمجيات", fr: "Informatique & génie logiciel", en: "Computer Science & Software Engineering" },
    description: {
      ar: "تصميم وبرمجة الأنظمة والتطبيقات وحلّ المشكلات باستخدام المنطق والخوارزميات.",
      fr: "Conception et programmation de systèmes et d'applications, résolution de problèmes par la logique et les algorithmes.",
      en: "Designing and programming systems and apps, solving problems with logic and algorithms.",
    },
  },
  {
    id: "data",
    code: ["I", "C", "R"],
    name: { ar: "علم البيانات والذكاء الاصطناعي", fr: "Science des données & IA", en: "Data Science & AI" },
    description: {
      ar: "تحليل البيانات الضخمة وبناء نماذج تنبّؤية وذكاء اصطناعي لدعم القرار.",
      fr: "Analyse de grandes données et construction de modèles prédictifs et d'IA d'aide à la décision.",
      en: "Analyzing big data and building predictive and AI models to support decisions.",
    },
  },
  {
    id: "mech",
    code: ["R", "I", "C"],
    name: { ar: "الهندسة الميكانيكية", fr: "Génie mécanique", en: "Mechanical Engineering" },
    description: {
      ar: "تصميم وتصنيع الآلات والأنظمة الميكانيكية وصيانتها.",
      fr: "Conception, fabrication et maintenance de machines et de systèmes mécaniques.",
      en: "Designing, manufacturing and maintaining machines and mechanical systems.",
    },
  },
  {
    id: "civil",
    code: ["R", "I", "E"],
    name: { ar: "الهندسة المدنية", fr: "Génie civil", en: "Civil Engineering" },
    description: {
      ar: "تخطيط وتصميم وتنفيذ المنشآت والبنى التحتية كالطرق والجسور والمباني.",
      fr: "Planification, conception et réalisation d'ouvrages et d'infrastructures : routes, ponts, bâtiments.",
      en: "Planning, designing and building structures and infrastructure like roads, bridges and buildings.",
    },
  },
  {
    id: "medicine",
    code: ["I", "S", "R"],
    name: { ar: "الطب", fr: "Médecine", en: "Medicine" },
    description: {
      ar: "تشخيص الأمراض وعلاج المرضى والوقاية والبحث في العلوم الصحية.",
      fr: "Diagnostic, traitement des patients, prévention et recherche en sciences de la santé.",
      en: "Diagnosing illness, treating patients, prevention and health-science research.",
    },
  },
  {
    id: "nursing",
    code: ["S", "I", "R"],
    name: { ar: "التمريض وعلوم الصحة", fr: "Soins infirmiers & santé", en: "Nursing & Health Sciences" },
    description: {
      ar: "رعاية المرضى ومرافقتهم ودعم الفرق الطبية في المؤسسات الصحية.",
      fr: "Prise en charge et accompagnement des patients, soutien aux équipes médicales.",
      en: "Caring for patients and supporting medical teams in health facilities.",
    },
  },
  {
    id: "biology",
    code: ["I", "R", "A"],
    name: { ar: "علوم الحياة والبيولوجيا", fr: "Sciences de la vie & biologie", en: "Life Sciences & Biology" },
    description: {
      ar: "دراسة الكائنات الحية والبيئة والبحث في المختبرات.",
      fr: "Étude du vivant et de l'environnement, recherche en laboratoire.",
      en: "Studying living organisms and the environment, and lab research.",
    },
  },
  {
    id: "architecture",
    code: ["A", "I", "R"],
    name: { ar: "الهندسة المعمارية", fr: "Architecture", en: "Architecture" },
    description: {
      ar: "تصميم المباني والفضاءات بالجمع بين الإبداع والتقنية والوظيفة.",
      fr: "Conception de bâtiments et d'espaces alliant créativité, technique et fonction.",
      en: "Designing buildings and spaces combining creativity, technique and function.",
    },
  },
  {
    id: "design",
    code: ["A", "E", "R"],
    name: { ar: "التصميم الجرافيكي والوسائط", fr: "Design graphique & médias", en: "Graphic & Media Design" },
    description: {
      ar: "إنتاج الهوية البصرية والرسوم والمحتوى الرقمي الإبداعي.",
      fr: "Création d'identités visuelles, d'illustrations et de contenus numériques créatifs.",
      en: "Producing visual identity, graphics and creative digital content.",
    },
  },
  {
    id: "media",
    code: ["A", "S", "E"],
    name: { ar: "الإعلام والصحافة والاتصال", fr: "Journalisme & communication", en: "Media, Journalism & Communication" },
    description: {
      ar: "إنتاج ونقل المحتوى الإعلامي والتواصل مع الجمهور عبر مختلف الوسائط.",
      fr: "Production et diffusion de contenus médiatiques et communication avec le public.",
      en: "Producing and delivering media content and communicating with audiences.",
    },
  },
  {
    id: "psychology",
    code: ["S", "I", "A"],
    name: { ar: "علم النفس", fr: "Psychologie", en: "Psychology" },
    description: {
      ar: "فهم السلوك الإنساني ومرافقة الأفراد نفسياً واجتماعياً.",
      fr: "Comprendre le comportement humain et accompagner les personnes.",
      en: "Understanding human behavior and supporting individuals psychologically.",
    },
  },
  {
    id: "education",
    code: ["S", "A", "E"],
    name: { ar: "علوم التربية والتدريس", fr: "Sciences de l'éducation", en: "Education & Teaching" },
    description: {
      ar: "تكوين وتعليم المتعلّمين وتصميم البرامج والأنشطة التربوية.",
      fr: "Former et enseigner, concevoir des programmes et des activités pédagogiques.",
      en: "Training and teaching learners and designing educational programs.",
    },
  },
  {
    id: "business",
    code: ["E", "C", "S"],
    name: { ar: "إدارة الأعمال والتسيير", fr: "Management & gestion", en: "Business Management" },
    description: {
      ar: "قيادة المؤسسات وتنظيم الموارد واتخاذ القرارات الاستراتيجية.",
      fr: "Diriger des organisations, organiser les ressources et décider stratégiquement.",
      en: "Leading organizations, organizing resources and making strategic decisions.",
    },
  },
  {
    id: "marketing",
    code: ["E", "A", "S"],
    name: { ar: "التسويق والاتصال التجاري", fr: "Marketing & communication commerciale", en: "Marketing & Commercial Communication" },
    description: {
      ar: "دراسة السوق وبناء العلامات التجارية وتصميم الحملات الترويجية.",
      fr: "Étude de marché, construction de marques et campagnes promotionnelles.",
      en: "Studying markets, building brands and designing promotional campaigns.",
    },
  },
  {
    id: "finance",
    code: ["C", "E", "I"],
    name: { ar: "المالية والمحاسبة", fr: "Finance & comptabilité", en: "Finance & Accounting" },
    description: {
      ar: "إدارة الأموال والميزانيات والتدقيق والتحليل المالي.",
      fr: "Gestion financière, budgets, audit et analyse financière.",
      en: "Managing money, budgets, auditing and financial analysis.",
    },
  },
  {
    id: "law",
    code: ["E", "S", "C"],
    name: { ar: "القانون والعلوم السياسية", fr: "Droit & sciences politiques", en: "Law & Political Science" },
    description: {
      ar: "دراسة القوانين والدفاع عن الحقوق وتنظيم العلاقات في المجتمع.",
      fr: "Étude du droit, défense des droits et régulation des rapports sociaux.",
      en: "Studying law, defending rights and regulating relations in society.",
    },
  },
  {
    id: "economics",
    code: ["I", "C", "E"],
    name: { ar: "الاقتصاد والإحصاء", fr: "Économie & statistiques", en: "Economics & Statistics" },
    description: {
      ar: "تحليل الظواهر الاقتصادية والبيانات لدعم السياسات والقرارات.",
      fr: "Analyse des phénomènes économiques et des données pour éclairer les décisions.",
      en: "Analyzing economic phenomena and data to inform policy and decisions.",
    },
  },
];

export const getSpecialization = (id: string) => SPECIALIZATIONS.find((s) => s.id === id);
