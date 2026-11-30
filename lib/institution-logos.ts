export type InstitutionLogo = { name: string; aliases: string[]; website: string; logo: string };
/**
 * Keep this registry deliberately conservative. Add a logo only after its image
 * has been checked against the institution's official brand asset. The UI does
 * not show a badge or accreditation claim when matching a name.
 */
export const institutionLogos: InstitutionLogo[] = [
  { name: "University of Ghana", aliases: ["UG", "Legon"], website: "https://www.ug.edu.gh", logo: "/logos/university-of-ghana.png" },
  { name: "Kwame Nkrumah University of Science and Technology", aliases: ["KNUST", "Kwame Nkrumah University"], website: "https://www.knust.edu.gh", logo: "/logos/knust.png" },
  { name: "University of Cape Coast", aliases: ["UCC", "Cape Coast University"], website: "https://ucc.edu.gh", logo: "/logos/university-of-cape-coast.png" },
  { name: "University of Education, Winneba", aliases: ["UEW", "University of Education Winneba"], website: "https://www.uew.edu.gh", logo: "/logos/uew.png" },
  { name: "University for Development Studies", aliases: ["UDS"], website: "https://www.uds.edu.gh", logo: "/logos/uds.png" },
  { name: "University of Professional Studies, Accra", aliases: ["UPSA", "University of Professional Studies"], website: "https://upsa.edu.gh", logo: "/logos/upsa.png" },
  { name: "Ghana Institute of Management and Public Administration", aliases: ["GIMPA"], website: "https://www.gimpa.edu.gh", logo: "/logos/gimpa.png" },
  { name: "University of Mines and Technology", aliases: ["UMaT", "UMAT"], website: "https://umat.edu.gh", logo: "/logos/umat.png" },
  { name: "University of Health and Allied Sciences", aliases: ["UHAS"], website: "https://www.uhas.edu.gh", logo: "/logos/uhas.png" },
  { name: "University of Energy and Natural Resources", aliases: ["UENR"], website: "https://uenr.edu.gh", logo: "/logos/uenr.png" },
  { name: "Ashesi University", aliases: ["Ashesi"], website: "https://ashesi.edu.gh", logo: "/logos/ashesi.png" },
  { name: "Central University", aliases: ["CU", "Central University Ghana"], website: "https://central.edu.gh", logo: "/logos/central-university.png" },
  { name: "Pentecost University", aliases: ["Pentecost"], website: "https://pentvars.edu.gh", logo: "/logos/pentecost-university.png" },
  { name: "Methodist University Ghana", aliases: ["MUG", "Methodist University"], website: "https://mug.edu.gh", logo: "/logos/methodist-university.png" },
  { name: "Valley View University", aliases: ["VVU"], website: "https://vvu.edu.gh", logo: "/logos/valley-view-university.png" }
];
