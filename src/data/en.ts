import type { Content } from './types';
import { site } from './site';

export const en: Content = {
  meta: {
    title: `${site.name}, Information Security Analyst`,
    description: `Profile, projects and blog posts of ${site.name}, Information Security Analyst.`,
  },
  nav: [
    { id: 'about', label: 'About' },
    { id: 'case-studies', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'contact', label: 'Contact' },
  ],
  ui: {
    skip: 'Skip to content', menu: 'Menu',
    backToBlog: 'All blog posts', inEnglish: '',
    notFound: 'No such file or directory', imprint: 'Imprint', privacy: 'Privacy',
    tools: 'Tools', platform: 'Platform', topic: 'Topic', email: 'Send an email',
  },
  hero: {
    greeting: 'Hey, it\'s Ehti',
    hook: ['Curious about how systems fail.', 'Serious about keeping them safe.'],
  },
  terminal: {
    label: 'Terminal',
    areas: ['IT Security Analyst', 'Vulnerability Assessment', 'Cloud Security', 'Network Security', 'Threat Hunter'],
  },
  about: {
    title: 'The person behind the screen',
    imageAlt: 'Four small robots march toward a glowing server and fall into a hidden pit. A shield with a padlock slides over it and locks it.',
    paragraphs: [
      'I\'m a security engineer exploring **vulnerability assessment**, **security monitoring**, **Cloud security**, **Network security** and **Threat hunting**. The more of the field I see, the better I understand what I\'m protecting. For me, security is debugging with an opponent. I enjoy working out what a system does with input its developers never expected, how an attacker could move from there through the application, operating system, identities, network and cloud, and which trace at each step would give them away in time to stop them.',
      'As an IT security analyst, I uncovered vulnerabilities before attackers could use them, built detection rules mapped to MITRE ATT&CK, and helped companies in finance and healthcare achieve ISO 27001 certification. I carry the same focus on results into my projects: a detection pipeline that spots flood attacks on a 5G network, an Azure honeynet I attacked and then hardened until the incidents stopped, and a forensic tool that takes manual work out of investigations. For a company, that means weak spots found earlier, attacks noticed sooner and incidents resolved with less effort.',
    ],
    expertiseLabel: 'Core expertise',
    expertise: [
      'IT Security',
      'Vulnerability Assessment',
      'Threat Hunting & Mitigation',
      'SOC Operations',
      'SIEM & SOAR',
      'Cloud Security',
      'Network Security',
      'Digital Forensics & Malware Analysis',
      'GRC',
      'Information Security Management (ISMS)',
      'Risk & Compliance',
    ],
    location: 'Ilmenau, Thuringia, Germany · open to relocation',
    degree: 'M.Sc. RCSE (Informatik), Technische Universität Ilmenau',
  },
  cases: { title: 'Stories from the field', intro: 'What was at risk, what I did, and what changed.', projects: 'Projects', blogs: 'Blogs' },
  experience: {
    title: 'The journey so far',
    roles: [
      {
        period: '11/2025 – 09/2026',
        title: 'Research Assistant',
        org: 'Technische Universität Ilmenau',
        points: [
          'Designed a four-stage Suricata and Wazuh SIEM pipeline that detects 5G attacks.',
          'Built a z-score model that detected 100% of ICMP floods and 71% of TLS floods.',
          'Wrote three Suricata signatures with a false-positive rate of about 6.6%.',
          'Stress-tested detection by simulating TLS, UDP and ICMP floods with hping3.',
          'Developed a Python and Prometheus tool that monitors Open5GS performance.',
          'Deployed a 5G O-RAN testbed (Docker, Open5GS, srsRAN) and wrote a runbook so that future students and researchers can reuse it.',
        ],
      },
      {
        period: '01/2023 – 03/2025',
        title: 'IT Security Analyst',
        org: 'Stingray, Pakistan',
        award: 'Employee of the Month',
        points: [
          'Supported the ISO 27001 certification of two clients in finance and healthcare, both successful.',
          'Uncovered 15+ vulnerabilities across 50+ assessments and prioritised fixes by CVSS severity.',
          'Built 20+ detection rules and dashboards mapped to MITRE ATT&CK.',
          'Triaged Defender XDR/EDR alerts and escalated confirmed incidents.',
          'Ran penetration tests with Burp Suite, Nmap and Nessus.',
          'Wrote three incident handling playbooks for a consistent team response.',
          'Ran phishing campaigns and trained IT departments.',
        ],
      },
    ],
    educationTitle: 'Where the curiosity began',
    education: [
      {
        period: '2024 – 2027',
        title: 'M.Sc. Research in Computer and Systems Engineering',
        org: 'Technische Universität Ilmenau',
        points: [
          'Courses: Communication Networks, Information Security, Cloud Computing, Advanced Database',
        ],
      },
      {
        period: '2019 – 2023',
        title: 'B.Sc. Computer Science',
        org: 'FAST NUCES, Pakistan',
        points: [
          'Courses: Programming Fundamentals, Information Security, Database',
          'Final year project: Car RecovR, a web portal for recovering stolen vehicles, built in a team with FastAPI, React and MongoDB. I created the X.509 certificates, the role-based access control with JWT, and the GitLab CI pipeline.',
        ],
      },
    ],
  },
  certificates: {
    title: 'Milestones',
    certificatesTitle: 'Certificates',
    certificates: [
      { badge: 'shield', name: 'Certified Defensive Security Analyst (CDSA)', issuer: 'Hack The Box', date: '2026' },
      { badge: 'lock', name: 'Certified in Cybersecurity (CC)', issuer: 'ISC2', date: '2022' },
      { badge: 'network', name: 'Introduction to Cybersecurity', issuer: 'Cisco', date: '2022' },
      { badge: 'board', name: 'Scrum Foundation Professional Certification (SFPC)', issuer: 'CertiProf', date: '2022' },
    ],
    awardsTitle: 'Awards',
    awards: [
      { badge: 'star', name: 'Employee of the Month', issuer: 'Stingray', date: '03/2024' },
      { badge: 'trophy', name: '3rd place, Intra FAST CTF 2023', issuer: 'ACM Cyber Security Chapter', date: '10/2023' },
      { badge: 'flag', name: 'Top 15', issuer: 'Pakistan Cyber Security Challenge', date: '11/2022' },
    ],
  },
  contact: {
    title: 'Let\'s secure something together',
    text: 'If you have a question about a project, an idea to work on or a security problem on your mind, I\'d be happy to hear from you.',
  },
  footer: 'Attackers share what they know. So should we.',
  imprint: {
    title: 'Imprint',
    sections: [
      { title: 'Responsible for this site', lines: ['[[Full legal name]]', '[[Street and number]]', '[[Postcode and city]]'] },
      { title: 'Contact', lines: ['[[Email address]]', '[[Phone number, if you want to list one]]'] },
    ],
  },
  privacy: {
    title: 'Privacy',
    sections: [
      { title: 'Controller', lines: ['[[Full legal name]]', '[[Address and email]]'] },
      { title: 'Hosting and server logs', lines: ['[[Name of the hosting provider, what it logs, for how long, and on what legal basis. Fill in once hosting is chosen.]]'] },
      { title: 'Cookies, analytics and fonts', lines: ['This site sets no cookies and uses no analytics. Fonts are served from this site, not from a third party.'] },
      { title: 'Contact by email', lines: ['[[How you handle emails you receive, and how long you keep them]]'] },
      { title: 'Your rights', lines: ['[[Rights under the GDPR, and the supervisory authority for your federal state]]'] },
    ],
  },
};
