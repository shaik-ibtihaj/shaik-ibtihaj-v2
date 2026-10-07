export type Locale = "en" | "sv";
export type Localized<T = string> = Record<Locale, T>;

import agenticImg from "./assets/agentic.png";
import ragImg from "./assets/rag_chatbot.png";
import markovImg from "./assets/markov.png";
import sequentialImg from "./assets/sequential.png";
import campusImg from "./assets/campus_navigation.png";
import healthImg from "./assets/healthcare_ai.png";
import translationImg from "./assets/nlp_translation.png";
import thesisImg from "./assets/thesis_research.png";
import cloudImg from "./assets/cloud_scalability.png";

export const profile = {
  name: "Shaik Ibtihajulla Sha",
  firstName: "SHAIK",
  secondName: "IBTIHAJULLA SHA",
  location: "Linköping, Sweden",
  email: "shaikibtihaj07@gmail.com",
  github: "https://github.com/shaik-ibtihaj",
  linkedin: "https://www.linkedin.com/in/shaik-ibtihaj-7127b8381/",
  cv: "/resume/Ibtihaj-Resume-3.2.pdf",
};

export const projects = [
  {
    id: "ai-workflow-automation",
    title: "AI Workflow Automation Platform",
    category: { en: "AI systems", sv: "AI-system" },
    role: { en: "AI Systems Engineer", sv: "AI-systemingenjör" },
    description: {
      en: "A workflow automation engine that uses LLM orchestration and tool calling to execute multi-step business workflows with structured validation.",
      sv: "En motor för arbetsflödesautomation som använder LLM-orkestrering och verktygsanrop för att köra affärsflöden i flera steg med strukturerad validering.",
    },
    contributions: {
      en: ["Separated planning, execution, and validation", "Integrated external REST APIs for live data", "Added retries, fallbacks, and structured outputs"],
      sv: ["Separerade planering, exekvering och validering", "Integrerade externa REST-API:er för realtidsdata", "Lade till återförsök, reservflöden och strukturerade svar"],
    },
    technologies: ["Python", "LLMs", "REST APIs", "OpenAI API"],
    image: agenticImg,
  },
  {
    id: "enterprise-rag",
    title: "Production Enterprise AI Knowledge Platform (RAG)",
    category: { en: "AI & backend", sv: "AI och backend" },
    role: { en: "AI & Backend Engineer", sv: "AI- och backendingenjör" },
    description: {
      en: "A retrieval-augmented generation system that indexes enterprise documents for precise, lower-hallucination answers through semantic search.",
      sv: "Ett RAG-system som indexerar verksamhetsdokument för precisa svar med lägre risk för hallucinationer genom semantisk sökning.",
    },
    contributions: {
      en: ["Built chunking and metadata-filtering pipelines", "Implemented embeddings and semantic retrieval", "Added evaluation and a containerized REST API"],
      sv: ["Byggde pipelines för segmentering och metadatafiltrering", "Implementerade embeddings och semantisk hämtning", "Lade till utvärdering och ett containeriserat REST-API"],
    },
    technologies: ["RAG", "Vector DB", "Docker", "REST APIs"],
    image: ragImg,
  },
  {
    id: "probabilistic-behavior",
    title: "Probabilistic User Behavior Modeling (Bachelor's Thesis)",
    category: { en: "Research & ML", sv: "Forskning och ML" },
    role: { en: "ML Researcher & Developer", sv: "ML-forskare och utvecklare" },
    description: {
      en: "First- and second-order Markov models representing sequential user interaction patterns in controlled web application sessions.",
      sv: "Markovmodeller av första och andra ordningen som representerar sekventiella användarinteraktioner i kontrollerade webbapplikationssessioner.",
    },
    contributions: {
      en: ["Designed first- and second-order models", "Generated synthetic behavioral data", "Analyzed transition patterns and documented the study"],
      sv: ["Utformade modeller av första och andra ordningen", "Genererade syntetiska beteendedata", "Analyserade övergångsmönster och dokumenterade studien"],
    },
    technologies: ["Python", "Markov Models", "Statistics", "Data Science"],
    image: markovImg,
  },
  {
    id: "customer-churn",
    title: "Customer Churn Prediction System",
    category: { en: "Machine learning", sv: "Maskininlärning" },
    role: { en: "Machine Learning Developer", sv: "Maskininlärningsutvecklare" },
    description: {
      en: "An end-to-end prediction pipeline for customer retention analysis, from PostgreSQL-backed data preparation to stakeholder-facing results.",
      sv: "En komplett prediktionspipeline för kundretention, från databeredning i PostgreSQL till resultat anpassade för intressenter.",
    },
    contributions: {
      en: ["Cleaned data and engineered predictive features", "Trained and evaluated classification models", "Presented retention signals in dashboards"],
      sv: ["Rensade data och tog fram prediktiva variabler", "Tränade och utvärderade klassificeringsmodeller", "Presenterade retentionssignaler i dashboards"],
    },
    technologies: ["Python", "PostgreSQL", "Scikit-learn", "BI"],
    image: sequentialImg,
  },
  {
    id: "campus360",
    title: "Campus360: Campus Management Suite",
    category: { en: "Full-stack", sv: "Fullstack" },
    role: { en: "Full-Stack Developer", sv: "Fullstackutvecklare" },
    description: {
      en: "A campus management platform that brings navigation and essential campus services into one mobile-focused environment.",
      sv: "En plattform för campushantering som samlar navigation och centrala campustjänster i en mobilanpassad miljö.",
    },
    contributions: {
      en: ["Unified essential campus services", "Designed mobile navigation flows", "Applied OWASP MASVS security auditing"],
      sv: ["Samlade centrala campustjänster", "Utformade mobila navigationsflöden", "Genomförde säkerhetsgranskning enligt OWASP MASVS"],
    },
    technologies: ["Kotlin", "Android", "OWASP", "UI/UX"],
    image: campusImg,
  },
  {
    id: "health-plus",
    title: "Health Plus Healthcare Portal",
    category: { en: "Healthcare software", sv: "Vårdprogramvara" },
    role: { en: "Software Engineer", sv: "Mjukvaruingenjör" },
    description: {
      en: "A healthcare management portal designed to simplify access to services through records, predictive analytics, and decision support.",
      sv: "En vårdportal utformad för att förenkla åtkomst till tjänster genom journalhantering, prediktiv analys och beslutsstöd.",
    },
    contributions: {
      en: ["Designed health-record management flows", "Integrated predictive analytics concepts", "Built user-centered decision-support features"],
      sv: ["Utformade flöden för journalhantering", "Integrerade koncept för prediktiv analys", "Byggde användarcentrerade funktioner för beslutsstöd"],
    },
    technologies: ["Healthcare", "Analytics", "Data Science", "Web"],
    image: healthImg,
  },
] as const;

