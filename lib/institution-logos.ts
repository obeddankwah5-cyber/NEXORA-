export type InstitutionLogo = { name: string; aliases: string[]; website: string; logo: string };

export function normaliseInstitutionName(value: string) {
  return value.toLowerCase().normalize("NFKD").replace(/[\\u0300-\\u036f]/g, "").replace(/&/g, "and").replace(/[^a-z0-9]/g, "");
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
  { name: "Valley View University", aliases: ["VVU"], website: "https://vvu.edu.gh", logo: "/api/institution-logo?school=Valley%20View%20University" }
];
