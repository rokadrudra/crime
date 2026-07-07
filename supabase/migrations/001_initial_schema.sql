-- =========================================================================
-- Karnataka State Crime Intelligence & Analytics Platform - database schema
-- Author: Senior Database Architect
-- =========================================================================

-- Enable required extensions
CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE EXTENSION IF NOT EXISTS postgis;

-- ==========================================
-- TIER 1: LOOKUP & MASTER TABLES (INDEPENDENT)
-- ==========================================

-- 1. State Table
CREATE TABLE IF NOT EXISTS State (
    state_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    state_name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 2. District Table
CREATE TABLE IF NOT EXISTS District (
    district_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    district_name VARCHAR(100) NOT NULL UNIQUE,
    state_id INT NOT NULL REFERENCES State(state_id) ON DELETE RESTRICT,
    police_stations_count INT DEFAULT 0,
    officers_count INT DEFAULT 0,
    population_estimate BIGINT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 3. UnitType Table (Hierarchy Level of units, lower value = higher authority)
CREATE TABLE IF NOT EXISTS UnitType (
    unit_type_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    unit_type_name VARCHAR(100) NOT NULL UNIQUE,
    hierarchy_level INT NOT NULL CHECK (hierarchy_level >= 0),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 4. Rank Table (Hierarchy Level of ranks, lower value = higher authority)
CREATE TABLE IF NOT EXISTS Rank (
    rank_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    rank_name VARCHAR(50) NOT NULL UNIQUE,
    hierarchy_level INT NOT NULL CHECK (hierarchy_level >= 0),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 5. Designation Table
CREATE TABLE IF NOT EXISTS Designation (
    designation_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    designation_name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 6. OccupationMaster Table
CREATE TABLE IF NOT EXISTS OccupationMaster (
    occupation_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    occupation_name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 7. ReligionMaster Table
CREATE TABLE IF NOT EXISTS ReligionMaster (
    religion_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    religion_name VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 8. CasteMaster Table
CREATE TABLE IF NOT EXISTS CasteMaster (
    caste_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    caste_name VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 9. CaseCategory Table
CREATE TABLE IF NOT EXISTS CaseCategory (
    category_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    category_name VARCHAR(100) NOT NULL UNIQUE,
    category_code VARCHAR(10) NOT NULL UNIQUE, -- E.g. 'FIR', 'UDR', 'PAR', 'Zero_FIR'
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 10. GravityOffence Table
CREATE TABLE IF NOT EXISTS GravityOffence (
    gravity_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    gravity_name VARCHAR(50) NOT NULL UNIQUE CHECK (gravity_name IN ('Heinous', 'Serious', 'Non-Serious')),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 11. CaseStatusMaster Table
CREATE TABLE IF NOT EXISTS CaseStatusMaster (
    status_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    status_name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 12. CrimeHead Table
CREATE TABLE IF NOT EXISTS CrimeHead (
    crime_head_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    crime_head_name VARCHAR(200) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 13. Act Table
CREATE TABLE IF NOT EXISTS Act (
    act_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    act_name VARCHAR(200) NOT NULL UNIQUE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);


-- ==========================================
-- TIER 2: DEPENDENT SYSTEM TABLES
-- ==========================================

-- 14. Unit Table (Police Station / Office)
CREATE TABLE IF NOT EXISTS Unit (
    unit_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    unit_name VARCHAR(150) NOT NULL,
    unit_type_id INT NOT NULL REFERENCES UnitType(unit_type_id) ON DELETE RESTRICT,
    district_id INT NOT NULL REFERENCES District(district_id) ON DELETE RESTRICT,
    state_id INT NOT NULL REFERENCES State(state_id) ON DELETE RESTRICT,
    parent_unit_id INT REFERENCES Unit(unit_id) ON DELETE SET NULL,
    officer_count INT DEFAULT 0,
    performance_score INT DEFAULT 80 CHECK (performance_score BETWEEN 0 AND 100),
    solved_count INT DEFAULT 0,
    pending_count INT DEFAULT 0,
    total_firs INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(unit_name, district_id)
);

-- 15. Court Table
CREATE TABLE IF NOT EXISTS Court (
    court_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    court_name VARCHAR(150) NOT NULL,
    district_id INT NOT NULL REFERENCES District(district_id) ON DELETE RESTRICT,
    state_id INT NOT NULL REFERENCES State(state_id) ON DELETE RESTRICT,
    total_cases INT DEFAULT 0,
    pending_cases INT DEFAULT 0,
    disposed_cases INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(court_name, district_id)
);

-- 16. Section Table
CREATE TABLE IF NOT EXISTS Section (
    section_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    section_number VARCHAR(100) NOT NULL,
    description TEXT,
    act_id INT NOT NULL REFERENCES Act(act_id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(section_number, act_id)
);

-- 17. CrimeSubHead Table
CREATE TABLE IF NOT EXISTS CrimeSubHead (
    crime_sub_head_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    crime_sub_head_name VARCHAR(200) NOT NULL,
    crime_head_id INT NOT NULL REFERENCES CrimeHead(crime_head_id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(crime_sub_head_name, crime_head_id)
);

-- 18. Employee Table (Police Officers)
CREATE TABLE IF NOT EXISTS Employee (
    employee_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    kgid VARCHAR(50) NOT NULL UNIQUE CHECK (kgid ~ '^[0-9]+$'), -- Karnataka Govt ID
    name VARCHAR(150) NOT NULL,
    rank_id INT NOT NULL REFERENCES Rank(rank_id) ON DELETE RESTRICT,
    designation_id INT NOT NULL REFERENCES Designation(designation_id) ON DELETE RESTRICT,
    district_id INT NOT NULL REFERENCES District(district_id) ON DELETE RESTRICT,
    unit_id INT NOT NULL REFERENCES Unit(unit_id) ON DELETE RESTRICT,
    dob DATE,
    appointment_date DATE,
    registered_fir_count INT DEFAULT 0,
    investigation_count INT DEFAULT 0,
    conviction_rate INT DEFAULT 0 CHECK (conviction_rate BETWEEN 0 AND 100),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);


-- ==========================================
-- TIER 3: MAPPING TABLES
-- ==========================================

-- 19. CrimeHeadActSection Table
CREATE TABLE IF NOT EXISTS CrimeHeadActSection (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    crime_head_id INT NOT NULL REFERENCES CrimeHead(crime_head_id) ON DELETE CASCADE,
    act_id INT NOT NULL REFERENCES Act(act_id) ON DELETE CASCADE,
    section_id INT NOT NULL REFERENCES Section(section_id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(crime_head_id, act_id, section_id)
);


-- ==========================================
-- TIER 4: CORE TRANSACTIONAL TABLE
-- ==========================================

-- 20. CaseMaster Table (FIR Details)
CREATE TABLE IF NOT EXISTS CaseMaster (
    case_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    crime_no VARCHAR(100) NOT NULL UNIQUE, -- Generated code representation
    case_no VARCHAR(100),
    crime_registered_date TIMESTAMPTZ NOT NULL,
    incident_date TIMESTAMPTZ NOT NULL,
    employee_id INT NOT NULL REFERENCES Employee(employee_id) ON DELETE RESTRICT, -- Lead IO
    unit_id INT NOT NULL REFERENCES Unit(unit_id) ON DELETE RESTRICT, -- Station registered
    district_id INT NOT NULL REFERENCES District(district_id) ON DELETE RESTRICT,
    category_id INT NOT NULL REFERENCES CaseCategory(category_id) ON DELETE RESTRICT,
    gravity_id INT NOT NULL REFERENCES GravityOffence(gravity_id) ON DELETE RESTRICT,
    crime_head_id INT NOT NULL REFERENCES CrimeHead(crime_head_id) ON DELETE RESTRICT,
    crime_sub_head_id INT NOT NULL REFERENCES CrimeSubHead(crime_sub_head_id) ON DELETE RESTRICT,
    status_id INT NOT NULL REFERENCES CaseStatusMaster(status_id) ON DELETE RESTRICT,
    court_id INT REFERENCES Court(court_id) ON DELETE SET NULL,
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    brief_facts TEXT NOT NULL,
    -- PostGIS Generated Geometry Point (EPSG 4326 WGS84)
    geom GEOMETRY(Point, 4326) GENERATED ALWAYS AS (ST_SetSRID(ST_MakePoint(longitude, latitude), 4326)) STORED,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);


-- ==========================================
-- TIER 5: COMPLAINANT, VICTIMS, ACCUSED
-- ==========================================

-- 21. ComplainantDetails Table
CREATE TABLE IF NOT EXISTS ComplainantDetails (
    complainant_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    case_id INT NOT NULL REFERENCES CaseMaster(case_id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    age INT CHECK (age BETWEEN 0 AND 120),
    gender VARCHAR(20) NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    religion_id INT NOT NULL REFERENCES ReligionMaster(religion_id) ON DELETE RESTRICT,
    caste_id INT NOT NULL REFERENCES CasteMaster(caste_id) ON DELETE RESTRICT,
    occupation_id INT NOT NULL REFERENCES OccupationMaster(occupation_id) ON DELETE RESTRICT,
    address TEXT,
    mobile VARCHAR(20) CHECK (mobile ~ '^[0-9+ ]+$'),
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 22. Victim Table
CREATE TABLE IF NOT EXISTS Victim (
    victim_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    case_id INT NOT NULL REFERENCES CaseMaster(case_id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    age INT CHECK (age BETWEEN 0 AND 120),
    gender VARCHAR(20) NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    religion_id INT NOT NULL REFERENCES ReligionMaster(religion_id) ON DELETE RESTRICT,
    caste_id INT NOT NULL REFERENCES CasteMaster(caste_id) ON DELETE RESTRICT,
    occupation_id INT NOT NULL REFERENCES OccupationMaster(occupation_id) ON DELETE RESTRICT,
    injury_type VARCHAR(50) NOT NULL CHECK (injury_type IN ('Fatal', 'Grievous', 'Simple', 'None')),
    address TEXT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 23. Accused Table
CREATE TABLE IF NOT EXISTS Accused (
    accused_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    case_id INT NOT NULL REFERENCES CaseMaster(case_id) ON DELETE CASCADE,
    name VARCHAR(150) NOT NULL,
    age INT CHECK (age BETWEEN 0 AND 120),
    gender VARCHAR(20) NOT NULL CHECK (gender IN ('Male', 'Female', 'Other')),
    religion_id INT NOT NULL REFERENCES ReligionMaster(religion_id) ON DELETE RESTRICT,
    caste_id INT NOT NULL REFERENCES CasteMaster(caste_id) ON DELETE RESTRICT,
    occupation_id INT NOT NULL REFERENCES OccupationMaster(occupation_id) ON DELETE RESTRICT,
    arrest_status VARCHAR(50) NOT NULL CHECK (arrest_status IN ('Arrested', 'Absconding', 'On Bail', 'Surrendered', 'Not Arrested')),
    is_repeat_offender BOOLEAN DEFAULT FALSE,
    risk_score INT DEFAULT 0 CHECK (risk_score BETWEEN 0 AND 100),
    prior_cases_count INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);

-- 24. ActSectionAssociation Table
CREATE TABLE IF NOT EXISTS ActSectionAssociation (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    case_id INT NOT NULL REFERENCES CaseMaster(case_id) ON DELETE CASCADE,
    act_id INT NOT NULL REFERENCES Act(act_id) ON DELETE RESTRICT,
    section_id INT NOT NULL REFERENCES Section(section_id) ON DELETE RESTRICT,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now(),
    UNIQUE(case_id, act_id, section_id)
);

-- 25. ChargesheetDetails Table
CREATE TABLE IF NOT EXISTS ChargesheetDetails (
    chargesheet_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    case_id INT NOT NULL REFERENCES CaseMaster(case_id) ON DELETE CASCADE,
    chargesheet_no VARCHAR(100) NOT NULL UNIQUE,
    chargesheet_date DATE NOT NULL,
    is_false_case BOOLEAN DEFAULT FALSE,
    is_undetected_case BOOLEAN DEFAULT FALSE,
    final_report_type VARCHAR(50) NOT NULL CHECK (final_report_type IN ('Charge Sheet', 'B-Report', 'C-Report')),
    ipc_sections_applied TEXT,
    employee_id INT NOT NULL REFERENCES Employee(employee_id) ON DELETE RESTRICT, -- Submitting Officer
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);


-- ==========================================
-- TIER 6: ARRESTS & SURRENDERS
-- ==========================================

-- 26. ArrestSurrender Table
CREATE TABLE IF NOT EXISTS ArrestSurrender (
    arrest_id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    accused_id INT NOT NULL REFERENCES Accused(accused_id) ON DELETE CASCADE,
    case_id INT NOT NULL REFERENCES CaseMaster(case_id) ON DELETE CASCADE,
    arrest_date TIMESTAMPTZ NOT NULL,
    arrest_place VARCHAR(200) NOT NULL,
    employee_id INT NOT NULL REFERENCES Employee(employee_id) ON DELETE RESTRICT, -- Arresting Officer
    court_produced_date DATE,
    bail_granted BOOLEAN DEFAULT FALSE,
    state_id INT NOT NULL REFERENCES State(state_id) ON DELETE RESTRICT,
    district_id INT NOT NULL REFERENCES District(district_id) ON DELETE RESTRICT,
    unit_id INT NOT NULL REFERENCES Unit(unit_id) ON DELETE RESTRICT,
    court_id INT REFERENCES Court(court_id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ DEFAULT now(),
    updated_at TIMESTAMPTZ DEFAULT now()
);


-- ==========================================
-- DATABASE INDEXES (FOR QUERY OPTIMIZATION)
-- ==========================================

-- CaseMaster Indices
CREATE INDEX IF NOT EXISTS idx_casemaster_crimeno ON CaseMaster(crime_no);
CREATE INDEX IF NOT EXISTS idx_casemaster_caseno ON CaseMaster(case_no);
CREATE INDEX IF NOT EXISTS idx_casemaster_regdate ON CaseMaster(crime_registered_date);
CREATE INDEX IF NOT EXISTS idx_casemaster_geom ON CaseMaster USING GIST(geom);
CREATE INDEX IF NOT EXISTS idx_casemaster_district ON CaseMaster(district_id);
CREATE INDEX IF NOT EXISTS idx_casemaster_unit ON CaseMaster(unit_id);
CREATE INDEX IF NOT EXISTS idx_casemaster_category ON CaseMaster(category_id);
CREATE INDEX IF NOT EXISTS idx_casemaster_gravity ON CaseMaster(gravity_id);
CREATE INDEX IF NOT EXISTS idx_casemaster_status ON CaseMaster(status_id);

-- Foreign Key Optimization Indices
CREATE INDEX IF NOT EXISTS idx_district_state ON District(state_id);
CREATE INDEX IF NOT EXISTS idx_unit_district ON Unit(district_id);
CREATE INDEX IF NOT EXISTS idx_court_district ON Court(district_id);
CREATE INDEX IF NOT EXISTS idx_section_act ON Section(act_id);
CREATE INDEX IF NOT EXISTS idx_crimesubhead_head ON CrimeSubHead(crime_head_id);
CREATE INDEX IF NOT EXISTS idx_employee_unit ON Employee(unit_id);
CREATE INDEX IF NOT EXISTS idx_complainant_case ON ComplainantDetails(case_id);
CREATE INDEX IF NOT EXISTS idx_victim_case ON Victim(case_id);
CREATE INDEX IF NOT EXISTS idx_accused_case ON Accused(case_id);
CREATE INDEX IF NOT EXISTS idx_chargesheet_case ON ChargesheetDetails(case_id);
CREATE INDEX IF NOT EXISTS idx_arrest_accused ON ArrestSurrender(accused_id);


-- ==========================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==========================================

-- Enable RLS on every table
ALTER TABLE State ENABLE ROW LEVEL SECURITY;
ALTER TABLE District ENABLE ROW LEVEL SECURITY;
ALTER TABLE UnitType ENABLE ROW LEVEL SECURITY;
ALTER TABLE Rank ENABLE ROW LEVEL SECURITY;
ALTER TABLE Designation ENABLE ROW LEVEL SECURITY;
ALTER TABLE OccupationMaster ENABLE ROW LEVEL SECURITY;
ALTER TABLE ReligionMaster ENABLE ROW LEVEL SECURITY;
ALTER TABLE CasteMaster ENABLE ROW LEVEL SECURITY;
ALTER TABLE CaseCategory ENABLE ROW LEVEL SECURITY;
ALTER TABLE GravityOffence ENABLE ROW LEVEL SECURITY;
ALTER TABLE CaseStatusMaster ENABLE ROW LEVEL SECURITY;
ALTER TABLE CrimeHead ENABLE ROW LEVEL SECURITY;
ALTER TABLE Act ENABLE ROW LEVEL SECURITY;
ALTER TABLE Unit ENABLE ROW LEVEL SECURITY;
ALTER TABLE Court ENABLE ROW LEVEL SECURITY;
ALTER TABLE Section ENABLE ROW LEVEL SECURITY;
ALTER TABLE CrimeSubHead ENABLE ROW LEVEL SECURITY;
ALTER TABLE Employee ENABLE ROW LEVEL SECURITY;
ALTER TABLE CrimeHeadActSection ENABLE ROW LEVEL SECURITY;
ALTER TABLE CaseMaster ENABLE ROW LEVEL SECURITY;
ALTER TABLE ComplainantDetails ENABLE ROW LEVEL SECURITY;
ALTER TABLE Victim ENABLE ROW LEVEL SECURITY;
ALTER TABLE Accused ENABLE ROW LEVEL SECURITY;
ALTER TABLE ActSectionAssociation ENABLE ROW LEVEL SECURITY;
ALTER TABLE ChargesheetDetails ENABLE ROW LEVEL SECURITY;
ALTER TABLE ArrestSurrender ENABLE ROW LEVEL SECURITY;

-- Create Permissive SELECT Policies for Authenticated Users
CREATE POLICY "Allow select for authenticated users" ON State FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON District FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON UnitType FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON Rank FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON Designation FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON OccupationMaster FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON ReligionMaster FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON CasteMaster FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON CaseCategory FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON GravityOffence FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON CaseStatusMaster FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON CrimeHead FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON Act FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON Unit FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON Court FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON Section FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON CrimeSubHead FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON Employee FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON CrimeHeadActSection FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON CaseMaster FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON ComplainantDetails FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON Victim FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON Accused FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON ActSectionAssociation FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON ChargesheetDetails FOR SELECT TO authenticated USING (true);
CREATE POLICY "Allow select for authenticated users" ON ArrestSurrender FOR SELECT TO authenticated USING (true);
