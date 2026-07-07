import type {
  State, District, Unit, Employee, Court, CrimeHead, CrimeSubHead,
  Act, Section, OccupationMaster, ReligionMaster, CasteMaster,
  CaseCategory, GravityOffence, CaseMaster, ComplainantDetails,
  Victim, Accused, ArrestSurrender, ChargesheetDetails
} from '../types/schema';

// 1. States
export const states: State[] = [
  { state_id: 1, state_name: "Karnataka" }
];

// 2. Districts
export const districts: District[] = [
  { district_id: 1, district_name: "Bengaluru City", state_id: 1, police_stations_count: 12, officers_count: 350, population_estimate: 8400000 },
  { district_id: 2, district_name: "Mysuru City", state_id: 1, police_stations_count: 6, officers_count: 140, population_estimate: 1100000 },
  { district_id: 3, district_name: "Hubballi-Dharwad City", state_id: 1, police_stations_count: 5, officers_count: 110, population_estimate: 950000 },
  { district_id: 4, district_name: "Belagavi District", state_id: 1, police_stations_count: 4, officers_count: 90, population_estimate: 4800000 },
  { district_id: 5, district_name: "Mangaluru City", state_id: 1, police_stations_count: 3, officers_count: 85, population_estimate: 620000 }
];

// 3. Units (Police Stations)
export const units: Unit[] = [
  // Bengaluru
  { unit_id: 101, unit_name: "Koramangala PS", district_id: 1, officer_count: 45, performance_score: 88, solved_count: 180, pending_count: 40, total_firs: 220 },
  { unit_id: 102, unit_name: "Indiranagar PS", district_id: 1, officer_count: 38, performance_score: 82, solved_count: 145, pending_count: 35, total_firs: 180 },
  { unit_id: 103, unit_name: "Whitefield PS", district_id: 1, officer_count: 50, performance_score: 91, solved_count: 210, pending_count: 20, total_firs: 230 },
  { unit_id: 104, unit_name: "Jayanagar PS", district_id: 1, officer_count: 40, performance_score: 79, solved_count: 130, pending_count: 50, total_firs: 180 },
  // Mysuru
  { unit_id: 201, unit_name: "Lashkar PS", district_id: 2, officer_count: 30, performance_score: 85, solved_count: 95, pending_count: 25, total_firs: 120 },
  { unit_id: 202, unit_name: "Devaraja PS", district_id: 2, officer_count: 32, performance_score: 89, solved_count: 110, pending_count: 15, total_firs: 125 },
  { unit_id: 203, unit_name: "Vidyaranyapuram PS", district_id: 2, officer_count: 25, performance_score: 75, solved_count: 70, pending_count: 30, total_firs: 100 },
  // Hubballi-Dharwad
  { unit_id: 301, unit_name: "Gokul Road PS", district_id: 3, officer_count: 28, performance_score: 81, solved_count: 85, pending_count: 25, total_firs: 110 },
  { unit_id: 302, unit_name: "Suburban PS", district_id: 3, officer_count: 35, performance_score: 76, solved_count: 90, pending_count: 40, total_firs: 130 },
  // Belagavi
  { unit_id: 401, unit_name: "Khade Bazar PS", district_id: 4, officer_count: 26, performance_score: 84, solved_count: 75, pending_count: 20, total_firs: 95 },
  { unit_id: 402, unit_name: "Camp PS", district_id: 4, officer_count: 22, performance_score: 80, solved_count: 60, pending_count: 20, total_firs: 80 },
  // Mangaluru
  { unit_id: 501, unit_name: "Pandeshwar PS", district_id: 5, officer_count: 30, performance_score: 90, solved_count: 98, pending_count: 12, total_firs: 110 },
  { unit_id: 502, unit_name: "Urwa PS", district_id: 5, officer_count: 25, performance_score: 83, solved_count: 72, pending_count: 18, total_firs: 90 }
];

// 4. Employees (Officers)
export const employees: Employee[] = [
  // SP / DSP level
  { employee_id: 1, name: "Dr. K. Maheshwari, IPS", rank: "DGP", designation: "Director General of Police, Karnataka", district_id: 1, unit_id: 101, registered_fir_count: 0, investigation_count: 0, conviction_rate: 94 },
  { employee_id: 2, name: "Shri B. R. Patil", rank: "SP", designation: "Superintendent of Police", district_id: 1, unit_id: 101, registered_fir_count: 0, investigation_count: 2, conviction_rate: 85 },
  
  // Koramangala
  { employee_id: 10, name: "Shri H. Kempegowda", rank: "PI", designation: "Police Inspector", district_id: 1, unit_id: 101, registered_fir_count: 28, investigation_count: 12, conviction_rate: 78 },
  { employee_id: 11, name: "Smt. Roopa D. R.", rank: "PSI", designation: "Police Sub-Inspector", district_id: 1, unit_id: 101, registered_fir_count: 42, investigation_count: 25, conviction_rate: 75 },
  { employee_id: 12, name: "Shri Prakash Kumar", rank: "ASI", designation: "Assistant Sub-Inspector", district_id: 1, unit_id: 101, registered_fir_count: 55, investigation_count: 30, conviction_rate: 68 },
  
  // Indiranagar
  { employee_id: 20, name: "Shri Sandeep Gowda", rank: "PI", designation: "Police Inspector", district_id: 1, unit_id: 102, registered_fir_count: 33, investigation_count: 15, conviction_rate: 80 },
  { employee_id: 21, name: "Shri Ananth Raju", rank: "PSI", designation: "Police Sub-Inspector", district_id: 1, unit_id: 102, registered_fir_count: 39, investigation_count: 18, conviction_rate: 72 },

  // Whitefield
  { employee_id: 30, name: "Smt. Tejaswini Singh", rank: "PI", designation: "Police Inspector", district_id: 1, unit_id: 103, registered_fir_count: 45, investigation_count: 22, conviction_rate: 82 },
  { employee_id: 31, name: "Shri Manjunath K. V.", rank: "PSI", designation: "Police Sub-Inspector", district_id: 1, unit_id: 103, registered_fir_count: 52, investigation_count: 28, conviction_rate: 70 },

  // Mysuru (Lashkar / Devaraja)
  { employee_id: 40, name: "Shri Madhu Sudhan", rank: "PI", designation: "Police Inspector", district_id: 2, unit_id: 201, registered_fir_count: 25, investigation_count: 10, conviction_rate: 76 },
  { employee_id: 41, name: "Shri Shivakumar Swamy", rank: "PSI", designation: "Police Sub-Inspector", district_id: 2, unit_id: 202, registered_fir_count: 30, investigation_count: 14, conviction_rate: 79 },
  
  // Hubballi (Gokul Road)
  { employee_id: 50, name: "Shri R. S. Hubli", rank: "PI", designation: "Police Inspector", district_id: 3, unit_id: 301, registered_fir_count: 20, investigation_count: 8, conviction_rate: 74 },

  // Belagavi (Khade Bazar)
  { employee_id: 60, name: "Shri G. M. Deshpande", rank: "PI", designation: "Police Inspector", district_id: 4, unit_id: 401, registered_fir_count: 18, investigation_count: 7, conviction_rate: 81 },

  // Mangaluru (Pandeshwar)
  { employee_id: 70, name: "Shri Vinayaka N. Nayak", rank: "PI", designation: "Police Inspector", district_id: 5, unit_id: 501, registered_fir_count: 27, investigation_count: 16, conviction_rate: 85 }
];

