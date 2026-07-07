-- =========================================================================
-- Karnataka State Crime Intelligence & Analytics Platform - database seeds
-- Author: Senior Database Architect
-- =========================================================================

BEGIN;

-- ==========================================
-- 1. STATE & DISTRICTS
-- ==========================================
INSERT INTO State (state_name) VALUES ('Karnataka');

INSERT INTO District (district_name, state_id, police_stations_count, officers_count, population_estimate) VALUES
('Bengaluru Urban', 1, 150, 4500, 9600000),
('Bengaluru Rural', 1, 35, 800, 1000000),
('Mysuru', 1, 45, 1200, 3000000),
('Dakshina Kannada', 1, 38, 950, 2100000),
('Belagavi', 1, 60, 1400, 4800000),
('Dharwad', 1, 30, 900, 1800000),
('Kalaburagi', 1, 40, 1000, 2600000),
('Tumakuru', 1, 32, 750, 2700000),
('Ballari', 1, 28, 700, 2500000),
('Vijayapura', 1, 30, 720, 2200000),
('Shivamogga', 1, 35, 850, 1750000),
('Hassan', 1, 28, 700, 1800000),
('Mandya', 1, 26, 650, 1900000),
('Chikkamagaluru', 1, 24, 580, 1200000),
('Udupi', 1, 22, 550, 1200000),
('Uttara Kannada', 1, 28, 620, 1400000),
('Bagalkote', 1, 25, 600, 1900000),
('Bidar', 1, 26, 610, 1700000),
('Chamarajanagar', 1, 18, 420, 1000000),
('Chikballapur', 1, 20, 450, 1300000),
('Chitradurga', 1, 24, 580, 1700000),
('Davanagere', 1, 25, 600, 2000000),
('Gadag', 1, 16, 400, 1100000),
('Havery', 1, 22, 500, 1600000),
('Kolar', 1, 20, 480, 1500000),
('Koppal', 1, 20, 460, 1400000),
('Kodagu', 1, 15, 380, 550000),
('Ramanagara', 1, 22, 500, 1100000),
('Raichur', 1, 26, 610, 2000000),
('Yadgir', 1, 18, 400, 1200000),
('Vijayanagara', 1, 20, 450, 1400000);

-- ==========================================
-- 2. SYSTEM LOOKUPS (T1)
-- ==========================================
INSERT INTO UnitType (unit_type_name, hierarchy_level) VALUES
('State Headquarters', 1),
('Range Office', 2),
('District Police Office', 3),
('Sub-Division Office', 4),
('Circle Office', 5),
('Police Station', 6);

INSERT INTO Rank (rank_name, hierarchy_level) VALUES
('DGP', 1),
('ADGP', 2),
('IGP', 3),
('DIG', 4),
('SP', 5),
('DySP', 6),
('PI', 7),
('PSI', 8),
('ASI', 9),
('HC', 10),
('PC', 11);

INSERT INTO Designation (designation_name) VALUES
('Director General of Police'),
('Inspector General'),
('Superintendent of Police'),
('Sub-Divisional Police Officer'),
('Circle Inspector'),
('Station House Officer (SHO)'),
('Investigating Officer (IO)'),
('Writer'),
('Station Duty Officer'),
('Beat Officer');

INSERT INTO OccupationMaster (occupation_name) VALUES
('Farmer / Agricultural Laborer'),
('Business Owner / Merchant'),
('Software Engineer / IT Professional'),
('Government Employee'),
('Daily Wage Laborer'),
('Student'),
('Homemaker'),
('Unemployed'),
('Other');

INSERT INTO ReligionMaster (religion_name) VALUES
('Hindu'),
('Muslim'),
('Christian'),
('Sikh'),
('Buddhist'),
('Jain'),
('Other');

INSERT INTO CasteMaster (caste_name) VALUES
('General Category'),
('OBC (Other Backward Classes)'),
('Scheduled Caste (SC)'),
('Scheduled Tribe (ST)');

INSERT INTO CaseCategory (category_name, category_code) VALUES
('FIR', '1'),
('Unnatural Death Report (UDR)', '3'),
('Preliminary Enquiry (PAR)', '4'),
('Zero FIR', '8');

INSERT INTO GravityOffence (gravity_name) VALUES
('Heinous'),
('Serious'),
('Non-Serious');

