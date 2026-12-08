// All copy comes from Barakat's CV. Privacy: no phone number, no address beyond city/country.
export const me = {
  first: 'Barakat',
  full: 'Barakat Bukola Alli',
  roleLines: ['Cybersecurity &', 'GRC Analyst'],
  email: 'allibarakat40@gmail.com',
  github: 'https://github.com/allibarakat40',
  linkedin: 'https://www.linkedin.com/in/barakat-bukola-alli-871540347',
  resume: '/resume.html',
  tz: 'Asia/Kuala_Lumpur',
};

// 7 CV projects become the 8 "films"; the 8th is the Wireshark phishing-traffic research paper.
export const films = [
  { id: 'risk', kind: 'Risk management system', title: 'CyberRisk Manager', line: 'Identify, assess, monitor and mitigate information security risks.' },
  { id: 'logs', kind: 'Security monitoring', title: 'Login Log Analyser', line: 'Spots suspicious login patterns and brute-force attempts in auth logs.' },
  { id: 'grc', kind: 'Compliance system', title: 'GRC Compliance Manager', line: 'Governance, risk tracking and regulatory compliance monitoring.' },
  { id: 'vendor', kind: 'Third-party risk', title: 'Vendor Risk Manager', line: 'Evaluates and monitors cybersecurity risk across third-party vendors.' },
  { id: 'incident', kind: 'Incident response', title: 'Security Incident Manager', line: 'Documents, tracks and coordinates cybersecurity incidents to resolution.' },
  { id: 'hash', kind: 'Digital forensics', title: 'Hash Integrity Checker', line: 'Cryptographic hashes that prove files and evidence were not altered.' },
  { id: 'gap', kind: 'Security assessment', title: 'University Gap Assessment', line: 'An institutional review of security practices, gaps and controls.' },
  { id: 'pcap', kind: 'Research · Wireshark', title: 'Phishing Traffic Analysis', line: 'Network traffic analysis of phishing email transmission, presented in Lombok.' },
];

export const core = [
  {
    id: 'risk', kind: 'Cybersecurity risk management', name: 'CyberRisk Manager',
    hook: 'Turning loose worries into a ranked risk register.',
    beats: [
      ['The problem', 'Information security risks were scattered and unmeasured, so nobody could say which ones mattered most.'],
      ['What I built', 'A risk management system to identify, assess, monitor and mitigate information security risks in one place.'],
      ['The result', 'Structured risk evaluation and reporting, with each risk scored and tracked through mitigation.'],
    ],
    stack: 'JavaScript · Python', url: 'cyberrisk.manager',
  },
  {
    id: 'logs', kind: 'Security monitoring', name: 'Login Log Analyser',
    hook: 'Reading authentication logs the way an attacker writes them.',
    beats: [
      ['The problem', 'Brute-force attempts hide inside thousands of ordinary authentication events.'],
      ['What I built', 'A log analysis tool that examines authentication activity and maps login patterns over time.'],
      ['The result', 'Suspicious login patterns and potential brute-force attacks are surfaced for security event detection.'],
    ],
    stack: 'Python · Linux', url: 'log-analyser.local',
  },
  {
    id: 'grc', kind: 'Governance, risk & compliance', name: 'GRC Compliance Manager',
    hook: 'Compliance you can ask a question of.',
    beats: [
      ['The problem', 'Governance processes, risks and compliance duties lived in separate places.'],
      ['What I built', 'A compliance management system for governance processes, risk tracking and regulatory monitoring.'],
      ['The result', 'Compliance oversight and internal control assessment brought together in one view.'],
    ],
    stack: 'JavaScript · Python', url: 'grc.compliance',
  },
];

export const counters = [
  { n: 7, label: 'Security projects built' },
  { n: 3, label: 'Certifications earned' },
  { n: 9, label: 'Awards & recognitions' },
  { n: 2, label: 'Research papers' },
];