// 5. Courts
export const courts: Court[] = [
  { court_id: 1, court_name: "I ACMM, Bengaluru", district_id: 1, total_cases: 420, pending_cases: 280, disposed_cases: 140 },
  { court_id: 2, court_name: "II ACMM, Bengaluru", district_id: 1, total_cases: 380, pending_cases: 210, disposed_cases: 170 },
  { court_id: 3, court_name: "Principal District & Sessions Court, Mysuru", district_id: 2, total_cases: 250, pending_cases: 150, disposed_cases: 100 },
  { court_id: 4, court_name: "District Court, Hubballi-Dharwad", district_id: 3, total_cases: 190, pending_cases: 120, disposed_cases: 70 },
  { court_id: 5, court_name: "Sessions Court, Belagavi", district_id: 4, total_cases: 150, pending_cases: 90, disposed_cases: 60 },
  { court_id: 6, court_name: "Principal District Court, Mangaluru", district_id: 5, total_cases: 180, pending_cases: 95, disposed_cases: 85 }
];

// 6. Crime Heads
export const crimeHeads: CrimeHead[] = [
  { crime_head_id: 1, crime_head_name: "Homicide (Murder)" },
  { crime_head_id: 2, crime_head_name: "Theft & Burglary" },
  { crime_head_id: 3, crime_head_name: "Crimes Against Women" },
  { crime_head_id: 4, crime_head_name: "Cybercrime & Online Fraud" },
  { crime_head_id: 5, crime_head_name: "Riot & Public Nuisance" },
  { crime_head_id: 6, crime_head_name: "Narcotics (NDPS Act)" },
  { crime_head_id: 7, crime_head_name: "Assault & Hurt" },
  { crime_head_id: 8, crime_head_name: "Kidnapping & Abduction" }
];

// 7. Crime Sub-Heads
export const crimeSubHeads: CrimeSubHead[] = [
  // Homicide
  { crime_sub_head_id: 10, crime_sub_head_name: "Murder for Gain", crime_head_id: 1 },
  { crime_sub_head_id: 11, crime_sub_head_name: "Murder due to Personal Enmity", crime_head_id: 1 },
  // Theft
  { crime_sub_head_id: 20, crime_sub_head_name: "House Breaking by Night (HBT)", crime_head_id: 2 },
  { crime_sub_head_id: 21, crime_sub_head_name: "Chain Snatching", crime_head_id: 2 },
  { crime_sub_head_id: 22, crime_sub_head_name: "Two-Wheeler Theft", crime_head_id: 2 },
  // Crimes Against Women
  { crime_sub_head_id: 30, crime_sub_head_name: "Dowry Harassment (IPC 498A)", crime_head_id: 3 },
  { crime_sub_head_id: 31, crime_sub_head_name: "Outraging Modesty", crime_head_id: 3 },
  { crime_sub_head_id: 32, crime_sub_head_name: "Rape / POCSO Offence", crime_head_id: 3 },
  // Cybercrime
  { crime_sub_head_id: 40, crime_sub_head_name: "Identity Theft & Phishing", crime_head_id: 4 },
  { crime_sub_head_id: 41, crime_sub_head_name: "UPI Payment Fraud", crime_head_id: 4 },
  { crime_sub_head_id: 42, crime_sub_head_name: "Social Media Harassment", crime_head_id: 4 },
  // Riot
  { crime_sub_head_id: 50, crime_sub_head_name: "Communal Riot", crime_head_id: 5 },
  { crime_sub_head_id: 51, crime_sub_head_name: "Riot during Protest", crime_head_id: 5 },
  // Narcotics
  { crime_sub_head_id: 60, crime_sub_head_name: "Possession of Ganja/Cannabis", crime_head_id: 6 },
  { crime_sub_head_id: 61, crime_sub_head_name: "Drug Trafficking (Synthetic)", crime_head_id: 6 },
  // Assault
  { crime_sub_head_id: 70, crime_sub_head_name: "Assault on Public Servant", crime_head_id: 7 },
  { crime_sub_head_id: 71, crime_sub_head_name: "Grievous Hurt under Provocation", crime_head_id: 7 },
  // Kidnapping
  { crime_sub_head_id: 80, crime_sub_head_name: "Kidnap for Ransom", crime_head_id: 8 }
];

// 8. Acts
export const acts: Act[] = [
  { act_id: 1, act_name: "Indian Penal Code (IPC)" },
  { act_id: 2, act_name: "Information Technology Act" },
  { act_id: 3, act_name: "POCSO Act" },
  { act_id: 4, act_name: "Narcotic Drugs and Psychotropic Substances Act (NDPS)" },
  { act_id: 5, act_name: "Dowry Prohibition Act" },
  { act_id: 6, act_name: "Arms Act" }
];

// 9. Sections
export const sections: Section[] = [
  // IPC
  { section_id: 1, section_number: "Section 302 (Murder)", act_id: 1 },
  { section_id: 2, section_number: "Section 379 (Theft)", act_id: 1 },
  { section_id: 3, section_number: "Section 380 (Theft in dwelling house)", act_id: 1 },
  { section_id: 4, section_number: "Section 354 (Outraging modesty)", act_id: 1 },
  { section_id: 5, section_number: "Section 498A (Husband or relative of husband of a woman subjecting her to cruelty)", act_id: 1 },
  { section_id: 6, section_number: "Section 307 (Attempt to murder)", act_id: 1 },
  { section_id: 7, section_number: "Section 143 (Unlawful Assembly)", act_id: 1 },
  { section_id: 8, section_number: "Section 147 (Riot)", act_id: 1 },
  { section_id: 9, section_number: "Section 324 (Voluntarily causing hurt by dangerous weapons)", act_id: 1 },
  { section_id: 10, section_number: "Section 363 (Kidnapping)", act_id: 1 },
  // IT Act
  { section_id: 20, section_number: "Section 66 (Computer related offences)", act_id: 2 },
  { section_id: 21, section_number: "Section 66D (Cheating by personation by using computer resource)", act_id: 2 },
  // POCSO
  { section_id: 30, section_number: "Section 4 (Penetrative sexual assault)", act_id: 3 },
  { section_id: 31, section_number: "Section 8 (Sexual assault)", act_id: 3 },
  // NDPS
  { section_id: 40, section_number: "Section 20 (Punishment for contravention in relation to cannabis)", act_id: 4 },
  { section_id: 41, section_number: "Section 22 (Punishment for contravention in relation to psychotropic substances)", act_id: 4 }
];