INSERT INTO CaseStatusMaster (status_name) VALUES
('Under Investigation'),
('Charge Sheeted'),
('Undetected'),
('False Case'),
('Closed'),
('Court Trial Pending'),
('Convicted'),
('Acquitted');

INSERT INTO CrimeHead (crime_head_name) VALUES
('Homicide (Murder)'),
('Theft & Burglary'),
('Crimes Against Women'),
('Crimes Against Children'),
('Cybercrime & Online Fraud'),
('Narcotics (NDPS Act)'),
('Assault & Hurt'),
('Public Order (Rioting)');

INSERT INTO Act (act_name) VALUES
('Indian Penal Code (IPC)'),
('Information Technology Act'),
('POCSO Act'),
('NDPS Act'),
('Dowry Prohibition Act'),
('Arms Act');

-- ==========================================
-- 3. TIER 2 SYSTEM REFERENCE VALUES
-- ==========================================
INSERT INTO Section (section_number, description, act_id) VALUES
('Section 302', 'Punishment for Murder', 1),
('Section 307', 'Attempt to Murder', 1),
('Section 379', 'Punishment for Theft', 1),
('Section 380', 'Theft in Dwelling House', 1),
('Section 354', 'Assault/Criminal force to woman with intent to outrage modesty', 1),
('Section 498A', 'Husband or relative of husband subjecting woman to cruelty', 1),
('Section 143', 'Unlawful Assembly', 1),
('Section 147', 'Punishment for Rioting', 1),
('Section 324', 'Voluntarily causing hurt by dangerous weapons', 1),
('Section 363', 'Punishment for Kidnapping', 1),
('Section 66', 'Computer related offences', 2),
('Section 66D', 'Cheating by personation using computer resources', 2),
('Section 4', 'Penetrative sexual assault (POCSO)', 3),
('Section 8', 'Sexual assault (POCSO)', 3),
('Section 20', 'Punishment for contravention in relation to cannabis (NDPS)', 4),
('Section 22', 'Punishment for contravention in relation to psychotropic substances', 4);

INSERT INTO CrimeSubHead (crime_sub_head_name, crime_head_id) VALUES
('Murder for Gain', 1),
('Murder due to Personal Enmity', 1),
('House Breaking by Night (HBT)', 2),
('Chain Snatching', 2),
('Two-Wheeler Theft', 2),
('Dowry Harassment', 3),
('Outraging Modesty', 3),
('Rape / POCSO Offence', 3),
('Child Kidnapping', 4),
('UPI Payment Fraud', 5),
('Identity Theft & Phishing', 5),
('Possession of Cannabis (Ganja)', 6),
('Drug Trafficking (Synthetic)', 6),
('Assault on Public Servant', 7),
('Grievous Hurt', 7),
('Communal Riot', 8);

-- Courts
INSERT INTO Court (court_name, district_id, state_id, total_cases, pending_cases, disposed_cases) VALUES
('I ACMM, Bengaluru', 1, 1, 500, 300, 200),
('II ACMM, Bengaluru', 1, 1, 400, 250, 150),
('Principal Sessions Court, Mysuru', 3, 1, 200, 120, 80),
('District Sessions Court, Belagavi', 5, 1, 150, 90, 60);


