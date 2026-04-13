CREATE DATABASE IF NOT EXISTS crisismap;
USE crisismap;

DROP TABLE IF EXISTS emergency_services;
DROP TABLE IF EXISTS users;

CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS emergency_services (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  type VARCHAR(50) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(50) NOT NULL,
  address TEXT NOT NULL,
  lat DECIMAL(10, 8) NOT NULL,
  lng DECIMAL(11, 8) NOT NULL
);

TRUNCATE TABLE emergency_services;

-- ─────────────────────────────────────────────────────────────────────────────
-- MEDICAL (Hospitals)
-- Replace each email with the hospital's actual contact email
-- ─────────────────────────────────────────────────────────────────────────────
INSERT INTO emergency_services (name, type, email, phone, address, lat, lng) VALUES
('Sassoon General Hospital',      'Medical', 'sassoon.emergency@pune.gov.in',       '020-26128000', 'Near Pune Railway Station, Pune 411001', 18.5150, 73.8553),
('Ruby Hall Clinic',              'Medical', 'emergency@rubyhall.com',              '020-66455555', 'Sassoon Road, Pune 411001',              18.5230, 73.8760),
('KEM Hospital Pune',             'Medical', 'vedijabondar@gmail.com',           '020-26128000', 'Rasta Peth, Pune 411011',               18.5195, 73.8620),
('Deenanath Mangeshkar Hospital', 'Medical', 'vedijabondar27@gmail.com', '020-49150000', 'Erandwane, Pune 411004', 18.5120, 73.8330);

-- ─────────────────────────────────────────────────────────────────────────────
-- POLICE (Police Stations)
-- Replace each email with the station's actual contact email
-- ─────────────────────────────────────────────────────────────────────────────
INSERT INTO emergency_services (name, type, email, phone, address, lat, lng) VALUES
('Pune City Police HQ',     'Police', 'punecityhq@punepolice.gov.in',    '020-26122880', 'Shivajinagar, Pune 411005',       18.5308, 73.8474),
('Lashkar Police Station',  'Police', 'lashkar.ps@punepolice.gov.in',    '020-26128103', 'Lashkar, Pune 411001',            18.5180, 73.8570),
('Deccan Police Station',   'Police', 'hrishitaghorpade01@gmail.com',     '020-25533333', 'Deccan Gymkhana, Pune 411004',   18.5145, 73.8410),
('Hadapsar Police Station', 'Police', 'hadapsar.ps@punepolice.gov.in',   '020-26879100', 'Hadapsar, Pune 411028',           18.5094, 73.9340);

-- ─────────────────────────────────────────────────────────────────────────────
-- FIRE (Fire Brigades)
-- Replace each email with the station's actual contact email
-- ─────────────────────────────────────────────────────────────────────────────
INSERT INTO emergency_services (name, type, email, phone, address, lat, lng) VALUES
('Pune Fire Brigade HQ',  'Fire', 'hq@punefirebrigade.gov.in',       '101', 'Bajirao Road, Pune 411002',            18.5204, 73.8567),
('Kothrud Fire Station',  'Fire', 'kothrud@punefirebrigade.gov.in',  '101', 'Kothrud, Pune 411029',                 18.5040, 73.8080),
('Hadapsar Fire Station', 'Fire', 'hadapsar@punefirebrigade.gov.in', '101', 'Hadapsar, Pune 411028',                18.5010, 73.9250),
('Pimpri Fire Station',   'Fire', 'pimpri@punefirebrigade.gov.in',   '101', 'Pimpri-Chinchwad, Pune 411018',       18.6220, 73.8070);

-- ─────────────────────────────────────────────────────────────────────────────
-- ACCIDENT (Highway Patrol / Rescue)
-- Replace each email with the unit's actual contact email
-- ─────────────────────────────────────────────────────────────────────────────
INSERT INTO emergency_services (name, type, email, phone, address, lat, lng) VALUES
('Pune Highway Patrol Unit',   'Accident', 'highway.patrol@punepolice.gov.in', '108', 'Pune-Mumbai Expressway Toll',            18.5800, 73.8100),
('Yerawada Accident Response', 'Accident', 'yerawada.rescue@pune108.gov.in',   '108', 'Yerawada, Pune 411006',                  18.5530, 73.8920),
('Hinjewadi Traffic Police',   'Accident', 'hinjewadi.tp@punepolice.gov.in',   '108', 'Hinjewadi IT Park Road, Pune 411057',   18.5900, 73.7380),
('Solapur Road Rescue Unit',   'Accident', 'solapurrd.rescue@pune108.gov.in',  '108', 'Hadapsar, Solapur Road, Pune 411028',   18.4880, 73.9460);

-- ─────────────────────────────────────────────────────────────────────────────
-- EARTHQUAKE (Disaster Relief)
-- Replace each email with the agency's actual contact email
-- ─────────────────────────────────────────────────────────────────────────────
INSERT INTO emergency_services (name, type, email, phone, address, lat, lng) VALUES
('Pune Disaster Mgmt Centre', 'Earthquake', 'dmc@pmcpune.gov.in',         '112', 'PMC Building, Shivajinagar, Pune 411005', 18.5300, 73.8490),
('NDRF Camp Pune',            'Earthquake', 'ndrf.pune@ndrf.gov.in',       '112', 'Talegaon Dabhade, Pune 410506',           18.7280, 73.6700),
('Civil Defence HQ Pune',     'Earthquake', 'civildefence@pune.gov.in',    '112', 'Camp Area, Pune 411001',                  18.5170, 73.8710),
('SDRF Pimpri Unit',          'Earthquake', 'sdrf.pimpri@maharashtra.gov.in','112','Pimpri-Chinchwad, Pune 411018',           18.6270, 73.7980);

-- ─────────────────────────────────────────────────────────────────────────────
-- FIGHTING (Riot / Rapid Action)
-- Replace each email with the unit's actual contact email
-- ─────────────────────────────────────────────────────────────────────────────
INSERT INTO emergency_services (name, type, email, phone, address, lat, lng) VALUES
('Pune RAF Rapid Action Force', 'Fighting', 'raf.pune@punepolice.gov.in',          '100', '44 RAF Camp, Pune 411001',         18.5400, 73.8500),
('Shivajinagar Quick Response', 'Fighting', 'shivajinagar.qr@punepolice.gov.in',   '100', 'Shivajinagar, Pune 411005',        18.5285, 73.8460),
('Khadki Armed Police Unit',    'Fighting', 'khadki.armed@punepolice.gov.in',      '100', 'Khadki, Pune 411003',              18.5642, 73.8466),
('Bibwewadi Rapid Response',    'Fighting', 'bibwewadi.rr@punepolice.gov.in',      '100', 'Bibwewadi, Pune 411037',           18.4790, 73.8530);
