/**
 * NEXORA Smart Template Router
 * Detects the user's subject + deliverable, then chooses a visual system,
 * page/slide structure, image direction and layout rules.
 *
 * Usage:
 * const plan = recommendTemplate({ title, description, outputFormat: "presentation" });
 * plan.industry, plan.designFamily, plan.slides, plan.imageQueries
 */

export type OutputFormat =
  | "presentation" | "assignment" | "report" | "research"
  | "invoice" | "proposal" | "resume" | "poster" | "document";

export type Industry =
  | "nursing-healthcare" | "medicine-pharmacy" | "engineering"
  | "law" | "business-finance" | "education" | "technology"
  | "agriculture" | "architecture" | "science-research"
  | "theology" | "creative-media" | "general-academic" | "general-business";

type Rule = { id: Industry; words: string[] };
const INDUSTRY_RULES: Rule[] = [
  { id: "nursing-healthcare", words: ["nursing","nurse","patient care","midwifery","clinical","ward","nursing care plan","community health","maternal health","paediatric nursing","pediatric nursing","triage","infection prevention"] },
  { id: "medicine-pharmacy", words: ["medicine","medical","doctor","pharmacy","pharmacology","diagnosis","surgery","public health","anatomy","physiology","pathology","drug interaction"] },
  { id: "engineering", words: ["engineering","civil","mechanical","electrical","structural","construction","surveying","quantity surveying","welding","thermodynamics"] },
  { id: "law", words: ["law","legal","court","jurisprudence","constitution","litigation","case law","contract law","criminal justice","human rights"] },
  { id: "business-finance", words: ["business","accounting","finance","marketing","management","economics","entrepreneurship","banking","audit","investment","sales","business plan"] },
  { id: "education", words: ["education","teaching","teacher","pedagogy","curriculum","lesson plan","classroom","educational psychology","school administration"] },
  { id: "technology", words: ["computer science","information technology","software","programming","cybersecurity","data science","artificial intelligence","network","database","web development"] },
  { id: "agriculture", words: ["agriculture","agricultural","farming","crop","livestock","soil science","horticulture","agribusiness","animal science"] },
  { id: "architecture", words: ["architecture","architectural","building design","urban planning","interior design","landscape design","spatial planning"] },
  { id: "science-research", words: ["biology","chemistry","physics","biotechnology","laboratory","research methodology","scientific study","environmental science","microbiology"] },
  { id: "theology", words: ["theology","biblical","ministry","church","religion","pastoral","christian","divinity","sermon"] },
  { id: "creative-media", words: ["graphic design","photography","film","video production","journalism","media","fashion","animation","fine art","music"] }
];

const INDUSTRY_DESIGN: Record<Industry, { family: string; palette: string[]; imageStyle: string; accent: string; layouts: string[] }> = {
  "nursing-healthcare": { family:"Clinical Editorial", palette:["#F5FAFC","#123B5D","#26A6A1"], imageStyle:"authentic nurses, clinical teamwork, patient care, hospital environments, medical diagrams", accent:"teal", layouts:["photo-led cover","clinical two-column","care pathway diagram","patient case-study panel","evidence and chart","key takeaways"] },
  "medicine-pharmacy": { family:"Medical Research", palette:["#F4F8FC","#153B68","#35A6C8"], imageStyle:"medical science, anatomy illustrations, laboratory research, healthcare professionals", accent:"cyan", layouts:["medical cover","anatomy visual","diagnostic flowchart","research data","clinical evidence","references"] },
  engineering: { family:"Technical Blueprint", palette:["#F4F7FA","#142C4B","#E29A38"], imageStyle:"engineering projects, technical drawings, infrastructure, CAD diagrams", accent:"amber", layouts:["technical cover","blueprint divider","system diagram","project photo and analysis","data chart","specifications"] },
  law: { family:"Legal Brief", palette:["#F7F5F0","#202B3B","#A7834B"], imageStyle:"courthouse architecture, law books, legal scales, formal institutions", accent:"gold", layouts:["formal cover","legal issue brief","case analysis","statute comparison","argument and evidence","authorities"] },
  "business-finance": { family:"Executive Strategy", palette:["#F5F7FA","#142B4A","#D1A34A"], imageStyle:"modern offices, teams collaborating, business strategy, finance dashboards", accent:"gold", layouts:["executive cover","big-number overview","strategy split","market chart","case study","recommendations"] },
  education: { family:"Learning Studio", palette:["#F7FAFF","#24456D","#E5A64B"], imageStyle:"classrooms, teachers, students learning, educational diagrams", accent:"blue", layouts:["learning cover","learning objectives","concept map","classroom example","activity panel","summary"] },
  technology: { family:"Digital Systems", palette:["#101B2D","#EAF2FA","#38C6D4"], imageStyle:"technology workspaces, software screens, networks, abstract data visualisations", accent:"cyan", layouts:["dark tech cover","system architecture","process flow","code or data panel","metrics dashboard","roadmap"] },
  agriculture: { family:"Earth & Growth", palette:["#F5F7EF","#254B36","#D5A34A"], imageStyle:"farms, crops, soil, agricultural technology, livestock", accent:"green", layouts:["landscape cover","field photo and context","growth cycle","data and yield chart","case study","recommendations"] },
  architecture: { family:"Architectural Portfolio", palette:["#F5F3EF","#28313C","#C17A55"], imageStyle:"architecture photography, buildings, floor plans, interior spaces, 3D renders", accent:"terracotta", layouts:["full-bleed project cover","design concept","large render","plan and annotation","materials palette","project summary"] },
  "science-research": { family:"Scientific Journal", palette:["#F7FAFC","#203D60","#40A6A0"], imageStyle:"scientific laboratories, microscopy, research equipment, scientific charts", accent:"teal", layouts:["research cover","question and hypothesis","methodology flow","results chart","discussion","references"] },
  theology: { family:"Reflective Editorial", palette:["#F8F6F1","#30354A","#B8945B"], imageStyle:"church architecture, historic manuscripts, community service, nature", accent:"gold", layouts:["editorial cover","context and background","key passage","theological comparison","application","reflection"] },
  "creative-media": { family:"Creative Portfolio", palette:["#F8F4F3","#26243A","#E26B8A"], imageStyle:"creative studios, photography, design process, film production, artwork", accent:"coral", layouts:["visual cover","moodboard","process gallery","hero image with caption","project breakdown","credits"] },
  "general-academic": { family:"Academic Editorial", palette:["#F7F8FA","#203653","#4A8DAD"], imageStyle:"university campus, students studying, books, academic research", accent:"blue", layouts:["academic cover","overview","concept and evidence","analysis","summary","references"] },
  "general-business": { family:"Modern Professional", palette:["#F6F8FA","#1E344F","#4B9B91"], imageStyle:"professional teams, office environments, business operations", accent:"teal", layouts:["professional cover","overview","process","evidence","recommendations","next steps"] }
};

