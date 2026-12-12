export type Locale = "en" | "sv";
export type Localized<T = string> = Record<Locale, T>;

import ragImg from "./assets/rag_chatbot.png";
import markovImg from "./assets/markov.png";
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
  cv: "/resume/Ibtihaj%20resume%20(3).pdf",
};

export const projects = [
  {
    "id": "enterprise-rag",
    "title": "Document Search and Q&A Platform",
    "category": {
      "en": "AI & backend",
      "sv": "AI och backend"
    },
    "role": {
      "en": "Software Developer",
      "sv": "Mjukvaruutvecklare"
    },
    "description": {
      "en": "A document retrieval and question-answering service with document indexing, metadata filters, and semantic search.",
      "sv": "En tjänst för dokumenthämtning och frågesvar med dokumentindexering, metadatafilter och semantisk sökning."
    },
    "contributions": {
      "en": [
        "Built document indexing and metadata filters",
        "Implemented semantic search and document retrieval",
        "Packaged question answering as a Dockerised REST service"
      ],
      "sv": [
        "Byggde dokumentindexering och metadatafilter",
        "Implementerade semantisk sökning och dokumenthämtning",
        "Paketerade frågesvar som en REST-tjänst i Docker"
      ]
    },
    "technologies": [
      "Python",
      "REST APIs",
      "Docker",
      "Semantic Search"
    ],
    "image": ragImg
  },
  {
    "id": "probabilistic-behavior",
    "title": "Probabilistic User Behavior Modeling (Bachelor’s Thesis)",
    "category": {
      "en": "Research & ML",
      "sv": "Forskning och ML"
    },
    "role": {
      "en": "Thesis Co-author",
      "sv": "Medförfattare till kandidatarbete"
    },
    "description": {
      "en": "Co-developed and compared first- and second-order Markov models using event logs from 49 controlled web application sessions.",
      "sv": "Utvecklade och jämförde tillsammans Markovmodeller av första och andra ordningen med händelseloggar från 49 kontrollerade webbapplikationssessioner."
    },
    "contributions": {
      "en": [
        "Co-developed first- and second-order Markov models",
        "Analyzed event logs from 49 web sessions",
        "Evaluated predictive performance with five-fold cross-validation"
      ],
      "sv": [
        "Utvecklade tillsammans Markovmodeller av första och andra ordningen",
        "Analyserade händelseloggar från 49 webbsessioner",
        "Utvärderade prediktionsförmågan med femfaldig korsvalidering"
      ]
    },
    "technologies": [
      "Markov Models",
      "Model Evaluation",
      "Cross-validation"
    ],
    "image": markovImg
  },
  {
    "id": "campus360",
    "title": "Campus360: Campus Navigation App",
    "category": {
      "en": "Mobile development",
      "sv": "Mobilutveckling"
    },
    "role": {
      "en": "Team Developer",
      "sv": "Utvecklare i projektteam"
    },
    "description": {
      "en": "A campus navigation app built with a four-person team using Kotlin and Jetpack Compose.",
      "sv": "En app för campusnavigation byggd av ett team på fyra personer med Kotlin och Jetpack Compose."
    },
    "contributions": {
      "en": [
        "Built campus navigation with a four-person team",
        "Developed the app using Kotlin and Jetpack Compose",
        "Helped document the security review"
      ],
      "sv": [
        "Byggde campusnavigation i ett team på fyra personer",
        "Utvecklade appen med Kotlin och Jetpack Compose",
        "Bidrog till dokumentationen av säkerhetsgranskningen"
      ]
    },
    "technologies": [
      "Kotlin",
      "Jetpack Compose",
      "Android"
    ],
    "image": campusImg
  }
] as const;