export const experiences = [
  {
    id: "scandvpn",
    role: "Backend - Software Engineer",
    organization: "ScandVPN - VPN Application",
    location: { en: "Sweden", sv: "Sverige" },
    start: "2026",
    end: { en: "Present", sv: "Pågående" },
    technologies: ["Python", "REST APIs", "PostgreSQL", "SQL"],
    highlights: {
      en: [
        "Design, build, and maintain backend REST APIs for user accounts, authentication, and core application functionality.",
        "Develop subscription and billing services for plan status, entitlements, and access.",
        "Build VPN server APIs for availability and connectivity across the server network.",
        "Design relational schemas and queries with reliability, performance, and privacy-conscious data handling in mind.",
      ],
      sv: [
        "Utformar, bygger och förvaltar REST-API:er för användarkonton, autentisering och central applikationsfunktionalitet.",
        "Utvecklar tjänster för abonnemang och fakturering som hanterar planstatus, behörigheter och åtkomst.",
        "Bygger API:er för VPN-servrars tillgänglighet och anslutning i servernätverket.",
        "Utformar relationsscheman och frågor med fokus på tillförlitlighet, prestanda och integritetsmedveten datahantering.",
      ],
    },
  },
  {
    id: "axiogreen",
    role: "AI Engineer Intern",
    organization: "AxioGreen - Energy & Sustainability Tech",
    location: { en: "Sweden", sv: "Sverige" },
    start: "2026-01",
    end: { en: "Jul 2026", sv: "juli 2026" },
    technologies: ["Python", "Machine Learning", "REST APIs", "SQL"],
    highlights: {
      en: [
        "Developed AI features for an energy-monitoring platform covering commercial buildings and healthcare facilities.",
        "Built forecasting and anomaly-detection solutions using historical energy, sensor, and operational data.",
        "Exposed model predictions through Python APIs and integrated insights into existing dashboards.",
      ],
      sv: [
        "Utvecklade AI-funktioner för en energiövervakningsplattform för kommersiella byggnader och vårdfastigheter.",
        "Byggde lösningar för prognoser och avvikelsedetektering med historisk energi-, sensor- och driftdata.",
        "Gjorde modellprediktioner tillgängliga via Python-API:er och integrerade insikter i befintliga dashboards.",
      ],
    },
  },
  {
    id: "datafynder",
    role: "Data Engineer",
    organization: "Datafynder",
    location: { en: "India", sv: "Indien" },
    start: "2025-08",
    end: { en: "Aug 2026", sv: "augusti 2026" },
    technologies: ["Python", "SQL", "ETL/ELT", "BI & Dashboards"],
    highlights: {
      en: [
        "Developed pipelines for VPN application, network, subscription, and interaction events.",
        "Built Python and SQL ETL/ELT workflows that produced analytics-ready datasets.",
        "Created analytical models and dashboards for reliability, performance, engagement, conversion, and retention.",
        "Implemented data validation and pipeline monitoring to improve data quality.",
      ],
      sv: [
        "Utvecklade pipelines för VPN-applikations-, nätverks-, abonnemangs- och interaktionshändelser.",
        "Byggde ETL/ELT-flöden i Python och SQL som skapade analysklara datamängder.",
        "Skapade analysmodeller och dashboards för tillförlitlighet, prestanda, engagemang, konvertering och retention.",
        "Implementerade datavalidering och övervakning av pipelines för förbättrad datakvalitet.",
      ],
    },
  },
] as const;