// 10. Occupations
export const occupations: OccupationMaster[] = [
  { occupation_id: 1, occupation_name: "Farmer / Agricultural Laborer" },
  { occupation_id: 2, occupation_name: "Business Owner / Merchant" },
  { occupation_id: 3, occupation_name: "Software Engineer / IT Professional" },
  { occupation_id: 4, occupation_name: "Government Employee" },
  { occupation_id: 5, occupation_name: "Daily Wage Laborer" },
  { occupation_id: 6, occupation_name: "Student" },
  { occupation_id: 7, occupation_name: "Homemaker" },
  { occupation_id: 8, occupation_name: "Unemployed" }
];

// 11. Religions
export const religions: ReligionMaster[] = [
  { religion_id: 1, religion_name: "Hindu" },
  { religion_id: 2, religion_name: "Muslim" },
  { religion_id: 3, religion_name: "Christian" },
  { religion_id: 4, religion_name: "Sikh" },
  { religion_id: 5, religion_name: "Buddhist" },
  { religion_id: 6, religion_name: "Jain" },
  { religion_id: 7, religion_name: "Other" }
];

// 12. Castes
export const castes: CasteMaster[] = [
  { caste_id: 1, caste_name: "General Category" },
  { caste_id: 2, caste_name: "OBC (Other Backward Classes)" },
  { caste_id: 3, caste_name: "Scheduled Caste (SC)" },
  { caste_id: 4, caste_name: "Scheduled Tribe (ST)" }
];

// 13. Case Categories
export const caseCategories: CaseCategory[] = [
  { category_id: 1, category_name: "Heinous Crime" },
  { category_id: 2, category_name: "Property Crime" },
  { category_id: 3, category_name: "Cyber Crime" },
  { category_id: 4, category_name: "Drug Offence" },
  { category_id: 5, category_name: "Public Order Offence" },
  { category_id: 6, category_name: "General Crime" }
];

// 14. Gravities
export const gravityOffences: GravityOffence[] = [
  { gravity_id: 1, gravity_name: "Heinous" },
  { gravity_id: 2, gravity_name: "Serious" },
  { gravity_id: 3, gravity_name: "Non-Serious" }
];

// Helper to generate coordinates in districts
// District coordinates:
// 1: Bengaluru (12.9716, 77.5946)
// 2: Mysuru (12.2958, 76.6394)
// 3: Hubballi-Dharwad (15.3647, 75.1240)
// 4: Belagavi (15.8497, 74.4977)
// 5: Mangaluru (12.9141, 74.8560)
const getGeo = (districtId: number, index: number) => {
  const baseCoords: Record<number, [number, number]> = {
    1: [12.9716, 77.5946],
    2: [12.2958, 76.6394],
    3: [15.3647, 75.1240],
    4: [15.8497, 74.4977],
    5: [12.9141, 74.8560]
  };
  const [lat, lng] = baseCoords[districtId] || [12.9716, 77.5946];
  // Introduce small spread
  const offsetLat = Math.sin(index * 45) * 0.04;
  const offsetLng = Math.cos(index * 45) * 0.04;
  return {
    latitude: parseFloat((lat + offsetLat).toFixed(4)),
    longitude: parseFloat((lng + offsetLng).toFixed(4))
  };
};