export const experiences = [
  {
    "id": "scandvpn",
    "role": "Data Analyst",
    "organization": "ScandVPN",
    "location": {
      "en": "Sweden",
      "sv": "Sverige"
    },
    "start": "2026",
    "end": {
      "en": "Present",
      "sv": "Pågående"
    },
    "technologies": [
      "FastAPI",
      "PostgreSQL",
      "SQL",
      "Automated Testing",
      "CI/CD"
    ],
    "highlights": {
      "en": [
        "Build FastAPI endpoints and PostgreSQL models for user accounts and subscription access.",
        "Write SQL queries for product reporting and trace inconsistencies in KPI data.",
        "Use automated tests and peer code review to check changes before release through CI/CD."
      ],
      "sv": [
        "Bygger FastAPI-endpoints och PostgreSQL-modeller för användarkonton och abonnemangsåtkomst.",
        "Skriver SQL-frågor för produktrapportering och spårar inkonsekvenser i KPI-data.",
        "Använder automatiserade tester och kollegial kodgranskning inför releaser via CI/CD."
      ]
    }
  },
  {
    "id": "datafynder",
    "role": "AI Engineer Intern",
    "organization": "Datafynder",
    "location": {
      "en": "India",
      "sv": "Indien"
    },
    "start": "2025-08",
    "end": {
      "en": "Aug 2026",
      "sv": "augusti 2026"
    },
    "technologies": [
      "Python",
      "Pandas",
      "SQL",
      "ETL Pipelines",
      "KPI Dashboards"
    ],
    "highlights": {
      "en": [
        "Developed reusable Python, Pandas, and SQL pipelines to integrate application, network, and subscription data for analysis.",
        "Added automated validation, logging, and monitoring to data workflows and traced reporting inconsistencies.",
        "Built dashboards to track VPN connection reliability, server performance, and subscription trends."
      ],
      "sv": [
        "Utvecklade återanvändbara pipelines i Python, Pandas och SQL för att integrera applikations-, nätverks- och abonnemangsdata för analys.",
        "Lade till automatiserad validering, loggning och övervakning av dataflöden och spårade inkonsekvenser i rapporteringen.",
        "Byggde dashboards för VPN-anslutningars tillförlitlighet, serverprestanda och abonnemangstrender."
      ]
    }
  }
] as const;

export const education = {
  "id": "bth-bachelor",
  "title": {
    "en": "Bachelor of Science in Computer Science, 180 ECTS",
    "sv": "Kandidatexamen i datavetenskap, 180 hp"
  },
  "institution": "Blekinge Institute of Technology (BTH)",
  "location": {
    "en": "Sweden",
    "sv": "Sverige"
  },
  "period": "Jun 2026",
  "coursework": [
    "Applied Generative AI (7.5 ECTS)"
  ]
};

export const skillGroups = [
  {
    "id": "languages",
    "label": {
      "en": "Languages",
      "sv": "Programspråk"
    },
    "items": [
      "Python",
      "SQL",
      "Kotlin"
    ]
  },
  {
    "id": "backend",
    "label": {
      "en": "Software Engineering",
      "sv": "Mjukvaruutveckling"
    },
    "items": [
      "FastAPI",
      "REST APIs",
      "pytest",
      "Automated Testing",
      "Code Review"
    ]
  },
  {
    "id": "ai",
    "label": {
      "en": "Generative AI & Machine Learning",
      "sv": "Generativ AI och maskininlärning"
    },
    "items": [
      "Meta Llama",
      "LLMs",
      "Semantic Search",
      "Document Retrieval",
      "Question Answering",
      "Markov Models",
      "Model Evaluation",
      "Cross-validation"
    ]
  },
  {
    "id": "data",
    "label": {
      "en": "Data Engineering & Analytics",
      "sv": "Datateknik och analys"
    },
    "items": [
      "PostgreSQL",
      "Pandas",
      "ETL Pipelines",
      "Data Modelling",
      "Data Validation",
      "KPI Dashboards"
    ]
  },
  {
    "id": "quality",
    "label": {
      "en": "Troubleshooting & Documentation",
      "sv": "Felsökning och dokumentation"
    },
    "items": [
      "Logging",
      "Monitoring",
      "Root-cause Investigation",
      "Technical Documentation"
    ]
  },
  {
    "id": "devops",
    "label": {
      "en": "Development Tools",
      "sv": "Utvecklingsverktyg"
    },
    "items": [
      "Docker",
      "Git",
      "Linux",
      "CI/CD"
    ]
  }
] as const;

export const research = [
  { id: "translation-comparison", title: "Comparative Analysis Of Google Translate VS GPT Translate", summary: { en: "A comparison of machine-translation quality, contextual understanding, and linguistic accuracy.", sv: "En jämförelse av maskinöversättningens kvalitet, kontextförståelse och språkliga precision." }, tags: ["NLP", "LLMs", "Translation AI"], image: translationImg, pdf: "/pdfs/google_translate_vs_gpt.pdf" },
  { id: "probabilistic-thesis", title: "Probabilistic Modeling of User Interaction Patterns in Controlled Web Application Sessions", summary: { en: "A co-authored bachelor’s thesis comparing first- and second-order Markov models on 49 web sessions with five-fold cross-validation.", sv: "Ett gemensamt kandidatarbete som jämför Markovmodeller av första och andra ordningen på 49 webbsessioner med femfaldig korsvalidering." }, tags: ["Research", "Machine Learning", "Data Science"], image: thesisImg, pdf: "/pdfs/probabilistic_modeling_thesis.pdf" },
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
