"use client";
import { useState, useEffect, useRef } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";

const translations = {
  en: {
    available: "Available for full-time roles.",
    heroTitle1: "Full Stack",
    heroTitle2: "Engineer &",
    heroTitle3: "AI Builder.",
    heroSubtitle:
      "6+ years building production SaaS, AI platforms, and ML tools. Open to senior full stack and AI engineering roles.",
    viewWork: "View my work",
    getInTouch: "Get in touch",
    yearsExp: "Years experience",
    liveProducts: "Live products",
    workPermit: "Eligible with a job offer",
    selectedWork: "Selected Work",
    projects: "Projects",
    whatIWorkWith: "What I work with",
    skills: "Skills",
    whereWorked: "Where I've worked",
    experience: "Experience",
    education: "Education",
    writing: "Writing",
    blog: "Blog",
    letsWork: "Let's work together",
    contact: "Contact",
    contactDesc:
      "I'm actively looking for full-time opportunities. Based in Germany and available immediately, eligible for the EU Blue Card with a job offer. Open to senior full stack, AI engineering, or lead roles.",
    name: "Name",
    email: "Email",
    message: "Message",
    messagePlaceholder: "Tell me about the role...",
    send: "Send message →",
    sending: "Sending...",
    sent: "Message sent!",
    liveDemo: "Live Demo",
    downloadCV: "Download CV",
    comingSoon: "Coming soon",
    live: "Live",
    nav: ["Projects", "Skills", "Experience", "Blog", "Contact"],
    navHrefs: ["projects", "skills", "experience", "blog", "contact"],
    profile:
      "Full Stack Engineer with 6+ years of experience building scalable SaaS, fintech and AI-powered platforms, mainly with TypeScript, React, Node.js and Python. Since 2025 I have designed, built and deployed six live products on my own, including a WhatsApp CRM with AES-256-GCM encryption and real-time messaging, an AI code review app for GitHub, a RAG-based agent builder and an ML portfolio analytics tool. Living in Germany, available immediately, eligible for the EU Blue Card with a job offer.",
  },
  de: {
    available: "Verfügbar für Vollzeitstellen.",
    heroTitle1: "Full Stack",
    heroTitle2: "Entwickler &",
    heroTitle3: "KI-Entwickler.",
    heroSubtitle:
      "6+ Jahre Erfahrung in der Entwicklung von SaaS-, KI- und ML-Plattformen. Offen für Senior Full Stack- und KI-Engineering-Rollen.",
    viewWork: "Meine Arbeit ansehen",
    getInTouch: "Kontakt aufnehmen",
    yearsExp: "Jahre Erfahrung",
    liveProducts: "Live-Produkte",
    workPermit: "Mit Jobangebot beantragbar",
    selectedWork: "Ausgewählte Arbeiten",
    projects: "Projekte",
    whatIWorkWith: "Womit ich arbeite",
    skills: "Kenntnisse",
    whereWorked: "Wo ich gearbeitet habe",
    experience: "Berufserfahrung",
    education: "Ausbildung",
    writing: "Schreiben",
    blog: "Blog",
    letsWork: "Lass uns zusammenarbeiten",
    contact: "Kontakt",
    contactDesc:
      "Ich suche aktiv nach Vollzeitstellen. In Deutschland ansässig und sofort verfügbar, EU Blue Card mit Jobangebot möglich. Offen für Senior Full Stack, KI-Engineering oder Lead-Rollen.",
    name: "Name",
    email: "E-Mail",
    message: "Nachricht",
    messagePlaceholder: "Erzähl mir von der Stelle...",
    send: "Nachricht senden →",
    sending: "Wird gesendet...",
    sent: "Nachricht gesendet!",
    liveDemo: "Live Demo",
    downloadCV: "Lebenslauf herunterladen",
    comingSoon: "Demnächst",
    live: "Live",
    nav: ["Projekte", "Kenntnisse", "Erfahrung", "Blog", "Kontakt"],
    navHrefs: ["projects", "skills", "experience", "blog", "contact"],
    profile:
      "Full-Stack-Entwickler mit 6+ Jahren Erfahrung in der Entwicklung skalierbarer SaaS-, Fintech- und KI-Plattformen, vor allem mit TypeScript, React, Node.js und Python. Seit 2025 habe ich sechs Live-Produkte eigenständig entworfen, gebaut und bereitgestellt, darunter ein WhatsApp-CRM mit AES-256-GCM-Verschlüsselung und Echtzeit-Messaging, eine KI-Code-Review-App für GitHub, einen RAG-basierten Agent-Builder und ein ML-Portfolio-Analysetool. In Deutschland ansässig, sofort verfügbar, EU Blue Card mit Jobangebot möglich.",
  },
};