const FORMAT_WORDS: Record<OutputFormat,string[]> = {
  presentation:["presentation","slides","slide deck","powerpoint","pitch deck","class presentation","seminar"],
  assignment:["assignment","essay","coursework","homework","term paper","academic work"],
  report:["report","annual report","project report","technical report","field report"],
  research:["thesis","dissertation","research paper","journal article","literature review","proposal research"],
  invoice:["invoice","bill","quotation","receipt","payment request"],
  proposal:["proposal","business proposal","project proposal","grant proposal"],
  resume:["resume","résumé","cv","curriculum vitae","cover letter"],
  poster:["poster","research poster","conference poster","infographic"],
  document:["letter","memo","policy","document"]
};

function scoreIndustry(text: string, words: string[]) {
  return words.reduce((score, word) => {
    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const matches = text.match(new RegExp("\\b" + escaped + "\\b", "g"));
    return score + (matches ? matches.length * (word.includes(" ") ? 3 : 2) : 0);
  }, 0);
}

export function detectIndustry(input: string): Industry {
  const text = input.toLowerCase().replace(/[^a-z0-9\s-]/g, " ");
  const ranked = INDUSTRY_RULES.map(rule => ({ id:rule.id, score:scoreIndustry(text,rule.words) }))
    .sort((a,b) => b.score-a.score);
  return ranked[0]?.score ? ranked[0].id : /business|company|client|customer|sales|invoice/.test(text) ? "general-business" : "general-academic";
}

export function detectOutputFormat(input: string, explicit?: OutputFormat): OutputFormat {
  if (explicit) return explicit;
  const text = input.toLowerCase();
  const ranked = (Object.entries(FORMAT_WORDS) as [OutputFormat,string[]][])
    .map(([format,words]) => ({format,score:scoreIndustry(text,words)}))
    .sort((a,b)=>b.score-a.score);
  return ranked[0]?.score ? ranked[0].format : "document";
}

export function recommendTemplate(args: {
  title: string;
  description?: string;
  outputFormat?: OutputFormat;
  plain?: boolean;
}) {
  const source = [args.title,args.description || ""].join(" ").trim();
  const industry = detectIndustry(source);
  const format = detectOutputFormat(source,args.outputFormat);
  const design = INDUSTRY_DESIGN[industry];
  const plain = Boolean(args.plain);
  const family = plain ? "Plain Professional" : design.family;
  const palette = plain ? ["#FFFFFF","#243247","#DCE2E8"] : design.palette;
  const layouts = format === "presentation"
    ? (plain ? ["plain title","plain section heading","plain two-column text","plain image with caption","plain chart","plain references"] : design.layouts)
    : format === "invoice" ? ["business identity header","client and invoice details","itemised table","totals and payment details"]
    : format === "resume" ? ["name and contact header","professional summary","experience timeline","skills grid","education and certifications"]
    : format === "poster" ? ["large title band","research question","methodology column","results visual","conclusion and QR or references"]
    : ["formal title page","executive summary or abstract","hierarchical section headings","image or figure with caption","tables and callouts","references or appendix"];

  const imageQueries = plain ? [] : [
    design.imageStyle,
    industry.replace(/-/g," ") + " professional editorial photography",
    industry.replace(/-/g," ") + " educational infographic diagram"
  ];

  return {
    industry,
    outputFormat: format,
    designFamily: family,
    palette,
    accent: plain ? "neutral" : design.accent,
    imageStyle: plain ? "no decorative imagery; use diagrams only when needed" : design.imageStyle,
    imageQueries,
    pageOrSlideLayouts: layouts,
    usePhotography: !plain && !["invoice","resume"].includes(format),
    useDiagrams: !plain && ["nursing-healthcare","medicine-pharmacy","engineering","technology","science-research","education"].includes(industry),
    useCharts: ["business-finance","science-research","nursing-healthcare","medicine-pharmacy","engineering"].includes(industry),
    plain,
    confidence: "keyword-based suggestion; allow the user to change the category and design"
  };
}