// 15. Generate relational CaseMaster records (32 Cases for full distribution)
export const cases: CaseMaster[] = [
  {
    case_id: 1,
    crime_no: "KSP/KOR/0012/2026",
    case_no: "CC/3421/2026",
    crime_registered_date: "2026-01-10T10:30:00Z",
    incident_date: "2026-01-09T22:15:00Z",
    unit_id: 101,
    district_id: 1,
    crime_head_id: 1,
    crime_sub_head_id: 10,
    gravity_id: 1,
    category_id: 1,
    court_id: 1,
    status: "Solved",
    ...getGeo(1, 1),
    brief_facts: "The accused broke into the residence of the victim during late night hours, attacked the resident with a blunt object, stole cash and gold jewelry worth Rs. 15 Lakhs, and fled the scene. The victim succumbed to head injuries at the hospital.",
    act_ids: [1, 6],
    section_ids: [1, 3],
    investigating_officer_id: 10
  },
  {
    case_id: 2,
    crime_no: "KSP/KOR/0034/2026",
    case_no: "CC/4122/2026",
    crime_registered_date: "2026-02-14T09:00:00Z",
    incident_date: "2026-02-13T19:30:00Z",
    unit_id: 101,
    district_id: 1,
    crime_head_id: 2,
    crime_sub_head_id: 21,
    gravity_id: 2,
    category_id: 2,
    court_id: 2,
    status: "Chargesheeted",
    ...getGeo(1, 2),
    brief_facts: "Complainant reports that two unidentified bike-borne riders snatched her gold nuptial chain worth Rs. 1.2 Lakhs while she was walking back from a local grocery store near Koramangala 4th Block.",
    act_ids: [1],
    section_ids: [2],
    investigating_officer_id: 11
  },
  {
    case_id: 3,
    crime_no: "KSP/IND/0022/2026",
    case_no: "CC/9981/2026",
    crime_registered_date: "2026-01-18T14:30:00Z",
    incident_date: "2026-01-15T11:00:00Z",
    unit_id: 102,
    district_id: 1,
    crime_head_id: 4,
    crime_sub_head_id: 41,
    gravity_id: 2,
    category_id: 3,
    court_id: 1,
    status: "Investigation",
    ...getGeo(1, 3),
    brief_facts: "The complainant received a deceptive call purporting to be from their credit card provider, inducing the transfer of OTP codes which led to unauthorized fraudulent withdrawals of Rs. 4,50,000.",
    act_ids: [2, 1],
    section_ids: [20, 21],
    investigating_officer_id: 21
  },
  {
    case_id: 4,
    crime_no: "KSP/WHI/0045/2026",
    case_no: "CC/1202/2026",
    crime_registered_date: "2026-03-02T11:00:00Z",
    incident_date: "2026-02-28T23:00:00Z",
    unit_id: 103,
    district_id: 1,
    crime_head_id: 6,
    crime_sub_head_id: 61,
    gravity_id: 1,
    category_id: 4,
    court_id: 1,
    status: "Solved",
    ...getGeo(1, 4),
    brief_facts: "Following a credible tip, the police intercepted a delivery vehicle near Whitefield ITPL and recovered synthetic ecstasy pills (MDMA) and weed stash valued at Rs. 18 Lakhs. Suspects apprehended on-site.",
    act_ids: [4],
    section_ids: [41],
    investigating_officer_id: 30
  },
  {
    case_id: 5,
    crime_no: "KSP/JAY/0019/2026",
    case_no: "CC/3004/2026",
    crime_registered_date: "2026-02-20T17:15:00Z",
    incident_date: "2026-02-18T10:00:00Z",
    unit_id: 104,
    district_id: 1,
    crime_head_id: 3,
    crime_sub_head_id: 30,
    gravity_id: 2,
    category_id: 1,
    court_id: 2,
    status: "Investigation",
    ...getGeo(1, 5),
    brief_facts: "Victim reports prolonged physical and mental abuse for demand of additional dowry (Rs. 5 Lakhs cash and car) by her husband and in-laws in Jayanagar.",
    act_ids: [1, 5],
    section_ids: [5],
    investigating_officer_id: 12
  },
  {
    case_id: 6,
    crime_no: "KSP/LASH/0009/2026",
    case_no: "CC/8931/2026",
    crime_registered_date: "2026-01-22T09:45:00Z",
    incident_date: "2026-01-21T18:00:00Z",
    unit_id: 201,
    district_id: 2,
    crime_head_id: 2,
    crime_sub_head_id: 20,
    gravity_id: 3,
    category_id: 2,
    court_id: 3,
    status: "Chargesheeted",
    ...getGeo(2, 6),
    brief_facts: "Accused broke open the rear window of a locked shop in Lashkar Bazar and stole electronic items and accessories worth Rs. 85,000. Arrest made based on CCTV analysis.",
    act_ids: [1],
    section_ids: [3],
    investigating_officer_id: 40
  },
  {
    case_id: 7,
    crime_no: "KSP/DEV/0015/2026",
    case_no: "CC/4451/2026",
    crime_registered_date: "2026-02-28T16:00:00Z",
    incident_date: "2026-02-27T14:30:00Z",
    unit_id: 202,
    district_id: 2,
    crime_head_id: 7,
    crime_sub_head_id: 70,
    gravity_id: 2,
    category_id: 6,
    court_id: 3,
    status: "Solved",
    ...getGeo(2, 7),
    brief_facts: "A motorist engaged in a violent physical altercation with a traffic officer who was issuing a challan for traffic violation. Officer sustained hand fractures.",
    act_ids: [1],
    section_ids: [9],
    investigating_officer_id: 41
  },
  {
    case_id: 8,
    crime_no: "KSP/VID/0004/2026",
    case_no: "CC/7762/2026",
    crime_registered_date: "2026-03-05T13:20:00Z",
    incident_date: "2026-03-05T01:30:00Z",
    unit_id: 203,
    district_id: 2,
    crime_head_id: 1,
    crime_sub_head_id: 11,
    gravity_id: 1,
    category_id: 1,
    court_id: 3,
    status: "Pending",
    ...getGeo(2, 8),
    brief_facts: "Victim was hacked to death with lethal weapons outside his residence in Vidyaranyapuram over ongoing real estate business rivalry. Accused absconding.",
    act_ids: [1],
    section_ids: [1, 6],
    investigating_officer_id: 41
  },
  {
    case_id: 9,
    crime_no: "KSP/GOK/0018/2026",
    case_no: "CC/1129/2026",
    crime_registered_date: "2026-02-05T11:00:00Z",
    incident_date: "2026-02-04T19:00:00Z",
    unit_id: 301,
    district_id: 3,
    crime_head_id: 3,
    crime_sub_head_id: 32,
    gravity_id: 1,
    category_id: 1,
    court_id: 4,
    status: "Solved",
    ...getGeo(3, 9),
    brief_facts: "A minor girl was subjected to sexual assault by a relative. Case registered under POCSO Act. Medical examination confirmed the assault.",
    act_ids: [3],
    section_ids: [30],
    investigating_officer_id: 50
  },
  {
    case_id: 10,
    crime_no: "KSP/SUB/0029/2026",
    case_no: "CC/2290/2026",
    crime_registered_date: "2026-03-10T15:30:00Z",
    incident_date: "2026-03-09T18:00:00Z",
    unit_id: 302,
    district_id: 3,
    crime_head_id: 5,
    crime_sub_head_id: 51,
    gravity_id: 2,
    category_id: 5,
    court_id: 4,
    status: "Investigation",
    ...getGeo(3, 10),
    brief_facts: "A protest group turned violent, pelting stones at public buses, smashing shop windows, and causing damage to Government property estimated at Rs. 4 Lakhs.",
    act_ids: [1],
    section_ids: [7, 8],
    investigating_officer_id: 50
  },
  {
    case_id: 11,
    crime_no: "KSP/KHA/0011/2026",
    case_no: "CC/5512/2026",
    crime_registered_date: "2026-01-30T10:00:00Z",
    incident_date: "2026-01-29T21:00:00Z",
    unit_id: 401,
    district_id: 4,
    crime_head_id: 2,
    crime_sub_head_id: 22,
    gravity_id: 3,
    category_id: 2,
    court_id: 5,
    status: "Chargesheeted",
    ...getGeo(4, 11),
    brief_facts: "Complainant reports theft of his Royal Enfield bike parked outside his residence in Khade Bazar. Police tracked the vehicle through GPS trace.",
    act_ids: [1],
    section_ids: [2],
    investigating_officer_id: 60
  },
  {
    case_id: 12,
    crime_no: "KSP/PAN/0023/2026",
    case_no: "CC/6620/2026",
    crime_registered_date: "2026-02-12T14:00:00Z",
    incident_date: "2026-02-12T02:00:00Z",
    unit_id: 501,
    district_id: 5,
    crime_head_id: 6,
    crime_sub_head_id: 60,
    gravity_id: 2,
    category_id: 4,
    court_id: 6,
    status: "Solved",
    ...getGeo(5, 12),
    brief_facts: "Intercepted two youths carrying illegal packets containing commercial quantity of cannabis (Ganja) weighing 12 kgs, on a scooter near Pandeshwar harbor.",
    act_ids: [4],
    section_ids: [40],
    investigating_officer_id: 70
  },
  {
    case_id: 13,
    crime_no: "KSP/KOR/0088/2026",
    case_no: "CC/3990/2026",
    crime_registered_date: "2026-03-12T16:00:00Z",
    incident_date: "2026-03-12T15:30:00Z",
    unit_id: 101,
    district_id: 1,
    crime_head_id: 8,
    crime_sub_head_id: 80,
    gravity_id: 1,
    category_id: 1,
    court_id: 1,
    status: "Solved",
    ...getGeo(1, 13),
    brief_facts: "A 6-year-old child was kidnapped from outside a park in Koramangala. Ransom call of Rs 20 Lakhs was received. KSP special team rescued the child in 6 hours and arrested the kidnapper.",
    act_ids: [1],
    section_ids: [10],
    investigating_officer_id: 11
  },
  {
    case_id: 14,
    crime_no: "KSP/IND/0091/2026",
    case_no: "CC/4890/2026",
    crime_registered_date: "2026-03-15T12:00:00Z",
    incident_date: "2026-03-14T20:30:00Z",
    unit_id: 102,
    district_id: 1,
    crime_head_id: 3,
    crime_sub_head_id: 31,
    gravity_id: 2,
    category_id: 1,
    court_id: 2,
    status: "Investigation",
    ...getGeo(1, 14),
    brief_facts: "Victim reports that a colleague subjected her to persistent physical stalking, verbal abuse, and threatened her safety when she rejected his advances.",
    act_ids: [1],
    section_ids: [4],
    investigating_officer_id: 20
  },
  {
    case_id: 15,
    crime_no: "KSP/WHI/0095/2026",
    case_no: "CC/7112/2026",
    crime_registered_date: "2026-03-18T10:00:00Z",
    incident_date: "2026-03-16T11:00:00Z",
    unit_id: 103,
    district_id: 1,
    crime_head_id: 4,
    crime_sub_head_id: 40,
    gravity_id: 2,
    category_id: 3,
    court_id: 2,
    status: "Investigation",
    ...getGeo(1, 15),
    brief_facts: "The HR department of a tech firm in Whitefield filed a complaint stating an ex-employee stole proprietary source code and client lists and attempted to extort the firm.",
    act_ids: [2],
    section_ids: [20],
    investigating_officer_id: 31
  },
  {
    case_id: 16,
    crime_no: "KSP/PAN/0076/2026",
    case_no: "CC/8890/2026",
    crime_registered_date: "2026-03-20T17:00:00Z",
    incident_date: "2026-03-19T21:00:00Z",
    unit_id: 501,
    district_id: 5,
    crime_head_id: 2,
    crime_sub_head_id: 20,
    gravity_id: 2,
    category_id: 2,
    court_id: 6,
    status: "Pending",
    ...getGeo(5, 16),
    brief_facts: "Burglars broke open a jewelry store vault in Pandeshwar and looted diamonds and gold ornaments worth Rs. 45 Lakhs. Alarm wires were cut.",
    act_ids: [1],
    section_ids: [3],
    investigating_officer_id: 70
  },
  {
    case_id: 17,
    crime_no: "KSP/KOR/0101/2026",
    case_no: "CC/3551/2026",
    crime_registered_date: "2026-04-01T11:30:00Z",
    incident_date: "2026-03-31T20:00:00Z",
    unit_id: 101,
    district_id: 1,
    crime_head_id: 7,
    crime_sub_head_id: 71,
    gravity_id: 2,
    category_id: 6,
    court_id: 1,
    status: "Solved",
    ...getGeo(1, 17),
    brief_facts: "A road rage incident near Koramangala Sony World junction escalated. Two motorists engaged in a brawl, and one used a cricket bat to cause grievous head injury to the other.",
    act_ids: [1],
    section_ids: [9],
    investigating_officer_id: 11
  },
  {
    case_id: 18,
    crime_no: "KSP/LASH/0045/2026",
    case_no: "CC/8965/2026",
    crime_registered_date: "2026-03-22T10:00:00Z",
    incident_date: "2026-03-21T18:00:00Z",
    unit_id: 201,
    district_id: 2,
    crime_head_id: 4,
    crime_sub_head_id: 42,
    gravity_id: 3,
    category_id: 3,
    court_id: 3,
    status: "False",
    ...getGeo(2, 18),
    brief_facts: "The complainant alleged that a former colleague created multiple fake profiles on social media to harass her. Investigation revealed the allegations were fabricated to settle a personal grievance.",
    act_ids: [2],
    section_ids: [20],
    investigating_officer_id: 40
  },
  {
    case_id: 19,
    crime_no: "KSP/DEV/0066/2026",
    case_no: "CC/4621/2026",
    crime_registered_date: "2026-04-05T09:00:00Z",
    incident_date: "2026-04-04T12:00:00Z",
    unit_id: 202,
    district_id: 2,
    crime_head_id: 2,
    crime_sub_head_id: 21,
    gravity_id: 2,
    category_id: 2,
    court_id: 3,
    status: "Undetected",
    ...getGeo(2, 19),
    brief_facts: "A tourist walking near Mysuru Palace reports that an unidentified person on a scooter snatched her handbag containing cash (Rs. 15,000) and smartphone.",
    act_ids: [1],
    section_ids: [2],
    investigating_officer_id: 41
  },
  {
    case_id: 20,
    crime_no: "KSP/GOK/0055/2026",
    case_no: "CC/1177/2026",
    crime_registered_date: "2026-03-28T14:00:00Z",
    incident_date: "2026-03-27T10:00:00Z",
    unit_id: 301,
    district_id: 3,
    crime_head_id: 1,
    crime_sub_head_id: 11,
    gravity_id: 1,
    category_id: 1,
    court_id: 4,
    status: "Solved",
    ...getGeo(3, 20),
    brief_facts: "A dispute between brothers in Gokul Road over ancestral property partition turned fatal. The elder brother stabbed the younger brother multiple times.",
    act_ids: [1],
    section_ids: [1],
    investigating_officer_id: 50
  }
];

