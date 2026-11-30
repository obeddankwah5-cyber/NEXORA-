export type InstitutionLogo = { name: string; aliases: string[]; website: string; logo: string };

export function normaliseInstitutionName(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
}

export function findInstitution(value: string) {
  const key = normaliseInstitutionName(value);
  if (!key) return undefined;
  return institutionLogos.find(item => [item.name, ...item.aliases].some(candidate => normaliseInstitutionName(candidate) === key));
}
/**
 * Keep this registry deliberately conservative. Add a logo only after its image
 * has been checked against the institution's official brand asset. The UI does
 * not show a badge or accreditation claim when matching a name.
 */
export const institutionLogos: InstitutionLogo[] = [
  { name: "University of Ghana", aliases: ["UG", "Legon"], website: "https://www.ug.edu.gh", logo: "/api/institution-logo?school=University%20of%20Ghana" },
  { name: "Kwame Nkrumah University of Science and Technology", aliases: ["KNUST", "Kwame Nkrumah University"], website: "https://www.knust.edu.gh", logo: "/api/institution-logo?school=Kwame%20Nkrumah%20University%20of%20Science%20and%20Technology" },
  { name: "University of Cape Coast", aliases: ["UCC", "Cape Coast University"], website: "https://ucc.edu.gh", logo: "/api/institution-logo?school=University%20of%20Cape%20Coast" },
  { name: "University of Education, Winneba", aliases: ["UEW", "University of Education Winneba"], website: "https://www.uew.edu.gh", logo: "/api/institution-logo?school=University%20of%20Education%2C%20Winneba" },
  { name: "University for Development Studies", aliases: ["UDS"], website: "https://www.uds.edu.gh", logo: "/api/institution-logo?school=University%20for%20Development%20Studies" },
  { name: "University of Professional Studies, Accra", aliases: ["UPSA", "University of Professional Studies"], website: "https://upsa.edu.gh", logo: "/api/institution-logo?school=University%20of%20Professional%20Studies%2C%20Accra" },
  { name: "Ghana Institute of Management and Public Administration", aliases: ["GIMPA"], website: "https://www.gimpa.edu.gh", logo: "/api/institution-logo?school=Ghana%20Institute%20of%20Management%20and%20Public%20Administration" },
  { name: "University of Mines and Technology", aliases: ["UMaT", "UMAT"], website: "https://umat.edu.gh", logo: "/api/institution-logo?school=University%20of%20Mines%20and%20Technology" },
  { name: "University of Health and Allied Sciences", aliases: ["UHAS"], website: "https://www.uhas.edu.gh", logo: "/api/institution-logo?school=University%20of%20Health%20and%20Allied%20Sciences" },
  { name: "University of Energy and Natural Resources", aliases: ["UENR"], website: "https://uenr.edu.gh", logo: "/api/institution-logo?school=University%20of%20Energy%20and%20Natural%20Resources" },
  { name: "Ashesi University", aliases: ["Ashesi"], website: "https://ashesi.edu.gh", logo: "/api/institution-logo?school=Ashesi%20University" },
  { name: "Central University", aliases: ["CU", "Central University Ghana"], website: "https://central.edu.gh", logo: "/api/institution-logo?school=Central%20University" },
  { name: "Pentecost University", aliases: ["Pentecost"], website: "https://pentvars.edu.gh", logo: "/api/institution-logo?school=Pentecost%20University" },
  { name: "Methodist University Ghana", aliases: ["MUG", "Methodist University"], website: "https://mug.edu.gh", logo: "/api/institution-logo?school=Methodist%20University%20Ghana" },
  { name: "Valley View University", aliases: ["VVU"], website: "https://vvu.edu.gh", logo: "/api/institution-logo?school=Valley%20View%20University" },
  { name: "Akenten Appiah-Menka University of Skills Training and Entrepreneurial Development", aliases: ["AAMUSTED","USTED"], website: "https://aamusted.edu.gh", logo: "/api/institution-logo?school=Akenten%20Appiah-Menka%20University%20of%20Skills%20Training%20and%20Entrepreneurial%20Development" },
  { name: "C. K. Tedam University of Technology and Applied Sciences", aliases: ["CKT-UTAS","CK Tedam University","UTAS"], website: "https://utas.edu.gh", logo: "/api/institution-logo?school=C.%20K.%20Tedam%20University%20of%20Technology%20and%20Applied%20Sciences" },
  { name: "Ghana Communication Technology University", aliases: ["GCTU","Ghana Communication and Technology University"], website: "https://gctu.edu.gh", logo: "/api/institution-logo?school=Ghana%20Communication%20Technology%20University" },
  { name: "Simon Diedong Dombo University of Business and Integrated Development Studies", aliases: ["SDD-UBIDS","UBIDS","SD Dombo University"], website: "https://ubids.edu.gh", logo: "/api/institution-logo?school=Simon%20Diedong%20Dombo%20University%20of%20Business%20and%20Integrated%20Development%20Studies" },
  { name: "University of Environment and Sustainable Development", aliases: ["UESD"], website: "https://www.uesd.edu.gh", logo: "/api/institution-logo?school=University%20of%20Environment%20and%20Sustainable%20Development" },
  { name: "University of Media, Arts and Communication", aliases: ["UniMAC","UNIMAC","Ghana Institute of Journalism"], website: "https://unimac.edu.gh", logo: "/api/institution-logo?school=University%20of%20Media%2C%20Arts%20and%20Communication" },
  { name: "Regional Maritime University", aliases: ["RMU"], website: "https://rmu.edu.gh", logo: "/api/institution-logo?school=Regional%20Maritime%20University" },
  { name: "Accra Technical University", aliases: ["ATU"], website: "https://atu.edu.gh", logo: "/api/institution-logo?school=Accra%20Technical%20University" },
  { name: "Bolgatanga Technical University", aliases: ["BTU"], website: "https://btu.edu.gh", logo: "/api/institution-logo?school=Bolgatanga%20Technical%20University" },
  { name: "Cape Coast Technical University", aliases: ["CCTU"], website: "https://cctu.edu.gh", logo: "/api/institution-logo?school=Cape%20Coast%20Technical%20University" },
  { name: "Dr. Hilla Limann Technical University", aliases: ["DHLTU","Wa Technical University"], website: "https://www.dhltu.edu.gh", logo: "/api/institution-logo?school=Dr.%20Hilla%20Limann%20Technical%20University" },
  { name: "Ho Technical University", aliases: ["HTU"], website: "https://htu.edu.gh", logo: "/api/institution-logo?school=Ho%20Technical%20University" },
  { name: "Koforidua Technical University", aliases: ["KTU"], website: "https://ktu.edu.gh", logo: "/api/institution-logo?school=Koforidua%20Technical%20University" },
  { name: "Kumasi Technical University", aliases: ["KsTU","KSTU"], website: "https://kstu.edu.gh", logo: "/api/institution-logo?school=Kumasi%20Technical%20University" },
  { name: "Sunyani Technical University", aliases: ["STU"], website: "https://stu.edu.gh", logo: "/api/institution-logo?school=Sunyani%20Technical%20University" },
  { name: "Takoradi Technical University", aliases: ["TTU"], website: "https://ttu.edu.gh", logo: "/api/institution-logo?school=Takoradi%20Technical%20University" },
  { name: "Tamale Technical University", aliases: ["TaTU","TATU"], website: "https://tatu.edu.gh", logo: "/api/institution-logo?school=Tamale%20Technical%20University" },
  { name: "Akrofi-Christaller Institute of Theology, Mission and Culture", aliases: ["ACIM"], website: "https://acighana.org", logo: "/api/institution-logo?school=Akrofi-Christaller%20Institute%20of%20Theology%2C%20Mission%20and%20Culture" },
  { name: "All Nations University", aliases: ["ANU"], website: "https://anu.edu.gh", logo: "/api/institution-logo?school=All%20Nations%20University" },
  { name: "Catholic University of Ghana", aliases: ["CUG","Catholic University"], website: "https://cug.edu.gh", logo: "/api/institution-logo?school=Catholic%20University%20of%20Ghana" },
  { name: "Presbyterian University", aliases: ["PU"], website: "https://www.presbyuniversity.edu.gh", logo: "/api/institution-logo?school=Presbyterian%20University" },
  { name: "Trinity Theological Seminary", aliases: ["TTS"], website: "https://trinity.edu.gh", logo: "/api/institution-logo?school=Trinity%20Theological%20Seminary" }
];