-- =========================================================================
-- 4. PROCEDURAL GENERATION: UNITS, OFFICERS, CASES (500+ CASEMASTER RECORDS)
-- =========================================================================
DO $$
DECLARE
    -- District loops
    d_row RECORD;
    u_idx INT;
    
    -- Station list per district (3 per district)
    station_names TEXT[] := ARRAY['Town PS', 'Rural PS', 'Traffic PS'];
    station_id INT;
    
    -- Ranks
    rank_dgp INT := (SELECT rank_id FROM Rank WHERE rank_name='DGP');
    rank_sp INT := (SELECT rank_id FROM Rank WHERE rank_name='SP');
    rank_pi INT := (SELECT rank_id FROM Rank WHERE rank_name='PI');
    rank_psi INT := (SELECT rank_id FROM Rank WHERE rank_name='PSI');
    rank_pc INT := (SELECT rank_id FROM Rank WHERE rank_name='PC');
    
    -- Designations
    des_sho INT := (SELECT designation_id FROM Designation WHERE designation_name='Station House Officer (SHO)');
    des_io INT := (SELECT designation_id FROM Designation WHERE designation_name='Investigating Officer (IO)');
    
    -- Employee loops
    emp_sho_id INT;
    emp_io_id INT;
    io_kgid INT := 20261000;
    
    -- Coordinates Centroids of Karnataka districts (approximately)
    lat_centroids DOUBLE PRECISION[] := ARRAY[12.9716, 13.0116, 12.2958, 12.9141, 15.8497, 15.3647, 17.3297, 13.3379, 15.1394, 16.8302, 13.9299, 13.0068, 12.5218, 13.3153, 13.3409, 14.8054, 16.1690, 17.9104, 11.9261, 13.4354, 14.1804, 14.4644, 15.4317, 14.7954, 13.1367, 15.3379, 12.2319, 12.5204, 16.2120, 16.7684, 15.2045];
    lng_centroids DOUBLE PRECISION[] := ARRAY[77.5946, 77.5646, 76.6394, 74.8560, 74.4977, 75.1240, 76.8343, 77.1173, 76.9214, 75.7100, 75.5681, 76.1026, 76.8973, 75.7754, 74.7421, 74.5309, 75.6490, 77.5312, 76.9402, 77.7275, 76.4024, 75.9218, 75.7831, 75.4054, 78.1292, 76.1556, 75.7337, 77.2689, 77.3556, 76.8340, 76.3840];
    
    -- Incidents and Cases
    case_idx INT := 1;
    sec_idx INT;
    sh_row RECORD;
    cat_fir INT := (SELECT category_id FROM CaseCategory WHERE category_code='1');
    grav_heinous INT := (SELECT gravity_id FROM GravityOffence WHERE gravity_name='Heinous');
    grav_serious INT := (SELECT gravity_id FROM GravityOffence WHERE gravity_name='Serious');
    grav_non INT := (SELECT gravity_id FROM GravityOffence WHERE gravity_name='Non-Serious');
    
    status_ui INT := (SELECT status_id FROM CaseStatusMaster WHERE status_name='Under Investigation');
    status_cs INT := (SELECT status_id FROM CaseStatusMaster WHERE status_name='Charge Sheeted');
    status_ud INT := (SELECT status_id FROM CaseStatusMaster WHERE status_name='Undetected');
    status_fc INT := (SELECT status_id FROM CaseStatusMaster WHERE status_name='False Case');
    status_cl INT := (SELECT status_id FROM CaseStatusMaster WHERE status_name='Closed');
    
    sel_court INT := 1;
    sel_status INT;
    sel_gravity INT;
    
    cur_lat DOUBLE PRECISION;
    cur_lng DOUBLE PRECISION;
    
    -- Names pools
    first_names TEXT[] := ARRAY['Ananth', 'Basavaraj', 'Chandra', 'Dinesh', 'Eshwar', 'Girish', 'Hari', 'Jagadish', 'Kiran', 'Lokesh', 'Manjunath', 'Naveen', 'Pradeep', 'Raghu', 'Suresh', 'Umesh', 'Vinay', 'Yogesh', 'Shaila', 'Prema', 'Kavitha', 'Roopa', 'Sunitha', 'Lakshmi', 'Tejaswini'];
    last_names TEXT[] := ARRAY['Patil', 'Gowda', 'Shetty', 'Nayak', 'Deshpande', 'Hegde', 'Adiga', 'Kulkarni', 'Bhat', 'Rao', 'Swamy', 'Prasad', 'Kumar', 'Dev', 'Murthy', 'Joshi', 'Angadi', 'Reddy'];
    
    -- Complainant particulars
    comp_name TEXT;
    vic_name TEXT;
    acc_name TEXT;
    
    -- Audit loops variables
    i INT;
    j INT;
    k INT;