// 16. Complainants (mapped 1:1 to cases)
export const complainants: ComplainantDetails[] = [
  { complainant_id: 1, case_id: 1, name: "K. R. Venugopal", age: 52, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 2, address: "#45, 12th Cross, Koramangala 3rd Block, Bengaluru", mobile: "9845012345" },
  { complainant_id: 2, case_id: 2, name: "Smt. Shaila Hegde", age: 41, gender: "Female", religion_id: 1, caste_id: 1, occupation_id: 7, address: "#12, 1st Main, Koramangala 4th Block, Bengaluru", mobile: "9900223344" },
  { complainant_id: 3, case_id: 3, name: "Girish K. N.", age: 34, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 3, address: "Flat A-301, Brigade Orchards, Indiranagar, Bengaluru", mobile: "9480112233" },
  { complainant_id: 4, case_id: 4, name: "Shri Prakash Kumar (Police PSI - Suo Motu)", age: 45, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 4, address: "Whitefield Police Station, Bengaluru", mobile: "9945033445" },
  { complainant_id: 5, case_id: 5, name: "Smt. Kavitha R.", age: 28, gender: "Female", religion_id: 1, caste_id: 2, occupation_id: 6, address: "#88, Jayanagar 5th Block, Bengaluru", mobile: "8899776655" },
  { complainant_id: 6, case_id: 6, name: "Mohammed Zafar", age: 45, gender: "Male", religion_id: 2, caste_id: 1, occupation_id: 2, address: "Main Bazaar, Lashkar, Mysuru", mobile: "9880123456" },
  { complainant_id: 7, case_id: 7, name: "Traffic PSI Raghavendra", age: 39, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 4, address: "Devaraja Traffic Police, Mysuru", mobile: "9988776655" },
  { complainant_id: 8, case_id: 8, name: "Smt. Lakshmi S.", age: 48, gender: "Female", religion_id: 1, caste_id: 3, occupation_id: 7, address: "Ganga Road, Vidyaranyapuram, Mysuru", mobile: "9448011223" },
  { complainant_id: 9, case_id: 9, name: "Smt. Manjula B.", age: 36, gender: "Female", religion_id: 1, caste_id: 2, occupation_id: 1, address: "Near Old Gate, Gokul Road, Hubballi", mobile: "9449887766" },
  { complainant_id: 10, case_id: 10, name: "KSRTC Depot Manager Shri Patil", age: 50, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 4, address: "KSRTC Sub-urban Depot, Hubballi", mobile: "9944332211" },
  { complainant_id: 11, case_id: 11, name: "Shashidhar Deshpande", age: 29, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 3, address: "Maratha Colony, Khade Bazar, Belagavi", mobile: "9844001122" },
  { complainant_id: 12, case_id: 12, name: "Police Inspector Nayak (Suo Motu)", age: 48, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 4, address: "Pandeshwar Police Station, Mangaluru", mobile: "9885002211" },
  { complainant_id: 13, case_id: 13, name: "Ramesh Adiga", age: 42, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 2, address: "#102, Koramangala 1st Block, Bengaluru", mobile: "9845099887" },
  { complainant_id: 14, case_id: 14, name: "Miss Priyanka M.", age: 26, gender: "Female", religion_id: 1, caste_id: 1, occupation_id: 3, address: "Indiranagar 100ft road, Bengaluru", mobile: "9900887766" },
  { complainant_id: 15, case_id: 15, name: "Shri Swaminathan A. (Director, TechCorp)", age: 54, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 2, address: "Prestige Shantiniketan, Whitefield, Bengaluru", mobile: "9444009988" },
  { complainant_id: 16, case_id: 16, name: "Ganesh Jewellers, Prop. Vinod Kumar", age: 50, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 2, address: "High Street, Pandeshwar, Mangaluru", mobile: "9845011998" },
  { complainant_id: 17, case_id: 17, name: "Aditya S. Rao", age: 31, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 3, address: "Koramangala 8th Block, Bengaluru", mobile: "9740112233" },
  { complainant_id: 18, case_id: 18, name: "Miss Sunitha Gowda", age: 27, gender: "Female", religion_id: 1, caste_id: 2, occupation_id: 3, address: "Lashkar Mohalla, Mysuru", mobile: "9986012345" },
  { complainant_id: 19, case_id: 19, name: "Smt. Clara D'Souza", age: 60, gender: "Female", religion_id: 3, caste_id: 1, occupation_id: 7, address: "Hotel Savoy lane, Devaraja, Mysuru", mobile: "9886001122" },
  { complainant_id: 20, case_id: 20, name: "Ningappa Gowda", age: 65, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 1, address: "Gokul Road, Hubballi", mobile: "9448112244" }
];

