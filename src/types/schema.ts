export interface State {
  state_id: number;
  state_name: string;
}

export interface District {
  district_id: number;
  district_name: string;
  state_id: number;
  police_stations_count: number;
  officers_count: number;
  population_estimate: number;
}

export interface Unit {
  unit_id: number;
  unit_name: string; // Police Station name
  district_id: number;
  officer_count: number;
  performance_score: number; // 0-100 score based on efficiency
  solved_count: number;
  pending_count: number;
  total_firs: number;
}

export interface Employee {
  employee_id: number;
  name: string;
  rank: string; // SP, DSP, PI, PSI, ASI, HC, PC
  designation: string;
  district_id: number;
  unit_id: number;
  registered_fir_count: number;
  investigation_count: number;
  conviction_rate: number; // percentage
}

export interface Court {
  court_id: number;
  court_name: string;
  district_id: number;
  total_cases: number;
  pending_cases: number;
  disposed_cases: number;
}

export interface CrimeHead {
  crime_head_id: number;
  crime_head_name: string; // e.g., Theft, Homicide, Cybercrime, Riot
}

export interface CrimeSubHead {
  crime_sub_head_id: number;
  crime_sub_head_name: string; // e.g., Chain snatching, Cyber extortion
  crime_head_id: number;
}

export interface Act {
  act_id: number;
  act_name: string; // e.g., IPC, POCSO, NDPS, IT Act
}

export interface Section {
  section_id: number;
  section_number: string; // e.g., Section 302, Section 379
  act_id: number;
}

export interface OccupationMaster {
  occupation_id: number;
  occupation_name: string;
}

export interface ReligionMaster {
  religion_id: number;
  religion_name: string;
}

export interface CasteMaster {
  caste_id: number;
  caste_name: string;
}

export interface CaseCategory {
  category_id: number;
  category_name: string; // e.g., Heinous, Major, Minor
}

export interface GravityOffence {
  gravity_id: number;
  gravity_name: string; // e.g., Heinous, Serious, Non-Serious
}

export interface CaseMaster {
  case_id: number;
  crime_no: string; // Unique FIR Number e.g., "FIR/0122/2026"
  case_no: string; // Court Case Number e.g., "CC/4432/2026"
  crime_registered_date: string; // ISO Date
  incident_date: string; // ISO Date
  unit_id: number; // Police Station ID
  district_id: number;
  crime_head_id: number;
  crime_sub_head_id: number;
  gravity_id: number;
  category_id: number;
  court_id: number;
  status: 'Investigation' | 'Chargesheeted' | 'Solved' | 'Pending' | 'Abated' | 'False' | 'Undetected';
  latitude: number;
  longitude: number;
  brief_facts: string;
  act_ids: number[];
  section_ids: number[];
  investigating_officer_id: number;
}

export interface ComplainantDetails {
  complainant_id: number;
  case_id: number;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  religion_id: number;
  caste_id: number;
  occupation_id: number;
  address: string;
  mobile: string;
}

export interface Victim {
  victim_id: number;
  case_id: number;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  religion_id: number;
  caste_id: number;
  occupation_id: number;
  injury_type: 'Fatal' | 'Grievous' | 'Simple' | 'None';
  address: string;
}

export interface Accused {
  accused_id: number;
  case_id: number;
  name: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  religion_id: number;
  caste_id: number;
  occupation_id: number;
  arrest_status: 'Arrested' | 'Absconding' | 'On Bail' | 'Surrendered' | 'Not Arrested';
  is_repeat_offender: boolean;
  risk_score: number; // 0 to 100 risk profile
  prior_cases_count: number;
}

export interface ArrestSurrender {
  arrest_id: number;
  accused_id: number;
  case_id: number;
  arrest_date: string;
  arrest_place: string;
  investigating_officer_id: number; // Employee ID who arrested
  court_produced_date: string;
  bail_granted: boolean;
}

export interface ChargesheetDetails {
  chargesheet_id: number;
  case_id: number;
  chargesheet_no: string;
  chargesheet_date: string;
  is_false_case: boolean;
  is_undetected_case: boolean;
  final_report_type: 'Charge Sheet' | 'B-Report' | 'C-Report';
  ipc_sections_applied: string;
}
