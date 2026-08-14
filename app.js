(() => {
  "use strict";

  const STORAGE_KEYS = {
    chat: "seva-saathi-chat",
    history: "seva-saathi-triage-history",
    profile: "seva-saathi-profile",
    checklist: "seva-saathi-prevention-checklist",
    activity: "seva-saathi-activity",
    language: "seva-saathi-language"
  };

  const DISEASES = [
  {
    "id": "flu",
    "name": "Flu (Influenza)",
    "aliases": [
      "flu influenza",
      "flu"
    ],
    "category": "Infectious & Parasitic",
    "icon": "pulmonology",
    "tone": "rose",
    "summary": "Acute viral respiratory infection caused by influenza viruses A and B attacking the upper and lower respiratory tract.",
    "symptoms": [
      "Sudden high fever (100°F - 104°F) with chills",
      "Severe generalized body aches and myalgia",
      "Profound fatigue and weakness lasting 1-2 weeks",
      "Dry persistent cough and sore throat",
      "Runny or congested nose and headache"
    ],
    "prevention": "Annual Influenza Vaccine (Flu Shot) prior to peak flu season Frequent hand washing with soap for at least 20 seconds Avoiding close contact with symptomatic individuals Covering coughs and sneezes with elbow or tissue",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Antivirals: Oseltamivir, Baloxavir Marboxil (Xofluza single dose) Antipyretics: Paracetamol, Ibuprofen Supportive Cure: Aggressive oral hydration (ORS, warm broths), room humidification, and bed rest",
    "warning": "Difficulty breathing, chest pressure, persistent dizziness, confusion, or bluish lips."
  },
  {
    "id": "covid-19",
    "name": "COVID-19",
    "aliases": [
      "covid 19",
      "covid",
      "coronavirus"
    ],
    "category": "Infectious & Parasitic",
    "icon": "coronavirus",
    "tone": "rose",
    "summary": "Contagious respiratory syndrome caused by the SARS-CoV-2 coronavirus causing mild to severe multi-organ dysfunction.",
    "symptoms": [
      "Fever, chills, and persistent dry cough",
      "Shortness of breath or difficulty breathing (dyspnea)",
      "Loss of taste (ageusia) or smell (anosmia)",
      "Severe fatigue, muscle or body aches, and sore throat",
      "Nasal congestion, headache, nausea, or diarrhea"
    ],
    "prevention": "COVID-19 primary vaccination series and booster doses (mRNA / Viral Vector) Wearing well-fitted high-filtration masks (N95/KN95) in crowded indoor spaces Ensuring proper ventilation and cross-air flow in closed rooms Physical distancing and practicing strict hand hygiene",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Antivirals: Paxlovid, Remdesivir for hospitalized patients, Molnupiravir Anti-inflammatory: Dexamethasone in patients requiring supplemental oxygen Symptomatic: Paracetamol for fever, saline nasal sprays, prone positioning to improve oxygenation",
    "warning": "SpO2 < 94%, persistent pain or pressure in chest, new confusion, or cyanosis."
  },
  {
    "id": "malaria",
    "name": "Malaria",
    "aliases": [
      "malaria"
    ],
    "category": "Infectious & Parasitic",
    "icon": "pest_control",
    "tone": "rose",
    "summary": "Life-threatening protozoan infection caused by Plasmodium parasites (P. falciparum, P. vivax) transmitted via female Anopheles mosquitoes.",
    "symptoms": [
      "Cyclic high fever with paroxysms every 48-72 hours",
      "Severe shaking chills and rigors",
      "Profuse drenching sweating following fever drop",
      "Intense headache, nausea, vomiting, and muscle pain",
      "Profound fatigue, anemia, and splenomegaly"
    ],
    "prevention": "Mosquito repellents containing DEET (20-30%) or Picaridin Insecticide-treated bed nets (ITNs / LLINs) during sleeping Elimination of standing water and mosquito breeding habitats Malaria vaccines (RTS,S or R21) in designated high-risk pediatric zones Chemoprophylaxis for travelers (Atovaquone-Proguanil, Doxycycline)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "P. falciparum: Artemisinin-based Combination Therapy (ACT / Artemether-Lumefantrine / Artesunate-Sulfadoxine) P. vivax: Chloroquine followed by Primaquine Severe Malaria: Artesunate",
    "warning": "Altered sensorium (cerebral malaria), jaundice, oliguria, severe anemia, black-colored urine."
  },
  {
    "id": "tuberculosis",
    "name": "Tuberculosis (TB)",
    "aliases": [
      "tuberculosis tb",
      "tuberculosis",
      "tb"
    ],
    "category": "Infectious & Parasitic",
    "icon": "air",
    "tone": "rose",
    "summary": "Chronic bacterial infection caused by Mycobacterium tuberculosis, primarily attacking pulmonary lung parenchyma and extrapulmonary organs.",
    "symptoms": [
      "Persistent cough lasting > 3 weeks (often with sputum or hemoptysis/blood)",
      "Unexplained significant weight loss and anorexia",
      "Drenching night sweats and low-grade evening fever",
      "Pleuritic chest pain and shortness of breath",
      "Chronic fatigue and malaise"
    ],
    "prevention": "BCG Vaccine at birth for infants in endemic regions Wearing N95 particulate respirators around active infectious patients Ensuring maximum natural ventilation and sunlight in living spaces Latent TB infection screening and prophylactic Isoniazid preventive therapy (IPT)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "First-line -Drug Intensive Phase: Isoniazid (H), Rifampicin (R), Pyrazinamide (Z), Ethambutol (E) (FDC weight-banded daily) Continuation Phase: Isoniazid, Rifampicin, Ethambutol (HRE) Adjuvant: Pyridoxine to prevent INH-induced peripheral neuropathy",
    "warning": "Massive hemoptysis (>200ml blood in sputum), sudden severe respiratory failure, jaundice."
  },
  {
    "id": "cholera",
    "name": "Cholera",
    "aliases": [
      "cholera"
    ],
    "category": "Infectious & Parasitic",
    "icon": "water_drop",
    "tone": "rose",
    "summary": "Acute secretor diarrheal disease caused by ingestion of food or water contaminated with Vibrio cholerae (serogroups O1/O139).",
    "symptoms": [
      "Profuse, painless watery diarrhea (\"rice-water stools\")",
      "Rapid, life-threatening dehydration and hypovolemic shock",
      "Severe painful muscle cramps in legs and abdomen (electrolyte depletion)",
      "Persistent vomiting, extreme thirst, and sunken eyes",
      "Dry mucous membranes, loss of skin turgor (washerwoman skin)"
    ],
    "prevention": "Consuming only boiled, filtered, or chlorinated drinking water Safe sanitary disposal of sewage and avoiding open defecation Strict hand hygiene with soap before eating and food preparation Oral Cholera Vaccines (Dukoral, Shanchol, Euvichol-Plus) in endemic/outbreak settings",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Immediate Rehydration: Oral Rehydration Salts (ORS) solution continuously for mild/moderate dehydration Severe Dehydration: Rapid Infusion of Ringer’s Lactate Antibiotics (shortens illness duration): Single-dose Doxycycline or Azithromycin Zinc Supplementation: daily for in children under",
    "warning": "Anuria (no urine output >6 hours), weak or absent radial pulse, lethargy, stupor, or coma."
  },
  {
    "id": "typhoid",
    "name": "Typhoid Fever",
    "aliases": [
      "typhoid fever",
      "typhoid"
    ],
    "category": "Infectious & Parasitic",
    "icon": "thermostat",
    "tone": "rose",
    "summary": "Systemic enteric bacterial infection caused by Salmonella enterica serovar Typhi transmitted via contaminated food and water.",
    "symptoms": [
      "Sustained high fever rising in a classic \"step-ladder\" pattern (up to 104°F)",
      "Severe headache, generalized malaise, and weakness",
      "Abdominal pain, distension, hepatosplenomegaly",
      "Faint \"rose spots\" maculopapular rash on chest and abdomen",
      "Constipation in early stage followed by \"pea-soup\" diarrhea"
    ],
    "prevention": "Typhoid Conjugate Vaccine (TCV / Typbar-TCV) or oral Ty21a vaccine Drinking strictly safe bottled, boiled, or chlorinated water Avoiding raw, unpeeled street vegetables, fruits, and unpasteurized juices Rigorous hand washing with soap before handling food",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Antibiotics: Ceftriaxone or Oral Azithromycin or Ciprofloxacin (if susceptible) Hydration & Nutrition: High-calorie, easily digestible soft bland diet and electrolyte fluids Antipyretics: Paracetamol for fever management",
    "warning": "Sudden severe abdominal pain with rigidity (intestinal perforation), GI bleeding, or delirium."
  },
  {
    "id": "ebola",
    "name": "Ebola Virus Disease (EVD)",
    "aliases": [
      "ebola virus disease evd",
      "ebola"
    ],
    "category": "Infectious & Parasitic",
    "icon": "biotech",
    "tone": "rose",
    "summary": "Severe, often fatal hemorrhagic viral disease caused by Filoviruses, characterized by multi-organ failure and internal/external bleeding.",
    "symptoms": [
      "Sudden onset of fever, intense weakness, and severe muscle pain",
      "Sore throat, headache, and conjunctival injection",
      "Vomiting, diarrhea, and widespread maculopapular rash",
      "Impaired kidney and liver function",
      "Internal and external hemorrhaging (bleeding gums, bloody stool, hematemesis)"
    ],
    "prevention": "Ebola Vaccine (Ervebo / rVSV-ZEBOV) for high-risk contacts and healthcare workers Strict barrier nursing with full PPE (impermeable suits, face shields, double gloves) Safe and dignified burial protocols for deceased victims without direct contact Avoiding handling or consumption of wild bushmeat and bats",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Specific Monoclonal Antibodies: Inmazeb (mixture of atoltivimab, maftivimab, odesivimab) or Ebanga (ansuvimab-zykw) Aggressive Supportive Therapy: Intensive fluid replacement, electrolyte stabilization, renal dialysis Blood and plasma transfusions, mechanical ventilation, and hemodynamic support",
    "warning": "Active uncontrolled hemorrhage, profound shock, anuria, or encephalopathy."
  },
  {
    "id": "mpox",
    "name": "Mpox (Monkeypox)",
    "aliases": [
      "mpox monkeypox",
      "mpox"
    ],
    "category": "Infectious & Parasitic",
    "icon": "vaccines",
    "tone": "rose",
    "summary": "Zoonotic Orthopoxvirus infection resulting in characteristic vesicular-pustular cutaneous lesions and prominent lymphadenopathy.",
    "symptoms": [
      "Characteristic blistering rash evolving from macules to papules, vesicles, pustules, and crusts",
      "Marked lymphadenopathy (swollen lymph nodes in neck, groin, axilla)",
      "Fever, chills, headache, and severe exhaustion",
      "Muscle aches and backache",
      "Painful lesions on palms, soles, face, oral mucosa, and genital regions"
    ],
    "prevention": "Mpox / Smallpox Vaccines (JYNNEOS / Modified Vaccinia Ankara, LC16m8) Avoiding close skin-to-skin or sexual contact with individuals who have a rash Sanitizing contaminated clothing, towels, bedding, and utensils Healthcare workers wearing standard PPE with N95 masks during clinical evaluations",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Antiviral Therapy: Tecovirimat for severe disease or immunocompromised individuals Topical Care: Calamine lotion, warm sitz baths, chlorhexidine washes to prevent secondary bacterial superinfections Analgesics: Paracetamol or NSAIDs for systemic pain and painful mucosal lesions",
    "warning": "Lesions near or in the eye (corneal ulceration risk), respiratory distress, or secondary sepsis."
  },
  {
    "id": "rabies",
    "name": "Rabies",
    "aliases": [
      "rabies"
    ],
    "category": "Infectious & Parasitic",
    "icon": "pets",
    "tone": "rose",
    "summary": "Acute fatal viral encephalomyelitis caused by Lyssavirus transmitted through saliva of infected mammals (dogs, bats, monkeys).",
    "symptoms": [
      "Fever, headache, and tingling/paresthesia at the bite site",
      "Excessive hypersalivation and painful involuntary pharyngeal muscle spasms",
      "Hydrophobia (intense fear of water triggered by swallowing spasms)",
      "Aerophobia (fear of drafts of air), extreme agitation, confusion",
      "Paralysis progressing to coma and terminal respiratory arrest"
    ],
    "prevention": "Mass vaccination of domestic dogs and cats Avoiding contact with stray, aggressive, or wild animals Immediate wound toilet: Washing bite wounds vigorously with soap and running water for 15 minutes Immediate Post-Exposure Prophylaxis (PEP) before clinical onset",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "POST-EXPOSURE PROTOCOL: Anti-Rabies Vaccine (ARV): Intramuscular/Intradermal series on Rabies Immune Globulin: Infiltrated into and around the wound margins on Once clinical encephalitic symptoms manifest, the disease is nearly % fatal (Milwauke protocol / palliative sedation)",
    "warning": "Any category III animal bite (broken skin, blood, or mucosal contact) requires emergency PEP."
  },
  {
    "id": "tetanus",
    "name": "Tetanus (Lockjaw)",
    "aliases": [
      "tetanus lockjaw",
      "tetanus"
    ],
    "category": "Infectious & Parasitic",
    "icon": "lock",
    "tone": "rose",
    "summary": "Acute neurotoxin-mediated disease caused by Clostridium tetani spores contaminating deep wounds and producing tetanospasmin.",
    "symptoms": [
      "Trismus (jaw stiffness / \"lockjaw\" - inability to open mouth)",
      "Risus sardonicus (characteristic persistent sardonic facial grimace)",
      "Painful generalized muscle spasms and opisthotonos (arched back)",
      "Dysphagia (difficulty swallowing) and laryngospasm",
      "Autonomic nervous system instability (labile BP, tachycardia, sweating)"
    ],
    "prevention": "Universal primary immunization with DTaP / Pentavalent vaccine in childhood Tetanus toxoid / Td / Tdap booster shot every 10 years and during pregnancy Prompt, meticulous surgical wound debridement and cleaning of dirty/puncture wounds Tetanus toxoid booster + TIG for tetanus-prone contaminated wounds",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Neutralization of Unbound Toxin: Human Tetanus Immune Globulin Antibiotic Eradication: Metronidazole or Penicillin Spasm Control: Benzodiazepines (Diazepam / Midazolam infusions), Magnesium sulfate Airway Protection: Early tracheostomy or mechanical ventilation in severe spasms",
    "warning": "Laryngospasm, asphyxiation, severe autonomic storm, or respiratory muscle exhaustion."
  },
  {
    "id": "hiv",
    "name": "HIV/AIDS",
    "aliases": [
      "hiv aids",
      "hiv"
    ],
    "category": "Infectious & Parasitic",
    "icon": "shield_moon",
    "tone": "rose",
    "summary": "Retroviral infection caused by Human Immunodeficiency Virus destroying CD4+ T-lymphocytes leading to acquired immunodeficiency syndrome.",
    "symptoms": [
      "Acute retroviral syndrome: fever, lymphadenopathy, pharyngitis, maculopapular rash",
      "Prolonged asymptomatic clinical latency stage (years)",
      "Advanced AIDS: profound weight loss (\"wasting syndrome\")",
      "Chronic diarrhea, recurrent oral candidiasis (thrush), hairy leukoplakia",
      "Severe opportunistic infections (Pneumocystis pneumonia, Cryptococcal meningitis, Tuberculosis)"
    ],
    "prevention": "Pre-Exposure Prophylaxis (PrEP / Tenofovir + Emtricitabine) for high-risk individuals Post-Exposure Prophylaxis (PEP) within 72 hours of high-risk exposure for 28 days Consistent and correct use of latex barrier methods (condoms) Universal harm reduction needle-syringe exchange programs Prevention of Mother-to-Child Transmission (PMTCT) with maternal ART",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Antiretroviral therapy is used to suppress HIV and prevent complications; a specialist selects the regimen and monitors viral load and CD4 counts.",
    "warning": "High fever with severe headache and neck stiffness, severe hypoxemia, or altered mental status."
  },
  {
    "id": "dengue",
    "name": "Dengue Fever",
    "aliases": [
      "dengue fever",
      "dengue"
    ],
    "category": "Infectious & Parasitic",
    "icon": "bug_report",
    "tone": "rose",
    "summary": "Mosquito-borne Flavivirus infection transmitted by Aedes aegypti causing breakbone fever and potential plasma leakage shock syndrome.",
    "symptoms": [
      "Sudden onset of high biphasic fever (up to 104°F)",
      "Severe retro-orbital (behind eye) pain and frontal headache",
      "Severe \"breakbone\" arthralgia (joint pain) and myalgia (muscle pain)",
      "Maculopapular or petechial rash appearing 3-5 days into illness",
      "Nausea, vomiting, mild mucosal bleeding (epistaxis, bleeding gums)",
      "WARNING SIGNS OF SEVERE DENGUE: Persistent vomiting, severe abdominal pain, fluid accumulation (ascites, pleural effusion), lethargy, rapid drop in platelets with rising hematocrit"
    ],
    "prevention": "Weekly \"Dry Day\" campaign: Emptying and scrubbing domestic water coolers, flower pots, drums, and tyres Application of larvicides (Temephos 1% EC) in stagnant water collections Use of DEET mosquito repellents, full-sleeved clothing, and window screens Dengue vaccines (Qdenga) in approved endemic regions",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Fluid Replacement Therapy (Cornerstone of cure): Isotonic crystalloids dynamically adjusted based on hematocrit and urine output Antipyretic: PARACETAMOL ONLY Oral Rehydration Solution (ORS), coconut water, and clear fluids during non-critical phase Platelet Transfusion: Indicated ONLY if platelets. / WITH active clinical bleeding",
    "warning": "Cold clammy skin, narrow pulse pressure (<20 mmHg), systolic BP < 90 mmHg, refractory vomiting, or bleeding."
  },
  {
    "id": "polio",
    "name": "Polio (Poliomyelitis)",
    "aliases": [
      "polio poliomyelitis",
      "polio"
    ],
    "category": "Infectious & Parasitic",
    "icon": "accessible",
    "tone": "rose",
    "summary": "Highly infectious enteroviral disease invading the central nervous system and causing irreversible acute flaccid paralysis (AFP).",
    "symptoms": [
      "Initial mild symptoms: fever, fatigue, headache, vomiting, neck stiffness",
      "Severe paralytic form: Rapid onset of asymmetric Acute Flaccid Paralysis (AFP)",
      "Floppy limbs with lost deep tendon reflexes",
      "Severe muscle aches and spasms",
      "Bulbar polio: Paralysis of diaphragm and intercostal muscles leading to respiratory arrest"
    ],
    "prevention": "Universal Childhood Immunization: 1. Oral Poliovirus Vaccine (bOPV drops) given at birth, 6, 10, and 14 weeks 2. Inactivated Poliovirus Vaccine (fractional IPV / fIPV) injections Safe water, environmental sanitation, and strict fecal-oral hygiene",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "No curative antiviral drug exists; cure relies on intensive supportive rehabilitation: Physical Therapy and Active Physiotherapy to preserve muscle tone and joint mobility Orthopedic braces, corrective footwear, and mobility assistive devices Mechanical Ventilation (iron lung / modern ICU ventilators) for bulbar respiratory paralysis",
    "warning": "Sudden limb weakness or paralysis in a child, difficulty swallowing, or respiratory failure."
  },
  {
    "id": "hypertension",
    "name": "Hypertension (High Blood Pressure)",
    "aliases": [
      "hypertension high blood pressure",
      "hypertension",
      "high bp",
      "high blood pressure"
    ],
    "category": "Cardiovascular & Blood",
    "icon": "vital_signs",
    "tone": "red",
    "summary": "Chronic cardiovascular condition where blood exerts persistently elevated hydraulic force against arterial walls (BP >= 140/90 mmHg).",
    "symptoms": [
      "Often entirely asymptomatic (\"The Silent Killer\")",
      "Occipital morning headaches and dizziness in severe elevations",
      "Shortness of breath and chest discomfort during exertion",
      "Nosebleeds (epistaxis), blurred vision, or visual halos",
      "Tinnitus (buzzing or ringing in ears)"
    ],
    "prevention": "Dietary Approaches to Stop Hypertension (DASH Diet): High fruits, vegetables, low saturated fats Dietary sodium restriction (salt < 2 grams or < 1 level teaspoon per day) Regular aerobic exercise (at least 150 minutes of moderate cardio per week) Weight optimization (maintaining BMI 18.5 - 24.9 kg/m2) Complete cessation of tobacco and limiting alcohol consumption",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "First-Line Antihypertensives (Single or Combination Therapy): ACE Inhibitors or ARBs Calcium Channel Blockers Thiazide Diuretics",
    "warning": "Hypertensive Crisis (BP > 180/120 mmHg) with chest pain, shortness of breath, neurological deficit, or severe headache."
  },
  {
    "id": "cad",
    "name": "Coronary Artery Disease (CAD)",
    "aliases": [
      "coronary artery disease cad",
      "cad"
    ],
    "category": "Cardiovascular & Blood",
    "icon": "cardiology",
    "tone": "red",
    "summary": "Atherosclerotic narrowing or occlusion of the coronary arteries supplying oxygenated blood to the myocardium.",
    "symptoms": [
      "Angina pectoris: substernal chest pressure, squeezing, or heaviness",
      "Pain radiating to left shoulder, arm, neck, jaw, or epigastrium during physical exertion or stress",
      "Dyspnea (shortness of breath) upon mild exertion",
      "Unexplained extreme fatigue and diaphoresis (cold sweating)",
      "Palpitations and lightheadedness"
    ],
    "prevention": "Mediterranean / Heart-healthy diet low in saturated and trans fats Strict management of LDL cholesterol, blood sugar (diabetes), and blood pressure Daily 30-45 minutes brisk walking or cardiovascular training Smoking cessation (eliminates endothelial vascular damage) Stress reduction through mindfulness or yoga",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Lipid-Lowering Therapy: High-intensity Statins Antiplatelet Agents: Aspirin and/or Clopidogrel Anti-Anginals: Beta-blockers (Metoprolol, Bisoprolol), Calcium channel blockers, Nitroglycerin sublingual spray Revascularization: Percutaneous Coronary Intervention (PCI / Stenting) or Coronary Artery Bypass Graft (CABG)",
    "warning": "Chest pain lasting >10-15 minutes, unresponsive to rest or nitroglycerin, with sweating and nausea."
  },
  {
    "id": "heart-attack",
    "name": "Heart Attack (Myocardial Infarction)",
    "aliases": [
      "heart attack myocardial infarction",
      "heart attack"
    ],
    "category": "Cardiovascular & Blood",
    "icon": "ecg_heart",
    "tone": "red",
    "summary": "Acute necrosis of myocardial tissue resulting from sudden thrombotic occlusion of a coronary artery (STEMI / NSTEMI).",
    "symptoms": [
      "Crushing, squeezing central chest pain or pressure feeling like an \"elephant on the chest\"",
      "Pain radiating down left arm, into back, neck, jaw, or upper stomach",
      "Sudden shortness of breath (dyspnea) and gasping for air",
      "Profuse cold sweats (diaphoresis) and clammy skin",
      "Severe nausea, vomiting, dizziness, lightheadedness, and impending sense of doom",
      "Atypical presentation in women/diabetics: sudden unexplained fatigue, indigestion, back pain without severe chest pain"
    ],
    "prevention": "Secondary and primary prevention of coronary atherosclerosis Strict control of hypertension, dyslipidemia, diabetes mellitus, and obesity Complete avoidance of tobacco in all forms Adherence to prescribed cardioprotective medications",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "EMERGENCY IMMEDIATE FIRST-AID (Call Ambulance / immediately): Antiplatelet Loading Dose: Chew non-enteric Aspirin + Clopidogrel / Ticagrelor immediately Sublingual Nitroglycerin if systolic BP Definitive Hospital Revascularization: Primary Percutaneous Coronary Intervention (PCI Angioplasty / Stenting) within door-to-balloon time",
    "warning": "Every minute matters; immediate emergency hospital transport required."
  },
  {
    "id": "stroke",
    "name": "Stroke (Cerebrovascular Accident)",
    "aliases": [
      "stroke cerebrovascular accident",
      "stroke"
    ],
    "category": "Cardiovascular & Blood",
    "icon": "neurology",
    "tone": "red",
    "summary": "Sudden neurological deficit caused by cerebrovascular ischemia (85% ischemic stroke) or cerebral hemorrhage (15% hemorrhagic stroke).",
    "symptoms": [
      "BE-FAST SYMPTOMS:",
      "B - Balance: Sudden loss of balance or coordination",
      "E - Eyes: Sudden loss of vision or double vision in one/both eyes",
      "F - Face Drooping: One side of face is numb or droops when smiling",
      "A - Arm Weakness: Weakness or numbness in one arm/leg (cannot hold both arms up)",
      "S - Speech Difficulty: Slurred speech, unable to speak, or difficulty comprehending speech",
      "T - Time to Call Emergency: Note exact time symptoms began",
      "Sudden excruciating explosive \"thunderclap\" headache (hemorrhagic)"
    ],
    "prevention": "Strict control of hypertension (single greatest risk factor for stroke) Screening and anticoagulation for Atrial Fibrillation (AFib) Cholesterol reduction with statins and carotid artery screening Smoking cessation and limiting alcohol intake Regular physical exercise and low-salt diet",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "ACUTE ISCHEMIC STROKE: Thrombolytic Clot-Buster: Alteplase or Tenecteplase administered within of symptom onset Endovascular Mechanical Thrombectomy (clot retrieval catheter) up to for large vessel occlusions Antiplatelet / Anticoagulant: Aspirin, Clopidogrel, or DOAC (Apixaban, Dabigatran for AFib)",
    "warning": "Any acute focal neurological deficit requires immediate code-stroke emergency care."
  },
  {
    "id": "anemia",
    "name": "Anemia (Iron Deficiency & Nutritional)",
    "aliases": [
      "anemia iron deficiency nutritional",
      "anemia"
    ],
    "category": "Cardiovascular & Blood",
    "icon": "bloodtype",
    "tone": "red",
    "summary": "Reduction in total circulating red blood cell mass or hemoglobin concentration impairing systemic oxygen transport.",
    "symptoms": [
      "Profound chronic fatigue, weakness, and exercise intolerance",
      "Pallor of skin, conjunctiva, nailbeds, and oral mucosa",
      "Shortness of breath, dizziness, and rapid or irregular heartbeat (palpitations)",
      "Cold hands and feet and brittle spoon-shaped nails (koilonychia)",
      "Unusual non-food cravings (pica: ice, dirt, chalk, starch)",
      "Angular cheilitis (cracks at corners of mouth) and sore, smooth tongue (glossitis)"
    ],
    "prevention": "Consuming iron-rich foods: green leafy vegetables (spinach, methi), lentils, beans, jaggery, red meat, poultry Combining iron foods with Vitamin C (lemons, amla, oranges) to enhance bioavailability Avoiding drinking tea or coffee with meals (tannins inhibit iron absorption) Prophylactic iron-folic acid supplementation during pregnancy and adolescence (Anemia Mukt Bharat) Routine deworming (Albendazole 400mg bi-annually) to prevent hookworm blood loss",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Oral Iron Therapy: Ferrous Sulfate, Ferrous Ascorbate, or Ferrous Fumarate on an empty stomach Vitamin C co-prescribed to boost intestinal absorption Intravenous Iron: Ferric Carboxymaltose (FCM) or Iron Sucrose for severe anemia or malabsorption Blood Transfusion (Packed RBCs) for hemodynamically unstable severe anemia",
    "warning": "Hemoglobin < 6.0 g/dL with resting chest pain, syncope, or severe dyspnea."
  },
  {
    "id": "leukemia",
    "name": "Leukemia",
    "aliases": [
      "leukemia"
    ],
    "category": "Cardiovascular & Blood",
    "icon": "science",
    "tone": "red",
    "summary": "Malignant hematologic neoplasms characterized by uncontrolled proliferation of abnormal leukemic white blood cells in bone marrow.",
    "symptoms": [
      "Frequent, recurrent, or non-resolving infections and persistent fever",
      "Easy bruising (ecchymoses), petechiae (tiny purple skin spots), frequent nosebleeds (epistaxis), bleeding gums",
      "Severe persistent fatigue, pallor, and weakness",
      "Painless swelling of lymph nodes in neck, armpits, or groin (lymphadenopathy)",
      "Hepatosplenomegaly (enlarged liver/spleen causing abdominal fullness)",
      "Bone and joint pain or tenderness (bone marrow expansion)"
    ],
    "prevention": "No routine lifestyle prevention exists; avoiding high-dose ionizing radiation and industrial chemical solvents (benzene) Smoking cessation (reduces risk of Acute Myeloid Leukemia - AML) Early medical evaluation of unexplained persistent fever, cytopenias, or bleeding",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Systemic Chemotherapy: Induction and consolidation regimens (Cytarabine, Daunorubicin, Vincristine) Targeted Therapies: Tyrosine Kinase Inhibitors (Imatinib / Gleevec, Dasatinib) for BCR-ABL+ Chronic Myeloid Leukemia (CML) Immunotherapy: Monoclonal antibodies (Rituximab, Blinatumomab), CAR-T cell therapy Definitive Curative Option: Allogeneic or Autologous Hematopoietic Stem Cell / Bone Marrow Transplantation",
    "warning": "Neutropenic fever (temperature > 100.4°F with ANC < 500), intracranial hemorrhage, or leukostasis."
  },
  {
    "id": "asthma",
    "name": "Asthma",
    "aliases": [
      "asthma"
    ],
    "category": "Respiratory",
    "icon": "air",
    "tone": "teal",
    "summary": "Chronic inflammatory airway disorder causing bronchial hyperresponsiveness, reversible airflow obstruction, and bronchospasm.",
    "symptoms": [
      "Recurrent wheezing (high-pitched whistling sound during exhalation)",
      "Shortness of breath (dyspnea) and rapid breathing",
      "Chest tightness or feeling of constriction",
      "Chronic coughing, particularly at night, early morning, or after exercise",
      "Difficulty speaking in full sentences during exacerbations"
    ],
    "prevention": "Identifying and avoiding personal allergen triggers (dust mites, pollen, pet dander, mold, tobacco smoke) Using mattress encasings, washing bedding in hot water, and running HEPA air purifiers Annual Influenza vaccination and Pneumococcal vaccination Pre-medication with fast-acting bronchodilator prior to cold-weather exercise",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Controller Medications (Daily Maintenance): Inhaled Corticosteroids (ICS: Fluticasone, Budesonide) + Long-Acting Beta Agonists (LABA: Formoterol, Salmeterol) Reliever Medications (Acute Rescue): Fast-acting Bronchodilators (Albuterol / Salbutamol Inhaler puffs PRN) SMART Protocol: Single Inhaler Maintenance and Reliever Therapy (Budesonide-Formoterol) Oral Leukotriene Receptor Antagonists: Montelukast",
    "warning": "Peak expiratory flow < 50% predicted, silent chest, severe cyanosis, inability to complete full words."
  },
  {
    "id": "copd",
    "name": "COPD (Chronic Obstructive Pulmonary Disease)",
    "aliases": [
      "copd chronic obstructive pulmonary disease",
      "copd"
    ],
    "category": "Respiratory",
    "icon": "pulmonology",
    "tone": "teal",
    "summary": "Progressive, non-fully reversible airflow limitation encompassing chronic bronchitis and alveolar emphysema.",
    "symptoms": [
      "Progressive shortness of breath (dyspnea), worsening during routine daily activities",
      "Chronic productive cough with mucus production (\"smoker’s cough\")",
      "Frequent recurrent respiratory tract infections",
      "Wheezing, fatigue, and chest tightness",
      "Advanced signs: Barrel chest deformity, pursed-lip breathing, peripheral edema, cyanosis"
    ],
    "prevention": "Absolute and immediate smoking cessation (slows rate of FEV1 decline) Minimizing exposure to biomass fuel cookstove smoke, workplace dust, and industrial fumes Annual Influenza vaccine and Pneumococcal conjugate vaccines (PCV20 / PPSV23) Wearing N95 particulate masks in high air pollution (AQI > 200) environments",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Inhaled bronchodilators and other controller medicines may be used; a clinician should tailor the inhaler plan and review technique.",
    "warning": "Acute exacerbation with severe dyspnea, acute confusion, cyanosis, or accessory muscle exhaustion."
  },
  {
    "id": "pneumonia",
    "name": "Pneumonia",
    "aliases": [
      "pneumonia"
    ],
    "category": "Respiratory",
    "icon": "coronavirus",
    "tone": "teal",
    "summary": "Acute inflammatory consolidation of the pulmonary parenchyma caused by bacterial, viral, or fungal pathogens.",
    "symptoms": [
      "Cough producing purulent yellow, green, or rust-colored sputum",
      "High fever, shaking chills, and profuse diaphoresis",
      "Sharp pleuritic chest pain that worsens with deep breathing or coughing",
      "Shortness of breath (dyspnea) and rapid shallow tachypnea",
      "Severe fatigue, loss of appetite, and confusion in elderly patients"
    ],
    "prevention": "Pneumococcal Vaccines (PCV13, PCV15, PCV20, PPSV23) for children, seniors (>65), and immunocompromised Annual seasonal Influenza vaccination and COVID-19 booster vaccines Strict hand hygiene, smoking cessation, and adequate nutrition Aspiration precautions in stroke and elderly patients",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Community-Acquired Bacterial Pneumonia (Empiric First-Line): Outpatient: High-dose Amoxicillin or Amoxicillin-Clavulanate + Azithromycin or Doxycycline Inpatient: Ceftriaxone + Azithromycin or Respiratory Fluoroquinolone Viral Pneumonia: Oseltamivir for Influenza; supportive oxygen and chest physiotherapy",
    "warning": "CURB-65 criteria >= 2: Confusion, Urea > 7 mmol/L, Respiratory rate >= 30, BP < 90/60, Age >= 65."
  },
  {
    "id": "bronchitis",
    "name": "Bronchitis (Acute & Chronic)",
    "aliases": [
      "bronchitis acute chronic",
      "bronchitis"
    ],
    "category": "Respiratory",
    "icon": "air",
    "tone": "teal",
    "summary": "Inflammation of the bronchial mucous membranes leading to hypersecretion of mucus and persistent cough.",
    "symptoms": [
      "Persistent cough yielding clear, yellow, or greenish mucus (lasting 1-3 weeks)",
      "Retrosternal chest burning or discomfort",
      "Low-grade fever and mild chills",
      "Sore throat, nasal congestion, and body aches",
      "Mild wheezing and fatigue"
    ],
    "prevention": "Avoiding cigarette smoking and secondhand tobacco smoke exposure Wearing protective particulate masks in polluted or dusty workplaces Frequent hand washing and seasonal viral vaccinations",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Acute Bronchitis is % Viral: Antibiotics are NOT indicated routinely Mucolytics and Expectorants: Guaifenesin to thin airway secretions Bronchodilators: Inhaled Salbutamol/Albuterol for patients with documented wheezing/bronchospasm Cough Soothers: Honey (for patients yr), warm steam inhalation, throat lozenges",
    "warning": "Cough lasting >3 weeks with hemoptysis (blood in sputum), high fever > 102°F, or dyspnea."
  },
  {
    "id": "alzheimers",
    "name": "Alzheimer's Disease",
    "aliases": [
      "alzheimer s disease",
      "alzheimers"
    ],
    "category": "Neurological & Psychiatric",
    "icon": "psychology",
    "tone": "violet",
    "summary": "Progressive neurodegenerative disorder characterized by amyloid-beta plaques and tau tangles causing irreversible dementia.",
    "symptoms": [
      "Progressive memory loss affecting recent conversations and names",
      "Confusion regarding time, dates, and geographic orientation",
      "Difficulty performing familiar multi-step tasks (cooking, managing finances)",
      "Language impairment (struggling to find common words / anomia)",
      "Poor judgment, misplacing items in unusual places",
      "Marked changes in mood, personality, social withdrawal, or paranoia"
    ],
    "prevention": "Continuous lifelong cognitive stimulation (puzzles, reading, learning new languages/instruments) Regular aerobic exercise (increases cerebral perfusion and BDNF) MIND / Mediterranean diet rich in leafy greens, berries, nuts, olive oil, and fish Controlling cardiovascular risk factors: hypertension, diabetes, cholesterol Maintaining active social engagement and treating hearing loss",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Cholinesterase Inhibitors (Symptom Stabilizers): Donepezil, Rivastigmine (transdermal patch), Galantamine NMDA Receptor Antagonists: Memantine Disease-Modifying Monoclonal Antibodies: Lecanemab / Donanemab (clears brain amyloid plaques in early MCI/mild dementia stage) Behavioral Management: Environmental structuring, sleep hygiene, and cognitive therapy",
    "warning": "Severe wandering, acute delirium, hallucinations, or inability to safely swallow."
  },
  {
    "id": "parkinsons",
    "name": "Parkinson's Disease",
    "aliases": [
      "parkinson s disease",
      "parkinsons"
    ],
    "category": "Neurological & Psychiatric",
    "icon": "elderly",
    "tone": "violet",
    "summary": "Neurodegenerative movement disorder caused by loss of dopaminergic neurons in the substantia nigra pars compacta.",
    "symptoms": [
      "Resting tremor: characteristic unilateral \"pill-rolling\" tremor of fingers/hand",
      "Bradykinesia: extreme slowness of voluntary movements (micrographia, masked facies)",
      "Muscle rigidity: \"cogwheel\" resistance to passive limb movement",
      "Postural instability: impaired balance and shuffling, festinating gait",
      "Non-motor symptoms: anosmia (loss of smell), REM sleep behavior disorder, constipation, depression"
    ],
    "prevention": "Regular high-intensity aerobic exercise, boxing, or dance (neuroprotective benefits) Dietary antioxidants (green tea, Mediterranean diet) Avoiding occupational exposure to pesticides (paraquat, rotenone) and heavy metals",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Dopamine Replacement (Gold Standard): Levodopa-Carbidopa Dopamine Agonists: Pramipexole, Ropinirole, Rotigotine transdermal MAO-B Inhibitors: Rasagiline, Selegiline, Safinamide COMT Inhibitors: Entacapone",
    "warning": "Severe dysphagia, recurrent fall injuries, or acute dopamine agonist psychosis."
  },
  {
    "id": "epilepsy",
    "name": "Epilepsy",
    "aliases": [
      "epilepsy"
    ],
    "category": "Neurological & Psychiatric",
    "icon": "flash_on",
    "tone": "violet",
    "summary": "Chronic neurological disorder characterized by recurrent, unprovoked paroxysmal electrical discharges in the cerebral cortex.",
    "symptoms": [
      "Generalized Tonic-Clonic: Sudden loss of consciousness, body stiffening (tonic), violent rhythmic jerking (clonic), tongue biting, incontinence",
      "Absence Seizures: Brief staring spells (5-10s) with sudden loss of awareness",
      "Focal Seizures: Localized sensory hallucinations, motor twitching, or emotional surges with/without impaired awareness",
      "Post-ictal state: Confusion, drowsiness, headache, and amnesia following the event"
    ],
    "prevention": "Wearing helmets during cycling/sports to prevent traumatic brain injury (TBI) Comprehensive perinatal care to prevent birth asphyxia and neonatal infections Consistent sleep schedules (sleep deprivation is a major seizure trigger) Avoiding flashing strobe lights (in photosensitive epilepsy) and limiting alcohol",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Anti-Seizure Medications (ASMs / Antiepileptics tailored to seizure type): Broad Spectrum: Levetiracetam, Lamotrigine, Sodium Valproate, Topiramate Focal Seizures: Carbamazepine, Oxcarbazepine, Lacosamide Emergency Rescue (Status Epilepticus mins): Lorazepam, Midazolam nasal spray, or Rectal Diazepam",
    "warning": "Status epilepticus (seizure lasting >5 mins or multiple seizures without regaining consciousness between)."
  },
  {
    "id": "multiple-sclerosis",
    "name": "Multiple Sclerosis (MS)",
    "aliases": [
      "multiple sclerosis ms",
      "multiple sclerosis"
    ],
    "category": "Neurological & Psychiatric",
    "icon": "sensors",
    "tone": "violet",
    "summary": "Chronic autoimmune demyelinating disease of the central nervous system attacking myelin sheaths and oligodendrocytes.",
    "symptoms": [
      "Optic neuritis: unilateral painful vision loss or blurring",
      "Numbness, tingling (paresthesias), or muscle weakness in one or more limbs",
      "Lhermitte’s sign: electric-shock sensation down the spine upon neck flexion",
      "Ataxia, vertigo, uncoordinated gait, and intention tremors",
      "Uhthoff’s phenomenon: transient worsening of neurological symptoms with elevated body temperature",
      "Severe chronic fatigue, spasticity, and neurogenic bladder dysfunction"
    ],
    "prevention": "Maintaining optimal serum Vitamin D levels (deficiency linked to MS risk) Complete avoidance of cigarette smoking (smoking accelerates disease progression) Treating and preventing Epstein-Barr Virus (EBV) and other viral triggers",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Relapse treatment and disease-modifying therapies require neurologist guidance and safety monitoring based on disease activity.",
    "warning": "Acute severe vision loss, complete paraparesis, or acute urinary retention."
  },
  {
    "id": "depression",
    "name": "Depression (Major Depressive Disorder)",
    "aliases": [
      "depression major depressive disorder",
      "depression"
    ],
    "category": "Neurological & Psychiatric",
    "icon": "mood_bad",
    "tone": "violet",
    "summary": "Common psychiatric mood disorder characterized by persistent sadness, loss of interest, and cognitive-vegetative impairments.",
    "symptoms": [
      "Persistent depressed, empty, or sad mood lasting > 2 weeks",
      "Anhedonia: marked loss of interest or pleasure in all activities",
      "Significant unintentional weight loss or gain, appetite changes",
      "Insomnia (early morning awakening) or hypersomnia",
      "Psychomotor agitation or retardation and debilitating fatigue",
      "Feelings of worthlessness, excessive guilt, indecisiveness",
      "Recurrent thoughts of death, suicidal ideation, or suicide attempts"
    ],
    "prevention": "Regular physical exercise (stimulates neurogenesis and endorphins) Stress management techniques, mindfulness, and cognitive reframing Building and maintaining strong social support networks Ensuring regular sleep-wake schedules and limiting alcohol/substances",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "First-Line Antidepressants (Selective Serotonin Reuptake Inhibitors - SSRIs): Sertraline, Escitalopram, Fluoxetine SNRIs: Duloxetine, Venlafaxine XR Atypical Antidepressants: Bupropion, Mirtazapine",
    "warning": "Active suicidal ideation with intent or plan; call emergency psychiatric support immediately."
  },
  {
    "id": "anxiety",
    "name": "Anxiety Disorders",
    "aliases": [
      "anxiety disorders",
      "anxiety"
    ],
    "category": "Neurological & Psychiatric",
    "icon": "psychology_alt",
    "tone": "violet",
    "summary": "Group of mental health conditions characterized by excessive, unrealistic fear, worry, and autonomic hyperactivity.",
    "symptoms": [
      "Excessive, uncontrollable worry regarding everyday events (GAD)",
      "Autonomic arousal: palpitations, tachycardia, sweating, trembling",
      "Restlessness, feeling \"on edge\", and muscle tension",
      "Shortness of breath, hyperventilation, dizziness, dry mouth",
      "Panic Attacks: Sudden surges of intense fear with feeling of dying or losing control",
      "Avoidance behaviors and difficulty concentrating"
    ],
    "prevention": "Limiting or eliminating caffeine, energy drinks, and alcohol intake Daily practice of diaphragmatic breathing, yoga, and meditation Consistent aerobic physical exercise and healthy sleep hygiene",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "First-Line Pharmacotherapy: SSRIs or SNRIs (Venlafaxine, Duloxetine) Non-Benzodiazepine Anxiolytic: Buspirone Somatic Symptom Control: Beta-blockers Short-Term Acute Crisis: Benzodiazepines",
    "warning": "Severe panic attack with chest pain mimicking myocardial infarction (rule out cardiac causes)."
  },
  {
    "id": "diabetes",
    "name": "Diabetes Mellitus (Type 1 & Type 2)",
    "aliases": [
      "diabetes mellitus type 1 type 2",
      "diabetes",
      "blood sugar"
    ],
    "category": "Endocrine & Metabolic",
    "icon": "water_drop",
    "tone": "orange",
    "summary": "Metabolic disorder characterized by chronic hyperglycemia resulting from defects in insulin secretion, insulin action, or both.",
    "symptoms": [
      "Polyuria (frequent urination, especially at night)",
      "Polydipsia (excessive unquenchable thirst)",
      "Polyphagia (extreme hunger despite eating)",
      "Unexplained weight loss (prominent in Type 1)",
      "Blurry vision, recurrent skin/fungal infections, slow-healing sores",
      "Peripheral neuropathy: tingling, numbness, or burning pain in feet and hands"
    ],
    "prevention": "Type 1 Diabetes: Autoimmune etiology (no established prevention) Type 2 Diabetes: Low-glycemic, high-fiber, whole-grain diet; eliminating refined sugars and sugary drinks 150 minutes of moderate aerobic and resistance exercise weekly Maintaining optimal body weight (5-7% weight reduction prevents T2D onset in prediabetes)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Insulin or glucose-lowering medicines may be prescribed depending on diabetes type, glucose levels, kidney function, and other factors.",
    "warning": "Diabetic Ketoacidosis (DKA): fruity breath, Kussmaul breathing, vomiting; or severe hypoglycemia (blood glucose < 54 mg/dL)."
  },
  {
    "id": "hypothyroidism",
    "name": "Hypothyroidism (Underactive Thyroid)",
    "aliases": [
      "hypothyroidism underactive thyroid",
      "hypothyroidism"
    ],
    "category": "Endocrine & Metabolic",
    "icon": "thermostat_auto",
    "tone": "orange",
    "summary": "Clinical syndrome resulting from deficient production of thyroid hormones (T3 and T4) by the thyroid gland.",
    "symptoms": [
      "Severe chronic fatigue, lethargy, and sluggishness",
      "Unexplained weight gain and difficulty losing weight",
      "Cold intolerance (feeling cold when others are comfortable)",
      "Dry, coarse, scaly skin and brittle thinning hair",
      "Chronic constipation, muscle aches, and stiffness",
      "Puffy face, periorbital edema, hoarse voice, and bradycardia",
      "Impaired memory (\"brain fog\"), depression, and heavy/irregular menses"
    ],
    "prevention": "Universal Salt Iodization (consuming adequately iodized household table salt) Adequate dietary intake of selenium and zinc Routine TSH screening in pregnancy, newborns, and individuals with autoimmune history",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Hormone Replacement Therapy (Curative Standard): Synthetic Levothyroxine Sodium Administration Rule: Must be taken once daily in the morning on an empty stomach with plain water at least before breakfast Target: Normalize serum TSH into reference range ( - mIU/L; tighter in pregnancy)",
    "warning": "Myxedema Coma: severe hypothermia, profound bradycardia, hypotension, and altered mental status."
  },
  {
    "id": "hyperthyroidism",
    "name": "Hyperthyroidism (Overactive Thyroid)",
    "aliases": [
      "hyperthyroidism overactive thyroid",
      "hyperthyroidism"
    ],
    "category": "Endocrine & Metabolic",
    "icon": "bolt",
    "tone": "orange",
    "summary": "Hypermetabolic state resulting from elevated circulating concentrations of free thyroid hormones (T4 and T3).",
    "symptoms": [
      "Unexplained rapid weight loss despite increased appetite",
      "Tachycardia (resting HR > 100 bpm), palpitations, or atrial fibrillation",
      "Heat intolerance and profuse sweating (warm, moist skin)",
      "Nervousness, anxiety, emotional lability, and insomnia",
      "Fine resting tremors in outstretched hands and fingers",
      "Frequent bowel movements or diarrhea",
      "Graves’ Disease Signs: Exophthalmos (bulging proptotic eyes) and diffuse goiter"
    ],
    "prevention": "Most cases are autoimmune (Graves’ disease) without routine prevention Avoiding excessive pharmacological iodine intake and kelp/seaweed supplements Smoking cessation (smoking dramatically worsens Graves’ ophthalmopathy)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Antithyroid medicines, beta-blockers, radioactive iodine, or surgery may be considered depending on the cause; specialist monitoring is important.",
    "warning": "Thyroid Storm: High fever (>104°F), extreme tachycardia (>140 bpm), delirium, agitation, or heart failure."
  },
  {
    "id": "gout",
    "name": "Gout (Hyperuricemic Arthritis)",
    "aliases": [
      "gout hyperuricemic arthritis",
      "gout"
    ],
    "category": "Endocrine & Metabolic",
    "icon": "footprint",
    "tone": "orange",
    "summary": "Inflammatory crystal arthropathy caused by monosodium urate monohydrate crystal deposition in joints and soft tissues.",
    "symptoms": [
      "Sudden, excruciating acute monoarticular joint pain waking patient from sleep",
      "Podagra: 1st metatarsophalangeal joint of big toe affected in >50% of initial attacks",
      "Severe joint erythema, swelling, intense warmth, and extreme tenderness (even bedsheet hurts)",
      "Tophi: Chalky nodular deposits of urate crystals on ears, elbows, or fingers in chronic gout",
      "Fever and chills during acute severe polyarticular flares"
    ],
    "prevention": "Limiting purine-rich foods: red meat, organ meats (liver, kidneys), shellfish, anchovies, sardines Avoiding alcohol (especially beer) and high-fructose corn syrup sodas Maintaining high fluid hydration (> 2.5 - 3 liters water daily) Gradual weight loss and consumption of low-fat dairy and cherries (uricosuric effect)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Anti-inflammatory treatment for a flare and urate-lowering therapy for prevention may be used; a clinician should choose based on kidney function and other risks.",
    "warning": "Septic arthritis must be ruled out via joint aspiration if joint is hot and swollen with high fever."
  },
  {
    "id": "lupus",
    "name": "Systemic Lupus Erythematosus (Lupus)",
    "aliases": [
      "systemic lupus erythematosus lupus",
      "lupus"
    ],
    "category": "Autoimmune & Musculoskeletal",
    "icon": "spa",
    "tone": "amber",
    "summary": "Prototypic systemic autoimmune disease with antinuclear autoantibodies (ANA) and immune complex deposition in multiple organ systems.",
    "symptoms": [
      "Malar rash: classic fixed erythema over cheeks and bridge of nose (\"butterfly rash\")",
      "Photosensitivity: skin rash reaction to sunlight or UV exposure",
      "Non-erosive symmetric polyarthritis and morning joint stiffness",
      "Unexplained persistent fever, profound fatigue, and hair loss (alopecia)",
      "Oral or nasopharyngeal painless ulcers",
      "Pleuritic chest pain (pleuritis / pericarditis) and Lupus Nephritis (proteinuria, leg edema)"
    ],
    "prevention": "Strict sun and UV protection: broad-spectrum SPF 50+ sunscreen, UV-protective clothing, wide hats Avoiding physical and emotional stress triggers and preventing infections Smoking cessation (smoking reduces Hydroxychloroquine efficacy) Routine surveillance of kidney function (urine protein-to-creatinine ratio)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Baseline Foundation Therapy (Universal for all SLE patients): Hydroxychloroquine - reduces flares and organ damage Acute Flare Control: Oral Corticosteroids or pulse Methylprednisolone Immunosuppressive Agents: Mycophenolate Mofetil, Methotrexate, Azathioprine, Cyclophosphamide (for severe nephritis)",
    "warning": "Rapidly rising serum creatinine, gross hematuria, severe chest pain, or lupus cerebritis (seizures/psychosis)."
  },
  {
    "id": "rheumatoid-arthritis",
    "name": "Rheumatoid Arthritis (RA)",
    "aliases": [
      "rheumatoid arthritis ra",
      "rheumatoid arthritis"
    ],
    "category": "Autoimmune & Musculoskeletal",
    "icon": "joint",
    "tone": "amber",
    "summary": "Chronic systemic inflammatory autoimmune disease causing symmetric polyarticular synovitis, cartilage destruction, and bone erosions.",
    "symptoms": [
      "Symmetric tender, warm, swollen joints (MCP, PIP joints of hands, wrists, MTP of feet)",
      "Prolonged morning joint stiffness lasting > 1 hour",
      "Chronic fatigue, low-grade fever, and unintentional weight loss",
      "Subcutaneous rheumatoid nodules over pressure points (elbows)",
      "Progressive deformities: Swan-neck, Boutonnière, ulnar deviation, and carpal tunnel syndrome"
    ],
    "prevention": "No preventative vaccine; absolute smoking cessation (smoking strongly triggers citrullinated protein antibodies - anti-CCP) Early aggressive treatment within 3 months of symptom onset prevents irreversible joint deformities Anti-inflammatory Mediterranean diet and gentle range-of-motion exercises",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Conventional Synthetic DMARDs (Cornerstone of cure & remission): Methotrexate Hydroxychloroquine, Sulfasalazine, Leflunomide Biologic DMARDs (for refractory disease):",
    "warning": "Atlantoaxial cervical spine subluxation (neck pain, neurological weakness) or systemic rheumatoid vasculitis."
  },
  {
    "id": "osteoporosis",
    "name": "Osteoporosis",
    "aliases": [
      "osteoporosis"
    ],
    "category": "Autoimmune & Musculoskeletal",
    "icon": "bone",
    "tone": "amber",
    "summary": "Systemic skeletal disorder characterized by low bone mineral density (T-score <= -2.5) and microarchitectural deterioration.",
    "symptoms": [
      "Typically silent and asymptomatic until a low-trauma fragility fracture occurs",
      "Loss of height over time (> 1.5 inches / 4 cm)",
      "Stooped or kyphotic posture (\"dowager’s hump\")",
      "Sudden severe back pain caused by fractured or collapsed vertebra",
      "Fragility fractures occurring from simple falls from standing height (hip, wrist, spine)"
    ],
    "prevention": "Lifelong weight-bearing and resistance training exercises (brisk walking, lifting weights, stair climbing) Adequate dietary Calcium intake (1,000 - 1,200 mg/day from dairy, leafy greens, fortified foods) Adequate Vitamin D3 intake (800 - 2,000 IU/day) and safe sunlight exposure Complete avoidance of tobacco smoking and limiting alcohol consumption Fall-prevention measures in homes for elderly individuals",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Antiresorptive Bisphosphonates (First-Line): Alendronate Risedronate, Ibandronate, or Zoledronic Acid RANKL Inhibitor: Denosumab",
    "warning": "Acute inability to bear weight after fall (hip fracture requires emergent orthopedic fixation)."
  },
  {
    "id": "fibromyalgia",
    "name": "Fibromyalgia",
    "aliases": [
      "fibromyalgia"
    ],
    "category": "Autoimmune & Musculoskeletal",
    "icon": "accessibility_new",
    "tone": "amber",
    "summary": "Chronic centralized pain sensitivity syndrome characterized by widespread musculoskeletal pain, sleep disturbance, and cognitive dysfunction.",
    "symptoms": [
      "Widespread, diffuse musculoskeletal aching and stiffness lasting > 3 months (bilateral, above and below waist)",
      "Debilitating chronic fatigue and unrefreshing sleep (waking up tired)",
      "\"Fibro Fog\": Cognitive difficulties with memory, mental clarity, and focus",
      "Multiple tender trigger points upon palpation",
      "Associated conditions: Tension headaches, migraines, irritable bowel syndrome (IBS), temporomandibular joint (TMJ) disorders, numbness"
    ],
    "prevention": "Stress management, cognitive behavioral coping techniques, and pacing daily activities Consistent, gentle low-impact aerobic exercise (warm-water hydrotherapy, walking, tai chi, yoga) Maintaining strict sleep hygiene and regular circadian sleep cycles",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Neurochemical Pain Modulators (FDA/NCDC Approved): Gabapentinoids: Pregabalin or Gabapentin Serotonin-Norepinephrine Reuptake Inhibitors (SNRIs): Duloxetine, Milnacipran Tricyclic Antidepressants: Low-dose Amitriptyline",
    "warning": "Severe comorbid depression with crisis thoughts; call Tele-MANAS (14416)."
  },
  {
    "id": "gerd",
    "name": "Gastroesophageal Reflux Disease (GERD)",
    "aliases": [
      "gastroesophageal reflux disease gerd",
      "gerd",
      "acid reflux"
    ],
    "category": "Gastrointestinal & Digestive",
    "icon": "stomach",
    "tone": "cyan",
    "summary": "Chronic gastrointestinal disorder where acidic gastric contents persistently reflux upward into the esophagus causing mucosal irritation.",
    "symptoms": [
      "Heartburn (pyrosis): burning substernal pain behind breastbone, often after meals or when lying down",
      "Acid regurgitation of sour or bitter gastric liquid into mouth/throat",
      "Dysphagia (difficulty swallowing) or sensation of a lump in throat (globus)",
      "Chronic dry cough, morning hoarseness, throat clearing, and wheezing (reflux laryngitis)",
      "Chest pain mimicking angina and dental enamel erosion"
    ],
    "prevention": "Eating smaller, more frequent meals rather than large heavy dinners Avoiding lying down for at least 3 hours following a meal Elevating the head of the bed by 6-8 inches (using bed risers or wedge pillows) Avoiding dietary triggers: spicy foods, high-fat meals, chocolate, caffeine, citrus, tomato sauces, peppermint, alcohol Weight loss and avoiding tight-fitting abdominal garments",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Acid-reducing medicines such as PPIs or H2 blockers may be recommended after assessment; persistent or alarm symptoms need clinical review.",
    "warning": "Progressive dysphagia (food getting stuck), painful swallowing (odynophagia), vomiting blood (hematemesis), or unexplained weight loss."
  },
  {
    "id": "ibs",
    "name": "Irritable Bowel Syndrome (IBS)",
    "aliases": [
      "irritable bowel syndrome ibs",
      "ibs"
    ],
    "category": "Gastrointestinal & Digestive",
    "icon": "nutrition",
    "tone": "cyan",
    "summary": "Common disorder of gut-brain interaction characterized by recurrent abdominal pain and altered bowel habits (IBS-D, IBS-C, IBS-M).",
    "symptoms": [
      "Recurrent abdominal pain or cramping related to defecation (relieved or worsened after bowel movement)",
      "Change in stool frequency (diarrhea >3 times/day or constipation <3 times/week)",
      "Change in stool consistency (hard/lumpy or loose/watery)",
      "Abdominal bloating, visible distension, and excess gas/flatulence",
      "Feeling of incomplete bowel evacuation and mucus in stool"
    ],
    "prevention": "Stress management, gut-directed hypnotherapy, and regular moderate exercise Structured Low-FODMAP Diet trial (reducing fermentable oligosaccharides, disaccharides, monosaccharides, and polyols) Eating meals at regular scheduled times and drinking plenty of water Soluble fiber supplementation (Psyllium husk / Isabgol)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Antispasmodics for Cramping: Dicyclomine, Hyoscine, Mebeverine IBS with Diarrhea (IBS-D): Loperamide, Rifaximin, Alosetron IBS with Constipation (IBS-C): Polyethylene Glycol, Lubiprostone, Linaclotide Neuromodulators: Low-dose Tricyclic Antidepressants or SSRIs",
    "warning": "Unintentional weight loss, iron deficiency anemia, hematochezia (blood in stool), or onset after age 50."
  },
  {
    "id": "peptic-ulcer",
    "name": "Peptic Ulcer Disease (Gastric & Duodenal)",
    "aliases": [
      "peptic ulcer disease gastric duodenal",
      "peptic ulcer"
    ],
    "category": "Gastrointestinal & Digestive",
    "icon": "healing",
    "tone": "cyan",
    "summary": "Discrete mucosal breach extending through the muscularis mucosae of the stomach (gastric) or proximal duodenum (duodenal).",
    "symptoms": [
      "Burning epigastric gnawing pain between navel and breastbone",
      "Duodenal Ulcer: Pain occurs 2-3 hours after meals or at night, relieved by food or antacids",
      "Gastric Ulcer: Pain worsened soon after eating food, accompanied by nausea and anorexia",
      "Early satiety, abdominal fullness, bloating, and belching",
      "Complications: Hematemesis (\"coffee-ground\" vomit) or melena (black tarry foul-smelling stools)"
    ],
    "prevention": "Avoiding chronic overuse of NSAIDs (Ibuprofen, Naproxen, Diclofenac, Aspirin) Testing for and eradicating Helicobacter pylori infection Complete avoidance of tobacco smoking (delays ulcer healing and increases recurrence) Limiting alcohol consumption",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "H. pylori Eradication Therapy (- Quadruple/Triple Protocol): High-Dose PPI Bismuth Subsalicylate + Metronidazole + Tetracycline Or Clarithromycin + Amoxicillin + PPI (if local resistance is low)",
    "warning": "Sudden severe, sharp \"board-like\" abdominal rigidity (perforation) or massive GI bleeding (melena/hematemesis)."
  },
  {
    "id": "celiac",
    "name": "Celiac Disease (Gluten Enteropathy)",
    "aliases": [
      "celiac disease gluten enteropathy",
      "celiac"
    ],
    "category": "Gastrointestinal & Digestive",
    "icon": "grass",
    "tone": "cyan",
    "summary": "Immune-mediated enteropathy triggered by dietary gluten ingestion in genetically susceptible individuals (HLA-DQ2/DQ8).",
    "symptoms": [
      "Chronic watery or bulky, pale, foul-smelling diarrhea (steatorrhea)",
      "Abdominal distension, cramping, bloating, and excessive flatulence",
      "Unexplained weight loss and failure to thrive / stunted growth in children",
      "Chronic fatigue and refractory Iron Deficiency Anemia (unresponsive to oral iron)",
      "Dermatitis herpetiformis: intensely pruritic vesicular skin rash on elbows/knees",
      "Osteopenia, recurrent aphthous mouth ulcers, and peripheral neuropathy"
    ],
    "prevention": "No preventative vaccine exists; lifelong 100% strict exclusion of all gluten from the diet completely prevents intestinal villous atrophy and lymphoma Careful screening of first-degree relatives with anti-tTG IgA serology",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "A strict gluten-free diet and correction of nutrient deficiencies are managed with clinician or dietitian support.",
    "warning": "Severe celiac crisis: profuse diarrhea with hypokalemia, metabolic acidosis, and hypovolemic shock."
  },
  {
    "id": "appendicitis",
    "name": "Appendicitis",
    "aliases": [
      "appendicitis"
    ],
    "category": "Gastrointestinal & Digestive",
    "icon": "emergency",
    "tone": "cyan",
    "summary": "Acute inflammation of the vermiform appendix typically initiated by luminal obstruction by a fecalith or lymphoid hyperplasia.",
    "symptoms": [
      "Dull visceral pain starting around periumbilical region (navel)",
      "Migration of pain within 12-24 hours to the Right Lower Quadrant (McBurney’s point)",
      "Marked tenderness, guarding, and rebound tenderness in right iliac fossa",
      "Pain worsened by coughing, walking, or sudden jarring movements",
      "Anorexia (\"hamburger sign\"), nausea, and vomiting",
      "Low-grade fever (100°F - 101°F) and leukocytosis"
    ],
    "prevention": "High-dietary-fiber intake (fruits, vegetables, whole grains) may reduce the incidence of fecalith formation Prompt medical evaluation of acute migratory abdominal pain",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "SURGICAL APPENDICECTOMY (Definitive Curative Gold Standard): Emergency Laparoscopic or Open Appendicectomy to surgically remove inflamed appendix before perforation Pre-Operative Fluid Resuscitation and NPO (nothing by mouth) Broad-Spectrum Antibiotics: Ceftriaxone + Metronidazole or Piperacillin-Tazobactam",
    "warning": "Sudden relief of pain followed by diffuse severe generalized peritonitis indicates appendix rupture."
  },
  {
    "id": "ckd",
    "name": "Chronic Kidney Disease (CKD)",
    "aliases": [
      "chronic kidney disease ckd",
      "ckd"
    ],
    "category": "Renal & Urinary",
    "icon": "kidneys",
    "tone": "blue",
    "summary": "Progressive, irreversible loss of renal nephron architecture and excretory function lasting > 3 months.",
    "symptoms": [
      "Early stages: Often entirely asymptomatic",
      "Peripheral edema: bilateral swelling in feet, ankles, legs, and puffy eyelids",
      "Fatigue, weakness, and exercise intolerance (renal anemia)",
      "Changes in urination: nocturia (night urination), oliguria, foamy/bubbly urine (proteinuria)",
      "Pruritus (generalized itchy skin from uremic toxins)",
      "Nausea, loss of appetite, metallic taste in mouth, uremic breath, and intractable hypertension"
    ],
    "prevention": "Strict control of Blood Pressure (< 130/80 mmHg) and Blood Glucose (HbA1c < 7.0%) Avoiding nephrotoxic medications (NSAIDs like Ibuprofen/Diclofenac, aminoglycosides, IV contrast dyes) Low-sodium (< 2g/day) and tailored protein diet under nephrology guidance Smoking cessation and routine screening of eGFR and urine albumin-to-creatinine ratio (uACR)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Blood-pressure and kidney-protective medicines may slow progression; treatment depends on kidney function and laboratory monitoring.",
    "warning": "Severe hyperkalemia (K+ > 6.5 mEq/L with ECG changes), pulmonary edema, uremic pericarditis, or encephalopathy."
  },
  {
    "id": "kidney-stones",
    "name": "Kidney Stones (Nephrolithiasis)",
    "aliases": [
      "kidney stones nephrolithiasis",
      "kidney stones"
    ],
    "category": "Renal & Urinary",
    "icon": "grain",
    "tone": "blue",
    "summary": "Solid crystalline mineral aggregations forming within the renal collecting system (calcium oxalate, uric acid, struvite, cystine).",
    "symptoms": [
      "Renal Colic: Severe, excruciating, sharp spasmodic flank and back pain below the ribs",
      "Pain radiating anteriorly downward to lower abdomen, groin, and testicle/labia",
      "Hematuria: pink, red, or brown-colored urine (gross or microscopic)",
      "Dysuria (painful urination), urinary frequency, and persistent urgency",
      "Severe nausea, retching, and vomiting from autonomic co-stimulation"
    ],
    "prevention": "High daily fluid hydration: Drinking 3 - 4 liters of water daily to maintain clear urine volume > 2.5 L/day Low-sodium diet (< 2g/day) to reduce urinary calcium excretion Consuming normal dietary calcium (do not restrict calcium; calcium binds oxalate in gut) Limiting high-oxalate foods (spinach, beet greens, nuts, dark chocolate, tea) and excess animal purines Adding fresh lemon juice / citrus (citrate naturally inhibits crystal precipitation)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Pain relief, hydration guidance, and medicines that help passage may be used for selected stones; urgent review is needed for obstruction, fever, or severe pain.",
    "warning": "Obstructing stone accompanied by high fever and chills (infected hydronephrosis is a urological emergency)."
  },
  {
    "id": "uti",
    "name": "Urinary Tract Infection (UTI / Cystitis)",
    "aliases": [
      "urinary tract infection uti cystitis",
      "uti",
      "urinary infection"
    ],
    "category": "Renal & Urinary",
    "icon": "water_bottle",
    "tone": "blue",
    "summary": "Microbial infection of the urinary tract (most commonly uropathogenic Escherichia coli) affecting the bladder (cystitis) or kidneys (pyelonephritis).",
    "symptoms": [
      "Dysuria: sharp, burning or stinging pain during urination",
      "Urinary urgency: intense, persistent, sudden urge to void",
      "Urinary frequency: passing frequent small volumes of urine",
      "Cloudy, dark, turbid, or strong foul-smelling urine",
      "Suprapubic pelvic aching or pressure",
      "Microscopic or gross hematuria (blood in urine)",
      "Pyelonephritis Signs (Upper UTI): High fever, shaking chills, flank/loin pain, nausea, and vomiting"
    ],
    "prevention": "High water intake (drinking 2.5 - 3 liters daily to flush bacteria from urinary tract) Wiping strictly from front to back after voiding or defecation Urinating promptly before and after sexual intercourse Avoiding irritating feminine sprays, harsh perfumes, and vaginal douching Wearing breathable cotton underwear and avoiding holding urine for extended periods",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "First-Line Targeted Antibiotic Therapy (Uncomplicated Cystitis): Nitrofurantoin Monohydrate/Macrocrystals Trimethoprim-Sulfamethoxazole Fosfomycin Trometamol",
    "warning": "High fever, rigors, flank pain, severe vomiting, or signs of urosepsis (hypotension, altered sensorium)."
  },
  {
    "id": "eczema",
    "name": "Eczema (Atopic Dermatitis)",
    "aliases": [
      "eczema atopic dermatitis",
      "eczema"
    ],
    "category": "Dermatological",
    "icon": "dermatology",
    "tone": "rose",
    "summary": "Chronic relapsing pruritic inflammatory skin disorder characterized by epidermal skin barrier breakdown and immune dysregulation.",
    "symptoms": [
      "Intense, severe pruritus (itching), often worsening at night (\"the itch that rashes\")",
      "Dry, erythematous (red), scaly, excoriated patches of skin",
      "Flexural predilection: creases of elbows (antecubital), behind knees (popliteal), neck, wrists",
      "Vesicles, weeping serous exudate, and crusting during acute flares",
      "Lichenification: thickened, leathery, hyperpigmented skin from chronic scratching"
    ],
    "prevention": "Liberal, daily application of bland ceramide-rich emollient moisturizers (applied within 3 minutes post-bathing on damp skin) Short, lukewarm showers (< 10 minutes) using soap-free mild synthetic cleansers Wearing soft, loose, 100% breathable cotton clothing (avoiding rough wool and synthetics) Running cool-mist humidifiers in dry or air-conditioned environments Keeping fingernails trimmed short and identifying personal environmental/food triggers",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Topical Corticosteroids (First-Line Flare Cure): Hydrocortisone % (for face and skin folds), Triamcinolone % or Betamethasone Valerate (for body) Topical Calcineurin Inhibitors (Steroid-Sparing): Tacrolimus -% ointment or Pimecrolimus cream Topical PDE- Inhibitor: Crisaborole % ointment Antihistamines: Cetirizine or sedating Hydroxyzine at bedtime to break the night-time itch-scratch cycle",
    "warning": "Eczema Herpeticum: Rapid onset of painful, punched-out clustered blisters with fever (requires emergency IV Acyclovir)."
  },
  {
    "id": "psoriasis",
    "name": "Psoriasis (Plaque Psoriasis)",
    "aliases": [
      "psoriasis plaque psoriasis",
      "psoriasis"
    ],
    "category": "Dermatological",
    "icon": "texture",
    "tone": "rose",
    "summary": "Immune-mediated systemic inflammatory disease characterized by epidermal hyperproliferation and vascular ectasia.",
    "symptoms": [
      "Well-demarcated erythematous plaques covered with thick, silvery-white micaceous scales",
      "Extensor distribution: outer elbows, knees, scalp, lumbosacral region, umbilicus",
      "Auspitz Sign: pinpoint bleeding spots upon scraping or removing silvery scales",
      "Koebner Phenomenon: new psoriatic lesions developing at sites of skin trauma/cuts",
      "Psoriatic Nail Changes: nail pitting, subungual hyperkeratosis, \"oil-drop\" discoloration, onycholysis",
      "Associated Psoriatic Arthritis (joint pain and swelling in 30% of patients)"
    ],
    "prevention": "Protecting skin from cuts, scratches, sunburn, and friction (avoiding Koebner phenomenon) Managing emotional stress and maintaining healthy body weight Avoiding sudden discontinuation of systemic oral corticosteroids Limiting alcohol intake and quitting smoking Daily skin moisturization with salicylic acid or urea keratolytic creams",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Topical treatment, phototherapy, or systemic medicines may be considered based on extent and severity; avoid changing therapy without dermatologist advice.",
    "warning": "Erythrodermic psoriasis (>90% body surface area inflamed and peeling) or generalized von Zumbusch pustular psoriasis."
  },
  {
    "id": "melanoma",
    "name": "Melanoma (Skin Cancer)",
    "aliases": [
      "melanoma skin cancer",
      "melanoma"
    ],
    "category": "Dermatological",
    "icon": "lens_blur",
    "tone": "rose",
    "summary": "Highly malignant cutaneous neoplasm arising from the malignant transformation of epidermal melanocytes.",
    "symptoms": [
      "ABCDE CRITERIA FOR MELANOMA DETECTION:",
      "A - Asymmetry: One half of the mole/lesion does not match the other half",
      "B - Border Irregularity: Edges are irregular, ragged, notched, or blurred",
      "C - Color Variegation: Non-uniform color; mixture of shades of tan, brown, black, red, white, or blue",
      "D - Diameter: Larger than 6mm (approx. pencil eraser diameter), though can be smaller",
      "E - Evolving: Significant change in size, shape, elevation, color, or new onset of bleeding, itching, or crusting",
      "\"Ugly Duckling\" Sign: A pigmented lesion that looks visibly distinct from all other moles on the body"
    ],
    "prevention": "Daily broad-spectrum sunscreen application (SPF 30-50+ with UVA/UVB protection) 20 mins before sun exposure Reapplying sunscreen every 2 hours and immediately after swimming or sweating Seeking shade between 10:00 AM and 4:00 PM during peak ultraviolet index hours Wearing sun-protective UPF 50+ clothing, wide-brimmed hats, and UV-blocking sunglasses Absolute avoidance of indoor UV tanning beds and sunlamps Performing monthly full-body self-skin examinations and annual dermatologist skin checks",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Suspicious lesions require prompt specialist assessment; treatment may include excision and other cancer therapies selected by stage.",
    "warning": "Rapidly expanding, ulcerated, bleeding pigmented nodule or enlarged firm sentinel lymph nodes."
  },
  {
    "id": "glaucoma",
    "name": "Glaucoma",
    "aliases": [
      "glaucoma"
    ],
    "category": "Ophthalmic & ENT",
    "icon": "visibility",
    "tone": "indigo",
    "summary": "Group of progressive optic neuropathies characterized by retinal ganglion cell loss and visual field defects, often associated with elevated intraocular pressure (IOP).",
    "symptoms": [
      "Primary Open-Angle Glaucoma (90% of cases): Insidious, entirely painless, and asymptomatic in early stages",
      "Gradual, irreversible loss of peripheral vision (\"tunnel vision\")",
      "Acute Angle-Closure Glaucoma (Ophthalmic Emergency):",
      "- Sudden, excruciating severe ocular pain and hemicranial headache",
      "- Halos / rainbows seen around lights and sudden blurry vision",
      "- Marked eye redness (ciliary injection), steamy/cloudy cornea, fixed semi-dilated pupil",
      "- Severe nausea, retching, and vomiting"
    ],
    "prevention": "Routine comprehensive ophthalmologic eye examinations with intraocular pressure (IOP) tonometry, gonioscopy, and optic nerve OCT imaging Frequency: Every 1-2 years after age 40 (especially for diabetics, high myopes, and positive family history) Avoiding prolonged head-down inverted yoga postures in high-risk glaucoma patients",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Pressure-Lowering Ophthalmic Drops (Lifelong Medical Management): Prostaglandin Analogues (First-Line): Latanoprost, Bimatoprost, Travoprost ( drop daily at bedtime) Beta-Blockers: Timolol Alpha- Agonists: Brimonidine",
    "warning": "Acute severe red eye with cloudiness, pupil dilation, nausea, and vision drop (Acute Angle-Closure)."
  },
  {
    "id": "cataracts",
    "name": "Cataracts",
    "aliases": [
      "cataracts"
    ],
    "category": "Ophthalmic & ENT",
    "icon": "remove_red_eye",
    "tone": "indigo",
    "summary": "Progressive clouding or opacification of the normally crystalline natural lens of the eye impairing light transmission to the retina.",
    "symptoms": [
      "Gradual, painless clouding, blurring, or dimness of vision (\"looking through a frosted glass window\")",
      "Increasing difficulty with night vision and night driving",
      "Sensitivity to bright light and glare; seeing starbursts or \"halos\" around headlights and streetlamps",
      "Faded or yellowish/brownish perception of bright colors",
      "Frequent changes in eyeglasses or contact lens prescription",
      "\"Second Sight\": Temporary unexpected improvement in near reading vision as nuclear cataract index increases"
    ],
    "prevention": "Wearing 100% UV-blocking polarized sunglasses and wide-brimmed hats outdoors Complete cessation of tobacco smoking (smoking significantly accelerates lens protein oxidation) Maintaining tight glycemic control in diabetic individuals Consuming an antioxidant-rich diet containing lutein, zeaxanthin, Vitamin C, and Vitamin E Avoiding prolonged unnecessary use of systemic or topical corticosteroid eye drops",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Early-Stage Supportive: Updated corrective eyeglass prescriptions, anti-reflective lens coatings, bright task lighting DEFINITIVE CURATIVE SURGICAL TREATMENT: Phacoemulsification with Intraocular Lens (IOL) Implantation: Outpatient micro-incision surgery where the opaque lens is fragmented using ultrasonic energy, aspirated, and replaced with a permanent synthetic Intraocular Lens (Monofocal, Toric, or Multifocal IOL)",
    "warning": "Hypermature cataract leading to lens-induced phacolytic glaucoma or severe visual disability."
  },
  {
    "id": "vertigo",
    "name": "Vertigo (BPPV / Meniere’s Disease)",
    "aliases": [
      "vertigo bppv meniere s disease",
      "vertigo"
    ],
    "category": "Ophthalmic & ENT",
    "icon": "sync_problem",
    "tone": "indigo",
    "summary": "Vestibular disorder causing false illusion of rotational motion or spinning due to peripheral inner ear or central vestibular pathology.",
    "symptoms": [
      "Sensation of spinning, tilting, or world rotating around oneself",
      "Postural unsteadiness, loss of balance, and staggering gait",
      "Severe nausea, retching, and autonomic vomiting",
      "Nystagmus: Involuntary rhythmic jerking movements of the eyes",
      "BPPV: Brief episodes (<1 min) triggered by changes in head position (rolling over in bed, looking up)",
      "Meniere’s Disease Triad: Episodic rotational vertigo lasting hours + Low-frequency fluctuating hearing loss + Roaring tinnitus and ear fullness"
    ],
    "prevention": "Avoiding rapid, sudden head turns or extreme neck hyperextension Meniere’s Disease: Strict dietary salt restriction (< 1.5 - 2 grams/day) to decrease endolymphatic fluid pressure Eliminating caffeine, nicotine, and alcohol (inner ear vascular constrictors) Adequate hydration and practicing home safety modifications to prevent falls",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "BPPV Definitive Curative Cure: Canalith Repositioning Maneuvers (Epley Maneuver, Semont Maneuver) to return displaced otoliths to utricle Acute Symptomatic Vestibular Suppressants: Antihistamines: Meclizine, Dimenhydrinate Antiemetics: Prochlorperazine, Ondansetron",
    "warning": "HINTS Exam indicates central stroke: Vertigo accompanied by diplopia, dysarthria, limb weakness, or ataxia."
  },
  {
    "id": "scurvy",
    "name": "Scurvy (Vitamin C Deficiency)",
    "aliases": [
      "scurvy vitamin c deficiency",
      "scurvy"
    ],
    "category": "Nutritional & Deficiency",
    "icon": "nutrition",
    "tone": "yellow",
    "summary": "Severe nutritional deficiency caused by chronic lack of dietary ascorbic acid (Vitamin C) impairing collagen peptide synthesis.",
    "symptoms": [
      "Spongy, swollen, bleeding gums (gingivitis) and loose, falling teeth",
      "Perifollicular petechiae (pinpoint hemorrhages around hair follicles)",
      "Corkscrew hairs: Fragile, abnormally coiled body hairs",
      "Easy, extensive ecchymoses (bruising) from minimal trauma",
      "Severe arthralgia (joint pain) and subperiosteal hematomas",
      "Impaired wound healing (old healed wounds may break open and ulcerate)",
      "Profound generalized weakness, fatigue, and emotional lability"
    ],
    "prevention": "Regular daily dietary intake of Vitamin C-rich fresh fruits and vegetables Top Sources: Citrus fruits (oranges, lemons, sweet limes), Indian gooseberry (Amla), guavas, kiwis, strawberries, bell peppers, tomatoes, broccoli, cabbage Avoiding overcooking vegetables (heat and prolonged boiling destroy Vitamin C) Meeting daily recommended allowance (75mg/day for women, 90mg/day for men, +35mg for smokers)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "High-Dose Ascorbic Acid (Vitamin C) Supplementation (Rapidly Curative): Adults: - oral Ascorbic Acid daily in divided doses for, followed by daily maintenance Children: - daily in divided doses Clinical Response: Fatigue and active bleeding symptoms improve within; gum lesions and bone hematomas heal within",
    "warning": "Massive internal subperiosteal bleeding, hemarthrosis, or high-output heart failure."
  },
  {
    "id": "rickets",
    "name": "Rickets & Osteomalacia (Vitamin D & Calcium Deficiency)",
    "aliases": [
      "rickets osteomalacia vitamin d calcium deficiency",
      "rickets"
    ],
    "category": "Nutritional & Deficiency",
    "icon": "wb_sunny",
    "tone": "yellow",
    "summary": "Defective mineralization of growth plates in children (Rickets) and mature osteoid in adults (Osteomalacia) due to Vitamin D or Calcium deficiency.",
    "symptoms": [
      "Delayed motor milestones, failure to thrive, and muscle hypotonia/weakness",
      "Skeletal Deformities in Children:",
      "- Genu Varum (bowed legs) or Genu Valgum (knock-knees) when weight-bearing begins",
      "- Widening and thickening of wrists and ankles",
      "- Rachitic Rosary: visible nodular swelling of costochondral junctions on chest wall",
      "- Pigeon chest (pectus carinatum) and frontal bossing of the skull",
      "Adult Osteomalacia: Dull, aching, widespread bone pain and proximal muscle weakness (difficulty rising from chair)"
    ],
    "prevention": "Safe sunlight exposure: 15-30 minutes of midday sunlight on face, arms, and hands at least 3-4 times weekly Consuming Vitamin D fortified foods (fortified milk, cereals, juices) and fatty fish (salmon, mackerel), eggs, and dairy Universal Vitamin D supplementation (400 IU daily) for exclusively breastfed infants starting in the first few days of life Adequate dietary Calcium intake (dairy products, fortified plant milks, green leafy vegetables)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Vitamin D and calcium replacement may be prescribed after blood tests identify the cause; dosing must be individualized.",
    "warning": "Severe hypocalcemia causing carpopedal spasm, laryngospasm, tetany, or generalized seizures."
  },
  {
    "id": "goiter",
    "name": "Goiter (Iodine Deficiency Disorders - IDD)",
    "aliases": [
      "goiter iodine deficiency disorders idd",
      "goiter"
    ],
    "category": "Nutritional & Deficiency",
    "icon": "medical_services",
    "tone": "yellow",
    "summary": "Compensatory hypertrophy and hyperplasia of thyroid follicular cells producing visible enlargement of the thyroid gland due to iodine deficiency.",
    "symptoms": [
      "Visible or palpable painless swelling at the base of the anterior neck",
      "Tightness or choking sensation in the throat, especially when wearing collars",
      "Compressive symptoms in large goiters:",
      "- Dyspnea (shortness of breath, especially when lying flat / recumbent)",
      "- Dysphagia (difficulty swallowing solid foods)",
      "- Hoarseness of voice (compression of recurrent laryngeal nerve)",
      "- Stridor (high-pitched inspiratory sound from tracheal compression)",
      "Pemberton’s Sign: Facial congestion and cyanosis when raising both arms above head",
      "Associated signs of hypothyroidism (sluggishness, weight gain, fatigue)"
    ],
    "prevention": "Universal Salt Iodization (USI): Exclusive use and consumption of adequately iodized household table salt (> 15 ppm iodine at household level) Consuming naturally iodine-rich foods: seafood, marine fish, seaweed, dairy products, eggs Iodine supplementation (250 mcg daily) for pregnant and lactating women (National Iodine Deficiency Disorders Control Programme - NIDDCP)",
    "care": "Diagnosis and treatment depend on a qualified clinician’s assessment, relevant tests, age, pregnancy status, allergies, other medicines, and local guidance.",
    "medication": "Treatment depends on thyroid function and cause and may include iodine correction, thyroid medicines, specialist monitoring, or surgery.",
    "warning": "Acute airway compromise, severe inspiratory stridor, or tracheal deviation requiring emergency airway protection."
  },
  {
    "id": "acute-diarrhea",
    "name": "Acute diarrhea",
    "aliases": [
      "acute diarrhea",
      "acute diarrhoea",
      "diarrhea",
      "diarrhoea",
      "loose motions",
      "loose stools",
      "stomach infection"
    ],
    "category": "Water and food safety",
    "icon": "water_drop",
    "tone": "cyan",
    "summary": "Frequent loose stools can result from infection, food contamination, medicines, or other conditions.",
    "symptoms": [
      "Loose or watery stools",
      "Cramping or nausea",
      "Fever in some infections",
      "Thirst, dry mouth or reduced urination from dehydration"
    ],
    "prevention": "Use safe water, wash hands, cook food thoroughly, separate raw and cooked foods, and clean high-touch surfaces.",
    "care": "Use oral rehydration solution as directed, continue suitable food and breastfeeding, and seek advice if symptoms are severe or persistent.",
    "medication": "Do not use anti-diarrheal medicines for children or bloody diarrhea without clinician advice. Antibiotics are only useful for selected causes after assessment.",
    "warning": "Urgent care is needed for severe dehydration, blood or black stool, persistent vomiting, severe abdominal pain, high fever, or diarrhea in a very young, older, pregnant, or immunocompromised person."
  },
  {
    "id": "viral-hepatitis",
    "name": "Viral hepatitis",
    "aliases": [
      "viral hepatitis",
      "hepatitis",
      "hepatitis a",
      "hepatitis b",
      "hepatitis c",
      "jaundice"
    ],
    "category": "Liver health",
    "icon": "local_hospital",
    "tone": "yellow",
    "summary": "Viral hepatitis inflames the liver. Different types spread differently and need different tests and care.",
    "symptoms": [
      "Tiredness, nausea or poor appetite",
      "Abdominal discomfort",
      "Dark urine or pale stools",
      "Yellowing of the eyes or skin"
    ],
    "prevention": "Vaccination helps prevent hepatitis A and B. Safe water and food, safer sex, and never sharing needles or razors reduce transmission risk.",
    "care": "Testing is important because symptoms may be mild or absent. Clinicians can advise monitoring or antiviral treatment depending on the type.",
    "medication": "Avoid alcohol and unreviewed herbal or over-the-counter medicines if liver disease is possible. Do not start antivirals without testing and medical supervision.",
    "warning": "Confusion, severe drowsiness, vomiting blood, black stools, marked swelling, or rapidly worsening jaundice needs urgent care."
  }
];

  const PREVENTION_DOMAINS = [
    { title: "Clean hands", icon: "clean_hands", description: "Wash with soap and running water for about 20 seconds, especially before eating and after using the toilet." },
    { title: "Safe food & water", icon: "water_drop", description: "Drink treated water and keep raw foods separate from cooked foods to reduce avoidable infections." },
    { title: "Respiratory care", icon: "air", description: "Improve ventilation, cover coughs, and stay home when you are unwell." },
    { title: "Mosquito control", icon: "pest_control", description: "Use repellent, screens or nets, and remove standing water around your home." },
    { title: "Vaccination", icon: "vaccines", description: "Keep routine vaccinations up to date and ask a qualified health professional about your needs." },
    { title: "Healthy routines", icon: "directions_run", description: "Choose regular movement, balanced meals, adequate sleep, and avoid tobacco." }
  ];

  const TRANSLATIONS = {
    en: {
      language: "हिन्दी",
      heroEyebrow: "Accessible public health companion",
      heroTitle: "Clear health information,",
      heroTitle2: "when you need it.",
      heroCopy: "Ask about symptoms, prevention, testing, or medication safety in plain language—with a clear next step.",
      startChat: "Start a conversation",
      symptomCheck: "Check symptoms",
      educational: "Educational guidance only—urgent symptoms need a real clinician.",
      ready: "Ready to help",
      howHelp: "How can Seva Saathi help?",
      askQuestion: "Ask a health question",
      askQuestionCopy: "Get structured, source-backed answers about diseases and care.",
      buildHabits: "Build prevention habits",
      buildHabitsCopy: "Turn practical prevention advice into small, trackable actions.",
      exploreLibrary: "Explore the library",
      exploreLibraryCopy: "Browse 56 explainers and search by name or abbreviation.",
      dashboard: "Impact dashboard",
      outbreak: "Advisory center",
      popular: "Try a guided journey",
      urgent: "Urgent symptoms?",
      urgentCopy: "Seva Saathi cannot replace emergency care. Call local emergency services for breathing difficulty, chest pain, severe bleeding, confusion, or fainting.",
      chatTitle: "Talk to Seva Saathi",
      chatSubtitle: "Ask naturally. I’ll identify the topic, show sources, and suggest a safe next step.",
      newChat: "New chat",
      noSignIn: "No sign-in required",
      quickAsk: "Quick ask",
      preventionTitle: "Prevention starts with small actions.",
      preventionCopy: "Use the checklist to turn awareness into repeatable habits for your home and community.",
      libraryTitle: "Disease & care library.",
      libraryCopy: "Search by full disease name, abbreviation, or common term.",
      profileTitle: "Profile & health context.",
      profileCopy: "Optional context can make educational answers more relevant. These notes stay in this browser.",
      save: "Save locally",
      sources: "Sources to verify",
      sourcesCopy: "Use official health authorities for current guidance and local advisories.",
      demo: "Guided demo mode",
      demoCopy: "Use one of these journeys during your hackathon presentation.",
      voice: "Voice",
      listen: "Listen",
      stop: "Stop",
      dashboardTitle: "Your impact snapshot",
      dashboardCopy: "A privacy-friendly view of how this demo is being used in this browser.",
      outbreakTitle: "Public health advisory center",
      outbreakCopy: "This demo does not invent live alerts. Check official sources for current outbreaks, vaccination drives, and local guidance.",
      offline: "Offline-ready",
      online: "Online",
      install: "Install app",
      profileSaved: "Profile context saved locally.",
      checklistSaved: "Prevention progress saved locally."
    },
    hi: {
      language: "English",
      heroEyebrow: "सुलभ सार्वजनिक स्वास्थ्य साथी",
      heroTitle: "स्वास्थ्य की स्पष्ट जानकारी,",
      heroTitle2: "जब आपको इसकी ज़रूरत हो।",
      heroCopy: "लक्षण, बचाव, जाँच या दवाओं की सुरक्षा के बारे में सरल भाषा में पूछें और अगला सुरक्षित कदम जानें।",
      startChat: "बातचीत शुरू करें",
      symptomCheck: "लक्षण जाँचें",
      educational: "यह शैक्षिक जानकारी है—आपात स्थिति में तुरंत चिकित्सकीय सहायता लें।",
      ready: "मदद के लिए तैयार",
      howHelp: "सेवा साथी आपकी कैसे मदद कर सकता है?",
      askQuestion: "स्वास्थ्य प्रश्न पूछें",
      askQuestionCopy: "रोगों और देखभाल के बारे में स्रोत-आधारित उत्तर पाएं।",
      buildHabits: "बचाव की आदतें बनाएं",
      buildHabitsCopy: "बचाव की सलाह को छोटे, पूरे किए जा सकने वाले कामों में बदलें।",
      exploreLibrary: "रोग पुस्तकालय देखें",
      exploreLibraryCopy: "56 रोगों को नाम या संक्षिप्त नाम से खोजें।",
      dashboard: "प्रभाव डैशबोर्ड",
      outbreak: "सलाह केंद्र",
      popular: "निर्देशित यात्रा चुनें",
      urgent: "आपात लक्षण?",
      urgentCopy: "सांस लेने में कठिनाई, सीने में दर्द, अधिक रक्तस्राव, भ्रम या बेहोशी में स्थानीय आपातकालीन सेवा को कॉल करें।",
      chatTitle: "सेवा साथी से बात करें",
      chatSubtitle: "स्वाभाविक रूप से पूछें। मैं विषय, स्रोत और सुरक्षित अगला कदम बताऊंगा।",
      newChat: "नई बातचीत",
      noSignIn: "साइन-इन आवश्यक नहीं",
      quickAsk: "त्वरित प्रश्न",
      preventionTitle: "बचाव छोटे कदमों से शुरू होता है।",
      preventionCopy: "चेकलिस्ट से जागरूकता को घर और समुदाय की नियमित आदतों में बदलें।",
      libraryTitle: "रोग और देखभाल पुस्तकालय।",
      libraryCopy: "पूरा नाम, संक्षिप्त नाम या आम शब्द से खोजें।",
      profileTitle: "प्रोफ़ाइल और स्वास्थ्य संदर्भ।",
      profileCopy: "वैकल्पिक संदर्भ शैक्षिक उत्तरों को अधिक उपयोगी बना सकता है। जानकारी इसी ब्राउज़र में रहेगी।",
      save: "स्थानीय रूप से सहेजें",
      sources: "सत्यापन के स्रोत",
      sourcesCopy: "वर्तमान सलाह और स्थानीय जानकारी के लिए आधिकारिक स्वास्थ्य स्रोत देखें।",
      demo: "निर्देशित डेमो मोड",
      demoCopy: "हैकाथॉन प्रस्तुति में इनमें से कोई यात्रा दिखाएं।",
      voice: "आवाज़",
      listen: "सुनें",
      stop: "रोकें",
      dashboardTitle: "आपका प्रभाव स्नैपशॉट",
      dashboardCopy: "इस ब्राउज़र में डेमो के उपयोग का गोपनीयता-अनुकूल दृश्य।",
      outbreakTitle: "सार्वजनिक स्वास्थ्य सलाह केंद्र",
      outbreakCopy: "यह डेमो नकली लाइव अलर्ट नहीं बनाता। वर्तमान प्रकोप और स्थानीय सलाह के लिए आधिकारिक स्रोत देखें।",
      offline: "ऑफलाइन तैयार",
      online: "ऑनलाइन",
      install: "ऐप इंस्टॉल करें",
      profileSaved: "प्रोफ़ाइल संदर्भ स्थानीय रूप से सहेजा गया।",
      checklistSaved: "बचाव की प्रगति स्थानीय रूप से सहेजी गई।"
    }
  };

  const SOURCE_LINKS = [
    { label: "World Health Organization", url: "https://www.who.int/health-topics" },
    { label: "India Ministry of Health & Family Welfare", url: "https://www.mohfw.gov.in/" },
    { label: "Centers for Disease Control and Prevention", url: "https://www.cdc.gov/" }
  ];

  const PREVENTION_CHECKLIST = [
    { id: "hands", title: "Wash hands at key moments", detail: "Before eating, after using the toilet, and after caring for someone who is unwell.", icon: "clean_hands" },
    { id: "water", title: "Use safer water and food", detail: "Treat drinking water and keep raw food separate from cooked food.", icon: "water_drop" },
    { id: "air", title: "Improve indoor air", detail: "Open windows when possible and avoid smoke-filled spaces.", icon: "air" },
    { id: "mosquito", title: "Reduce mosquito exposure", detail: "Use repellent, screens or nets, and remove standing water.", icon: "pest_control" },
    { id: "vaccines", title: "Review vaccinations", detail: "Ask a qualified health professional which routine vaccines are relevant for you.", icon: "vaccines" },
    { id: "care", title: "Know your care plan", detail: "Keep a list of prescribed medicines and know which warning signs need urgent help.", icon: "health_and_safety" }
  ];

  const DEMO_SCENARIOS = [
    { id: "dengue", title: "Dengue prevention", description: "A community member asks how to reduce mosquito-borne disease risk.", question: "How can I prevent dengue?", icon: "pest_control" },
    { id: "respiratory", title: "Persistent cough", description: "A user asks about a cough and learns when testing is important.", question: "What should I know about a cough lasting more than two weeks?", icon: "air" },
    { id: "medication", title: "Medicine safety", description: "A user asks why self-starting antibiotics can be risky.", question: "Why should I not self-start antibiotics?", icon: "medication" }
  ];

  const OUTBREAK_RESOURCES = [
    { title: "WHO health topics", detail: "Global disease and prevention information.", url: "https://www.who.int/health-topics", icon: "public" },
    { title: "India MoHFW", detail: "Official national health notices and programmes.", url: "https://www.mohfw.gov.in/", icon: "account_balance" },
    { title: "Local health authority", detail: "Check your state or district health department for local notices.", url: "https://www.mohfw.gov.in/", icon: "location_on" }
  ];

  const state = {
    activeTab: "home",
    language: loadJSON(STORAGE_KEYS.language, "en"),
    chatMessages: loadChat(),
    triageHistory: loadJSON(STORAGE_KEYS.history, []),
    profile: loadJSON(STORAGE_KEYS.profile, { name: "Community member", age: "", conditions: "", pregnancy: "", location: "" }),
    checklist: loadJSON(STORAGE_KEYS.checklist, {}),
    activity: loadJSON(STORAGE_KEYS.activity, { messages: 0, diseaseViews: {}, triageChecks: 0, checklistCompleted: 0, demos: 0 }),
    healthDisclaimerShown: false,
    isResponding: false,
    libraryQuery: "",
    isListening: false
  };

  function loadJSON(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (_error) {
      return fallback;
    }
  }

  function loadChat() {
    const saved = loadJSON(STORAGE_KEYS.chat, null);
    if (Array.isArray(saved) && saved.length) return saved.slice(-40);
    return [{
      role: "bot",
      content: "Namaste, I’m Seva Saathi. Ask me about disease symptoms, prevention, testing, or the safe next step. I share health education—not a diagnosis or a prescription.",
      time: Date.now()
    }];
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEYS.chat, JSON.stringify(state.chatMessages.slice(-40)));
      localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(state.triageHistory.slice(-12)));
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(state.profile));
      localStorage.setItem(STORAGE_KEYS.checklist, JSON.stringify(state.checklist));
      localStorage.setItem(STORAGE_KEYS.activity, JSON.stringify(state.activity));
      localStorage.setItem(STORAGE_KEYS.language, JSON.stringify(state.language));
    } catch (_error) {
      // The app remains usable if storage is unavailable.
    }
  }

  const HINDI_QUERY_MAP = {
    "डेंगू": "dengue",
    "मलेरिया": "malaria",
    "टीबी": "tb",
    "क्षय रोग": "tuberculosis",
    "मधुमेह": "diabetes",
    "उच्च रक्तचाप": "high blood pressure",
    "दमा": "asthma",
    "खांसी": "cough",
    "बुखार": "fever",
    "लक्षण": "symptoms",
    "रोकथाम": "prevention",
    "बचाव": "prevention",
    "दवा": "medicine",
    "जांच": "testing",
    "जाँच": "testing",
    "आपातकाल": "emergency"
  };

  let deferredInstallPrompt = null;

  function t(key) {
    return TRANSLATIONS[state.language]?.[key] || TRANSLATIONS.en[key] || key;
  }

  function trackActivity(type, payload = {}) {
    if (type === "message") state.activity.messages += 1;
    if (type === "triage") state.activity.triageChecks += 1;
    if (type === "demo") state.activity.demos += 1;
    if (type === "disease") {
      const id = payload.id || "unknown";
      state.activity.diseaseViews[id] = (state.activity.diseaseViews[id] || 0) + 1;
    }
    saveState();
  }

  function sourceMarkup() {
    return `<div class="source-strip"><strong>${escapeHTML(t("sources"))}</strong><span>${escapeHTML(t("sourcesCopy"))}</span><div class="source-links">${SOURCE_LINKS.map((source) => `<a href="${source.url}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.label)} ${icon("open_in_new")}</a>`).join("")}</div></div>`;
  }

  function profileContextMarkup() {
    const parts = [state.profile.age, state.profile.pregnancy, state.profile.conditions, state.profile.location].filter(Boolean);
    if (!parts.length) return "";
    return `<div class="context-strip">${icon("tune")} <span>Optional context considered: ${escapeHTML(parts.join(" · "))}</span></div>`;
  }

  function toggleLanguage() {
    state.language = state.language === "en" ? "hi" : "en";
    document.documentElement.lang = state.language === "hi" ? "hi" : "en";
    document.querySelectorAll(".language-toggle-label").forEach((element) => { element.textContent = t("language"); });
    saveState();
    renderCurrentView();
    showToast(state.language === "hi" ? "हिंदी मोड सक्रिय है।" : "English mode is active.", "translate");
  }

  function startVoiceInput() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const input = document.getElementById("chat-input");
    if (!SpeechRecognition || !input) {
      showToast("Voice input is not supported in this browser. Try Chrome or Edge.", "mic_off");
      return;
    }
    if (state.isListening) return;
    const recognition = new SpeechRecognition();
    recognition.lang = state.language === "hi" ? "hi-IN" : "en-IN";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    state.isListening = true;
    input.classList.add("voice-listening");
    showToast(state.language === "hi" ? "सुन रहा हूँ…" : "Listening…", "mic");
    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript || "";
      input.value = `${input.value ? `${input.value} ` : ""}${transcript}`.trim();
      input.focus();
    };
    recognition.onerror = () => showToast("Voice input could not hear that. Please try again.", "error");
    recognition.onend = () => {
      state.isListening = false;
      input.classList.remove("voice-listening");
    };
    recognition.start();
  }

  function speakLatestResponse() {
    if (!("speechSynthesis" in window)) {
      showToast("Spoken answers are not supported in this browser.", "volume_off");
      return;
    }
    const latest = [...state.chatMessages].reverse().find((message) => message.role === "bot");
    if (!latest) return;
    window.speechSynthesis.cancel();
    const text = latest.content.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = state.language === "hi" ? "hi-IN" : "en-IN";
    utterance.rate = 0.96;
    window.speechSynthesis.speak(utterance);
    showToast(state.language === "hi" ? "उत्तर पढ़ा जा रहा है।" : "Reading the latest answer aloud.", "volume_up");
  }

  function installApp() {
    if (!deferredInstallPrompt) {
      showToast("Use your browser menu and choose Add to Home screen.", "install_mobile");
      return;
    }
    deferredInstallPrompt.prompt();
    deferredInstallPrompt.userChoice.finally(() => { deferredInstallPrompt = null; });
  }

  function updateOfflineStatus() {
    document.querySelectorAll(".offline-indicator").forEach((element) => {
      const online = navigator.onLine;
      element.innerHTML = `${icon(online ? "cloud_done" : "cloud_off")} ${escapeHTML(online ? t("online") : t("offline"))}`;
      element.classList.toggle("is-offline", !online);
    });
  }

  function registerOfflineMode() {
    updateOfflineStatus();
    window.addEventListener("online", updateOfflineStatus);
    window.addEventListener("offline", updateOfflineStatus);
    window.addEventListener("beforeinstallprompt", (event) => {
      event.preventDefault();
      deferredInstallPrompt = event;
      document.querySelectorAll(".install-app-btn").forEach((button) => button.classList.remove("hidden"));
    });
    if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
      navigator.serviceWorker.register("sw.js").catch(() => showToast("Offline mode is not available on this host yet.", "cloud_off"));
    }
  }

  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  const ICON_FALLBACKS = {
    stomach: "medical_services",
    joint: "healing",
    kidneys: "medical_services",
    bloodtype: "water_drop",
    vital_signs: "monitor_heart",
    ecg_heart: "favorite",
    psychology_alt: "psychology"
  };

  function icon(name, extra = "") {
    const safeName = ICON_FALLBACKS[name] || name || "health_metrics";
    return `<span class="material-symbols-outlined ${extra}" aria-hidden="true">${safeName}</span>`;
  }

  const DISEASE_STOP_WORDS = new Set(["and", "the", "of", "with", "type", "high", "low", "blood", "pressure", "acute", "chronic", "viral", "bacterial", "disease", "disorder", "disorders", "syndrome", "infection", "infections", "deficiency", "deficiencies"]);

  function compact(value) {
    return normalize(value).replace(/[^a-z0-9]/g, "");
  }

  function diseaseMatches(query, disease) {
    const normalized = normalize(query);
    if (!normalized) return true;
    const compactQuery = compact(normalized);
    const aliases = [disease.name, ...(disease.aliases || []), disease.id, disease.category];
    if (aliases.some((alias) => {
      const aliasText = normalize(alias);
      return aliasText && (normalized.includes(aliasText) || compactQuery.includes(compact(aliasText)));
    })) return true;
    const meaningfulNameTokens = normalize(disease.name).split(" ").filter((token) => token.length >= 5 && !DISEASE_STOP_WORDS.has(token));
    return meaningfulNameTokens.some((token) => compactQuery.includes(compact(token)));
  }

  function findDisease(query) {
    return DISEASES.find((disease) => diseaseMatches(query, disease)) || null;
  }

  function normalize(value) {
    let text = String(value || "").toLowerCase();
    Object.entries(HINDI_QUERY_MAP).forEach(([hindi, english]) => { text = text.replaceAll(hindi, ` ${english} `); });
    return text
      .replace(/[’']/g, "")
      .replace(/[^a-z0-9\s-]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function hasAny(text, terms) {
    return terms.some((term) => {
      const normalizedTerm = normalize(term);
      if (!normalizedTerm) return false;
      if (normalizedTerm.length <= 3 && !normalizedTerm.includes(" ")) {
        return new RegExp(`(^|\\s)${normalizedTerm.replace(/[.*+?^${}()|[\\]\\\\]/g, "\\\\$&")}(?=\\s|$)`).test(` ${text} `);
      }
      return text.includes(normalizedTerm);
    });
  }

  function withDisclaimer(body) {
    if (state.healthDisclaimerShown) return body;
    state.healthDisclaimerShown = true;
    return `<p class="response-disclaimer">I’m an AI, not a medical professional—treat this as informed analysis, not a diagnosis. A qualified clinician should confirm anything consequential.</p>${body}`;
  }

  function list(items) {
    return `<ul>${items.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>`;
  }

  function makeDiseaseResponse(disease, query) {
    trackActivity("disease", { id: disease.id });
    const text = normalize(query);
    const wantsPrevention = hasAny(text, ["prevent", "avoid", "protect", "stop spread", "spread", "precaution", "vaccine", "vaccination"]);
    const wantsMedication = hasAny(text, ["medicine", "medication", "meds", "drug", "tablet", "antibiotic", "treatment", "cure", "take"]);
    const wantsSymptoms = hasAny(text, ["symptom", "sign", "feel", "how do i know", "recognize", "indication"]);
    const wantsTesting = hasAny(text, ["test", "testing", "diagnos", "check", "confirm"]);

    let body = `<div class="response-heading"><span class="response-icon ${disease.tone}">${icon(disease.icon)}</span><div><strong>${escapeHTML(disease.name)}</strong><small>${escapeHTML(disease.category)}</small></div></div><p>${escapeHTML(disease.summary)}</p>`;
    if (wantsPrevention) {
      body += `<h4>How to reduce risk</h4><p>${escapeHTML(disease.prevention)}</p>`;
    } else if (wantsMedication) {
      body += `<h4>Care and medicines</h4><p>${escapeHTML(disease.care)}</p><p><strong>Medication safety:</strong> ${escapeHTML(disease.medication)}</p>`;
    } else if (wantsTesting) {
      body += `<h4>Testing and next step</h4><p>${escapeHTML(disease.care)}</p>`;
    } else if (wantsSymptoms) {
      body += `<h4>Common signs</h4>${list(disease.symptoms)}`;
    } else {
      body += `<h4>Common signs</h4>${list(disease.symptoms)}<h4>Prevention</h4><p>${escapeHTML(disease.prevention)}</p>`;
    }
    body += `<div class="response-warning"><strong>Seek urgent help if:</strong> ${escapeHTML(disease.warning)}</div>${profileContextMarkup()}<p class="response-source">Seva Saathi provides educational guidance. Local protocols, age, pregnancy, allergies, and other conditions can change the right care.</p>${sourceMarkup()}`;
    return withDisclaimer(body);
  }

  function genericResponse(query) {
    const text = normalize(query);
    const disease = findDisease(text);

    if (hasAny(text, ["emergency", "urgent", "cant breathe", "cannot breathe", "breathing difficulty", "trouble breathing", "chest pain", "unconscious", "seizure", "stroke", "face drooping", "slurred speech", "heavy bleeding", "coughing blood"])) {
      return `<div class="response-warning urgent"><strong>Please seek emergency medical help now.</strong><p>Call your local emergency number or go to the nearest emergency department. Do not wait for a chatbot response if there is trouble breathing, chest pain, new confusion, fainting, seizure, stroke-like symptoms, severe bleeding, or rapidly worsening illness.</p></div>`;
    }

    if (hasAny(text, ["hello", "hi", "namaste", "hey", "good morning", "good evening"])) {
      return "Namaste. I’m Seva Saathi. You can ask about a disease, its symptoms, prevention, testing, or medication safety. For example: <em>How can I prevent dengue?</em>";
    }

    if (disease) return makeDiseaseResponse(disease, text);

    if (hasAny(text, ["fever", "temperature", "hot body", "chills"])) {
      return withDisclaimer(`<p>Fever is a symptom, not a diagnosis. Rest, drink safe fluids, and monitor how you feel. The cause may be an infection or something else, and testing can be important depending on duration, travel, exposure, and other symptoms.</p><p><strong>Do not self-start antibiotics.</strong> If dengue is possible, ask a clinician before taking aspirin or ibuprofen. Seek urgent care for confusion, severe breathing difficulty, repeated vomiting, severe dehydration, a stiff neck, seizure, bleeding, or a fever in a very young infant.</p><p>Tell me the fever duration, age group, other symptoms, and any recent travel or mosquito exposure if you want help deciding what information to share with a clinician.</p>`);
    }

    if (hasAny(text, ["antibiotic", "antibiotics", "what medicine", "which medicine", "what should i take", "tablet for"])) {
      return withDisclaimer(`<p>The right medicine depends on the cause, age, pregnancy status, allergies, kidney or liver health, and other medicines. Antibiotics do not treat viruses and taking leftover or someone else’s medicine can cause harm and resistance.</p><p>For a safe answer, tell me the condition you are asking about and whether a clinician has diagnosed it. I can explain what treatment questions to ask, but I cannot prescribe or give a personal dose.</p>`);
    }

    if (hasAny(text, ["prevent", "prevention", "protect", "spread", "contagious", "hygiene"])) {
      return withDisclaimer(`<p>Good prevention usually combines hand hygiene, safer food and water, ventilation, staying home when unwell, vaccination where recommended, mosquito control, and avoiding tobacco smoke.</p><p>Tell me the disease or situation you have in mind—for example dengue, malaria, TB, flu, COVID-19, diarrhea, or hepatitis—and I’ll give more specific steps.</p>`);
    }

    if (hasAny(text, ["symptom", "symptoms", "signs", "what is", "explain", "meaning"])) {
      return withDisclaimer(`<p>I can explain common symptoms and warning signs for many health conditions. Try naming one, such as <strong>dengue</strong>, <strong>malaria</strong>, <strong>TB</strong>, <strong>COVID-19</strong>, <strong>diabetes</strong>, or <strong>asthma</strong>.</p><p>Descriptions are educational and cannot confirm what is causing symptoms in one person.</p>`);
    }

    return withDisclaimer(`<p>I can help with disease awareness, prevention, testing questions, and medication safety. I did not recognize a specific condition in that message.</p><p>Try asking: <strong>“What are the symptoms of malaria?”</strong>, <strong>“How can I prevent dengue?”</strong>, or <strong>“Why should I not self-start antibiotics?”</strong></p><div class="response-warning"><strong>Safety first:</strong> If this is an emergency or symptoms are rapidly worsening, contact local emergency services rather than waiting for chat.</div>`);
  }

  function formatTime(timestamp) {
    return new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" }).format(timestamp || Date.now());
  }

  function messageMarkup(message) {
    const isUser = message.role === "user";
    return `<article class="chat-message ${isUser ? "user-message" : "bot-message"} message-in"><div class="message-avatar ${isUser ? "user-avatar" : "bot-avatar"}">${icon(isUser ? "person" : "health_metrics")}</div><div class="message-bubble"><div class="message-label">${isUser ? "You" : "Seva Saathi"}</div><div class="message-content">${isUser ? `<p>${escapeHTML(message.content)}</p>` : message.content}</div><time>${formatTime(message.time)}</time></div></article>`;
  }

  function renderChatThread() {
    const container = document.getElementById("chat-messages");
    if (!container) return;
    container.innerHTML = state.chatMessages.map(messageMarkup).join("");
    scrollChatToEnd();
  }

  function scrollChatToEnd() {
    const container = document.getElementById("chat-messages");
    if (container) requestAnimationFrame(() => { container.scrollTop = container.scrollHeight; });
  }

  function setTyping(visible) {
    const typing = document.getElementById("typing-indicator");
    if (!typing) return;
    typing.classList.toggle("hidden", !visible);
    if (visible) scrollChatToEnd();
  }

  function sendMessage(value) {
    const query = String(value || "").trim();
    if (!query || state.isResponding) return;
    state.chatMessages.push({ role: "user", content: query, time: Date.now() });
    trackActivity("message");
    state.isResponding = true;
    saveState();
    renderChatThread();
    const input = document.getElementById("chat-input");
    const sendButton = document.getElementById("send-message-btn");
    if (input) { input.value = ""; input.disabled = true; }
    if (sendButton) sendButton.disabled = true;
    setTyping(true);

    window.setTimeout(() => {
      state.chatMessages.push({ role: "bot", content: genericResponse(query), time: Date.now() });
      state.isResponding = false;
      saveState();
      setTyping(false);
      renderChatThread();
      const activeInput = document.getElementById("chat-input");
      const activeButton = document.getElementById("send-message-btn");
      if (activeInput) { activeInput.disabled = false; activeInput.focus(); }
      if (activeButton) activeButton.disabled = false;
    }, 620);
  }

  function quickQuestion(question) {
    switchTab("chat");
    window.setTimeout(() => sendMessage(question), 100);
  }

  function renderHome() {
    const name = escapeHTML(state.profile.name || "Community member");
    return `<div class="page-shell animate-fade-up">
      <section class="hero-panel glass-card overflow-hidden relative">
        <div class="hero-orb hero-orb-one"></div><div class="hero-orb hero-orb-two"></div>
        <div class="relative z-10 max-w-3xl">
          <div class="eyebrow">${icon("auto_awesome")} ${escapeHTML(t("heroEyebrow"))}</div>
          <h1 class="hero-title">${escapeHTML(t("heroTitle"))}<br><span>${escapeHTML(t("heroTitle2"))}</span></h1>
          <p class="hero-copy">${escapeHTML(t("heroCopy"))} <strong>${name}</strong>.</p>
          <div class="flex flex-wrap gap-3 mt-6"><button class="primary-action" onclick="app.switchTab('chat')">${icon("chat_bubble")} ${escapeHTML(t("startChat"))}</button><button class="secondary-action" onclick="app.startSymptomChecker()">${icon("stethoscope")} ${escapeHTML(t("symptomCheck"))}</button></div>
          <p class="hero-note">${icon("info")} ${escapeHTML(t("educational"))}</p>
          <div class="hero-status-row"><span class="offline-indicator"></span><button class="install-app-btn hidden" onclick="app.installApp()">${icon("install_mobile")} ${escapeHTML(t("install"))}</button></div>
        </div>
        <div class="hero-illustration" aria-hidden="true"><div class="hero-heart">${icon("favorite", "fill")}</div><div class="hero-ring ring-one"></div><div class="hero-ring ring-two"></div><span class="floating-spark spark-one">+</span><span class="floating-spark spark-two">•</span></div>
      </section>
      <section class="section-heading"><div><p class="eyebrow muted">${escapeHTML(t("popular"))}</p><h2>${escapeHTML(t("howHelp"))}</h2></div><span class="status-pill">${icon("wifi", "pulse-dot")} ${escapeHTML(t("ready"))}</span></section>
      <section class="feature-grid">
        <button class="feature-card feature-blue" onclick="app.switchTab('chat')"><span class="feature-icon">${icon("chat_bubble")}</span><span><strong>${escapeHTML(t("askQuestion"))}</strong><small>${escapeHTML(t("askQuestionCopy"))}</small></span>${icon("arrow_forward")}</button>
        <button class="feature-card feature-green" onclick="app.switchTab('prevention')"><span class="feature-icon">${icon("shield")}</span><span><strong>${escapeHTML(t("buildHabits"))}</strong><small>${escapeHTML(t("buildHabitsCopy"))}</small></span>${icon("arrow_forward")}</button>
        <button class="feature-card feature-amber" onclick="app.switchTab('library')"><span class="feature-icon">${icon("menu_book")}</span><span><strong>${escapeHTML(t("exploreLibrary"))}</strong><small>${escapeHTML(t("exploreLibraryCopy"))}</small></span>${icon("arrow_forward")}</button>
        <button class="feature-card feature-violet" onclick="app.switchTab('dashboard')"><span class="feature-icon">${icon("insights")}</span><span><strong>${escapeHTML(t("dashboard"))}</strong><small>${escapeHTML(t("dashboardCopy"))}</small></span>${icon("arrow_forward")}</button>
      </section>
      <section class="demo-panel glass-card"><div class="section-heading compact-heading"><div><p class="eyebrow muted">${icon("slideshow")} ${escapeHTML(t("demo"))}</p><h2>${escapeHTML(t("demoCopy"))}</h2></div><button class="ghost-action" onclick="app.switchTab('outbreak')">${icon("campaign")} ${escapeHTML(t("outbreak"))}</button></div><div class="demo-grid">${DEMO_SCENARIOS.map((scenario) => `<button class="demo-card" onclick="app.runDemo('${scenario.id}')"><span class="feature-icon">${icon(scenario.icon)}</span><strong>${escapeHTML(scenario.title)}</strong><small>${escapeHTML(scenario.description)}</small><span class="demo-cta">Run demo ${icon("arrow_forward")}</span></button>`).join("")}</div></section>
      <section class="source-strip home-source"><strong>${escapeHTML(t("sources"))}</strong><span>${escapeHTML(t("sourcesCopy"))}</span><div class="source-links">${SOURCE_LINKS.map((source) => `<a href="${source.url}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.label)} ${icon("open_in_new")}</a>`).join("")}</div></section>
      <section class="safety-banner">${icon("emergency")}<div><strong>${escapeHTML(t("urgent"))}</strong><p>${escapeHTML(t("urgentCopy"))}</p></div></section>
    </div>`;
  }

  function renderChat() {
    return `<div class="page-shell animate-fade-up chat-page"><section class="chat-header"><div><p class="eyebrow muted">${escapeHTML(t("chatTitle"))}</p><h1>${escapeHTML(t("chatTitle"))}</h1><p class="page-subtitle">${escapeHTML(t("chatSubtitle"))}</p></div><div class="chat-header-actions"><button class="ghost-action" onclick="app.startVoiceInput()">${icon("mic")} ${escapeHTML(t("voice"))}</button><button class="ghost-action" onclick="app.speakLatestResponse()">${icon("volume_up")} ${escapeHTML(t("listen"))}</button><button class="ghost-action" onclick="app.clearChat()">${icon("restart_alt")} ${escapeHTML(t("newChat"))}</button></div></section><section class="chat-card glass-card"><div class="chat-toolbar"><div class="online-status"><span class="online-dot"></span><div><strong>Seva Saathi</strong><small>${escapeHTML(t("chatSubtitle"))}</small></div></div><span class="chat-safety">${icon("lock")} ${escapeHTML(t("noSignIn"))}</span></div><div id="chat-messages" class="chat-messages" aria-live="polite"></div><div id="typing-indicator" class="typing-indicator hidden"><span></span><span></span><span></span><em>Seva Saathi is thinking</em></div><div class="chat-composer"><label class="sr-only" for="chat-input">Ask Seva Saathi a health question</label><textarea id="chat-input" rows="2" maxlength="800" placeholder="Try: How can I prevent dengue?" aria-label="Ask Seva Saathi a health question"></textarea><div class="composer-actions"><button id="voice-input-btn" class="composer-icon" aria-label="Voice input" onclick="app.startVoiceInput()">${icon("mic")}</button><button id="send-message-btn" class="send-action" aria-label="Send message">${icon("arrow_upward")}</button></div><p class="composer-hint">${escapeHTML(t("voice"))} · Press Enter to send · Shift + Enter for a new line</p></div></section><div class="quick-prompts"><span>${escapeHTML(t("quickAsk"))}</span><button onclick="app.quickQuestion('What are the warning signs of dehydration?')">${icon("water_drop")} Warning signs of dehydration</button><button onclick="app.quickQuestion('How is asthma managed safely?')">${icon("pulmonology")} Asthma management</button><button onclick="app.quickQuestion('How does hepatitis spread?')">${icon("local_hospital")} How hepatitis spreads</button></div></div>`;
  }

  function renderPrevention() {
    const completed = PREVENTION_CHECKLIST.filter((item) => state.checklist[item.id]).length;
    const progress = Math.round((completed / PREVENTION_CHECKLIST.length) * 100);
    return `<div class="page-shell animate-fade-up"><section class="page-intro prevention-intro"><p class="eyebrow">${icon("shield")} ${escapeHTML(t("buildHabits"))}</p><h1>${escapeHTML(t("preventionTitle"))}</h1><p class="page-subtitle">${escapeHTML(t("preventionCopy"))}</p><div class="progress-summary"><div><strong>${completed}/${PREVENTION_CHECKLIST.length}</strong><span>actions completed</span></div><div class="progress-track"><span style="width:${progress}%"></span></div><small>${progress}%</small></div></section><section class="checklist-grid">${PREVENTION_CHECKLIST.map((item, index) => { const done = Boolean(state.checklist[item.id]); return `<label class="checklist-item ${done ? "is-complete" : ""} stagger-${(index % 6) + 1}"><input type="checkbox" data-checklist-id="${item.id}" ${done ? "checked" : ""}><span class="check-icon">${icon(item.icon)}</span><span><strong>${escapeHTML(item.title)}</strong><small>${escapeHTML(item.detail)}</small></span><span class="checkmark">${icon(done ? "check_circle" : "radio_button_unchecked")}</span></label>`; }).join("")}</section><section class="safety-banner compact">${icon("volunteer_activism")}<div><strong>Make prevention social.</strong><p>Share accurate information, avoid stigma, and encourage people to seek qualified care early.</p></div></section></div>`;
  }

  function renderLibrary() {
    const query = normalize(state.libraryQuery);
    const filtered = DISEASES.filter((disease) => diseaseMatches(query, disease) || normalize(`${disease.name} ${disease.category} ${(disease.aliases || []).join(" ")}`).includes(query));
    return `<div class="page-shell animate-fade-up"><section class="page-intro library-intro"><p class="eyebrow">${icon("menu_book")} ${escapeHTML(t("exploreLibrary"))}</p><h1>${escapeHTML(t("libraryTitle"))}</h1><p class="page-subtitle">${escapeHTML(t("libraryCopy"))}</p><div class="library-search">${icon("search")}<input id="library-search-input" value="${escapeHTML(state.libraryQuery)}" placeholder="Search dengue, asthma, prevention…" aria-label="Search disease library" /><span class="search-count">${filtered.length}/${DISEASES.length}</span></div></section><section class="library-grid">${filtered.length ? filtered.map((disease) => `<article class="library-card"><div class="library-card-top"><span class="library-icon ${disease.tone}">${icon(disease.icon)}</span><span class="category-tag">${escapeHTML(disease.category)}</span></div><h3>${escapeHTML(disease.name)}</h3><p>${escapeHTML(disease.summary)}</p><div class="library-actions"><button onclick="app.askAbout('${disease.id}')">Ask Seva Saathi ${icon("arrow_forward")}</button></div></article>`).join("") : `<div class="empty-state">${icon("search_off")}<h3>No matching topic yet</h3><p>Try a disease name, abbreviation, or common symptom.</p></div>`}</section></div>`;
  }

  function renderProfile() {
    return `<div class="page-shell animate-fade-up"><section class="page-intro profile-intro"><p class="eyebrow">${icon("person")} ${escapeHTML(t("profileTitle"))}</p><h1>${escapeHTML(t("profileTitle"))}</h1><p class="page-subtitle">${escapeHTML(t("profileCopy"))}</p></section><section class="profile-layout"><form id="profile-form" class="profile-card glass-card"><div class="profile-card-heading">${icon("person")}<div><h2>Personal context</h2><p>Optional context for more relevant educational guidance.</p></div></div><label>Name<input name="name" maxlength="60" value="${escapeHTML(state.profile.name || "")}" placeholder="Community member" /></label><label>Age group<input name="age" maxlength="40" value="${escapeHTML(state.profile.age || "")}" placeholder="For example: adult" /></label><label>Pregnancy or life stage<select name="pregnancy"><option value="">Not specified</option><option value="pregnant" ${state.profile.pregnancy === "pregnant" ? "selected" : ""}>Pregnant</option><option value="postpartum" ${state.profile.pregnancy === "postpartum" ? "selected" : ""}>Postpartum</option><option value="child" ${state.profile.pregnancy === "child" ? "selected" : ""}>Child or adolescent</option></select></label><label>Conditions or medicines to mention<input name="conditions" maxlength="200" value="${escapeHTML(state.profile.conditions || "")}" placeholder="Optional" /></label><label>Location or region<input name="location" maxlength="80" value="${escapeHTML(state.profile.location || "")}" placeholder="Optional—used only as context" /></label><button class="primary-action" type="submit">${icon("save")} ${escapeHTML(t("save"))}</button><p class="form-note">This is not a medical record. Avoid entering highly sensitive information.</p></form><aside class="profile-side"><div class="side-note blue-note">${icon("privacy_tip")}<strong>Privacy reminder</strong><p>Chat, profile notes, checklist progress, and demo analytics stay in this browser.</p></div><div class="side-note green-note">${icon("health_and_safety")}<strong>Safety reminder</strong><p>Do not use the chatbot to delay emergency help or to choose a personal dose.</p></div></aside></section></div>`;
  }

  function renderDashboard() {
    const completed = PREVENTION_CHECKLIST.filter((item) => state.checklist[item.id]).length;
    const topDisease = Object.entries(state.activity.diseaseViews).sort((a, b) => b[1] - a[1])[0];
    const topDiseaseName = topDisease ? (DISEASES.find((item) => item.id === topDisease[0])?.name || "Health topics") : "No topic yet";
    const completionPercent = Math.round((completed / PREVENTION_CHECKLIST.length) * 100);
    return `<div class="page-shell animate-fade-up"><section class="page-intro dashboard-intro"><p class="eyebrow">${icon("insights")} ${escapeHTML(t("dashboard"))}</p><h1>${escapeHTML(t("dashboardTitle"))}</h1><p class="page-subtitle">${escapeHTML(t("dashboardCopy"))}</p></section><section class="metric-grid"><article class="metric-card metric-blue"><span>${icon("chat_bubble")}</span><strong>${state.activity.messages}</strong><small>Questions asked</small></article><article class="metric-card metric-green"><span>${icon("health_and_safety")}</span><strong>${state.activity.triageChecks}</strong><small>Triage checks</small></article><article class="metric-card metric-amber"><span>${icon("task_alt")}</span><strong>${completionPercent}%</strong><small>Prevention progress</small></article><article class="metric-card metric-violet"><span>${icon("search")}</span><strong>${escapeHTML(topDiseaseName)}</strong><small>Most explored topic</small></article></section><section class="dashboard-layout"><article class="dashboard-card glass-card"><div class="dashboard-card-heading"><div><p class="eyebrow muted">${icon("volunteer_activism")} Action progress</p><h2>Small steps, visible impact</h2></div><span class="dashboard-number">${completed}/${PREVENTION_CHECKLIST.length}</span></div><div class="progress-track large"><span style="width:${completionPercent}%"></span></div><p>Complete prevention actions to build a safer-home routine. Progress is stored locally and can be reset by clearing site data.</p><button class="secondary-action" onclick="app.switchTab('prevention')">${icon("checklist")} Open checklist</button></article><article class="dashboard-card glass-card"><div class="dashboard-card-heading"><div><p class="eyebrow muted">${icon("route")} Demo readiness</p><h2>Show the full journey</h2></div></div><ol class="journey-list"><li class="done">${icon("translate")} Ask in a familiar language</li><li class="done">${icon("fact_check")} See sources and warning signs</li><li class="done">${icon("shield") } Track a prevention action</li><li>${icon("campaign")} Check official advisories</li></ol><button class="primary-action" onclick="app.runDemo('dengue')">${icon("play_arrow")} Run showcase demo</button></article></section></div>`;
  }

  function renderOutbreak() {
    return `<div class="page-shell animate-fade-up"><section class="page-intro outbreak-intro"><p class="eyebrow">${icon("campaign")} ${escapeHTML(t("outbreak"))}</p><h1>${escapeHTML(t("outbreakTitle"))}</h1><p class="page-subtitle">${escapeHTML(t("outbreakCopy"))}</p></section><section class="advisory-banner">${icon("verified")}<div><strong>No invented live alerts</strong><p>This prototype separates educational content from live public-health reporting. Connect an approved advisory API before presenting real-time outbreak data.</p></div></section><section class="resource-grid">${OUTBREAK_RESOURCES.map((resource) => `<a class="resource-card" href="${resource.url}" target="_blank" rel="noopener noreferrer"><span class="resource-icon">${icon(resource.icon)}</span><strong>${escapeHTML(resource.title)}</strong><small>${escapeHTML(resource.detail)}</small><span class="resource-cta">Open official source ${icon("open_in_new")}</span></a>`).join("")}</section><section class="source-strip">${icon("info")}<div><strong>Hackathon-ready integration point</strong><span>Use this view to explain how verified local alerts, vaccination drives, and seasonal advisories can be connected without fabricating information.</span></div></section></div>`;
  }

  function renderCurrentView() {
    const main = document.getElementById("main-content");
    if (!main) return;
    const views = { home: renderHome, chat: renderChat, prevention: renderPrevention, library: renderLibrary, profile: renderProfile, dashboard: renderDashboard, outbreak: renderOutbreak };
    main.innerHTML = (views[state.activeTab] || renderHome)();
    updateNavigation();
    bindViewEvents();
    if (state.activeTab === "chat") {
      renderChatThread();
      if (!state.isResponding) document.getElementById("chat-input")?.focus();
    }
    updateOfflineStatus();
  }

  function updateNavigation() {
    document.querySelectorAll("[data-tab]").forEach((button) => {
      const isActive = button.dataset.tab === state.activeTab;
      button.classList.toggle("active-tab", isActive);
      button.classList.toggle("text-primary", isActive);
      button.classList.toggle("font-bold", isActive);
      button.classList.toggle("text-on-surface-variant", !isActive);
    });
  }

  function bindViewEvents() {
    const input = document.getElementById("chat-input");
    const send = document.getElementById("send-message-btn");
    if (input) {
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter" && !event.shiftKey) {
          event.preventDefault();
          sendMessage(input.value);
        }
      });
    }
    if (send) send.addEventListener("click", () => sendMessage(input?.value));

    const libraryInput = document.getElementById("library-search-input");
    if (libraryInput) {
      libraryInput.addEventListener("input", (event) => {
        state.libraryQuery = event.target.value;
        renderCurrentView();
        const newInput = document.getElementById("library-search-input");
        if (newInput) { newInput.focus(); newInput.setSelectionRange(newInput.value.length, newInput.value.length); }
      });
    }

    document.querySelectorAll("[data-checklist-id]").forEach((checkbox) => {
      checkbox.addEventListener("change", (event) => {
        state.checklist[event.target.dataset.checklistId] = event.target.checked;
        state.activity.checklistCompleted = PREVENTION_CHECKLIST.filter((item) => state.checklist[item.id]).length;
        saveState();
        renderCurrentView();
        showToast(t("checklistSaved"), "check_circle");
      });
    });

    const profileForm = document.getElementById("profile-form");
    if (profileForm) profileForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(profileForm);
      state.profile = {
        name: String(data.get("name") || "Community member").trim() || "Community member",
        age: String(data.get("age") || "").trim(),
        pregnancy: String(data.get("pregnancy") || "").trim(),
        conditions: String(data.get("conditions") || "").trim(),
        location: String(data.get("location") || "").trim()
      };
      saveState();
      refreshSidebarProfile();
      showToast(t("profileSaved"), "check_circle");
    });
  }

  function switchTab(tab) {
    const allowed = ["home", "chat", "prevention", "library", "profile", "dashboard", "outbreak"];
    state.activeTab = allowed.includes(tab) ? tab : "home";
    renderCurrentView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function clearChat() {
    state.chatMessages = [{ role: "bot", content: "Namaste, I’m Seva Saathi. What would you like to learn about today?", time: Date.now() }];
    state.healthDisclaimerShown = false;
    state.isResponding = false;
    saveState();
    if (state.activeTab !== "chat") switchTab("chat"); else { renderCurrentView(); showToast("Started a fresh conversation.", "restart_alt"); }
  }

  function askAbout(id) {
    const disease = DISEASES.find((item) => item.id === id);
    if (disease) quickQuestion(`What should I know about ${disease.name}?`);
  }

  function runDemo(id) {
    const scenario = DEMO_SCENARIOS.find((item) => item.id === id) || DEMO_SCENARIOS[0];
    trackActivity("demo");
    switchTab("chat");
    window.setTimeout(() => sendMessage(scenario.question), 180);
  }

  function openModal(title, content, options = {}) {
    const overlay = document.getElementById("modal-overlay");
    const container = document.getElementById("modal-container");
    if (!overlay || !container) return;
    container.innerHTML = `<div class="modal-header"><div><p class="eyebrow muted">Seva Saathi</p><h2>${escapeHTML(title)}</h2></div><button class="modal-close" aria-label="Close dialog" onclick="app.closeModal()">${icon("close")}</button></div><div class="modal-body">${content}</div>`;
    overlay.classList.remove("pointer-events-none", "opacity-0");
    container.classList.remove("scale-95");
    container.classList.add("scale-100", "modal-pop");
    if (options.onReady) options.onReady(container);
  }

  function closeModal() {
    const overlay = document.getElementById("modal-overlay");
    const container = document.getElementById("modal-container");
    if (!overlay || !container) return;
    overlay.classList.add("pointer-events-none", "opacity-0");
    container.classList.add("scale-95");
    container.classList.remove("scale-100");
  }

  function openSecurityModal() {
    openModal("Privacy & safety", `<div class="modal-icon green-note">${icon("shield_lock")}</div><p>Seva Saathi is a browser-based health education experience. It does not verify identity, diagnose illness, or replace a doctor, pharmacist, or emergency service.</p><div class="modal-list"><div>${icon("lock")}No account or sign-in is required.</div><div>${icon("storage")}Chat history is saved locally in this browser for convenience.</div><div>${icon("warning")}Do not enter passwords, identification numbers, or highly sensitive records.</div></div><button class="primary-action" onclick="app.closeModal()">${icon("check")} Understood</button>`);
  }

  function openPrivacyPolicyModal() {
    openModal("Privacy & safety standard", `<p><strong>Use Seva Saathi for education, not emergency care.</strong> The answers are designed to explain common conditions, prevention, and questions to ask a professional.</p><div class="response-warning"><strong>Medication boundary:</strong> The chatbot will not select a personal dose, prescribe, or tell you to stop a prescribed medicine. A clinician or pharmacist should review medicines, allergies, pregnancy, age, and chronic conditions.</div><p>You can clear chat history with <strong>New chat</strong> or by clearing this site’s local storage in your browser settings.</p><button class="secondary-action" onclick="app.closeModal()">Close</button>`);
  }

  function openHealthHistoryModal() {
    const rows = state.triageHistory.length ? state.triageHistory.map((item) => `<div class="history-row"><div><strong>${escapeHTML(item.summary)}</strong><small>${escapeHTML(item.date)}</small></div><span>${escapeHTML(item.action)}</span></div>`).join("") : `<div class="empty-state small">${icon("history_toggle_off")}<p>No symptom checks saved yet.</p></div>`;
    openModal("Health & triage history", `<p class="modal-lead">Your saved symptom-check summaries stay in this browser. They are not a diagnosis or a medical record.</p><div class="history-list">${rows}</div><button class="secondary-action" onclick="app.closeModal()">Close</button>`);
  }

  function startSymptomChecker() {
    openModal("Quick symptom check", `<p class="modal-lead">Share a few details and Seva Saathi will suggest a sensible next step. This cannot diagnose a condition.</p><form id="triage-form" class="triage-form"><label>What is bothering you?<textarea name="symptoms" rows="3" required placeholder="For example: fever and headache for two days"></textarea></label><div class="triage-two-col"><label>How long?<input name="duration" required placeholder="For example: 2 days" /></label><label>Age group<select name="age"><option value="adult">Adult</option><option value="child">Child</option><option value="older adult">Older adult</option><option value="pregnant">Pregnant</option><option value="infant">Infant</option></select></label></div><label class="checkbox-line"><input type="checkbox" name="redFlags" /> I have severe breathing difficulty, chest pain, confusion, fainting, seizure, or heavy bleeding.</label><button class="primary-action" type="submit">${icon("health_and_safety")} Review next step</button></form>`, { onReady: (container) => {
      container.querySelector("#triage-form")?.addEventListener("submit", (event) => {
        event.preventDefault();
        const form = event.currentTarget;
        const data = new FormData(form);
        const symptoms = String(data.get("symptoms") || "").trim();
        const duration = String(data.get("duration") || "").trim();
        const age = String(data.get("age") || "adult");
        const redFlags = data.get("redFlags") === "on";
        trackActivity("triage");
        const result = getTriageResult(symptoms, duration, age, redFlags);
        const record = { summary: symptoms, action: result.actionLabel, date: new Date().toLocaleString() };
        state.triageHistory.unshift(record);
        saveState();
        container.querySelector(".modal-body").innerHTML = `<div class="triage-result ${result.tone}"><div class="triage-result-icon">${icon(result.icon)}</div><p class="eyebrow">Suggested next step</p><h3>${escapeHTML(result.heading)}</h3><p>${result.body}</p><div class="response-warning"><strong>Remember:</strong> This is not a diagnosis. ${escapeHTML(result.warning)}</div>${sourceMarkup()}<div class="flex flex-wrap gap-3 mt-5"><button class="primary-action" onclick="app.closeModal(); app.switchTab('chat');">${icon("chat_bubble")} Ask Seva Saathi</button><button class="secondary-action" onclick="app.closeModal()">Close</button></div></div>`;
      });
    }});
  }

  function getTriageResult(symptoms, duration, age, redFlags) {
    const text = normalize(symptoms);
    if (redFlags || hasAny(text, ["cant breathe", "cannot breathe", "chest pain", "unconscious", "confusion", "seizure", "heavy bleeding", "coughing blood"])) {
      return { heading: "Please seek emergency help now", body: "Call your local emergency number or go to the nearest emergency department. Do not drive yourself if you are faint, confused, or having severe breathing trouble.", warning: "Chat cannot safely assess emergency symptoms.", actionLabel: "Emergency help", tone: "urgent", icon: "emergency" };
    }
    if (hasAny(text, ["fever", "cough", "sore throat", "vomit", "diarrhea", "loose motion"]) && (age === "infant" || age === "pregnant" || age === "older adult")) {
      return { heading: "Arrange a clinician call soon", body: `Because you selected ${escapeHTML(age)} and described ${escapeHTML(duration)}, contact a qualified clinician or local health line today for personalized advice. Keep fluids going if you can and monitor for worsening symptoms.`, warning: "Go urgently if breathing becomes difficult, you cannot keep fluids down, or you become confused or unusually sleepy.", actionLabel: "Clinician soon", tone: "amber", icon: "schedule" };
    }
    if (hasAny(text, ["dehydrated", "dry mouth", "not urinating", "very thirsty", "dizzy"])) {
      return { heading: "Focus on hydration and get medical advice", body: "Take small, frequent sips of a suitable oral rehydration solution if you can drink. Contact a clinician promptly, especially if urine is very low, vomiting continues, or symptoms are worsening.", warning: "Severe dehydration can become an emergency.", actionLabel: "Prompt advice", tone: "amber", icon: "water_drop" };
    }
    return { heading: "Monitor and arrange routine advice", body: `For ${escapeHTML(duration)}, write down symptoms, temperature if relevant, medicines already taken, and any exposures or travel. Arrange a clinician or pharmacist conversation if symptoms persist, worsen, or concern you.`, warning: "Do not start antibiotics or change prescribed medicines based only on this check.", actionLabel: "Monitor safely", tone: "green", icon: "event_note" };
  }

  function refreshSidebarProfile() {
    const target = document.getElementById("sidebar-user-name");
    if (target) target.textContent = state.profile.name || "Community member";
  }

  function showToast(message, iconName = "info") {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast-animate glass-card toast-card";
    toast.innerHTML = `${icon(iconName)}<span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);
    window.setTimeout(() => toast.remove(), 3400);
  }

  const app = {
    switchTab,
    sendMessage,
    quickQuestion,
    askQuestion: quickQuestion,
    askAbout,
    runDemo,
    clearChat,
    toggleLanguage,
    startVoiceInput,
    speakLatestResponse,
    installApp,
    openSecurityModal,
    openPrivacyPolicyModal,
    openHealthHistoryModal,
    startSymptomChecker,
    closeModal
  };

  window.app = app;

  document.addEventListener("DOMContentLoaded", () => {
    document.documentElement.lang = state.language === "hi" ? "hi" : "en";
    document.querySelectorAll(".language-toggle-label").forEach((element) => { element.textContent = t("language"); });
    renderCurrentView();
    refreshSidebarProfile();
    registerOfflineMode();
    document.getElementById("modal-overlay")?.addEventListener("click", (event) => {
      if (event.target.id === "modal-overlay") closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeModal();
    });
  });
})();
