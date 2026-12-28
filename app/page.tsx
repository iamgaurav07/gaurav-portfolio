"use client";
import { Schibsted_Grotesk } from "next/font/google";
import { useState, useEffect, useRef } from "react";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import './globals.css';

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});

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
    projects: "Projects",
    skills: "Skills",
    experience: "Experience",
    education: "Education",
    blog: "Blog",
    letsWork: "Let's work together",
    contactDesc:
      "I'm actively looking for full-time opportunities. Based in Germany and available immediately, eligible for the EU Blue Card with a job offer. Open to senior full stack, AI engineering, or lead roles.",
    name: "Name",
    email: "Email",
    message: "Message",
    messagePlaceholder: "Tell me about the role...",
    send: "Send message",
    sending: "Sending...",
    sent: "Message sent!",
    liveDemo: "Live Demo",
    downloadCV: "Download CV",
    comingSoon: "Coming soon",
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
    projects: "Projekte",
    skills: "Kenntnisse",
    experience: "Berufserfahrung",
    education: "Ausbildung",
    blog: "Blog",
    letsWork: "Lass uns zusammenarbeiten",
    contactDesc:
      "Ich suche aktiv nach Vollzeitstellen. In Deutschland ansässig und sofort verfügbar, EU Blue Card mit Jobangebot möglich. Offen für Senior Full Stack, KI-Engineering oder Lead-Rollen.",
    name: "Name",
    email: "E-Mail",
    message: "Nachricht",
    messagePlaceholder: "Erzähl mir von der Stelle...",
    send: "Nachricht senden",
    sending: "Wird gesendet...",
    sent: "Nachricht gesendet!",
    liveDemo: "Live Demo",
    downloadCV: "Lebenslauf herunterladen",
    comingSoon: "Demnächst",
    nav: ["Projekte", "Kenntnisse", "Erfahrung", "Blog", "Kontakt"],
    navHrefs: ["projects", "skills", "experience", "blog", "contact"],
    profile:
      "Full-Stack-Entwickler mit 6+ Jahren Erfahrung in der Entwicklung skalierbarer SaaS-, Fintech- und KI-Plattformen, vor allem mit TypeScript, React, Node.js und Python. Seit 2025 habe ich sechs Live-Produkte eigenständig entworfen, gebaut und bereitgestellt, darunter ein WhatsApp-CRM mit AES-256-GCM-Verschlüsselung und Echtzeit-Messaging, eine KI-Code-Review-App für GitHub, einen RAG-basierten Agent-Builder und ein ML-Portfolio-Analysetool. In Deutschland ansässig, sofort verfügbar, EU Blue Card mit Jobangebot möglich.",
  },
};

type Lang = "en" | "de";
type DiagramNode = {
  name: string;
  nameDe?: string;
  note: Record<Lang, string>;
};