BEGIN

    -- 1. Create Police Stations (Unit) across all 31 districts
    FOR d_row IN SELECT * FROM District LOOP
        -- For each district, insert 3 Police Stations
        FOR u_idx IN 1..3 LOOP
            INSERT INTO Unit (unit_name, unit_type_id, district_id, state_id, officer_count, performance_score, solved_count, pending_count, total_firs)
            VALUES (
                d_row.district_name || ' ' || station_names[u_idx],
                6, -- Police Station type
                d_row.district_id,
                1,
                25 + u_idx * 5,
                75 + (d_row.district_id % 20) + u_idx,
                90 + u_idx * 15,
                20 + u_idx * 5,
                110 + u_idx * 20
            ) RETURNING unit_id INTO station_id;
            
            -- 2. Insert Employees (SHO & IO) for this Station
            io_kgid := io_kgid + 1;
            INSERT INTO Employee (kgid, name, rank_id, designation_id, district_id, unit_id, dob, appointment_date, registered_fir_count, investigation_count, conviction_rate)
            VALUES (
                io_kgid::TEXT,
                'Shri ' || first_names[1 + (io_kgid % 24)] || ' ' || last_names[1 + (io_kgid % 17)],
                rank_pi,
                6, -- SHO
                d_row.district_id,
                station_id,
                '1985-06-15'::DATE - (io_kgid % 3000),
                '2010-01-10'::DATE + (io_kgid % 1500),
                50,
                20,
                75 + (io_kgid % 20)
            ) RETURNING employee_id INTO emp_sho_id;
            
            io_kgid := io_kgid + 1;
            INSERT INTO Employee (kgid, name, rank_id, designation_id, district_id, unit_id, dob, appointment_date, registered_fir_count, investigation_count, conviction_rate)
            VALUES (
                io_kgid::TEXT,
                'Smt/Shri ' || first_names[1 + (io_kgid % 24)] || ' ' || last_names[1 + (io_kgid % 17)],
                rank_psi,
                7, -- IO
                d_row.district_id,
                station_id,
                '1990-04-12'::DATE - (io_kgid % 3000),
                '2015-08-20'::DATE + (io_kgid % 1500),
                80,
                45,
                70 + (io_kgid % 25)
            ) RETURNING employee_id INTO emp_io_id;
            
        END LOOP;
    END LOOP;

    -- 3. Procedurally generate 500 CaseMaster records (distributed across units/districts)
    FOR i IN 1..500 LOOP
        -- Select a station/district combination from Unit
        SELECT * INTO d_row FROM Unit ORDER BY random() LIMIT 1;
        
        -- Select active IO at this unit
        SELECT employee_id INTO emp_io_id FROM Employee WHERE unit_id = d_row.unit_id LIMIT 1;
        
        -- Select a crime head and corresponding sub-head
        SELECT * INTO sh_row FROM CrimeSubHead ORDER BY random() LIMIT 1;
        
        -- Distribute Statuses (~40% UI, ~35% CS, ~10% UD, ~5% FC, ~10% CL)
        IF i % 10 IN (0, 1, 2, 3) THEN
            sel_status := status_ui;
        ELSIF i % 10 IN (4, 5, 6) THEN
            sel_status := status_cs;
        ELSIF i % 10 = 7 THEN
            sel_status := status_ud;
        ELSIF i % 10 = 8 THEN
            sel_status := status_fc;
        ELSE
            sel_status := status_cl;
        END IF;

        -- Gravity assignment
        IF sh_row.crime_head_id IN (1, 3, 4, 6) THEN
            sel_gravity := grav_heinous;
        ELSIF sh_row.crime_head_id IN (2, 7) THEN
            sel_gravity := grav_serious;
        ELSE
            sel_gravity := grav_non;
        END IF;

        -- Coordinates within boundaries
        cur_lat := lat_centroids[1 + (d_row.district_id % 31)] + (random() * 0.08 - 0.04);
        cur_lng := lng_centroids[1 + (d_row.district_id % 31)] + (random() * 0.08 - 0.04);

        -- Court
        SELECT court_id INTO sel_court FROM Court WHERE district_id = d_row.district_id LIMIT 1;
        IF sel_court IS NULL THEN
            sel_court := 1;
        END IF;

        -- Generate FIR Details
        INSERT INTO CaseMaster (
            crime_no, case_no, crime_registered_date, incident_date, employee_id, unit_id, district_id,
            category_id, gravity_id, crime_head_id, crime_sub_head_id, status_id, court_id,
            latitude, longitude, brief_facts
        ) VALUES (
            'FIR/0' || d_row.district_id || '0' || d_row.unit_id || '/2026/' || (1000 + i),
            'CC/0' || d_row.district_id || '/2026/' || (5000 + i),
            '2026-01-01 10:00:00+05:30'::TIMESTAMPTZ + (i * INTERVAL '4 hours'),
            '2026-01-01 02:00:00+05:30'::TIMESTAMPTZ + (i * INTERVAL '4 hours'),
            emp_io_id,
            d_row.unit_id,
            d_row.district_id,
            cat_fir,
            sel_gravity,
            sh_row.crime_head_id,
            sh_row.crime_sub_head_id,
            sel_status,
            sel_court,
            cur_lat,
            cur_lng,
            'The complainant reported an incident related to ' || lower(sh_row.crime_sub_head_name) || 
            ' occurring within the jurisdiction of ' || d_row.unit_name || '. Preliminary verification complete. Evidence gathered.'
        ) RETURNING case_id INTO case_idx;

        -- 4. Complainants (1 per case)
        comp_name := first_names[1 + (i % 25)] || ' ' || last_names[1 + (i % 18)];
        INSERT INTO ComplainantDetails (case_id, name, age, gender, religion_id, caste_id, occupation_id, address, mobile)
        VALUES (
            case_idx,
            comp_name,
            25 + (i % 50),
            CASE WHEN i % 2 = 0 THEN 'Female'::VARCHAR ELSE 'Male'::VARCHAR END,
            1 + (i % 6),
            1 + (i % 4),
            1 + (i % 8),
            'House #' || (i % 200) || ', Main Road, ' || d_row.unit_name || ' Sector',
            '98450' || (10000 + i)::TEXT
        );

        -- 5. Victims (1 per case on Homicide/Women/Assaults)
        IF sh_row.crime_head_id IN (1, 3, 4, 7) THEN
            vic_name := first_names[1 + ((i + 3) % 25)] || ' ' || last_names[1 + ((i + 5) % 18)];
            INSERT INTO Victim (case_id, name, age, gender, religion_id, caste_id, occupation_id, injury_type, address)
            VALUES (
                case_idx,
                vic_name,
                18 + (i % 45),
                CASE WHEN sh_row.crime_head_id = 3 THEN 'Female'::VARCHAR ELSE (CASE WHEN i % 3 = 0 THEN 'Female'::VARCHAR ELSE 'Male'::VARCHAR END) END,
                1 + (i % 6),
                1 + (i % 4),
                1 + (i % 8),
                CASE WHEN sh_row.crime_head_id = 1 THEN 'Fatal'::VARCHAR ELSE 'Grievous'::VARCHAR END,
                'Residing at Cross lane, ' || d_row.unit_name
            );
        END IF;

        -- 6. Accused (1-2 per case)
        FOR k IN 1..(1 + (i % 2)) LOOP
            acc_name := first_names[1 + ((i * k + 8) % 25)] || ' alias ' || last_names[1 + ((i * k + 12) % 18)];
            INSERT INTO Accused (case_id, name, age, gender, religion_id, caste_id, occupation_id, arrest_status, is_repeat_offender, risk_score, prior_cases_count)
            VALUES (
                case_idx,
                acc_name,
                20 + (i * k % 40),
                'Male',
                1 + (i * k % 6),
                1 + (i * k % 4),
                1 + (i * k % 8),
                CASE WHEN sel_status = status_ui THEN 'Absconding'::VARCHAR ELSE 'Arrested'::VARCHAR END,
                CASE WHEN i % 5 = 0 THEN TRUE ELSE FALSE END,
                30 + (i % 70),
                CASE WHEN i % 5 = 0 THEN 2 + (i % 5) ELSE 0 END
            ) RETURNING accused_id INTO sec_idx;

            -- 7. If Accused is Arrested (status CS/CL/Closed), insert ArrestSurrender record
            IF sel_status IN (status_cs, status_cl) THEN
                INSERT INTO ArrestSurrender (
                    accused_id, case_id, arrest_date, arrest_place, employee_id, court_produced_date,
                    bail_granted, state_id, district_id, unit_id, court_id
                ) VALUES (
                    sec_idx,
                    case_idx,
                    '2026-01-02 08:00:00+05:30'::TIMESTAMPTZ + (i * INTERVAL '4 hours'),
                    'Toll Checkpoint, near ' || d_row.unit_name,
                    emp_io_id,
                    ('2026-01-03'::DATE + (i * INTERVAL '4 hours')::INTERVAL)::DATE,
                    CASE WHEN i % 3 = 0 THEN TRUE ELSE FALSE END,
                    1,
                    d_row.district_id,
                    d_row.unit_id,
                    sel_court
                );
            END IF;
        END LOOP;

        -- 8. Act & Section Associations (IPC / Act mapped to the crime heads)
        IF sh_row.crime_head_id = 1 THEN -- Homicide
            INSERT INTO ActSectionAssociation (case_id, act_id, section_id) VALUES (case_idx, 1, 1); -- Section 302
        ELSIF sh_row.crime_head_id = 2 THEN -- Theft
            INSERT INTO ActSectionAssociation (case_id, act_id, section_id) VALUES (case_idx, 1, 3); -- Section 379
        ELSIF sh_row.crime_head_id = 3 THEN -- Crimes against Women
            INSERT INTO ActSectionAssociation (case_id, act_id, section_id) VALUES (case_idx, 1, 6); -- Section 498A
        ELSIF sh_row.crime_head_id = 5 THEN -- Cybercrime
            INSERT INTO ActSectionAssociation (case_id, act_id, section_id) VALUES (case_idx, 2, 11); -- Section 66D
        ELSE
            INSERT INTO ActSectionAssociation (case_id, act_id, section_id) VALUES (case_idx, 1, 9); -- Section 324
        END IF;

        -- 9. Chargesheet details for CS / UD / FC cases
        IF sel_status = status_cs THEN
            INSERT INTO ChargesheetDetails (
                case_id, chargesheet_no, chargesheet_date, is_false_case, is_undetected_case, final_report_type, ipc_sections_applied, employee_id
            ) VALUES (
                case_idx,
                'CS/KSP/0' || d_row.unit_id || '/2026/' || (100 + i),
                ('2026-02-15'::DATE + (i * INTERVAL '2 hours')::INTERVAL)::DATE,
                FALSE,
                FALSE,
                'Charge Sheet',
                'IPC Section 302 / 379',
                emp_io_id
            );
        ELSIF sel_status = status_ud THEN
            INSERT INTO ChargesheetDetails (
                case_id, chargesheet_no, chargesheet_date, is_false_case, is_undetected_case, final_report_type, ipc_sections_applied, employee_id
            ) VALUES (
                case_idx,
                'FR-UN/KSP/0' || d_row.unit_id || '/2026/' || (100 + i),
                ('2026-02-15'::DATE + (i * INTERVAL '2 hours')::INTERVAL)::DATE,
                FALSE,
                TRUE,
                'C-Report',
                'None (Undetected)',
                emp_io_id
            );
        ELSIF sel_status = status_fc THEN
            INSERT INTO ChargesheetDetails (
                case_id, chargesheet_no, chargesheet_date, is_false_case, is_undetected_case, final_report_type, ipc_sections_applied, employee_id
            ) VALUES (
                case_idx,
                'FR-FL/KSP/0' || d_row.unit_id || '/2026/' || (100 + i),
                ('2026-02-15'::DATE + (i * INTERVAL '2 hours')::INTERVAL)::DATE,
                TRUE,
                FALSE,
                'B-Report',
                'None (Fabricated)',
                emp_io_id
            );
        END IF;

    END LOOP;

END $$;

COMMIT;


-- ==========================================
-- 5. VERIFICATION BLOCK
-- ==========================================
SELECT 'State' AS table_name, COUNT(*) FROM State
UNION ALL SELECT 'District', COUNT(*) FROM District
UNION ALL SELECT 'UnitType', COUNT(*) FROM UnitType
UNION ALL SELECT 'Rank', COUNT(*) FROM Rank
UNION ALL SELECT 'Designation', COUNT(*) FROM Designation
UNION ALL SELECT 'Unit', COUNT(*) FROM Unit
UNION ALL SELECT 'Employee', COUNT(*) FROM Employee
UNION ALL SELECT 'CaseMaster', COUNT(*) FROM CaseMaster
UNION ALL SELECT 'ComplainantDetails', COUNT(*) FROM ComplainantDetails
UNION ALL SELECT 'Victim', COUNT(*) FROM Victim
UNION ALL SELECT 'Accused', COUNT(*) FROM Accused
UNION ALL SELECT 'ArrestSurrender', COUNT(*) FROM ArrestSurrender
UNION ALL SELECT 'ChargesheetDetails', COUNT(*) FROM ChargesheetDetails;
