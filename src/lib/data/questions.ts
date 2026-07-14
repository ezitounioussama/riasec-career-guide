import { RiasecCode, LocalizedText } from "./riasec";

export interface Question {
  id: number;
  code: RiasecCode;
  text: LocalizedText;
}

// 36 statements, 6 per RIASEC dimension. Answered on a 1–5 scale.
export const QUESTIONS: Question[] = [
  // R — Realistic
  { id: 1, code: "R", text: { ar: "أستمتع بإصلاح الأجهزة أو الآلات بيديّ.", fr: "J'aime réparer des appareils ou des machines de mes mains.", en: "I enjoy fixing devices or machines with my hands." } },
  { id: 2, code: "R", text: { ar: "أفضّل العمل في الهواء الطلق على العمل في مكتب.", fr: "Je préfère travailler en plein air plutôt qu'au bureau.", en: "I prefer working outdoors over working in an office." } },
  { id: 3, code: "R", text: { ar: "يعجبني بناء أو تركيب الأشياء.", fr: "J'aime construire ou assembler des objets.", en: "I like building or assembling things." } },
  { id: 4, code: "R", text: { ar: "أنجذب إلى الآلات والأدوات التقنية.", fr: "Je suis attiré par les machines et les outils techniques.", en: "I am drawn to machines and technical tools." } },
  { id: 5, code: "R", text: { ar: "أحبّ الأنشطة البدنية والعمل الميداني.", fr: "J'aime les activités physiques et le travail de terrain.", en: "I like physical activities and field work." } },
  { id: 6, code: "R", text: { ar: "أفضّل المهام الملموسة على النقاشات النظرية.", fr: "Je préfère les tâches concrètes aux discussions théoriques.", en: "I prefer concrete tasks over theoretical discussions." } },

  // I — Investigative
  { id: 7, code: "I", text: { ar: "أحبّ حلّ الألغاز والمسائل المعقّدة.", fr: "J'aime résoudre des énigmes et des problèmes complexes.", en: "I like solving puzzles and complex problems." } },
  { id: 8, code: "I", text: { ar: "أطرح أسئلة كثيرة لفهم كيف تعمل الأشياء.", fr: "Je pose beaucoup de questions pour comprendre comment les choses fonctionnent.", en: "I ask a lot of questions to understand how things work." } },
  { id: 9, code: "I", text: { ar: "أستمتع بإجراء التجارب والبحث العلمي.", fr: "J'aime mener des expériences et faire de la recherche.", en: "I enjoy conducting experiments and doing research." } },
  { id: 10, code: "I", text: { ar: "أحلّل المعلومات قبل اتخاذ أي قرار.", fr: "J'analyse les informations avant de prendre une décision.", en: "I analyze information before making any decision." } },
  { id: 11, code: "I", text: { ar: "تثير الرياضيات والعلوم فضولي.", fr: "Les mathématiques et les sciences éveillent ma curiosité.", en: "Mathematics and science spark my curiosity." } },
  { id: 12, code: "I", text: { ar: "أحبّ التعمّق في موضوع حتى أفهمه جيداً.", fr: "J'aime approfondir un sujet jusqu'à bien le comprendre.", en: "I like to dig deep into a topic until I understand it well." } },

  // A — Artistic
  { id: 13, code: "A", text: { ar: "أعبّر عن نفسي من خلال الفن أو الكتابة أو الموسيقى.", fr: "Je m'exprime à travers l'art, l'écriture ou la musique.", en: "I express myself through art, writing or music." } },
  { id: 14, code: "A", text: { ar: "أستمتع بابتكار أفكار وتصاميم جديدة.", fr: "J'aime imaginer de nouvelles idées et de nouveaux designs.", en: "I enjoy creating new ideas and designs." } },
  { id: 15, code: "A", text: { ar: "أفضّل البيئات الحرّة التي تتيح للخيال العمل.", fr: "Je préfère les environnements libres qui laissent place à l'imagination.", en: "I prefer free environments that give imagination room." } },
  { id: 16, code: "A", text: { ar: "أقدّر الجمال والأصالة في ما أراه.", fr: "J'apprécie la beauté et l'originalité de ce que je vois.", en: "I appreciate beauty and originality in what I see." } },
  { id: 17, code: "A", text: { ar: "أحبّ الرسم أو التصوير أو التصميم.", fr: "J'aime dessiner, photographier ou concevoir.", en: "I like drawing, photography or design." } },
  { id: 18, code: "A", text: { ar: "أشعر بالملل من الروتين والقواعد الصارمة.", fr: "La routine et les règles strictes m'ennuient.", en: "Routine and strict rules bore me." } },

  // S — Social
  { id: 19, code: "S", text: { ar: "أستمتع بمساعدة الآخرين على حلّ مشاكلهم.", fr: "J'aime aider les autres à résoudre leurs problèmes.", en: "I enjoy helping others solve their problems." } },
  { id: 20, code: "S", text: { ar: "أحبّ تعليم أو شرح الأشياء للناس.", fr: "J'aime enseigner ou expliquer des choses aux gens.", en: "I like teaching or explaining things to people." } },
  { id: 21, code: "S", text: { ar: "أشعر بالراحة في العمل ضمن فريق.", fr: "Je me sens à l'aise dans le travail en équipe.", en: "I feel comfortable working in a team." } },
  { id: 22, code: "S", text: { ar: "ينصحني الآخرون ويثقون بإنصاتي.", fr: "Les autres se confient à moi et apprécient mon écoute.", en: "Others confide in me and value my listening." } },
  { id: 23, code: "S", text: { ar: "يهمّني أن يكون لعملي أثر إيجابي على المجتمع.", fr: "Il m'importe que mon travail ait un impact positif sur la société.", en: "I care that my work has a positive impact on society." } },
  { id: 24, code: "S", text: { ar: "أتطوّع أو أشارك في الأنشطة الجماعية بسرور.", fr: "Je fais du bénévolat ou participe volontiers aux activités collectives.", en: "I volunteer or take part in group activities gladly." } },

  // E — Enterprising
  { id: 25, code: "E", text: { ar: "أحبّ قيادة المجموعات وتوجيهها.", fr: "J'aime diriger et guider des groupes.", en: "I like leading and guiding groups." } },
  { id: 26, code: "E", text: { ar: "أجيد إقناع الآخرين بوجهة نظري.", fr: "Je sais convaincre les autres de mon point de vue.", en: "I am good at persuading others of my point of view." } },
  { id: 27, code: "E", text: { ar: "تستهويني فكرة إطلاق مشروع خاص.", fr: "L'idée de lancer mon propre projet me séduit.", en: "The idea of launching my own venture appeals to me." } },
  { id: 28, code: "E", text: { ar: "أستمتع بالمنافسة وتحقيق الأهداف.", fr: "J'aime la compétition et l'atteinte d'objectifs.", en: "I enjoy competition and reaching goals." } },
  { id: 29, code: "E", text: { ar: "لا أتردّد في اتخاذ القرارات وتحمّل المسؤولية.", fr: "Je n'hésite pas à décider et à assumer des responsabilités.", en: "I don't hesitate to make decisions and take responsibility." } },
  { id: 30, code: "E", text: { ar: "أحبّ التفاوض والبيع وعرض الأفكار.", fr: "J'aime négocier, vendre et présenter des idées.", en: "I like negotiating, selling and pitching ideas." } },

  // C — Conventional
  { id: 31, code: "C", text: { ar: "أحبّ ترتيب المعلومات وتنظيمها بدقة.", fr: "J'aime classer et organiser l'information avec précision.", en: "I like arranging and organizing information precisely." } },
  { id: 32, code: "C", text: { ar: "أشعر بالراحة عند اتّباع إجراءات وقواعد واضحة.", fr: "Je me sens à l'aise en suivant des procédures et des règles claires.", en: "I feel comfortable following clear procedures and rules." } },
  { id: 33, code: "C", text: { ar: "أنتبه للتفاصيل الصغيرة والأخطاء.", fr: "Je fais attention aux petits détails et aux erreurs.", en: "I pay attention to small details and mistakes." } },
  { id: 34, code: "C", text: { ar: "أحبّ العمل بالأرقام والجداول والبيانات.", fr: "J'aime travailler avec des chiffres, des tableaux et des données.", en: "I like working with numbers, tables and data." } },
  { id: 35, code: "C", text: { ar: "أنجز مهامي وفق خطة ومواعيد محدّدة.", fr: "J'accomplis mes tâches selon un plan et des délais précis.", en: "I complete my tasks following a plan and set deadlines." } },
  { id: 36, code: "C", text: { ar: "أفضّل المهام الواضحة على المواقف الغامضة.", fr: "Je préfère les tâches claires aux situations ambiguës.", en: "I prefer clear tasks over ambiguous situations." } },
];