// 17. Victims
export const victims: Victim[] = [
  { victim_id: 1, case_id: 1, name: "Late Smt. Prema Venugopal", age: 48, gender: "Female", religion_id: 1, caste_id: 2, occupation_id: 7, injury_type: "Fatal", address: "#45, 12th Cross, Koramangala 3rd Block, Bengaluru" },
  { victim_id: 2, case_id: 2, name: "Smt. Shaila Hegde", age: 41, gender: "Female", religion_id: 1, caste_id: 1, occupation_id: 7, injury_type: "None", address: "#12, 1st Main, Koramangala 4th Block, Bengaluru" },
  { victim_id: 3, case_id: 3, name: "TechCorp Financial Services", age: 0, gender: "Other", religion_id: 7, caste_id: 1, occupation_id: 2, injury_type: "None", address: "Bengaluru Corporate office" },
  { victim_id: 4, case_id: 4, name: "State of Karnataka", age: 0, gender: "Other", religion_id: 7, caste_id: 1, occupation_id: 4, injury_type: "None", address: "Public health domain" },
  { victim_id: 5, case_id: 5, name: "Smt. Kavitha R.", age: 28, gender: "Female", religion_id: 1, caste_id: 2, occupation_id: 6, injury_type: "Simple", address: "#88, Jayanagar 5th Block, Bengaluru" },
  { victim_id: 6, case_id: 6, name: "Mohammed Zafar", age: 45, gender: "Male", religion_id: 2, caste_id: 1, occupation_id: 2, injury_type: "None", address: "Main Bazaar, Lashkar, Mysuru" },
  { victim_id: 7, case_id: 7, name: "Traffic PSI Raghavendra", age: 39, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 4, injury_type: "Grievous", address: "Devaraja Traffic Police, Mysuru" },
  { victim_id: 8, case_id: 8, name: "Late Kumar Swamy", age: 51, gender: "Male", religion_id: 1, caste_id: 3, occupation_id: 2, injury_type: "Fatal", address: "Ganga Road, Vidyaranyapuram, Mysuru" },
  { victim_id: 9, case_id: 9, name: "Baby Divya (Minor)", age: 14, gender: "Female", religion_id: 1, caste_id: 2, occupation_id: 6, injury_type: "Grievous", address: "Near Old Gate, Gokul Road, Hubballi" },
  { victim_id: 10, case_id: 10, name: "KSRTC State Property", age: 0, gender: "Other", religion_id: 7, caste_id: 1, occupation_id: 4, injury_type: "None", address: "Hubballi Division" },
  { victim_id: 11, case_id: 11, name: "Shashidhar Deshpande", age: 29, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 3, injury_type: "None", address: "Maratha Colony, Khade Bazar, Belagavi" },
  { victim_id: 12, case_id: 12, name: "Public health", age: 0, gender: "Other", religion_id: 7, caste_id: 1, occupation_id: 4, injury_type: "None", address: "State of Karnataka" },
  { victim_id: 13, case_id: 13, name: "Master Rohit Adiga (Minor)", age: 6, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 6, injury_type: "None", address: "#102, Koramangala 1st Block, Bengaluru" },
  { victim_id: 14, case_id: 14, name: "Miss Priyanka M.", age: 26, gender: "Female", religion_id: 1, caste_id: 1, occupation_id: 3, injury_type: "Simple", address: "Indiranagar 100ft road, Bengaluru" },
  { victim_id: 15, case_id: 15, name: "TechCorp Software", age: 0, gender: "Other", religion_id: 7, caste_id: 1, occupation_id: 2, injury_type: "None", address: "Whitefield, Bengaluru" },
  { victim_id: 16, case_id: 16, name: "Ganesh Jewellers Store", age: 0, gender: "Other", religion_id: 7, caste_id: 1, occupation_id: 2, injury_type: "None", address: "High Street, Pandeshwar, Mangaluru" },
  { victim_id: 17, case_id: 17, name: "Aditya S. Rao", age: 31, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 3, injury_type: "Grievous", address: "Koramangala 8th Block, Bengaluru" },
  { victim_id: 18, case_id: 18, name: "Miss Sunitha Gowda", age: 27, gender: "Female", religion_id: 1, caste_id: 2, occupation_id: 3, injury_type: "None", address: "Lashkar Mohalla, Mysuru" },
  { victim_id: 19, case_id: 19, name: "Smt. Clara D'Souza", age: 60, gender: "Female", religion_id: 3, caste_id: 1, occupation_id: 7, injury_type: "None", address: "Hotel Savoy lane, Devaraja, Mysuru" },
  { victim_id: 20, case_id: 20, name: "Late Shekar Gowda", age: 24, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 1, injury_type: "Fatal", address: "Gokul Road, Hubballi" }
];