export default function Portfolio() {
  const [lang, setLang] = useState<"en" | "de">("en");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [token, setToken] = useState("");
  const [hp, setHp] = useState(""); // honeypot
  const [error, setError] = useState(false);
  const mountedAt = useRef(0);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const t = translations[lang];

  // Blog posts are not published yet. Set to true once at least one post is live.
  const SHOW_BLOG = false;
  const navItems = t.nav
    .map((label, i) => ({ label, href: t.navHrefs[i] }))
    .filter((item) => SHOW_BLOG || item.href !== "blog");

  useEffect(() => {
    mountedAt.current = Date.now();
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => setMobileMenuOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setSending(true);
    setError(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          hp,
          token,
          elapsed: Date.now() - mountedAt.current,
        }),
      });
      if (res.ok) {
        setSent(true);
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setSent(false), 4000);
      } else {
        setError(true);
      }
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setSending(false);
      setToken("");
      turnstileRef.current?.reset(); // tokens work only once
    }
  };

  const projects = [
    {
      number: "01",
      title: "ScaleSim",
      desc: {
        en: "System design simulator for developers. Draw an architecture on a drag-and-drop canvas with 25 components, or describe it in plain English, then run traffic through it to find the bottleneck, apply a suggested fix and compare load, response time and monthly cost before and after. A tested TypeScript engine does the calculations and shows the maths for every block, while Claude AI turns descriptions into diagrams and suggests cost savings. Includes shareable links, a rate-limited NestJS API and GitHub Actions CI.",
        de: "Simulator für Systemarchitekturen. Architekturen per Drag-and-drop mit 25 Komponenten zeichnen oder in Alltagssprache beschreiben, Last simulieren, Engpässe finden, Lösungsvorschläge anwenden und Auslastung, Antwortzeit und monatliche Kosten vorher und nachher vergleichen. Eine getestete TypeScript-Engine übernimmt die Berechnungen und zeigt den Rechenweg für jeden Baustein, Claude AI erstellt Diagramme aus Beschreibungen und schlägt Einsparungen vor. Mit teilbaren Links, NestJS-API mit Rate Limiting und CI über GitHub Actions.",
      },
      tags: [
        "Next.js 16",
        "TypeScript",
        "NestJS",
        "React Flow",
        "Claude AI",
        "Vitest",
        "pnpm Monorepo",
        "GitHub Actions",
        "Railway",
      ],
      live: "https://scalesim.iamgaurav.de",
      github: "https://github.com/iamgaurav07/scalesim",
    },
    {
      number: "02",
      title: "FundFlow",
      desc: {
        en: "Full-stack fund management platform for General Partners and Limited Partners. Features DocuSign-style document signing with drag-and-drop PDF field placement and audit certificates, complete cap table management with dilution modeling and waterfall analysis, capital call automation with pro-rata LP allocation, Claude AI assistant that answers questions about your real portfolio data via SSE streaming, real-time notifications via Socket.io WebSocket gateway, XLS report generation, Python FastAPI ML service with Prophet forecasting and anomaly detection, and separate GP/LP portals with role-based access.",
        de: "Full-Stack-Fondsverwaltungsplattform für General Partner und Limited Partner. DocuSign-ähnliche Dokumentenunterzeichnung, vollständiges Cap-Table-Management mit Verwässerungsmodellierung, Capital-Call-Automatisierung, Claude-KI-Assistent für Echtzeit-Portfoliofragen, WebSocket-Benachrichtigungen, XLS-Berichtsgenerierung und Python FastAPI ML-Service.",
      },
      tags: [
        "Next.js 15",
        "TypeScript",
        "NestJS",
        "PostgreSQL",
        "Socket.io",
        "Claude AI",
        "react-pdf",
        "pdf-lib",
        "ExcelJS",
        "Python FastAPI",
        "scikit-learn",
        "AWS",
      ],
      live: "https://fundflow-web-production.up.railway.app",
      github: "https://github.com/iamgaurav07/fundflow",
    },
    {
      number: "03",
      title: "LeadLoop",
      desc: {
        en: "Production-grade multi-tenant WhatsApp & Email CRM. Features real-time messaging via WebSockets, AI-powered reply suggestions (Groq Llama 3.3 70B), AES-256-GCM encryption for messages and contacts, sales pipeline with AI auto-detection, multi-agent team inbox with conversation assignment, push notifications via Web Push API (VAPID), broadcast messaging, Stripe billing with plan gating, and PWA support. Built for small businesses to manage customer conversations at scale.",
        de: "Produktionsreifes Multi-Tenant WhatsApp- und E-Mail-CRM. Echtzeit-Messaging via WebSockets, KI-gestützte Antwortvorschläge (Groq Llama 3.3 70B), AES-256-GCM-Verschlüsselung, Multi-Agent-Posteingang, Push-Benachrichtigungen via Web Push API, Broadcast-Messaging, Stripe-Billing und PWA-Support.",
      },
      tags: [
        "Next.js 15",
        "TypeScript",
        "NestJS",
        "PostgreSQL",
        "WebSockets",
        "Groq AI",
        "AES-256-GCM",
        "Web Push API",
        "WhatsApp Business API",
        "Stripe",
        "Railway",
        "PWA",
      ],
      live: "https://getleadloop.app",
      github: "https://github.com/iamgaurav07/leadloop",
    },
    {
      number: "04",
      title: "CodeLens",
      desc: {
        en: "Production-grade multi-tenant AI code review SaaS. Connects to GitHub via a GitHub App, reviews every PR within 30 seconds using GPT-4o, posts structured feedback with severity scores, and streams results to a real-time dashboard via SSE.",
        de: "Produktionsreifes Multi-Tenant KI-Code-Review-SaaS. Verbindet sich mit GitHub via GitHub App, bewertet jeden PR innerhalb von 30 Sekunden mit GPT-4o und streamt Ergebnisse in ein Echtzeit-Dashboard via SSE.",
      },
      tags: [
        "Next.js 15",
        "TypeScript",
        "OpenAI GPT-4o",
        "GitHub Apps API",
        "PostgreSQL",
        "Drizzle ORM",
        "SSE",
        "Railway",
      ],
      live: "https://codelens-production-e6c5.up.railway.app",
      github: "https://github.com/iamgaurav07/codelens",
    },
    {
      number: "05",
      title: "DermTrack",
      desc: {
        en: "Secure medical photo tracking platform for dermatology patients and doctors. Features private daily photo uploads (up to 10 per day) with calendar history, real-time doctor-patient chat via WebSockets with image sharing, symptom tracking with interactive charts, before/after photo comparison slider, AI-powered health score, diagnosis tagging per photo, PDF report export, email sharing via Resend, and role-based access with JWT auth. Includes a doctor-patient consent system for access control.",
        de: "Sichere medizinische Foto-Tracking-Plattform für Dermatologie-Patienten und Ärzte. Tägliche Foto-Uploads mit Kalenderhistorie, Echtzeit-Chat via WebSockets, Symptom-Tracking mit interaktiven Charts, Vorher-Nachher-Vergleich, KI-Gesundheitsscore, Diagnose-Tags, PDF-Export und E-Mail-Teilen via Resend.",
      },
      tags: [
        "Next.js 15",
        "TypeScript",
        "NestJS",
        "PostgreSQL",
        "TypeORM",
        "Socket.io",
        "UploadThing",
        "Resend",
        "JWT",
        "WebSockets",
        "jsPDF",
        "Recharts",
        "Docker",
        "Railway",
      ],
      live: "https://dermtrack.mom",
      github: "https://github.com/iamgaurav07/dermtrack-frontend",
    },
    {
      number: "06",
      title: "AgentFlow",
      desc: {
        en: "Full-stack AI agent SaaS platform. Users create custom agents with system prompts, tools, and private knowledge bases. RAG pipeline using pgvector for semantic search over uploaded documents. Agents stream responses token-by-token via SSE.",
        de: "Full-Stack KI-Agent-SaaS-Plattform. Nutzer erstellen Agenten mit System-Prompts, Tools und privaten Wissensdatenbanken. RAG-Pipeline mit pgvector für semantische Suche. Agenten streamen Antworten token-by-token via SSE.",
      },
      tags: [
        "Next.js 15",
        "TypeScript",
        "OpenAI",
        "tRPC",
        "pgvector",
        "Drizzle ORM",
        "RAG",
        "Railway",
      ],
      live: "https://agent-platform-production-2772.up.railway.app",
      github: "https://github.com/iamgaurav07/agent-platform",
    },
    {
      number: "07",
      title: "PulseVC",
      desc: {
        en: "ML-powered VC portfolio analysis platform. Investors upload CSV data and receive 6-month forecasting via Prophet, anomaly detection via Isolation Forest, KMeans clustering, and natural language Q&A over their portfolio companies.",
        de: "ML-gestützte VC-Portfolio-Analyseplattform. Investoren laden CSV-Daten hoch und erhalten 6-Monats-Prognosen via Prophet, Anomalieerkennung via Isolation Forest, KMeans-Clustering und Natural-Language-Q&A.",
      },
      tags: [
        "FastAPI",
        "Python",
        "Prophet",
        "scikit-learn",
        "KMeans",
        "Next.js 15",
        "PostgreSQL",
        "Render",
      ],
      live: "https://pulsevc-frontend.onrender.com",
      github: "https://github.com/iamgaurav07/pulsevc",
    },
  ];

  const skills = [
    {
      label: { en: "Languages", de: "Sprachen" },
      items: ["TypeScript", "JavaScript", "Python", "SQL"],
    },
    {
      label: { en: "Frontend", de: "Frontend" },
      items: ["React", "Next.js", "Redux", "Tailwind CSS"],
    },
    {
      label: { en: "Backend", de: "Backend" },
      items: [
        "Node.js",
        "NestJS",
        "Express",
        "FastAPI",
        "tRPC",
        "REST",
        "GraphQL",
        "WebSockets",
      ],
    },
    {
      label: { en: "Databases", de: "Datenbanken" },
      items: [
        "PostgreSQL",
        "MongoDB",
        "Redis",
        "pgvector",
        "Prisma",
        "Drizzle ORM",
      ],
    },
    {
      label: { en: "AI & ML", de: "KI & ML" },
      items: [
        "OpenAI API",
        "Claude API",
        "Groq",
        "RAG",
        "Vector Search",
        "Prophet",
        "scikit-learn",
      ],
    },
    {
      label: { en: "Cloud & DevOps", de: "Cloud & DevOps" },
      items: [
        "AWS (EC2, ECS, Lambda, S3, SQS)",
        "Docker",
        "GitHub Actions",
        "GitLab CI/CD",
        "Jest",
        "Railway",
      ],
    },
    {
      label: { en: "Architecture & Security", de: "Architektur & Sicherheit" },
      items: [
        "Microservices",
        "Event-driven design",
        "Multi-tenancy",
        "JWT",
        "OAuth2",
        "RBAC",
      ],
    },
  ];

  const experience = [
    {
      date: "Mar 2026 — Present",
      company: "Independent Projects",
      role: { en: "Software Developer", de: "Software-Entwickler" },
      location: "Germany",
      bullets: {
        en: [
          "LeadLoop: multi-channel CRM on NestJS, Next.js and PostgreSQL. WhatsApp Business API integration with live message status over Socket.io, LLM reply suggestions (Groq) and Stripe subscriptions with plan limits. In production",
          "CodeLens: GitHub App that gets a structured review from the OpenAI API for every pull request and blocks the merge on high-severity findings. HMAC-verified webhooks and a live dashboard over server-sent events",
        ],
        de: [
          "LeadLoop: Multi-Channel-CRM mit NestJS, Next.js und PostgreSQL. WhatsApp-Business-API-Anbindung mit Live-Nachrichtenstatus über Socket.io, LLM-Antwortvorschläge (Groq) und Stripe-Abonnements mit Plan-Limits. Im Produktivbetrieb",
          "CodeLens: GitHub App, die für jeden Pull Request ein strukturiertes Review über die OpenAI API erstellt und den Merge bei schwerwiegenden Befunden blockiert. HMAC-geprüfte Webhooks und ein Live-Dashboard über Server-Sent Events",
        ],
      },
    },
    {
      date: "Feb 2024 — Mar 2026",
      company: "Independent Projects",
      role: {
        en: "Software Developer, alongside M.Sc. studies",
        de: "Software-Entwickler, neben dem M.Sc.-Studium",
      },
      location: "Berlin, Germany",
      bullets: {
        en: [
          "FundFlow: multi-tenant fund management platform with separate GP and LP portals, role-based access, per-tenant data isolation, cap table tools, e-signatures and automated capital calls",
          "AgentFlow: AI agent platform with custom prompts, tools and retrieval over PDF, CSV and text files (pgvector). Type-safe API with tRPC and Zod, answers streamed to the browser",
          "PulseVC: portfolio analytics with revenue forecasting (Prophet), anomaly detection and clustering, plus questions in plain language on uploaded data",
        ],
        de: [
          "FundFlow: mandantenfähige Fondsverwaltungsplattform mit getrennten GP- und LP-Portalen, rollenbasiertem Zugriff, Datentrennung pro Mandant, Cap-Table-Tools, E-Signaturen und automatisierten Capital Calls",
          "AgentFlow: KI-Agent-Plattform mit eigenen Prompts, Tools und Retrieval über PDF-, CSV- und Textdateien (pgvector). Typsichere API mit tRPC und Zod, Antworten werden im Browser gestreamt",
          "PulseVC: Portfolio-Analyse mit Umsatzprognose (Prophet), Anomalieerkennung und Clustering sowie Fragen in natürlicher Sprache zu hochgeladenen Daten",
        ],
      },
    },
    {
      date: "Oct 2022 — Jan 2023",
      company: "T12 (formerly Two12)",
      role: {
        en: "Software Developer (remote)",
        de: "Software-Entwickler (remote)",
      },
      location: "Remote",
      bullets: {
        en: [
          "Cleaned up a legacy financial codebase: split oversized modules, removed duplicated code and added unit tests",
          "Reworked slow and inconsistent REST endpoints with standard response shapes and error handling for the React frontend",
          "Built features for the equity side of the product: capital call calculations, 409A valuation workflows and cap table dilution modelling",
        ],
        de: [
          "Bereinigte eine veraltete Finanz-Codebasis: überlange Module aufgeteilt, doppelten Code entfernt und Unit-Tests ergänzt",
          "Überarbeitete langsame und uneinheitliche REST-Endpunkte mit einheitlichen Antwortformaten und Fehlerbehandlung für das React-Frontend",
          "Entwickelte Funktionen für den Equity-Bereich des Produkts: Capital-Call-Berechnungen, 409A-Bewertungsabläufe und Cap-Table-Verwässerungsmodelle",
        ],
      },
    },
    {
      date: "Jan 2022 — Sep 2022",
      company: "Netsmartz",
      role: { en: "Senior Software Engineer", de: "Senior Software Engineer" },
      location: "Chandigarh, India",
      bullets: {
        en: [
          "Wrote REST APIs in Node.js and Express on MongoDB and Redis for high-traffic applications, using caching and load balancing",
          "Set up GitHub Actions pipelines and Docker containers for zero-downtime deployments, wrote Jest tests and reviewed code",
          "Found performance bottlenecks on AWS (EC2, ECS, Lambda) and fixed them, which improved speed and reduced cloud costs",
        ],
        de: [
          "Entwickelte REST-APIs mit Node.js und Express auf MongoDB und Redis für hochfrequentierte Anwendungen, mit Caching und Load Balancing",
          "Richtete GitHub-Actions-Pipelines und Docker-Container für Zero-Downtime-Deployments ein, schrieb Jest-Tests und führte Code-Reviews durch",
          "Fand Performance-Engpässe auf AWS (EC2, ECS, Lambda) und behob sie, was Geschwindigkeit verbesserte und Cloud-Kosten senkte",
        ],
      },
    },
    {
      date: "Jul 2020 — Jan 2022",
      company: "SmartData Enterprises",
      role: {
        en: "Senior Associate — Software Engineer",
        de: "Senior Associate — Software Engineer",
      },
      location: "Mohali, India",
      bullets: {
        en: [
          "Led backend development of Node.js microservices for multi-tenant enterprise B2B SaaS products",
          "Designed PostgreSQL and MongoDB schemas for high-volume workloads and used message queues",
          "Built React/TypeScript frontends with Redux, ran AWS (EC2, SQS, Lambda, ECS) and GitLab CI/CD",
        ],
        de: [
          "Leitete die Backend-Entwicklung von Node.js-Microservices für mandantenfähige Enterprise-B2B-SaaS-Produkte",
          "Entwarf PostgreSQL- und MongoDB-Schemata für hohe Datenlasten und setzte Message Queues ein",
          "Baute React/TypeScript-Frontends mit Redux, betrieb AWS (EC2, SQS, Lambda, ECS) und GitLab CI/CD",
        ],
      },
    },
    {
      date: "Mar 2018 — Jun 2020",
      company: "VenturePact",
      role: { en: "Software Developer", de: "Software-Entwickler" },
      location: "Jalandhar, India",
      bullets: {
        en: [
          "Built B2B SaaS features with Angular, Node.js and Express, including REST APIs and automated tests",
          "Integrated HubSpot, Salesforce and Marketo through their APIs to keep customer data in sync",
        ],
        de: [
          "Entwickelte B2B-SaaS-Funktionen mit Angular, Node.js und Express, einschließlich REST-APIs und automatisierter Tests",
          "Integrierte HubSpot, Salesforce und Marketo über deren APIs, um Kundendaten synchron zu halten",
        ],
      },
    },
    {
      date: "Jan 2017 — Feb 2018",
      company: "Nascenture",
      role: { en: "Software Developer", de: "Software-Entwickler" },
      location: "Mohali, India",
      bullets: {
        en: [
          "Web applications for several clients with PHP, MySQL and MongoDB",
          "Designed relational and NoSQL schemas for multiple projects",
        ],
        de: [
          "Webanwendungen für mehrere Kunden mit PHP, MySQL und MongoDB",
          "Entwarf relationale und NoSQL-Datenbankschemata für mehrere Projekte",
        ],
      },
    },
    {
      date: "May 2015 — Jun 2016",
      company: "Netmax Technologies",
      role: { en: "Web Developer", de: "Web-Entwickler" },
      location: "Chandigarh, India",
      bullets: {
        en: [
          "Websites and web applications with PHP, MySQL, HTML, CSS and JavaScript at an agency, with several projects running in parallel",
        ],
        de: [
          "Websites und Webanwendungen mit PHP, MySQL, HTML, CSS und JavaScript in einer Agentur, mit mehreren parallel laufenden Projekten",
        ],
      },
    },
  ];

  const education = [
    {
      degree: {
        en: "MSc Information Technology Management",
        de: "MSc Informationstechnologiemanagement",
      },
      school: "Berlin School of Business and Innovation",
      date: "Feb 2024 — Mar 2026",
      location: "Berlin, Germany",
      note: null,
    },
    {
      degree: {
        en: "Electromobility studies",
        de: "Studium Elektromobilität",
      },
      school: "FAU Erlangen-Nürnberg",
      date: "Feb 2023 — Jan 2024",
      location: "Erlangen, Germany",
      note: {
        en: "Left after about a year to move into IT Management, which is closer to my software background.",
        de: "Nach rund einem Jahr in den Studiengang IT-Management gewechselt, der näher an meinem Softwarehintergrund liegt.",
      },
    },
    {
      degree: {
        en: "B.Tech Computer Science and Engineering",
        de: "B.Tech Informatik und Ingenieurwesen",
      },
      school: "Beant College of Engineering and Technology",
      date: "Jul 2011 — May 2015",
      location: "India",
      note: null,
    },
  ];

  const blogs = [
    {
      tag: { en: "Architecture", de: "Architektur" },
      title: {
        en: "Building a Multi-Tenant SaaS with Next.js 15 and Drizzle ORM",
        de: "Multi-Tenant SaaS mit Next.js 15 und Drizzle ORM entwickeln",
      },
      excerpt: {
        en: "How I designed the database schema and auth flow for CodeLens to support multiple users with full data isolation.",
        de: "Wie ich das Datenbankschema und den Auth-Flow für CodeLens entwickelt habe, um mehrere Nutzer mit vollständiger Datenisolierung zu unterstützen.",
      },
    },
    {
      tag: { en: "AI Engineering", de: "KI-Engineering" },
      title: {
        en: "Real-Time AI Reviews: SSE vs WebSockets for Streaming Data",
        de: "Echtzeit-KI-Reviews: SSE vs WebSockets für Streaming-Daten",
      },
      excerpt: {
        en: "Why I chose Server-Sent Events over WebSockets for CodeLens and how to implement persistent connections in Next.js.",
        de: "Warum ich Server-Sent Events statt WebSockets für CodeLens gewählt habe und wie man persistente Verbindungen in Next.js implementiert.",
      },
    },
    {
      tag: { en: "ML", de: "ML" },
      title: {
        en: "From CSV to Forecast: Building a VC Analytics Engine with Prophet",
        de: "Von CSV zur Prognose: Eine VC-Analytics-Engine mit Prophet entwickeln",
      },
      excerpt: {
        en: "A deep dive into building PulseVC — time series forecasting, anomaly detection, and clustering on financial data.",
        de: "Ein tiefer Einblick in die Entwicklung von PulseVC — Zeitreihenprognosen, Anomalieerkennung und Clustering auf Finanzdaten.",
      },
    },
  ];

  const handleDownload = async () => {
    try {
      const response = await fetch("/Gaurav_Kumar_CV.pdf");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Gaurav_Kumar_CV.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
    }
  };

  return (
    <div
      style={{
        fontFamily: "'Syne', system-ui, sans-serif",
        background: "#0D0D0B",
        color: "#F0EFE8",
        minHeight: "100vh",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Mono:wght@300;400;500&family=DM+Sans:wght@300;400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-track { background: #0D0D0B; }
        ::-webkit-scrollbar-thumb { background: #2A2A26; border-radius: 2px; }
        a { text-decoration: none; color: inherit; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(16px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes pulseGreen { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }
        @keyframes spin { to { transform: rotate(360deg); } }
        .fade1 { animation: fadeUp 0.6s ease 0.1s both; }
        .fade2 { animation: fadeUp 0.6s ease 0.2s both; }
        .fade3 { animation: fadeUp 0.6s ease 0.3s both; }
        .fade4 { animation: fadeUp 0.6s ease 0.4s both; }
        .fade5 { animation: fadeUp 0.6s ease 0.5s both; }
        .project-card { transition: all 0.2s; }
        .project-card:hover { transform: translateY(-2px); border-color: #3A3A36 !important; }
        .blog-card { transition: all 0.2s; }
        .blog-card:hover { transform: translateY(-2px); border-color: #3A3A36 !important; }
        .contact-link { transition: all 0.2s; }
        .contact-link:hover { transform: translateX(4px); border-color: #3A3A36 !important; color: #F0EFE8 !important; }
        .skill-item { transition: all 0.15s; cursor: default; }
        .skill-item:hover { color: #F0EFE8 !important; border-color: #3A3A36 !important; }
        .nav-link-item { transition: color 0.2s; }
        .nav-link-item:hover { color: #F0EFE8 !important; }
        .lang-btn { transition: all 0.2s; cursor: pointer; }
        .lang-btn:hover { color: #F0EFE8 !important; }
        .mobile-menu { position: fixed; top: 64px; left: 0; right: 0; background: rgba(13,13,11,0.98); backdrop-filter: blur(20px); border-bottom: 1px solid #1C1C19; padding: 20px; z-index: 99; transform: translateY(-100%); opacity: 0; transition: all 0.3s ease; pointer-events: none; }
        .mobile-menu.open { transform: translateY(0); opacity: 1; pointer-events: all; }
        @media (min-width: 769px) {
          .mobile-nav-toggle { display: none !important; }
          .mobile-menu { display: none !important; }
          .project-grid-item { padding: 36px !important; }
          .contact-form { padding: 32px !important; }
          section { padding-left: 48px !important; padding-right: 48px !important; }
          .education-card { padding: 24px 28px !important; }
          .skills-card { padding: 28px 32px !important; }
          .blog-card { padding: 28px !important; }
          .hero-section { padding: 140px 48px 100px !important; }
        }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav-toggle { display: flex !important; }
          .hero-stats { flex-direction: column !important; align-items: flex-start !important; gap: 20px !important; }
          .stats-divider { display: none !important; }
          .project-grid-item { grid-template-columns: 1fr !important; padding: 24px !important; }
          .skills-grid { grid-template-columns: 1fr !important; }
          .experience-grid { grid-template-columns: 1fr !important; gap: 16px !important; }
          .experience-date { margin-bottom: 8px !important; }
          .education-grid { grid-template-columns: 1fr !important; }
          .blog-grid { grid-template-columns: 1fr !important; }
          .contact-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .footer-content { flex-direction: column !important; gap: 16px !important; text-align: center !important; }
          .hero-buttons { flex-direction: column !important; width: 100% !important; }
          .hero-buttons a, .hero-buttons button { width: 100% !important; justify-content: center !important; }
          .project-buttons { flex-direction: column !important; }
          .project-buttons a { width: 100% !important; justify-content: center !important; }
        }
        @media (max-width: 480px) {
          .nav-logo { font-size: 18px !important; }
          .hero-title { font-size: 42px !important; }
          .hero-subtitle { font-size: 14px !important; }
          .section-title { font-size: 32px !important; }
          .project-title { font-size: 24px !important; }
          .skill-item { font-size: 11px !important; padding: 4px 10px !important; }
          .footer-links { flex-wrap: wrap !important; justify-content: center !important; }
        }
      `}</style>

      {/* NAV */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          padding: "0 20px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: scrolled ? "rgba(13,13,11,0.95)" : "rgba(13,13,11,0.85)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid #1C1C19",
          transition: "all 0.3s ease",
        }}
      >
        <a
          href="#"
          className="nav-logo"
          style={{
            fontFamily: "'Syne', sans-serif",
            fontWeight: 800,
            fontSize: "clamp(18px, 5vw, 22px)",
            letterSpacing: "-0.02em",
            color: "#F0EFE8",
          }}
        >
          Gaurav<span style={{ color: "#E8FF5A" }}>.</span>
        </a>

        <div
          className="desktop-nav"
          style={{ display: "flex", alignItems: "center", gap: 32 }}
        >
          {navItems.map(({ label: link, href }) => (
            <a
              key={link}
              href={`#${href}`}
              className="nav-link-item"
              style={{
                fontSize: 13,
                fontWeight: 500,
                color: "#9B9A92",
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {link}
            </a>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Language toggle */}
          <div
            className="desktop-nav"
            style={{
              display: "flex",
              alignItems: "center",
              background: "#1C1C19",
              border: "1px solid #2A2A26",
              borderRadius: 100,
              padding: "3px",
            }}
          >
            {(["en", "de"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className="lang-btn"
                style={{
                  background: lang === l ? "#E8FF5A" : "transparent",
                  color: lang === l ? "#0D0D0B" : "#9B9A92",
                  border: "none",
                  borderRadius: 100,
                  padding: "5px 12px",
                  fontSize: 11,
                  fontWeight: 700,
                  fontFamily: "'DM Mono', monospace",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                {l}
              </button>
            ))}
          </div>

          <button
            onClick={handleDownload}
            className="desktop-nav"
            style={{
              background: "#E8FF5A",
              color: "#0D0D0B",
              padding: "8px 20px",
              borderRadius: 100,
              fontWeight: 700,
              fontSize: 13,
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
              cursor: "pointer",
              border: "none",
            }}
          >
            {t.downloadCV}
          </button>
        </div>

        <button
          className="mobile-nav-toggle"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={{
            background: "transparent",
            border: "1px solid #2A2A26",
            borderRadius: 8,
            padding: "8px 12px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F0EFE8"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {mobileMenuOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </nav>

      <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            alignItems: "center",
          }}
        >
          {/* Mobile language toggle */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              background: "#1C1C19",
              border: "1px solid #2A2A26",
              borderRadius: 100,
              padding: "3px",
            }}
          >
            {(["en", "de"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                style={{
                  background: lang === l ? "#E8FF5A" : "transparent",
                  color: lang === l ? "#0D0D0B" : "#9B9A92",
                  border: "none",
                  borderRadius: 100,
                  padding: "5px 16px",
                  fontSize: 11,
                  fontWeight: 700,
                  fontFamily: "'DM Mono', monospace",
                  letterSpacing: "0.04em",
                  textTransform: "uppercase" as const,
                  cursor: "pointer",
                }}
              >
                {l}
              </button>
            ))}
          </div>
          {navItems.map(({ label: link, href }) => (
            <a
              key={link}
              href={`#${href}`}
              onClick={handleNavClick}
              style={{
                fontSize: 16,
                fontWeight: 500,
                color: "#9B9A92",
                fontFamily: "'DM Sans', sans-serif",
                padding: "8px 0",
                width: "100%",
                textAlign: "center" as const,
              }}
            >
              {link}
            </a>
          ))}
          <button
            onClick={() => {
              handleDownload();
              handleNavClick();
            }}
            style={{
              background: "#E8FF5A",
              color: "#0D0D0B",
              padding: "10px 24px",
              borderRadius: 100,
              fontWeight: 700,
              fontSize: 14,
              fontFamily: "'DM Sans', sans-serif",
              cursor: "pointer",
              border: "none",
              marginTop: 8,
              width: "100%",
            }}
          >
            {t.downloadCV}
          </button>
        </div>
      </div>

      {/* HERO */}
      <section
        className="hero-section"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "120px 20px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse 80% 60% at 15% 50%, rgba(232,255,90,0.04), transparent 60%), radial-gradient(ellipse 60% 80% at 85% 20%, rgba(232,255,90,0.02), transparent 50%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(#1C1C19 1px, transparent 1px), linear-gradient(90deg, #1C1C19 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            opacity: 0.3,
            maskImage:
              "radial-gradient(ellipse 80% 80% at 50% 50%, black 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            width: "100%",
            position: "relative",
          }}
        >
          <div
            className="fade1"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(34,197,94,0.08)",
              border: "1px solid rgba(34,197,94,0.2)",
              color: "#4ADE80",
              fontSize: "clamp(10px, 3vw, 12px)",
              fontWeight: 500,
              padding: "6px 14px",
              borderRadius: 100,
              marginBottom: 32,
              fontFamily: "'DM Mono', monospace",
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                background: "#4ADE80",
                display: "inline-block",
                animation: "pulseGreen 2s ease-in-out infinite",
              }}
            />
            {t.available}
          </div>

          <h1
            className="fade2 hero-title"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(42px, 10vw, 88px)",
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: "-0.04em",
              marginBottom: 32,
            }}
          >
            {t.heroTitle1}
            <br />
            <span style={{ color: "#6B6B64" }}>{t.heroTitle2}</span>
            <br />
            <span style={{ color: "#E8FF5A" }}>{t.heroTitle3}</span>
          </h1>

          <p
            className="fade3 hero-subtitle"
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(14px, 4vw, 17px)",
              color: "#9B9A92",
              lineHeight: 1.7,
              maxWidth: 520,
              marginBottom: 48,
              fontWeight: 300,
            }}
          >
            {t.heroSubtitle}
          </p>

          <div
            className="fade4 hero-buttons"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              flexWrap: "wrap",
            }}
          >
            <a
              href="#projects"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "#E8FF5A",
                color: "#0D0D0B",
                padding: "13px 24px",
                borderRadius: 100,
                fontWeight: 700,
                fontSize: 14,
                fontFamily: "'DM Sans', sans-serif",
                transition: "all 0.2s",
              }}
            >
              {t.viewWork}
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>
            </a>
            <a
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "transparent",
                color: "#9B9A92",
                padding: "13px 24px",
                borderRadius: 100,
                fontWeight: 500,
                fontSize: 14,
                fontFamily: "'DM Sans', sans-serif",
                border: "1px solid #2A2A26",
                transition: "all 0.2s",
              }}
            >
              {t.getInTouch}
            </a>
            <a
              href="https://github.com/iamgaurav07"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                color: "#9B9A92",
                padding: "13px 16px",
                borderRadius: 100,
                border: "1px solid #2A2A26",
              }}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
          </div>

          <div
            className="fade5 hero-stats"
            style={{
              display: "flex",
              alignItems: "center",
              gap: 40,
              marginTop: 64,
              paddingTop: 48,
              borderTop: "1px solid #1C1C19",
              flexWrap: "wrap",
            }}
          >
            {[
              ["6+", t.yearsExp],
              [projects.length || 0, t.liveProducts],
              ["EU Blue Card", t.workPermit],
            ].map(([n, l], i) => (
              <div
                key={n}
                style={{ display: "flex", alignItems: "center", gap: 40 }}
              >
                {i > 0 && (
                  <div
                    className="stats-divider"
                    style={{ width: 1, height: 40, background: "#2A2A26" }}
                  />
                )}
                <div>
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "clamp(28px, 6vw, 32px)",
                      fontWeight: 800,
                      letterSpacing: "-0.04em",
                      lineHeight: 1,
                      color: "#F0EFE8",
                    }}
                  >
                    {n}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11,
                      color: "#5A5A54",
                      marginTop: 4,
                    }}
                  >
                    {l}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        style={{
          padding: "80px 20px",
          background: "#141412",
          borderTop: "1px solid #1C1C19",
          borderBottom: "1px solid #1C1C19",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: "#E8FF5A",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            <div style={{ width: 20, height: 1, background: "#E8FF5A" }} />
            {t.selectedWork}
          </div>
          <h2
            className="section-title"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(32px, 6vw, 52px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              marginBottom: 48,
            }}
          >
            {t.projects}
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
            {projects.map((p) => (
              <div
                key={p.number}
                className="project-card project-grid-item"
                style={{
                  background: "#0D0D0B",
                  border: "1px solid #1C1C19",
                  borderRadius: 12,
                  padding: "24px",
                  display: "grid",
                  gridTemplateColumns: "1fr auto",
                  gap: 24,
                  alignItems: "start",
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11,
                      color: "#5A5A54",
                      letterSpacing: "0.08em",
                      marginBottom: 14,
                    }}
                  >
                    {p.number}
                  </div>
                  <h3
                    className="project-title"
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "clamp(22px, 5vw, 28px)",
                      fontWeight: 700,
                      letterSpacing: "-0.03em",
                      marginBottom: 10,
                    }}
                  >
                    {p.title}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 14,
                      color: "#9B9A92",
                      lineHeight: 1.7,
                      marginBottom: 20,
                      fontWeight: 300,
                    }}
                  >
                    {p.desc[lang]}
                  </p>
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 6,
                      marginBottom: 24,
                    }}
                  >
                    {p.tags.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: 10,
                          color: "#5A5A54",
                          background: "#1C1C19",
                          border: "1px solid #2A2A26",
                          padding: "3px 10px",
                          borderRadius: 100,
                          letterSpacing: "0.04em",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div
                    className="project-buttons"
                    style={{ display: "flex", gap: 10, flexWrap: "wrap" }}
                  >
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        background: "#E8FF5A",
                        color: "#0D0D0B",
                        padding: "8px 16px",
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 700,
                        fontFamily: "'DM Sans', sans-serif",
                      }}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="2" y1="12" x2="22" y2="12" />
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                      </svg>
                      {t.liveDemo}
                    </a>
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                        background: "#1C1C19",
                        color: "#9B9A92",
                        padding: "8px 16px",
                        borderRadius: 8,
                        fontSize: 12,
                        fontWeight: 600,
                        fontFamily: "'DM Sans', sans-serif",
                        border: "1px solid #2A2A26",
                      }}
                    >
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                      </svg>
                      GitHub
                    </a>
                  </div>
                </div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    background: "rgba(34,197,94,0.08)",
                    border: "1px solid rgba(34,197,94,0.2)",
                    color: "#4ADE80",
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 10,
                    padding: "6px 12px",
                    borderRadius: 100,
                    whiteSpace: "nowrap" as const,
                  }}
                >
                  <span
                    style={{
                      width: 5,
                      height: 5,
                      borderRadius: "50%",
                      background: "#4ADE80",
                      display: "inline-block",
                      animation: "pulseGreen 2s ease-in-out infinite",
                    }}
                  />
                  {t.live}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" style={{ padding: "80px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: "#E8FF5A",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            <div style={{ width: 20, height: 1, background: "#E8FF5A" }} />
            {t.whatIWorkWith}
          </div>
          <h2
            className="section-title"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(32px, 6vw, 52px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              marginBottom: 48,
            }}
          >
            {t.skills}
          </h2>
          <div
            className="skills-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 2,
            }}
          >
            {skills.map((s) => (
              <div
                key={s.label.en}
                className="skills-card"
                style={{
                  background: "#141412",
                  border: "1px solid #1C1C19",
                  borderRadius: 12,
                  padding: "24px",
                }}
              >
                <div
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 10,
                    color: "#E8FF5A",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    marginBottom: 16,
                  }}
                >
                  {s.label[lang]}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="skill-item"
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "clamp(11px, 3vw, 13px)",
                        color: "#9B9A92",
                        background: "#1C1C19",
                        border: "1px solid #2A2A26",
                        padding: "5px 12px",
                        borderRadius: 6,
                      }}
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        style={{
          padding: "80px 20px",
          background: "#141412",
          borderTop: "1px solid #1C1C19",
          borderBottom: "1px solid #1C1C19",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: "#E8FF5A",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            <div style={{ width: 20, height: 1, background: "#E8FF5A" }} />
            {t.whereWorked}
          </div>
          <h2
            className="section-title"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(32px, 6vw, 52px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              marginBottom: 48,
            }}
          >
            {t.experience}
          </h2>

          <div style={{ display: "flex", flexDirection: "column" }}>
            {experience.map((e, i) => (
              <div
                key={`${e.company}-${e.date}`}
                className="experience-grid"
                style={{
                  display: "grid",
                  gridTemplateColumns: "180px 1fr",
                  gap: 40,
                  padding: "32px 0",
                  borderBottom:
                    i < experience.length - 1 ? "1px solid #1C1C19" : "none",
                  alignItems: "start",
                }}
              >
                <div className="experience-date">
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11,
                      color: "#5A5A54",
                      letterSpacing: "0.04em",
                      lineHeight: 1.6,
                    }}
                  >
                    {e.date}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11,
                      color: "#5A5A54",
                      marginTop: 4,
                    }}
                  >
                    {e.location}
                  </div>
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "clamp(18px, 4vw, 20px)",
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      marginBottom: 4,
                    }}
                  >
                    {e.company}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 12,
                      color: "#E8FF5A",
                      marginBottom: 14,
                      fontWeight: 500,
                    }}
                  >
                    {e.role[lang]}
                  </div>
                  <ul
                    style={{
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 6,
                    }}
                  >
                    {e.bullets[lang].map((b) => (
                      <li
                        key={b}
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "clamp(12px, 3.5vw, 13px)",
                          color: "#9B9A92",
                          paddingLeft: 16,
                          position: "relative",
                          lineHeight: 1.6,
                          fontWeight: 300,
                        }}
                      >
                        <span
                          style={{
                            position: "absolute",
                            left: 0,
                            color: "#5A5A54",
                            fontSize: 11,
                          }}
                        >
                          —
                        </span>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Education */}
          <div
            style={{
              marginTop: 64,
              paddingTop: 48,
              borderTop: "1px solid #1C1C19",
            }}
          >
            <div
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 11,
                color: "#E8FF5A",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: 24,
              }}
            >
              {t.education}
            </div>
            <div
              className="education-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 2,
              }}
            >
              {education.map((edu) => (
                <div
                  key={edu.degree.en}
                  className="education-card"
                  style={{
                    background: "#0D0D0B",
                    border: "1px solid #1C1C19",
                    borderRadius: 12,
                    padding: "24px",
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "clamp(14px, 4vw, 16px)",
                      fontWeight: 700,
                      letterSpacing: "-0.02em",
                      marginBottom: 6,
                    }}
                  >
                    {edu.degree[lang]}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "clamp(12px, 3.5vw, 13px)",
                      color: "#9B9A92",
                      marginBottom: 8,
                    }}
                  >
                    {edu.school}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11,
                      color: "#5A5A54",
                    }}
                  >
                    {edu.date} · {edu.location}
                  </div>
                  {edu.note && (
                    <div
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: "clamp(12px, 3.5vw, 13px)",
                        color: "#9B9A92",
                        marginTop: 10,
                        lineHeight: 1.5,
                        fontWeight: 300,
                      }}
                    >
                      {edu.note[lang]}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* BLOG (hidden until posts exist, see SHOW_BLOG) */}
      {SHOW_BLOG && (
        <section id="blog" style={{ padding: "80px 20px" }}>
          <div style={{ maxWidth: 1100, margin: "0 auto" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: "'DM Mono', monospace",
                fontSize: 11,
                color: "#E8FF5A",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              <div style={{ width: 20, height: 1, background: "#E8FF5A" }} />
              {t.writing}
            </div>
            <h2
              className="section-title"
              style={{
                fontFamily: "'Syne', sans-serif",
                fontSize: "clamp(32px, 6vw, 52px)",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                marginBottom: 48,
              }}
            >
              {t.blog}
            </h2>
            <div
              className="blog-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: 2,
              }}
            >
              {blogs.map((b) => (
                <div
                  key={b.title.en}
                  className="blog-card"
                  style={{
                    background: "#141412",
                    border: "1px solid #1C1C19",
                    borderRadius: 12,
                    padding: "24px",
                    display: "flex",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 10,
                      color: "#E8FF5A",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase" as const,
                    }}
                  >
                    {b.tag[lang]}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: "clamp(16px, 4vw, 18px)",
                      fontWeight: 700,
                      color: "#F0EFE8",
                      lineHeight: 1.3,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    {b.title[lang]}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "clamp(12px, 3.5vw, 13px)",
                      color: "#9B9A92",
                      lineHeight: 1.6,
                      fontWeight: 300,
                      flex: 1,
                    }}
                  >
                    {b.excerpt[lang]}
                  </div>
                  <div
                    style={{
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11,
                      color: "#5A5A54",
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                    }}
                  >
                    <span
                      style={{
                        background: "#1C1C19",
                        border: "1px solid #2A2A26",
                        padding: "2px 8px",
                        borderRadius: 4,
                      }}
                    >
                      {t.comingSoon}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CONTACT */}
      <section
        id="contact"
        style={{
          padding: "80px 20px",
          background: "#141412",
          borderTop: "1px solid #1C1C19",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: "#E8FF5A",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              marginBottom: 16,
            }}
          >
            <div style={{ width: 20, height: 1, background: "#E8FF5A" }} />
            {t.letsWork}
          </div>
          <h2
            className="section-title"
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "clamp(32px, 6vw, 52px)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              marginBottom: 48,
            }}
          >
            {t.contact}
          </h2>
          <div
            className="contact-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 48,
              alignItems: "start",
            }}
          >
            <div>
              <p
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "clamp(14px, 4vw, 16px)",
                  color: "#9B9A92",
                  lineHeight: 1.7,
                  marginBottom: 36,
                  fontWeight: 300,
                }}
              >
                {t.contactDesc}
              </p>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {[
                  {
                    icon: "✉",
                    label: "iamgaurav1993@gmail.com",
                    href: "mailto:iamgaurav1993@gmail.com",
                  },
                  {
                    icon: "in",
                    label: "linkedin.com/in/iamgaurav1993",
                    href: "https://linkedin.com/in/iamgaurav1993",
                  },
                  {
                    icon: "gh",
                    label: "github.com/iamgaurav07",
                    href: "https://github.com/iamgaurav07",
                  },
                  { icon: "📍", label: "Meiningen, Germany", href: "#" },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="contact-link"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      fontSize: 14,
                      color: "#9B9A92",
                      padding: "12px 16px",
                      border: "1px solid #1C1C19",
                      borderRadius: 10,
                      background: "#0D0D0B",
                    }}
                  >
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        background: "#1C1C19",
                        border: "1px solid #2A2A26",
                        borderRadius: 8,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 11,
                        fontFamily: "'DM Mono', monospace",
                        color: "#5A5A54",
                        flexShrink: 0,
                      }}
                    >
                      {link.icon}
                    </div>
                    <span
                      style={{
                        fontFamily: "'DM Mono', monospace",
                        fontSize: "clamp(10px, 3vw, 12px)",
                      }}
                    >
                      {link.label}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <div
              className="contact-form"
              style={{
                background: "#0D0D0B",
                border: "1px solid #1C1C19",
                borderRadius: 14,
                padding: "24px",
              }}
            >
              <form
                onSubmit={handleSubmit}
                style={{ display: "flex", flexDirection: "column", gap: 20 }}
              >
                {[
                  {
                    key: "name",
                    label: t.name,
                    type: "text",
                    placeholder: "Gaurav Kumar",
                  },
                  {
                    key: "email",
                    label: t.email,
                    type: "email",
                    placeholder: "you@company.com",
                  },
                ].map((field) => (
                  <div key={field.key}>
                    <label
                      style={{
                        display: "block",
                        fontFamily: "'DM Mono', monospace",
                        fontSize: 11,
                        color: "#5A5A54",
                        marginBottom: 8,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase" as const,
                      }}
                    >
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      required
                      value={formData[field.key as keyof typeof formData]}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          [field.key]: e.target.value,
                        }))
                      }
                      style={{
                        width: "100%",
                        background: "#141412",
                        border: "1px solid #2A2A26",
                        borderRadius: 8,
                        padding: "11px 14px",
                        color: "#F0EFE8",
                        fontSize: 14,
                        outline: "none",
                        fontFamily: "'DM Sans', sans-serif",
                        transition: "border-color 0.2s",
                      }}
                    />
                  </div>
                ))}
                <div>
                  <label
                    style={{
                      display: "block",
                      fontFamily: "'DM Mono', monospace",
                      fontSize: 11,
                      color: "#5A5A54",
                      marginBottom: 8,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase" as const,
                    }}
                  >
                    {t.message}
                  </label>
                  <textarea
                    placeholder={t.messagePlaceholder}
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({
                        ...prev,
                        message: e.target.value,
                      }))
                    }
                    style={{
                      width: "100%",
                      background: "#141412",
                      border: "1px solid #2A2A26",
                      borderRadius: 8,
                      padding: "11px 14px",
                      color: "#F0EFE8",
                      fontSize: 14,
                      outline: "none",
                      fontFamily: "'DM Sans', sans-serif",
                      resize: "vertical",
                      transition: "border-color 0.2s",
                    }}
                  />
                </div>
                {/* Honeypot: invisible to humans */}
                <input
                  type="text"
                  name="hp_field"
                  value={hp}
                  onChange={(e) => setHp(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{
                    position: "absolute",
                    width: 0,
                    height: 0,
                    opacity: 0,
                    overflow: "hidden",
                    pointerEvents: "none",
                  }}
                />

                <Turnstile
                  ref={turnstileRef}
                  siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                  onSuccess={setToken}
                  onExpire={() => setToken("")}
                  options={{ theme: "dark" }}
                />

                {error && (
                  <div
                    style={{
                      color: "#F87171",
                      fontSize: 12,
                      fontFamily: "'DM Sans', sans-serif",
                    }}
                  >
                    {lang === "en"
                      ? "Could not send. Please try again."
                      : "Senden fehlgeschlagen. Bitte erneut versuchen."}
                  </div>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  style={{
                    background: sent ? "rgba(34,197,94,0.15)" : "#E8FF5A",
                    color: sent ? "#4ADE80" : "#0D0D0B",
                    border: sent ? "1px solid rgba(34,197,94,0.3)" : "none",
                    borderRadius: 100,
                    padding: "13px",
                    fontWeight: 700,
                    fontSize: 14,
                    cursor: sending ? "wait" : "pointer",
                    fontFamily: "'DM Sans', sans-serif",
                    transition: "all 0.2s",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  {sending ? (
                    <>
                      <div
                        style={{
                          width: 14,
                          height: 14,
                          border: "2px solid rgba(13,13,11,0.2)",
                          borderTop: "2px solid #0D0D0B",
                          borderRadius: "50%",
                          animation: "spin 0.8s linear infinite",
                        }}
                      />
                      {t.sending}
                    </>
                  ) : sent ? (
                    <>
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      {t.sent}
                    </>
                  ) : (
                    t.send
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: "28px 20px", borderTop: "1px solid #1C1C19" }}>
        <div
          className="footer-content"
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 800,
              fontSize: "clamp(16px, 4vw, 20px)",
              letterSpacing: "-0.02em",
            }}
          >
            Gaurav<span style={{ color: "#E8FF5A" }}>.</span>
          </div>
          <div
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: 11,
              color: "#5A5A54",
            }}
          >
            © 2026 Gaurav Kumar · Meiningen, Germany
          </div>
          <div
            className="footer-links"
            style={{ display: "flex", gap: 16, flexWrap: "wrap" }}
          >
            {[
              ["GitHub", "https://github.com/iamgaurav07"],
              ["LinkedIn", "https://linkedin.com/in/iamgaurav1993"],
              ["Email", "mailto:iamgaurav1993@gmail.com"],
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: 11,
                  color: "#5A5A54",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#9B9A92")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#5A5A54")}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
