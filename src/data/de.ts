import type { Content } from './types';
import { site } from './site';

export const de: Content = {
  meta: {
    title: `${site.name}, Information Security Analyst`,
    description: `Profil, Projekte und Blogbeiträge von ${site.name}, Information Security Analyst.`,
  },
  nav: [
    { id: 'about', label: 'Profil' },
    { id: 'case-studies', label: 'Projekte' },
    { id: 'experience', label: 'Werdegang' },
    { id: 'certificates', label: 'Zertifikate' },
    { id: 'contact', label: 'Kontakt' },
  ],
  ui: {
    skip: 'Zum Inhalt springen', menu: 'Menü',
    backToBlog: 'Alle Blogbeiträge', inEnglish: 'auf Englisch',
    notFound: 'Datei oder Verzeichnis nicht gefunden', imprint: 'Impressum', privacy: 'Datenschutz',
    tools: 'Werkzeuge', platform: 'Plattform', topic: 'Thema', email: 'E-Mail schreiben',
  },
  hero: {
    greeting: 'Hey, ich bin Ehti',
    hook: ['Neugierig darauf, wie Systeme versagen.', 'Konsequent darin, sie zu schützen.'],
  },
  terminal: {
    label: 'Terminal',
    areas: ['IT Security Analyst', 'Schwachstellenanalyse', 'Cloud-Sicherheit', 'Netzwerksicherheit', 'Threat Hunter'],
  },
  about: {
    title: 'Der Mensch hinter dem Bildschirm',
    imageAlt: 'Vier kleine Roboter laufen auf einen leuchtenden Server zu und fallen in eine versteckte Grube. Ein Schild mit Vorhängeschloss schiebt sich darüber und verschließt sie.',
    paragraphs: [
      'Ich bin Security Engineer und beschäftige mich mit **Schwachstellenanalyse**, **Security Monitoring**, **Cloud-Sicherheit**, **Netzwerksicherheit** und **Threat Hunting**. Je mehr ich von diesem Gebiet sehe, desto besser verstehe ich, was ich schütze. Für mich ist Sicherheit wie Debugging mit einem Gegner. Ich finde gern heraus, was ein System mit Eingaben macht, mit denen seine Entwickler nie gerechnet haben, wie sich ein Angreifer von dort durch Anwendung, Betriebssystem, Identitäten, Netzwerk und Cloud bewegen könnte und welche Spur ihn bei jedem Schritt rechtzeitig verraten würde, um ihn noch zu stoppen.',
      'Als IT Security Analyst habe ich Schwachstellen aufgedeckt, bevor Angreifer sie ausnutzen konnten, Erkennungsregeln nach MITRE ATT&CK entwickelt und Unternehmen aus dem Finanz- und Gesundheitswesen auf dem Weg zur ISO-27001-Zertifizierung unterstützt. Mit demselben Blick für Ergebnisse gehe ich an meine Projekte heran: eine Erkennungspipeline, die Flood-Angriffe in einem 5G-Netz bemerkt, ein Azure-Honeynet, das ich angegriffen und dann gehärtet habe, bis die Vorfälle ausblieben, und ein Forensik-Werkzeug, das Handarbeit bei Untersuchungen spart. Für ein Unternehmen heißt das: Schwachstellen werden früher gefunden, Angriffe schneller bemerkt und Vorfälle mit weniger Aufwand gelöst.',
    ],
    expertiseLabel: 'Kernkompetenzen',
    expertise: [
      'IT-Sicherheit',
      'Schwachstellenanalyse',
      'Threat Hunting & Mitigation',
      'SOC-Betrieb',
      'SIEM & SOAR',
      'Cloud-Sicherheit',
      'Netzwerksicherheit',
      'Digitale Forensik & Malware-Analyse',
      'GRC',
      'Informationssicherheit (ISMS)',
      'Risiko & Compliance',
    ],
    location: 'Ilmenau, Thüringen, Deutschland · offen für einen Umzug',
    degree: 'M.Sc. RCSE (Informatik), Technische Universität Ilmenau',
  },
  cases: { title: 'Geschichten aus der Praxis', intro: 'Was auf dem Spiel stand, was ich getan habe und was sich geändert hat.', projects: 'Projekte', blogs: 'Blog' },
  experience: {
    title: 'Mein Weg bis hierher',
    roles: [
      {
        period: '11/2025 – 09/2026',
        title: 'Research Assistant',
        org: 'Technische Universität Ilmenau',
        points: [
          'Vierstufige Pipeline aus Suricata und Wazuh SIEM zur Erkennung von 5G-Angriffen entworfen.',
          'Z-Score-Modell entwickelt, das 100 % der ICMP-Floods und 71 % der TLS-Floods erkannte.',
          'Drei Suricata-Signaturen mit einer Falsch-Positiv-Rate von rund 6,6 % geschrieben.',
          'Erkennung unter Last geprüft, mit simulierten TLS-, UDP- und ICMP-Floods über hping3.',
          'Werkzeug mit Python und Prometheus zur Überwachung der Leistung von Open5GS entwickelt.',
          '5G-O-RAN-Testumgebung (Docker, Open5GS, srsRAN) aufgebaut und ein Runbook geschrieben, damit Studierende und Forschende sie weiter nutzen können.',
        ],
      },
      {
        period: '01/2023 – 03/2025',
        title: 'IT Security Analyst',
        org: 'Stingray, Pakistan',
        award: 'Mitarbeiter des Monats',
        points: [
          'ISO-27001-Zertifizierung von zwei Kunden aus Finanz- und Gesundheitswesen unterstützt, beide erfolgreich.',
          'Über 15 Schwachstellen in mehr als 50 Prüfungen aufgedeckt und ihre Behebung nach CVSS priorisiert.',
          'Über 20 Erkennungsregeln und Dashboards nach MITRE ATT&CK erstellt.',
          'Alarme aus Defender XDR/EDR bewertet und bestätigte Vorfälle eskaliert.',
          'Penetrationstests mit Burp Suite, Nmap und Nessus durchgeführt.',
          'Drei Playbooks für eine einheitliche Vorfallbehandlung geschrieben.',
          'Phishing-Kampagnen durchgeführt und IT-Abteilungen geschult.',
        ],
      },
    ],
    educationTitle: 'Wo die Neugier begann',
    education: [
      {
        period: '2024 – 2027',
        title: 'M.Sc. Research in Computer and Systems Engineering',
        org: 'Technische Universität Ilmenau',
        points: [
          'Kurse: Communication Networks, Information Security, Cloud Computing, Advanced Database',
        ],
      },
      {
        period: '2019 – 2023',
        title: 'B.Sc. Computer Science',
        org: 'FAST NUCES, Pakistan',
        points: [
          'Kurse: Programming Fundamentals, Information Security, Database',
          'Abschlussprojekt: Car RecovR, ein Webportal zum Wiederauffinden gestohlener Fahrzeuge, im Team mit FastAPI, React und MongoDB entwickelt. Von mir stammen die X.509-Zertifikate, die rollenbasierte Zugriffskontrolle mit JWT und die GitLab-CI-Pipeline.',
        ],
      },
    ],
  },
  certificates: {
    title: 'Meilensteine',
    certificatesTitle: 'Zertifikate',
    certificates: [
      { badge: 'shield', name: 'Certified Defensive Security Analyst (CDSA)', issuer: 'Hack The Box', date: '2026' },
      { badge: 'lock', name: 'Certified in Cybersecurity (CC)', issuer: 'ISC2', date: '2022' },
      { badge: 'network', name: 'Introduction to Cybersecurity', issuer: 'Cisco', date: '2022' },
      { badge: 'board', name: 'Scrum Foundation Professional Certification (SFPC)', issuer: 'CertiProf', date: '2022' },
    ],
    awardsTitle: 'Auszeichnungen',
    awards: [
      { badge: 'star', name: 'Mitarbeiter des Monats', issuer: 'Stingray', date: '03/2024' },
      { badge: 'trophy', name: '3. Platz, Intra FAST CTF 2023', issuer: 'ACM Cyber Security Chapter', date: '10/2023' },
      { badge: 'flag', name: 'Top 15', issuer: 'Pakistan Cyber Security Challenge', date: '11/2022' },
    ],
  },
  contact: {
    title: 'Gemeinsam etwas sicherer machen',
    text: 'Wenn Sie eine Frage zu einem Projekt, eine Idee für etwas Gemeinsames oder ein Sicherheitsproblem haben, freue ich mich auf Ihre Nachricht.',
  },
  footer: 'Angreifer teilen ihr Wissen. Das sollten wir auch.',
  imprint: {
    title: 'Impressum',
    sections: [
      { title: 'Verantwortlich für diese Seite', lines: ['[[Vollständiger Name]]', '[[Straße und Hausnummer]]', '[[PLZ und Ort]]'] },
      { title: 'Kontakt', lines: ['[[E-Mail-Adresse]]', '[[Telefonnummer, falls gewünscht]]'] },
    ],
  },
  privacy: {
    title: 'Datenschutz',
    sections: [
      { title: 'Verantwortlicher', lines: ['[[Vollständiger Name]]', '[[Anschrift und E-Mail]]'] },
      { title: 'Hosting und Server-Logs', lines: ['[[Name des Hosting-Anbieters, welche Daten er protokolliert, wie lange und auf welcher Rechtsgrundlage. Ausfüllen, sobald das Hosting feststeht.]]'] },
      { title: 'Cookies, Analyse und Schriften', lines: ['Diese Seite setzt keine Cookies und nutzt keine Analysedienste. Schriften werden von dieser Seite selbst geladen, nicht von Dritten.'] },
      { title: 'Kontakt per E-Mail', lines: ['[[Wie du mit erhaltenen E-Mails umgehst und wie lange du sie speicherst]]'] },
      { title: 'Ihre Rechte', lines: ['[[Rechte nach der DSGVO und die Aufsichtsbehörde deines Bundeslandes]]'] },
    ],
  },
};