export const facts = [
  ['Based in', 'Kedah, Malaysia'],
  ['Studying', 'BSc Computer Science'],
  ['University', 'Albukhary International'],
  ['Certified', 'ISC2 CC · PCEP'],
  ['Leads', 'VP, Nigerian Student Community'],
  ['Focus', 'Cybersecurity & GRC'],
];

// tone: 0 black, 1 blue, 2 white
export const skills = [
  ...['Network Security', 'Security Monitoring', 'Incident Response', 'Vulnerability Assessment', 'Hash Verification', 'Digital Evidence', 'Security Awareness', 'Wireshark', 'Nmap', 'TCP/IP', 'Linux', 'Networking'].map((s) => [s, 0]),
  ...['Risk Management', 'Gap Assessment', 'Vendor Risk', 'Compliance Monitoring', 'Internal Controls', 'Security Policy', 'Technical Docs'].map((s) => [s, 1]),
  ...['Python', 'JavaScript', 'HTML', 'CSS', 'Windows', 'Excel', 'Google Workspace', 'Leadership', 'Arabic–English', 'Problem-Solving'].map((s) => [s, 2]),
];

export const journey = {
  start: 2021, end: 2028,
  steps: [
    { at: 2021.5, year: '2021', period: '2021', title: 'Senior Prefect, WAEC', place: 'The Pen Muslim Schools · Lagos', line: 'Led student representatives and finished secondary school (SSCE).' },
    { at: 2022.5, year: '2022', period: '2022', title: 'NBAIS Certification', place: 'National Board of Arabic & Islamic Studies · Lagos', line: 'Certified in Arabic and Islamic studies; she also translates Arabic–English.' },
    { at: 2023.4, year: '2023', period: '2023 – 2024', title: 'Welfare Director', place: 'Kwara State University · Malete', line: 'Outstanding Student of the Year 2022/2023 and student welfare lead.' },
    { at: 2024.5, year: '2024', period: '2024', title: 'Coursera, Cybersecurity', place: 'Professional development', line: 'Threat intelligence, vulnerability assessment, Wireshark and Nmap labs.' },
    { at: 2025.3, year: '2025', period: '2025 – Present', title: 'BSc Computer Science', place: 'Albukhary International University · Kedah', line: 'General Secretary, then Vice President of the Nigerian Student Community.' },
    { at: 2026.3, year: '2026', period: '2026', title: 'CTF & Research', place: 'AIU Cybersecurity Week · Lombok conference', line: 'Capture The Flag, ISC2 CC, and a Wireshark phishing-traffic paper.' },
    { at: 2027.5, year: 'Next', period: "What's next", title: 'Security & GRC roles', place: 'Open to internships', line: 'Bringing risk, compliance and monitoring skills to a security team.' },
  ],
};

export const achievements = [
  { n: 1, suffix: 'st', cap: 'Outstanding Student of the Year', sub: 'Kwara State University · 2022/2023' },
  { n: 2, suffix: 'nd', cap: 'Place, Islamic Speech Competition', sub: '2025' },
  { n: 3, suffix: 'rd', cap: 'Place, Hult Prize OnCampus', sub: '2025' },
  { n: 3, suffix: '', cap: 'Cybersecurity Week contests', sub: 'CTF · Content creation · Infographics, 2026' },
  { n: 1, suffix: '', cap: 'Verbal Commendation, Model UN', sub: 'Germany · UN Human Rights Council' },
  { n: 2, suffix: '', cap: 'Research papers', sub: 'Phishing traffic analysis · AI governance in Africa' },
];

export const register = [
  ['Certified in Cybersecurity (CC)', 'ISC2'],
  ['PCEP™ Certified Entry-Level Python Programmer', 'Python Institute'],
  ['Professional Development in Cybersecurity', 'Coursera'],
  ['NBAIS Certification', 'National Board of Arabic & Islamic Studies'],
  ['WAEC SSCE', 'West Africa Examination Council'],
  ['Beauty with Brain Award', 'Kwara State University'],
  ['Building A Better Nation Debate', 'Participant'],
  ['Nutral Conference Lombok Series', 'Presenter · 2026'],
];
