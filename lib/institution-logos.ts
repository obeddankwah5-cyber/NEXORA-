export type InstitutionLogo = { name: string; aliases: string[]; website: string; logo: string };
/**
 * Keep this registry deliberately conservative. Add a logo only after its image
 * has been checked against the institution's official brand asset. The UI does
 * not show a badge or accreditation claim when matching a name.
 */
export const institutionLogos: InstitutionLogo[] = [
  { name: "University of Ghana", aliases: ["UG", "Legon"], website: "https://www.ug.edu.gh", logo: "/api/institution-logo?school=university%20of%20ghana" },
  { name: "Kwame Nkrumah University of Science and Technology", aliases: ["KNUST", "Kwame Nkrumah University"], website: "https://www.knust.edu.gh", logo: "/api/institution-logo?school=knust" },
  { name: "University of Cape Coast", aliases: ["UCC", "Cape Coast University"], website: "https://ucc.edu.gh", logo: "/api/institution-logo?school=university%20of%20cape%20coast" },
  { name: "University of Education, Winneba", aliases: ["UEW", "University of Education Winneba"], website: "https://www.uew.edu.gh", logo: "/api/institution-logo?school=uew" },
  { name: "University for Development Studies", aliases: ["UDS"], website: "https://www.uds.edu.gh", logo: "/api/institution-logo?school=uds" },
  { name: "University of Professional Studies, Accra", aliases: ["UPSA", "University of Professional Studies"], website: "https://upsa.edu.gh", logo: "/api/institution-logo?school=upsa" },
  { name: "Ghana Institute of Management and Public Administration", aliases: ["GIMPA"], website: "https://www.gimpa.edu.gh", logo: "/api/institution-logo?school=gimpa" },
  { name: "University of Mines and Technology", aliases: ["UMaT", "UMAT"], website: "https://umat.edu.gh", logo: "/api/institution-logo?school=umat" },
  { name: "University of Health and Allied Sciences", aliases: ["UHAS"], website: "https://www.uhas.edu.gh", logo: "/api/institution-logo?school=uhas" },
  { name: "University of Energy and Natural Resources", aliases: ["UENR"], website: "https://uenr.edu.gh", logo: "/api/institution-logo?school=uenr" },
  { name: "Ashesi University", aliases: ["Ashesi"], website: "https://ashesi.edu.gh", logo: "/api/institution-logo?school=ashesi" },
  { name: "Central University", aliases: ["CU", "Central University Ghana"], website: "https://central.edu.gh", logo: "/api/institution-logo?school=central%20university" },
  { name: "Pentecost University", aliases: ["Pentecost"], website: "https://pentvars.edu.gh", logo: "/api/institution-logo?school=pentecost%20university" },
  { name: "Methodist University Ghana", aliases: ["MUG", "Methodist University"], website: "https://mug.edu.gh", logo: "/api/institution-logo?school=methodist%20university" },
  { name: "Valley View University", aliases: ["VVU"], website: "https://vvu.edu.gh", logo: "/api/institution-logo?school=valley%20view%20university" }
];