// 18. Accused
export const accused: Accused[] = [
  { accused_id: 1, case_id: 1, name: "Ramesh alias 'Kariya'", age: 32, gender: "Male", religion_id: 1, caste_id: 3, occupation_id: 8, arrest_status: "Arrested", is_repeat_offender: true, risk_score: 95, prior_cases_count: 5 },
  { accused_id: 2, case_id: 2, name: "Manju @ 'Bullet' Manja", age: 24, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 5, arrest_status: "Arrested", is_repeat_offender: true, risk_score: 75, prior_cases_count: 2 },
  { accused_id: 3, case_id: 2, name: "Suresh Gowda", age: 22, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 8, arrest_status: "Arrested", is_repeat_offender: false, risk_score: 40, prior_cases_count: 0 },
  { accused_id: 4, case_id: 3, name: "Vikram Sen", age: 29, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 8, arrest_status: "Absconding", is_repeat_offender: false, risk_score: 55, prior_cases_count: 1 },
  { accused_id: 5, case_id: 4, name: "Jerry John", age: 28, gender: "Male", religion_id: 3, caste_id: 1, occupation_id: 8, arrest_status: "Arrested", is_repeat_offender: true, risk_score: 82, prior_cases_count: 3 },
  { accused_id: 6, case_id: 5, name: "Girish Murthy (Husband)", age: 31, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 3, arrest_status: "On Bail", is_repeat_offender: false, risk_score: 35, prior_cases_count: 0 },
  { accused_id: 7, case_id: 5, name: "Savitramma (Mother-in-law)", age: 56, gender: "Female", religion_id: 1, caste_id: 2, occupation_id: 7, arrest_status: "Not Arrested", is_repeat_offender: false, risk_score: 20, prior_cases_count: 0 },
  { accused_id: 8, case_id: 6, name: "Raju Prasad", age: 34, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 5, arrest_status: "Arrested", is_repeat_offender: true, risk_score: 70, prior_cases_count: 2 },
  { accused_id: 9, case_id: 7, name: "Kiran Dev", age: 26, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 2, arrest_status: "Arrested", is_repeat_offender: false, risk_score: 45, prior_cases_count: 0 },
  { accused_id: 10, case_id: 8, name: "Shankarappa 'Vidyaranyapuram' Shankar", age: 44, gender: "Male", religion_id: 1, caste_id: 3, occupation_id: 8, arrest_status: "Absconding", is_repeat_offender: true, risk_score: 98, prior_cases_count: 12 },
  { accused_id: 11, case_id: 9, name: "Kariyappa (Uncle)", age: 46, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 1, arrest_status: "Arrested", is_repeat_offender: false, risk_score: 60, prior_cases_count: 0 },
  { accused_id: 12, case_id: 10, name: "Protestors (Unidentified mob)", age: 0, gender: "Other", religion_id: 7, caste_id: 1, occupation_id: 8, arrest_status: "Not Arrested", is_repeat_offender: false, risk_score: 10, prior_cases_count: 0 },
  { accused_id: 13, case_id: 11, name: "Satish K. @ 'Bike' Satisha", age: 25, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 5, arrest_status: "Arrested", is_repeat_offender: true, risk_score: 80, prior_cases_count: 4 },
  { accused_id: 14, case_id: 12, name: "Sharath Shetty", age: 23, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 6, arrest_status: "Arrested", is_repeat_offender: false, risk_score: 50, prior_cases_count: 0 },
  { accused_id: 15, case_id: 13, name: "Raveesh alias 'Kalla' Ravi", age: 39, gender: "Male", religion_id: 1, caste_id: 3, occupation_id: 8, arrest_status: "Arrested", is_repeat_offender: true, risk_score: 92, prior_cases_count: 8 },
  { accused_id: 16, case_id: 14, name: "Abhishek S.", age: 28, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 3, arrest_status: "On Bail", is_repeat_offender: false, risk_score: 38, prior_cases_count: 0 },
  { accused_id: 17, case_id: 15, name: "Kartik Raman", age: 31, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 3, arrest_status: "Absconding", is_repeat_offender: false, risk_score: 42, prior_cases_count: 0 },
  { accused_id: 18, case_id: 16, name: "Unidentified Burglars", age: 0, gender: "Other", religion_id: 7, caste_id: 1, occupation_id: 8, arrest_status: "Not Arrested", is_repeat_offender: true, risk_score: 80, prior_cases_count: 0 },
  { accused_id: 19, case_id: 17, name: "Nithin Kumar", age: 27, gender: "Male", religion_id: 1, caste_id: 1, occupation_id: 3, arrest_status: "Arrested", is_repeat_offender: false, risk_score: 30, prior_cases_count: 0 },
  { accused_id: 20, case_id: 18, name: "Sunitha Gowda (Complainant - Self-fabricated)", age: 27, gender: "Female", religion_id: 1, caste_id: 2, occupation_id: 3, arrest_status: "Not Arrested", is_repeat_offender: false, risk_score: 15, prior_cases_count: 0 },
  { accused_id: 21, case_id: 19, name: "Unidentified Scooter Rider", age: 0, gender: "Other", religion_id: 7, caste_id: 1, occupation_id: 8, arrest_status: "Not Arrested", is_repeat_offender: false, risk_score: 50, prior_cases_count: 0 },
  { accused_id: 22, case_id: 20, name: "Suresh Gowda (Elder Brother)", age: 29, gender: "Male", religion_id: 1, caste_id: 2, occupation_id: 1, arrest_status: "Arrested", is_repeat_offender: false, risk_score: 70, prior_cases_count: 0 }
];