export const education = {
  id: "bth-exchange",
  title: { en: "Exchange Program in Computer Science", sv: "Utbytesprogram i datavetenskap" },
  institution: "Blekinge Institute of Technology (BTH)",
  location: { en: "Sweden", sv: "Sverige" },
  period: "2025–2026",
  coursework: ["Machine Learning", "Applied Statistics", "Data Analytics", "Statistical Modeling", "Databases & SQL", "Software Engineering", "Python"],
};

export const skillGroups = [
  { id: "languages", label: { en: "Languages", sv: "Programspråk" }, items: ["Python", "TypeScript", "JavaScript", "SQL"] },
  { id: "backend", label: { en: "Backend & APIs", sv: "Backend och API:er" }, items: ["Node.js", "FastAPI", "Flask", "REST APIs", "Microservices", "System Design"] },
  { id: "ai", label: { en: "Applied AI & Agents", sv: "Tillämpad AI och agenter" }, items: ["LLMs", "Tool Calling", "OpenAI API", "Claude API", "Agents SDK", "MCP", "RAG", "Vector Databases", "LangChain", "AI Guardrails"] },
  { id: "data", label: { en: "Data & ML", sv: "Data och ML" }, items: ["PostgreSQL", "ETL/ELT", "Data Pipelines", "Scikit-learn", "Pandas", "NumPy", "Forecasting", "Anomaly Detection"] },
  { id: "frontend", label: { en: "Frontend", sv: "Frontend" }, items: ["React", "Responsive UI", "State Management"] },
  { id: "devops", label: { en: "Cloud & DevOps", sv: "Moln och DevOps" }, items: ["Docker", "Git", "Linux", "CI/CD", "Microsoft Azure"] },
] as const;

export const research = [
  { id: "translation-comparison", title: "Comparative Analysis Of Google Translate VS GPT Translate", summary: { en: "A comparison of machine-translation quality, contextual understanding, and linguistic accuracy.", sv: "En jämförelse av maskinöversättningens kvalitet, kontextförståelse och språkliga precision." }, tags: ["NLP", "LLMs", "Translation AI"], image: translationImg, pdf: "/pdfs/google_translate_vs_gpt.pdf" },
  { id: "probabilistic-thesis", title: "Probabilistic Modeling of User Interaction Patterns in Controlled Web Application Sessions", summary: { en: "A bachelor's thesis using first- and second-order Markov models to study transitions in web sessions.", sv: "Ett kandidatarbete som använder Markovmodeller av första och andra ordningen för att studera övergångar i webbsessioner." }, tags: ["Research", "Machine Learning", "Data Science"], image: thesisImg, pdf: "/pdfs/probabilistic_modeling_thesis.pdf" },
  { id: "campus360-report", title: "Campus360: Mobile-Based Campus Navigation System", summary: { en: "A project report covering mobile application design, OWASP MASVS security auditing, and ethical implications.", sv: "En projektrapport om mobil applikationsdesign, säkerhetsgranskning enligt OWASP MASVS och etiska aspekter." }, tags: ["Kotlin", "Android", "Security"], image: campusImg, pdf: "/pdfs/campus360_navigation_system.pdf" },
  { id: "rag-report", title: "Chatbot with Retrieval-Augmented Generation (RAG)", summary: { en: "Development and evaluation of a chatbot using vector search, embeddings, and retrieval-enhanced generation.", sv: "Utveckling och utvärdering av en chatbot med vektorsökning, embeddings och hämtningsförstärkt generering." }, tags: ["RAG", "LLM", "Vector Database"], image: ragImg, pdf: "/pdfs/chatbot_rag.pdf" },
  { id: "cloud-scalability", title: "Advancing Cloud Scalability", summary: { en: "A report on scalable cloud architecture, container orchestration, and highly available network flows.", sv: "En rapport om skalbar molnarkitektur, containerorkestrering och nätverksflöden med hög tillgänglighet." }, tags: ["Cloud Computing", "Scalability", "Architecture"], image: cloudImg, pdf: "/pdfs/advancing_cloud_scalability.pdf" },
  { id: "health-plus-report", title: "Health Plus Project Report", summary: { en: "A technical project report about predictive analytics, decision support, and user-centered health records.", sv: "En teknisk projektrapport om prediktiv analys, beslutsstöd och användarcentrerade patientjournaler." }, tags: ["Healthcare AI", "Analytics", "Data Science"], image: healthImg, pdf: "/pdfs/health_plus_report.pdf" },
] as const;

