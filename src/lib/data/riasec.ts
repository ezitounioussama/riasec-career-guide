export type RiasecCode = "R" | "I" | "A" | "S" | "E" | "C";

export type LocalizedText = { ar: string; fr: string; en: string };

export interface RiasecType {
  code: RiasecCode;
  color: string;
  name: LocalizedText;
  tagline: LocalizedText;
  description: LocalizedText;
  traits: LocalizedText;
}

// Intelcia brand palette mapped to the six dimensions
export const RIASEC_TYPES: Record<RiasecCode, RiasecType> = {
  R: {
    code: "R",
    color: "#B06A34", // bronze
    name: { ar: "الواقعي", fr: "Réaliste", en: "Realistic" },
    tagline: { ar: "الصانع", fr: "Le bâtisseur", en: "The Doer" },
    description: {
      ar: "تميل إلى العمل اليدوي والتقني، وتفضّل التعامل مع الأدوات والآلات والأشياء الملموسة أكثر من الأفكار المجردة.",
      fr: "Vous aimez le travail manuel et technique, et préférez manipuler des outils, des machines et des objets concrets.",
      en: "You enjoy hands-on, technical work and prefer dealing with tools, machines and concrete objects over abstract ideas.",
    },
    traits: {
      ar: "عملي · دقيق · مثابر · تقني",
      fr: "Pratique · précis · persévérant · technique",
      en: "Practical · precise · persistent · technical",
    },
  },
  I: {
    code: "I",
    color: "#2C7A7B", // teal
    name: { ar: "الباحث", fr: "Investigateur", en: "Investigative" },
    tagline: { ar: "المفكّر", fr: "Le penseur", en: "The Thinker" },
    description: {
      ar: "تحبّ التحليل والبحث وحلّ المشكلات المعقّدة، وتنجذب إلى العلوم والفهم العميق للظواهر.",
      fr: "Vous aimez analyser, chercher et résoudre des problèmes complexes, et êtes attiré par les sciences.",
      en: "You love to analyze, research and solve complex problems, and are drawn to science and deep understanding.",
    },
    traits: {
      ar: "تحليلي · فضولي · منطقي · مستقل",
      fr: "Analytique · curieux · logique · autonome",
      en: "Analytical · curious · logical · independent",
    },
  },
  A: {
    code: "A",
    color: "#C2557A", // berry rose
    name: { ar: "الفني", fr: "Artistique", en: "Artistic" },
    tagline: { ar: "المبدع", fr: "Le créateur", en: "The Creator" },
    description: {
      ar: "تعبّر عن نفسك بطرق إبداعية وتقدّر الجمال والأصالة، وتفضّل البيئات الحرّة غير المقيّدة.",
      fr: "Vous vous exprimez de façon créative, appréciez la beauté et l'originalité, et préférez les environnements libres.",
      en: "You express yourself creatively, value beauty and originality, and prefer free, unstructured environments.",
    },
    traits: {
      ar: "مبدع · حسّاس · خيالي · أصيل",
      fr: "Créatif · sensible · imaginatif · original",
      en: "Creative · sensitive · imaginative · original",
    },
  },
  S: {
    code: "S",
    color: "#4C9A6E", // sage green
    name: { ar: "الاجتماعي", fr: "Social", en: "Social" },
    tagline: { ar: "المساعِد", fr: "L'aidant", en: "The Helper" },
    description: {
      ar: "تستمتع بمساعدة الآخرين وتعليمهم والتواصل معهم، وتميل إلى العمل ضمن فرق والخدمة الإنسانية.",
      fr: "Vous aimez aider, enseigner et communiquer avec les autres, et êtes porté vers le travail d'équipe et l'humain.",
      en: "You enjoy helping, teaching and connecting with others, and lean toward teamwork and human service.",
    },
    traits: {
      ar: "متعاون · متعاطف · ودود · مسؤول",
      fr: "Coopératif · empathique · sociable · responsable",
      en: "Cooperative · empathetic · friendly · responsible",
    },
  },
  E: {
    code: "E",
    color: "#DDB448", // brand gold
    name: { ar: "المبادِر", fr: "Entreprenant", en: "Enterprising" },
    tagline: { ar: "القائد", fr: "Le leader", en: "The Persuader" },
    description: {
      ar: "تحبّ القيادة والإقناع والمبادرة، وتنجذب إلى الأعمال والمشاريع وتحمّل المسؤولية واتخاذ القرار.",
      fr: "Vous aimez diriger, convaincre et entreprendre, et êtes attiré par les affaires et la prise de décision.",
      en: "You like leading, persuading and taking initiative, and are drawn to business, projects and decision-making.",
    },
    traits: {
      ar: "قيادي · واثق · طموح · مقنِع",
      fr: "Leader · confiant · ambitieux · persuasif",
      en: "Leader · confident · ambitious · persuasive",
    },
  },
  C: {
    code: "C",
    color: "#34567A", // steel navy
    name: { ar: "التقليدي", fr: "Conventionnel", en: "Conventional" },
    tagline: { ar: "المنظّم", fr: "L'organisateur", en: "The Organizer" },
    description: {
      ar: "تفضّل النظام والدقة والعمل المنظّم مع البيانات والأرقام، وتقدّر الوضوح والإجراءات الواضحة.",
      fr: "Vous préférez l'ordre, la précision et le travail structuré avec les données et les chiffres.",
      en: "You prefer order, accuracy and structured work with data and numbers, and value clear procedures.",
    },
    traits: {
      ar: "منظّم · دقيق · موثوق · منضبط",
      fr: "Organisé · précis · fiable · rigoureux",
      en: "Organized · accurate · reliable · disciplined",
    },
  },
};

export const RIASEC_ORDER: RiasecCode[] = ["R", "I", "A", "S", "E", "C"];
