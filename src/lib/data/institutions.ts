import { LocalizedText } from "./riasec";

export interface Threshold {
  year: number;
  value: number; // admission threshold (out of 20)
}

export interface Institution {
  id: string;
  name: LocalizedText;
  city: LocalizedText;
  type: LocalizedText;
  specializations: string[]; // specialization ids offered
  minAverage: number; // out of 20
  hasCompetition: boolean;
  requirements: LocalizedText;
  thresholds: Threshold[];
}

// Fictional institutions for demonstration purposes only.
export const INSTITUTIONS: Institution[] = [
  {
    id: "nit",
    name: { ar: "المعهد الوطني للتكنولوجيا", fr: "Institut National de Technologie", en: "National Institute of Technology" },
    city: { ar: "المدينة الرقمية", fr: "Cité Numérique", en: "Digital City" },
    type: { ar: "مدرسة هندسية عمومية", fr: "École d'ingénieurs publique", en: "Public engineering school" },
    specializations: ["cs", "data", "mech", "civil"],
    minAverage: 15,
    hasCompetition: true,
    requirements: {
      ar: "بكالوريا علمية أو تقنية · معدل لا يقل عن 15/20 · اجتياز مباراة الولوج (كتابي + شفوي).",
      fr: "Bac scientifique ou technique · moyenne ≥ 15/20 · concours d'accès (écrit + oral).",
      en: "Science or technical baccalaureate · average ≥ 15/20 · entrance exam (written + oral).",
    },
    thresholds: [
      { year: 2021, value: 14.2 },
      { year: 2022, value: 14.8 },
      { year: 2023, value: 15.1 },
      { year: 2024, value: 15.6 },
    ],
  },
  {
    id: "usci",
    name: { ar: "جامعة العلوم والصحة", fr: "Université des Sciences et de la Santé", en: "University of Sciences & Health" },
    city: { ar: "مدينة النهضة", fr: "Ville de la Renaissance", en: "Renaissance City" },
    type: { ar: "جامعة عمومية", fr: "Université publique", en: "Public university" },
    specializations: ["medicine", "nursing", "biology", "psychology"],
    minAverage: 16,
    hasCompetition: true,
    requirements: {
      ar: "بكالوريا علمية · معدل لا يقل عن 16/20 لكلية الطب · مباراة انتقائية للطب والتمريض.",
      fr: "Bac scientifique · moyenne ≥ 16/20 pour médecine · concours sélectif (médecine et infirmerie).",
      en: "Science baccalaureate · average ≥ 16/20 for medicine · selective exam (medicine and nursing).",
    },
    thresholds: [
      { year: 2021, value: 16.4 },
      { year: 2022, value: 16.9 },
      { year: 2023, value: 17.2 },
      { year: 2024, value: 17.5 },
    ],
  },
  {
    id: "abd",
    name: { ar: "أكاديمية الفنون والتصميم", fr: "Académie des Arts et du Design", en: "Academy of Arts & Design" },
    city: { ar: "مدينة الإبداع", fr: "Cité de la Création", en: "Creative City" },
    type: { ar: "مؤسسة خاصة معتمدة", fr: "Établissement privé accrédité", en: "Accredited private institution" },
    specializations: ["design", "architecture", "media"],
    minAverage: 12,
    hasCompetition: true,
    requirements: {
      ar: "بكالوريا (جميع الشعب) · معدل لا يقل عن 12/20 · ملف فني (Portfolio) · مقابلة شخصية.",
      fr: "Bac (toutes filières) · moyenne ≥ 12/20 · portfolio artistique · entretien.",
      en: "Baccalaureate (any track) · average ≥ 12/20 · artistic portfolio · interview.",
    },
    thresholds: [
      { year: 2021, value: 12.5 },
      { year: 2022, value: 12.9 },
      { year: 2023, value: 13.3 },
      { year: 2024, value: 13.0 },
    ],
  },
  {
    id: "sbm",
    name: { ar: "المدرسة العليا للأعمال والتسيير", fr: "École Supérieure de Commerce et Gestion", en: "School of Business & Management" },
    city: { ar: "المدينة الاقتصادية", fr: "Cité Économique", en: "Economic City" },
    type: { ar: "مدرسة عليا للتجارة", fr: "Grande école de commerce", en: "Business grande école" },
    specializations: ["business", "marketing", "finance", "economics"],
    minAverage: 14,
    hasCompetition: true,
    requirements: {
      ar: "بكالوريا (علوم اقتصادية أو ما يعادلها) · معدل لا يقل عن 14/20 · مباراة ولوج · مقابلة.",
      fr: "Bac (sciences économiques ou équivalent) · moyenne ≥ 14/20 · concours · entretien.",
      en: "Baccalaureate (economics or equivalent) · average ≥ 14/20 · entrance exam · interview.",
    },
    thresholds: [
      { year: 2021, value: 13.8 },
      { year: 2022, value: 14.1 },
      { year: 2023, value: 14.6 },
      { year: 2024, value: 14.9 },
    ],
  },
  {
    id: "fhs",
    name: { ar: "كلية العلوم الإنسانية والاجتماعية", fr: "Faculté des Sciences Humaines et Sociales", en: "Faculty of Humanities & Social Sciences" },
    city: { ar: "مدينة المعرفة", fr: "Ville du Savoir", en: "Knowledge City" },
    type: { ar: "كلية عمومية (ولوج مفتوح)", fr: "Faculté publique (accès ouvert)", en: "Public faculty (open access)" },
    specializations: ["law", "education", "psychology", "media"],
    minAverage: 10,
    hasCompetition: false,
    requirements: {
      ar: "بكالوريا (جميع الشعب) · ولوج مفتوح بالمعدل · التسجيل حسب الطاقة الاستيعابية.",
      fr: "Bac (toutes filières) · accès ouvert sur la moyenne · inscription selon capacité.",
      en: "Baccalaureate (any track) · open access based on average · enrollment by capacity.",
    },
    thresholds: [
      { year: 2021, value: 10.5 },
      { year: 2022, value: 10.8 },
      { year: 2023, value: 11.0 },
      { year: 2024, value: 11.4 },
    ],
  },
  {
    id: "poly",
    name: { ar: "المدرسة المتعددة التقنيات", fr: "École Polytechnique", en: "Polytechnic School" },
    city: { ar: "المدينة الرقمية", fr: "Cité Numérique", en: "Digital City" },
    type: { ar: "مدرسة هندسية انتقائية", fr: "École d'ingénieurs sélective", en: "Selective engineering school" },
    specializations: ["cs", "data", "mech", "civil", "economics"],
    minAverage: 16,
    hasCompetition: true,
    requirements: {
      ar: "أقسام تحضيرية أو بكالوريا متفوّقة · معدل لا يقل عن 16/20 · مباراة وطنية.",
      fr: "Classes préparatoires ou bac mention très bien · moyenne ≥ 16/20 · concours national.",
      en: "Preparatory classes or top baccalaureate · average ≥ 16/20 · national competition.",
    },
    thresholds: [
      { year: 2021, value: 16.1 },
      { year: 2022, value: 16.5 },
      { year: 2023, value: 16.8 },
      { year: 2024, value: 17.0 },
    ],
  },
];

export const getInstitutionsForSpecs = (specIds: string[]): Institution[] =>
  INSTITUTIONS.filter((inst) => inst.specializations.some((s) => specIds.includes(s)));