export const certificates = [
  { id: "ibm-cloud", title: "Introduction to Cloud Computing", issuer: "IBM / edX", category: { en: "Cloud computing", sv: "Molntjänster" }, year: "2024", pdf: "/certificates/introduction-to-cloud-computing-edx.pdf", preview: "/certificates/previews/introduction-to-cloud-computing-edx.webp" },
  { id: "nptel-cloud", title: "Cloud Computing", issuer: "NPTEL / IIT Kharagpur", category: { en: "Cloud computing", sv: "Molntjänster" }, year: "2025", pdf: "/certificates/cloud-computing-nptel.pdf", preview: "/certificates/previews/cloud-computing-nptel.webp" },
  { id: "linux-lfca", title: "Learning Linux for LFCA Certification", issuer: "LearnQuest / Coursera", category: { en: "Linux", sv: "Linux" }, year: "2023", pdf: "/certificates/learning-linux-lfca.pdf", preview: "/certificates/previews/learning-linux-lfca.webp" },
  { id: "reverse-engineering", title: "Reverse Engineering & Malware Analysis in 21 Hours | REMAC+", issuer: "OCSALY Academy / Udemy", category: { en: "Cybersecurity", sv: "Cybersäkerhet" }, year: "2024", pdf: "/certificates/reverse-engineering-malware-analysis.pdf", preview: "/certificates/previews/reverse-engineering-malware-analysis.webp" },
  { id: "relational-sql", title: "Databases: Relational Databases and SQL", issuer: "Stanford Online", category: { en: "Databases & SQL", sv: "Databaser och SQL" }, year: "2024", pdf: "/certificates/relational-databases-sql.pdf", preview: "/certificates/previews/relational-databases-sql.webp" },
  { id: "ibm-web", title: "Introduction to Web Development with HTML5, CSS3, and JavaScript", issuer: "IBM / edX", category: { en: "Web development", sv: "Webbutveckling" }, year: "2024", pdf: "/certificates/introduction-to-web-development.pdf", preview: "/certificates/previews/introduction-to-web-development.webp" },
] as const;

export const methodology = [
  { id: "understand", title: { en: "Understand requirements", sv: "Förstå behoven" }, text: { en: "Clarify goals, boundaries, data flows, and architectural contracts.", sv: "Tydliggör mål, avgränsningar, dataflöden och arkitekturella kontrakt." } },
  { id: "design", title: { en: "Design data & systems", sv: "Utforma data och system" }, text: { en: "Model reliable schemas, pipelines, APIs, and system interfaces.", sv: "Modellera tillförlitliga scheman, pipelines, API:er och systemgränssnitt." } },
  { id: "build", title: { en: "Build & integrate", sv: "Bygg och integrera" }, text: { en: "Implement backend, AI, and integration layers as maintainable modules.", sv: "Implementera backend-, AI- och integrationslager som underhållbara moduler." } },
  { id: "evaluate", title: { en: "Deploy & evaluate", sv: "Driftsätt och utvärdera" }, text: { en: "Validate behavior, monitor quality, and improve from evidence.", sv: "Validera beteende, övervaka kvalitet och förbättra utifrån fakta." } },
] as const;