// Diagram in the hero: what connects to what in five of the projects.
// inputs -> core -> services
const architectures: {
  title: string;
  inputs: DiagramNode[];
  core: DiagramNode;
  services: DiagramNode[];
}[] = [
  {
    title: "ScaleSim",
    inputs: [
      {
        name: "React Flow",
        note: { en: "Drag-and-drop canvas", de: "Drag-and-drop-Canvas" },
      },
      {
        name: "Claude AI",
        note: { en: "Text to diagram", de: "Text zu Diagramm" },
      },
    ],
    core: {
      name: "Simulation engine",
      nameDe: "Simulations-Engine",
      note: { en: "Tested TypeScript", de: "Getestetes TypeScript" },
    },
    services: [
      {
        name: "Bottleneck",
        nameDe: "Engpass",
        note: { en: "With a fix", de: "Mit Lösung" },
      },
      {
        name: "Latency",
        nameDe: "Latenz",
        note: { en: "Before, after", de: "Vorher, nachher" },
      },
      {
        name: "Cost",
        nameDe: "Kosten",
        note: { en: "Per month", de: "Pro Monat" },
      },
    ],
  },
  {
    title: "LeadLoop",
    inputs: [
      {
        name: "WhatsApp API",
        note: { en: "Customer messages", de: "Kundennachrichten" },
      },
      {
        name: "Next.js",
        note: { en: "Live team inbox", de: "Live-Posteingang" },
      },
    ],
    core: {
      name: "NestJS API",
      note: { en: "Real time over WebSockets", de: "Echtzeit über WebSockets" },
    },
    services: [
      {
        name: "PostgreSQL",
        note: { en: "Encrypted data", de: "Verschlüsselt" },
      },
      { name: "Groq", note: { en: "Reply ideas", de: "Antwortideen" } },
      { name: "Stripe", note: { en: "Billing", de: "Abrechnung" } },
    ],
  },
  {
    title: "CodeLens",
    inputs: [
      {
        name: "GitHub App",
        note: { en: "Pull requests", de: "Pull Requests" },
      },
      {
        name: "Dashboard",
        note: { en: "Live updates over SSE", de: "Live-Updates über SSE" },
      },
    ],
    core: {
      name: "Next.js",
      note: { en: "Verified webhooks", de: "Geprüfte Webhooks" },
    },
    services: [
      {
        name: "OpenAI GPT-4o",
        note: { en: "Structured review", de: "Strukturiertes Review" },
      },
      {
        name: "PostgreSQL",
        note: { en: "Through Drizzle ORM", de: "Über Drizzle ORM" },
      },
    ],
  },
  {
    title: "AgentFlow",
    inputs: [
      {
        name: "PDF, CSV, text",
        note: { en: "Your documents", de: "Eigene Dokumente" },
      },
      {
        name: "Next.js",
        note: { en: "Streamed answers", de: "Gestreamte Antworten" },
      },
    ],
    core: {
      name: "tRPC API",
      note: { en: "Type-safe with Zod", de: "Typsicher mit Zod" },
    },
    services: [
      {
        name: "pgvector",
        note: { en: "Semantic search", de: "Semantische Suche" },
      },
      {
        name: "OpenAI",
        note: { en: "Agent responses", de: "Agent-Antworten" },
      },
    ],
  },
  {
    title: "FundFlow",
    inputs: [
      {
        name: "GP Portal",
        note: { en: "General Partners", de: "General Partner" },
      },
      {
        name: "LP Portal",
        note: { en: "Limited Partners", de: "Limited Partner" },
      },
    ],
    core: {
      name: "NestJS API",
      note: { en: "Role-based access", de: "Rollenbasierter Zugriff" },
    },
    services: [
      { name: "PostgreSQL", note: { en: "Fund data", de: "Fondsdaten" } },
      { name: "Claude AI", note: { en: "Portfolio Q&A", de: "Portfolio-Q&A" } },
      { name: "FastAPI", note: { en: "Forecasts", de: "Prognosen" } },
    ],
  },
];

function Wires({ count, out = false }: { count: number; out?: boolean }) {
  // Lines meet the centre of each box in the row above or below
  const paths = Array.from({ length: count }, (_, i) => {
    const x = ((i + 0.5) / count) * 100;
    return out ? `M50 0V23H${x}V46` : `M${x} 0V23H50V46`;
  });
  return (
    <svg
      className={`wires ${out ? "wires-out" : ""}`}
      viewBox="0 0 100 46"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
      {paths.map((d) => (
        <path key={`${d}-pulse`} d={d} className="pulse" />
      ))}
    </svg>
  );
}

function DiagramBox({ node, lang }: { node: DiagramNode; lang: Lang }) {
  return (
    <div className="node">
      <strong>{(lang === "de" && node.nameDe) || node.name}</strong>
      <span>{node.note[lang]}</span>
    </div>
  );
}