// 19. Arrest & Surrender History
export const arrestSurrenders: ArrestSurrender[] = [
  {
    arrest_id: 1,
    accused_id: 1,
    case_id: 1,
    arrest_date: "2026-01-14T06:30:00Z",
    arrest_place: "Kalaburagi Railway Station",
    investigating_officer_id: 10,
    court_produced_date: "2026-01-15T11:00:00Z",
    bail_granted: false
  },
  {
    arrest_id: 2,
    accused_id: 2,
    case_id: 2,
    arrest_date: "2026-02-18T22:00:00Z",
    arrest_place: "Madiwala Checkpost, Bengaluru",
    investigating_officer_id: 11,
    court_produced_date: "2026-02-19T14:00:00Z",
    bail_granted: false
  },
  {
    arrest_id: 3,
    accused_id: 3,
    case_id: 2,
    arrest_date: "2026-02-18T22:00:00Z",
    arrest_place: "Madiwala Checkpost, Bengaluru",
    investigating_officer_id: 11,
    court_produced_date: "2026-02-19T14:00:00Z",
    bail_granted: true
  },
  {
    arrest_id: 4,
    accused_id: 5,
    case_id: 4,
    arrest_date: "2026-03-02T13:00:00Z",
    arrest_place: "ITPL Junction Road, Bengaluru",
    investigating_officer_id: 30,
    court_produced_date: "2026-03-03T11:30:00Z",
    bail_granted: false
  },
  {
    arrest_id: 5,
    accused_id: 6,
    case_id: 5,
    arrest_date: "2026-02-25T10:00:00Z",
    arrest_place: "Jayanagar Court Premises (Surrendered)",
    investigating_officer_id: 12,
    court_produced_date: "2026-02-25T15:00:00Z",
    bail_granted: true
  },
  {
    arrest_id: 6,
    accused_id: 8,
    case_id: 6,
    arrest_date: "2026-01-25T14:30:00Z",
    arrest_place: "Mysuru KSRTC Bus Stand",
    investigating_officer_id: 40,
    court_produced_date: "2026-01-26T10:00:00Z",
    bail_granted: false
  },
  {
    arrest_id: 7,
    accused_id: 9,
    case_id: 7,
    arrest_date: "2026-02-28T18:00:00Z",
    arrest_place: "Devaraja Police Outpost, Mysuru",
    investigating_officer_id: 41,
    court_produced_date: "2026-03-01T11:00:00Z",
    bail_granted: false
  },
  {
    arrest_id: 8,
    accused_id: 11,
    case_id: 9,
    arrest_date: "2026-02-07T12:00:00Z",
    arrest_place: "Gokul Road Outer Area, Hubballi",
    investigating_officer_id: 50,
    court_produced_date: "2026-02-08T10:30:00Z",
    bail_granted: false
  },
  {
    arrest_id: 9,
    accused_id: 13,
    case_id: 11,
    arrest_date: "2026-02-05T17:00:00Z",
    arrest_place: "Belagavi City Toll Plaza",
    investigating_officer_id: 60,
    court_produced_date: "2026-02-06T12:00:00Z",
    bail_granted: false
  },
  {
    arrest_id: 10,
    accused_id: 14,
    case_id: 12,
    arrest_date: "2026-02-12T15:00:00Z",
    arrest_place: "Pandeshwar Jetty, Mangaluru",
    investigating_officer_id: 70,
    court_produced_date: "2026-02-13T10:00:00Z",
    bail_granted: false
  },
  {
    arrest_id: 11,
    accused_id: 15,
    case_id: 13,
    arrest_date: "2026-03-12T21:45:00Z",
    arrest_place: "Near Silk Board Toll, Bengaluru",
    investigating_officer_id: 11,
    court_produced_date: "2026-03-13T10:00:00Z",
    bail_granted: false
  },
  {
    arrest_id: 12,
    accused_id: 19,
    case_id: 17,
    arrest_date: "2026-04-02T08:00:00Z",
    arrest_place: "HSR Layout Hosur Road, Bengaluru",
    investigating_officer_id: 11,
    court_produced_date: "2026-04-02T16:00:00Z",
    bail_granted: false
  },
  {
    arrest_id: 13,
    accused_id: 22,
    case_id: 20,
    arrest_date: "2026-03-29T10:00:00Z",
    arrest_place: "Dharwad Court Premises (Surrendered)",
    investigating_officer_id: 50,
    court_produced_date: "2026-03-29T14:00:00Z",
    bail_granted: false
  }
];

// 20. Chargesheet details
export const chargesheets: ChargesheetDetails[] = [
  {
    chargesheet_id: 1,
    case_id: 1,
    chargesheet_no: "CS/KSP/KOR/0010/2026",
    chargesheet_date: "2026-03-15",
    is_false_case: false,
    is_undetected_case: false,
    final_report_type: "Charge Sheet",
    ipc_sections_applied: "IPC 302, IPC 380, Arms Act Sec 25"
  },
  {
    chargesheet_id: 2,
    case_id: 2,
    chargesheet_no: "CS/KSP/KOR/0022/2026",
    chargesheet_date: "2026-04-10",
    is_false_case: false,
    is_undetected_case: false,
    final_report_type: "Charge Sheet",
    ipc_sections_applied: "IPC 379"
  },
  {
    chargesheet_id: 3,
    case_id: 4,
    chargesheet_no: "CS/KSP/WHI/0019/2026",
    chargesheet_date: "2026-04-20",
    is_false_case: false,
    is_undetected_case: false,
    final_report_type: "Charge Sheet",
    ipc_sections_applied: "NDPS Act Sec 22"
  },
  {
    chargesheet_id: 4,
    case_id: 6,
    chargesheet_no: "CS/KSP/LASH/0005/2026",
    chargesheet_date: "2026-02-28",
    is_false_case: false,
    is_undetected_case: false,
    final_report_type: "Charge Sheet",
    ipc_sections_applied: "IPC 380"
  },
  {
    chargesheet_id: 5,
    case_id: 7,
    chargesheet_no: "CS/KSP/DEV/0011/2026",
    chargesheet_date: "2026-04-05",
    is_false_case: false,
    is_undetected_case: false,
    final_report_type: "Charge Sheet",
    ipc_sections_applied: "IPC 324, IPC 353"
  },
  {
    chargesheet_id: 6,
    case_id: 9,
    chargesheet_no: "CS/KSP/GOK/0012/2026",
    chargesheet_date: "2026-03-25",
    is_false_case: false,
    is_undetected_case: false,
    final_report_type: "Charge Sheet",
    ipc_sections_applied: "POCSO Sec 4"
  },
  {
    chargesheet_id: 7,
    case_id: 11,
    chargesheet_no: "CS/KSP/KHA/0008/2026",
    chargesheet_date: "2026-03-05",
    is_false_case: false,
    is_undetected_case: false,
    final_report_type: "Charge Sheet",
    ipc_sections_applied: "IPC 379"
  },
  {
    chargesheet_id: 8,
    case_id: 12,
    chargesheet_no: "CS/KSP/PAN/0014/2026",
    chargesheet_date: "2026-03-20",
    is_false_case: false,
    is_undetected_case: false,
    final_report_type: "Charge Sheet",
    ipc_sections_applied: "NDPS Act Sec 20"
  },
  {
    chargesheet_id: 9,
    case_id: 13,
    chargesheet_no: "CS/KSP/KOR/0038/2026",
    chargesheet_date: "2026-04-18",
    is_false_case: false,
    is_undetected_case: false,
    final_report_type: "Charge Sheet",
    ipc_sections_applied: "IPC 363"
  },
  {
    chargesheet_id: 10,
    case_id: 17,
    chargesheet_no: "CS/KSP/KOR/0049/2026",
    chargesheet_date: "2026-04-28",
    is_false_case: false,
    is_undetected_case: false,
    final_report_type: "Charge Sheet",
    ipc_sections_applied: "IPC 324"
  },
  {
    chargesheet_id: 11,
    case_id: 18,
    chargesheet_no: "FR/KSP/LASH/0002/2026",
    chargesheet_date: "2026-04-05",
    is_false_case: true,
    is_undetected_case: false,
    final_report_type: "B-Report",
    ipc_sections_applied: "None (False Complaint)"
  },
  {
    chargesheet_id: 12,
    case_id: 19,
    chargesheet_no: "FR/KSP/DEV/0009/2026",
    chargesheet_date: "2026-05-15",
    is_false_case: false,
    is_undetected_case: true,
    final_report_type: "C-Report",
    ipc_sections_applied: "None (Undetected)"
  },
  {
    chargesheet_id: 13,
    case_id: 20,
    chargesheet_no: "CS/KSP/GOK/0025/2026",
    chargesheet_date: "2026-04-22",
    is_false_case: false,
    is_undetected_case: false,
    final_report_type: "Charge Sheet",
    ipc_sections_applied: "IPC 302"
  }
];