function ArchitectureDiagram({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0);
  const a = architectures[active];
  return (
    <div className="arch">
      <p className="arch-title">
        {lang === "de"
          ? "So sind meine Projekte gebaut"
          : "How my projects are built"}
      </p>
      <div className="arch-tabs">
        {architectures.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={i === active}
            onClick={() => setActive(i)}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div key={a.title}>
        <div className="arch-row">
          {a.inputs.map((n) => (
            <DiagramBox key={n.name} node={n} lang={lang} />
          ))}
        </div>
        <Wires count={a.inputs.length} />
        <div className="node node-core">
          <strong>{(lang === "de" && a.core.nameDe) || a.core.name}</strong>
          <span>{a.core.note[lang]}</span>
        </div>
        <Wires count={a.services.length} out />
        <div className="arch-row">
          {a.services.map((n) => (
            <DiagramBox key={n.name} node={n} lang={lang} />
          ))}
        </div>
      </div>
    </div>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836a9.59 9.59 0 012.504.337c1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
    </svg>
  );
}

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

  // Tells browsers and screen readers which language is shown
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleNavClick = () => setMobileMenuOpen(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) {
      setError(true);
      return;
    }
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

  const de = lang === "de";
  // Shows dates and places in German when DE is selected
  const local = (s: string) => {
    const text = s.replace(" — ", " – ");
    if (!de) return text;
    return text
      .replace(/Mar /g, "März ")
      .replace(/May /g, "Mai ")
      .replace(/Oct /g, "Okt. ")
      .replace(/(Jan|Feb|Sep) /g, "$1. ")
      .replace(/Jul /g, "Juli ")
      .replace(/Jun /g, "Juni ")
      .replace("Present", "heute")
      .replace("Germany", "Deutschland")
      .replace("India", "Indien");
  };

  const langToggle = (
    <div className="lang" role="group" aria-label={de ? "Sprache" : "Language"}>
      {(["en", "de"] as const).map((l) => (
        <button
          key={l}
          type="button"
          aria-pressed={lang === l}
          aria-label={l === "en" ? "English" : "Deutsch"}
          onClick={() => setLang(l)}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );

  return (
    <div className={`site ${schibsted.variable}`} lang={lang}>
      {/* HEADER */}
      <header
        className={`header ${scrolled || mobileMenuOpen ? "header-line" : ""}`}
      >
        <div className="wrap header-row">
          <a href="#" className="brand">
            Gaurav Kumar
          </a>
          <nav className="nav" aria-label={de ? "Hauptmenü" : "Main"}>
            {navItems.map(({ label, href }) => (
              <a key={href} href={`#${href}`}>
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            {langToggle}
            <button
              type="button"
              className="btn btn-primary btn-small"
              onClick={handleDownload}
            >
              {t.downloadCV}
            </button>
            <button
              type="button"
              className="menu-btn"
              aria-expanded={mobileMenuOpen}
              aria-label={de ? "Menü" : "Menu"}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path
                  d={
                    mobileMenuOpen
                      ? "M6 6l12 12M18 6L6 18"
                      : "M3 6h18M3 12h18M3 18h18"
                  }
                />
              </svg>
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="mobile-menu">
            <nav className="wrap" aria-label={de ? "Hauptmenü" : "Main"}>
              {navItems.map(({ label, href }) => (
                <a key={href} href={`#${href}`} onClick={handleNavClick}>
                  {label}
                </a>
              ))}
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  handleDownload();
                  handleNavClick();
                }}
              >
                {t.downloadCV}
              </button>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <div className="wrap">
          <section className="hero">
            <div>
              <h1>
                {t.heroTitle1}
                <br />
                {t.heroTitle2}
                <br />
                {t.heroTitle3}
              </h1>
              <p className="hero-sub">{t.heroSubtitle}</p>
              <p className="available">{t.available}</p>
              <div className="hero-actions">
                <a href="#projects" className="btn btn-primary">
                  {t.viewWork}
                </a>
                <a href="#contact" className="btn btn-outline">
                  {t.getInTouch}
                </a>
                <a
                  href="https://github.com/iamgaurav07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline"
                >
                  <GitHubIcon />
                  GitHub
                </a>
              </div>
            </div>
            <ArchitectureDiagram lang={lang} />
          </section>

          <dl className="facts">
            {[
              ["6+", t.yearsExp],
              [projects.length, t.liveProducts],
              ["EU Blue Card", t.workPermit],
            ].map(([value, label]) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* PROJECTS */}
        <section id="projects" className="section">
          <div className="wrap">
            <h2 className="section-title">{t.projects}</h2>
            <div>
              {projects.map((p) => (
                <article key={p.title} className="project">
                  <div>
                    <h3>{p.title}</h3>
                    <div className="project-links">
                      <a
                        href={p.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-small"
                        aria-label={`${p.title}: ${t.liveDemo}`}
                      >
                        {t.liveDemo}
                      </a>
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline btn-small"
                        aria-label={`${p.title}: GitHub`}
                      >
                        <GitHubIcon />
                        GitHub
                      </a>
                    </div>
                  </div>
                  <div>
                    <p>{p.desc[lang]}</p>
                    <ul className="tags">
                      {p.tags.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section section-tint">
          <div className="wrap">
            <h2 className="section-title">{t.skills}</h2>
            <dl>
              {skills.map((s) => (
                <div key={s.label.en} className="skill">
                  <dt>{s.label[lang]}</dt>
                  <dd>
                    {s.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="section">
          <div className="wrap">
            <h2 className="section-title">{t.experience}</h2>
            {/* wrapper keeps :last-child working */}
            <div>
              {experience.map((e) => (
                <article
                  key={`${e.company}-${e.date}`}
                  className={`job ${e.date.includes("Present") ? "job-current" : ""}`}
                >
                  <div className="job-when">
                    {local(e.date)}
                    <span>{local(e.location)}</span>
                  </div>
                  <div className="job-what">
                    <h3>{e.company}</h3>
                    <p className="job-role">{e.role[lang]}</p>
                    <ul>
                      {e.bullets[lang].map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>

            <h3 className="sub-title">{t.education}</h3>
            <div className="edu-grid">
              {education.map((edu) => (
                <article key={edu.degree.en} className="edu">
                  <h4>{edu.degree[lang]}</h4>
                  <p>{edu.school}</p>
                  <p className="quiet">
                    {local(edu.date)}
                    <br />
                    {local(edu.location)}
                  </p>
                  {edu.note && <p className="quiet">{edu.note[lang]}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* BLOG (hidden until posts exist, see SHOW_BLOG) */}
        {SHOW_BLOG && (
          <section id="blog" className="section">
            <div className="wrap">
              <h2 className="section-title">{t.blog}</h2>
              <div className="blog-grid">
                {blogs.map((b) => (
                  <article key={b.title.en} className="blog">
                    <h3>{b.title[lang]}</h3>
                    <p>{b.excerpt[lang]}</p>
                    <p className="quiet">{t.comingSoon}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CONTACT */}
        <section id="contact" className="section section-tint">
          <div className="wrap contact-grid">
            <div>
              <h2 className="section-title">{t.letsWork}</h2>
              <p className="contact-text">{t.contactDesc}</p>
              <dl className="contact-list">
                <div>
                  <dt>{t.email}</dt>
                  <dd>
                    <a href="mailto:iamgaurav1993@gmail.com">
                      iamgaurav1993@gmail.com
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>LinkedIn</dt>
                  <dd>
                    <a
                      href="https://linkedin.com/in/iamgaurav1993"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      linkedin.com/in/iamgaurav1993
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>GitHub</dt>
                  <dd>
                    <a
                      href="https://github.com/iamgaurav07"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      github.com/iamgaurav07
                    </a>
                  </dd>
                </div>
                <div>
                  <dt>{de ? "Standort" : "Location"}</dt>
                  <dd>{local("Meiningen, Germany")}</dd>
                </div>
              </dl>
            </div>

            <form className="form" onSubmit={handleSubmit}>
              <div>
                <label htmlFor="name">{t.name}</label>
                <input
                  id="name"
                  className="field"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, name: e.target.value }))
                  }
                />
              </div>
              <div>
                <label htmlFor="email">{t.email}</label>
                <input
                  id="email"
                  className="field"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, email: e.target.value }))
                  }
                />
              </div>
              <div>
                <label htmlFor="message">{t.message}</label>
                <textarea
                  id="message"
                  className="field"
                  placeholder={t.messagePlaceholder}
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      message: e.target.value,
                    }))
                  }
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
                className="honeypot"
              />

              <Turnstile
                ref={turnstileRef}
                siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
                onSuccess={setToken}
                onExpire={() => setToken("")}
                options={{ theme: "light" }}
              />

              {error && (
                <p className="form-error" role="alert">
                  {de
                    ? "Senden fehlgeschlagen. Bitte erneut versuchen."
                    : "Could not send. Please try again."}
                </p>
              )}
              <button
                type="submit"
                className="btn btn-primary"
                disabled={sending}
              >
                <span aria-live="polite">
                  {sending ? t.sending : sent ? t.sent : t.send}
                </span>
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="wrap footer-row">
        <p>© 2026 Gaurav Kumar, {local("Meiningen, Germany")}</p>
        <nav aria-label={de ? "Profile" : "Profiles"}>
          <a
            href="https://github.com/iamgaurav07"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/iamgaurav1993"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:iamgaurav1993@gmail.com">{t.email}</a>
        </nav>
      </footer>
    </div>
  );
}
