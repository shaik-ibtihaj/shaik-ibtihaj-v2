/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { Locale } from "./content";

const dictionary = {
  en: {
    nav: { home: "Home", about: "About", experience: "Experience", projects: "Projects", research: "Research & Reports", certificates: "Certificates", contact: "Contact", cv: "CV", menu: "Open navigation", closeMenu: "Close navigation" },
    common: { github: "GitHub profile", linkedin: "LinkedIn", email: "Email", downloadCv: "Download CV", viewProjects: "View Projects", backTop: "Back to top", openPdf: "Open PDF", englishDocument: "English document", external: "opens in a new tab", skip: "Skip to content" },
    hero: { eyebrow: "Hello, I’m", role: "Software Engineer · Backend, data & applied AI", based: "Based in Linköping, Sweden", intro: "I build reliable backend systems, data pipelines, and practical AI products—connecting careful engineering with clear, usable interfaces.", specialtiesLabel: "Specialties", specialties: ["BACKEND SYSTEMS", "APPLIED AI", "DATA PIPELINES", "LLM WORKFLOWS"], scroll: "Explore" },
    home: {
      projectsEyebrow: "Selected work", projectsTitleA: "Systems built", projectsTitleB: "with purpose", projectsIntro: "Six engineering and research projects spanning applied AI, backend architecture, data science, and user-focused software.", evidence: "Descriptions reflect the supplied portfolio and CV. Repository links are not yet project-specific.", contribution: "Capabilities & contribution", profileOnly: "GitHub profile", projectLinkNote: "Project repository not supplied",
      skillsEyebrow: "Expertise", skillsTitleA: "Technical", skillsTitleB: "stack", skillsIntro: "Tools and methods used across the supplied projects, research, and professional experience.", category: "Category",
      journeyEyebrow: "Background", journeyTitleA: "Engineering across", journeyTitleB: "systems & data", journeyIntro: "Professional roles and an exchange program, presented without unsupported counters.", viewExperience: "View full experience", currentRole: "Current role", exchange: "BTH exchange program", reports: "Six research & report records",
    },
    about: { eyebrow: "About", titleA: "Engineering with", titleB: "clarity & care", lead: "I’m Shaik Ibtihajulla Sha, a software engineer based in Linköping, Sweden. My work spans backend development, data engineering, and applied AI systems.", body: "I focus on building maintainable services and pipelines, making complex behavior understandable, and connecting technical decisions to useful outcomes. My supplied experience includes REST APIs, relational data, ETL/ELT, machine learning, RAG, and agent workflows.", portraitFallback: "SI", education: "Education", educationNote: "Exchange program — not presented as a completed degree.", languages: "Spoken languages", english: "English", fluent: "Fluent", swedish: "Swedish", intermediate: "Intermediate", methods: "Engineering methodology", methodsIntro: "A compact view of the working method already described in the original portfolio." },
    experience: { eyebrow: "Experience", titleA: "Work, education", titleB: "& practice", intro: "Roles and education as stated in the supplied portfolio. Dates may overlap and are shown as records, not added together as elapsed experience.", professional: "Professional experience", location: "Location", technology: "Technology", education: "Education", coursework: "Relevant coursework" },
    research: { eyebrow: "Research & reports", titleA: "Technical inquiry", titleB: "made tangible", intro: "Six supplied PDFs covering machine learning, software projects, cloud systems, and applied AI. These are labeled as research and reports, not peer-reviewed publications.", read: "Read report", type: "PDF · English", note: "Original English-language document" },
    certificates: { eyebrow: "Certificates", titleA: "Learning", titleB: "in practice", intro: "Six supplied certificate records. Titles, issuers, and years were checked against the PDF files; no external verification URL is claimed.", issuer: "Issuer", year: "Year", view: "View certificate", previewAlt: "Preview of certificate", verifiedPdf: "Metadata checked against supplied PDF" },
    contact: { eyebrow: "Contact", titleA: "Let’s build", titleB: "something useful", intro: "For roles, collaborations, or thoughtful technical conversations, use the form or reach me directly.", panelTitle: "Start a conversation", panelText: "Tell me what you’re working on, where I could help, or which part of my experience caught your attention.", direct: "Direct contact", name: "Your Name", email: "Your Email", message: "Your Message", namePlaceholder: "Your name", emailPlaceholder: "you@example.com", messagePlaceholder: "What would you like to discuss?", send: "Send Message", sending: "Sending…", required: "Please complete all fields.", invalidEmail: "Enter a valid email address.", error: "The message could not be submitted. Please try again or use the direct email link.", success: "Message sent", accepted: "Your submission was accepted. I’ll respond as soon as I can.", again: "Send another message", delivery: "Submission accepted by the configured email service; delivery is not guaranteed by this confirmation." },
    footer: { intro: "Software engineer building reliable backend systems, data pipelines, and applied AI products from Linköping, Sweden.", navigation: "Navigation", connect: "Connect", rights: "All rights reserved.", built: "Designed and built with React", toTop: "Back to top" },
    meta: {
      home: { title: "Shaik Ibtihajulla Sha — Software Engineer", description: "Portfolio of Shaik Ibtihajulla Sha, a software engineer in Linköping working across backend systems, data engineering, and applied AI." },
      about: { title: "About — Shaik Ibtihajulla Sha", description: "About Shaik Ibtihajulla Sha: software engineering, education, languages, and working method." },
      experience: { title: "Experience — Shaik Ibtihajulla Sha", description: "Professional experience and education across backend engineering, AI, and data engineering." },
      research: { title: "Research & Reports — Shaik Ibtihajulla Sha", description: "Research and technical reports covering probabilistic modeling, RAG, cloud scalability, software, and applied AI." },
      certificates: { title: "Certificates — Shaik Ibtihajulla Sha", description: "Certificates in cloud computing, Linux, cybersecurity, databases, and web development." },
      contact: { title: "Contact — Shaik Ibtihajulla Sha", description: "Contact Shaik Ibtihajulla Sha for software engineering roles and collaborations." },
    },
  },
  sv: {
    nav: { home: "Hem", about: "Om mig", experience: "Erfarenhet", projects: "Projekt", research: "Forskning och rapporter", certificates: "Certifikat", contact: "Kontakt", cv: "CV", menu: "Öppna navigeringen", closeMenu: "Stäng navigeringen" },
    common: { github: "GitHub-profil", linkedin: "LinkedIn", email: "E-post", downloadCv: "Ladda ner CV", viewProjects: "Se projekt", backTop: "Till toppen", openPdf: "Öppna PDF", englishDocument: "Dokument på engelska", external: "öppnas i en ny flik", skip: "Hoppa till innehållet" },
    hero: { eyebrow: "Hej, jag är", role: "Mjukvaruingenjör · backend, data och tillämpad AI", based: "Baserad i Linköping, Sverige", intro: "Jag bygger tillförlitliga backendsystem, datapipelines och praktiska AI-produkter – med noggrann teknik och tydliga, användbara gränssnitt.", specialtiesLabel: "Inriktningar", specialties: ["BACKENDSYSTEM", "TILLÄMPAD AI", "DATAPIPELINES", "LLM-ARBETSFÖDEN"], scroll: "Utforska" },
    home: {
      projectsEyebrow: "Utvalda arbeten", projectsTitleA: "System byggda", projectsTitleB: "med syfte", projectsIntro: "Sex teknik- och forskningsprojekt inom tillämpad AI, backendarkitektur, datavetenskap och användarcentrerad programvara.", evidence: "Beskrivningarna bygger på den tillhandahållna portföljen och CV:t. Länkarna är ännu inte projektspecifika.", contribution: "Funktioner och bidrag", profileOnly: "GitHub-profil", projectLinkNote: "Projektarkiv har inte tillhandahållits",
      skillsEyebrow: "Kompetens", skillsTitleA: "Teknisk", skillsTitleB: "verktygslåda", skillsIntro: "Verktyg och metoder som används i de angivna projekten, forskningen och yrkeserfarenheten.", category: "Kategori",
      journeyEyebrow: "Bakgrund", journeyTitleA: "Teknik inom", journeyTitleB: "system och data", journeyIntro: "Yrkesroller och ett utbytesprogram, presenterade utan obestyrkta sifferpåståenden.", viewExperience: "Se hela erfarenheten", currentRole: "Nuvarande roll", exchange: "Utbytesprogram vid BTH", reports: "Sex forsknings- och rapportposter",
    },
    about: { eyebrow: "Om mig", titleA: "Teknik med", titleB: "tydlighet och omsorg", lead: "Jag är Shaik Ibtihajulla Sha, mjukvaruingenjör baserad i Linköping. Mitt arbete omfattar backendutveckling, datateknik och tillämpade AI-system.", body: "Jag fokuserar på underhållbara tjänster och pipelines, på att göra komplexa beteenden begripliga och på att koppla tekniska beslut till användbara resultat. Min angivna erfarenhet omfattar REST-API:er, relationsdata, ETL/ELT, maskininlärning, RAG och agentbaserade arbetsflöden.", portraitFallback: "SI", education: "Utbildning", educationNote: "Utbytesprogram – presenteras inte som en avslutad examen.", languages: "Talade språk", english: "Engelska", fluent: "Flytande", swedish: "Svenska", intermediate: "Medelnivå", methods: "Teknisk metodik", methodsIntro: "En kort sammanfattning av arbetsmetoden som redan beskrevs i den ursprungliga portföljen." },
    experience: { eyebrow: "Erfarenhet", titleA: "Arbete, utbildning", titleB: "och praktik", intro: "Roller och utbildning enligt den tillhandahållna portföljen. Datumen kan överlappa och visas som separata poster, inte som summerad erfarenhetstid.", professional: "Yrkeserfarenhet", location: "Plats", technology: "Teknik", education: "Utbildning", coursework: "Relevanta kurser" },
    research: { eyebrow: "Forskning och rapporter", titleA: "Teknisk undersökning", titleB: "i konkret form", intro: "Sex tillhandahållna PDF:er om maskininlärning, programvaruprojekt, molnsystem och tillämpad AI. De beskrivs som forskning och rapporter, inte som sakkunniggranskade publikationer.", read: "Läs rapporten", type: "PDF · Engelska", note: "Originaldokument på engelska" },
    certificates: { eyebrow: "Certifikat", titleA: "Lärande", titleB: "i praktiken", intro: "Sex tillhandahållna certifikat. Titlar, utfärdare och årtal har kontrollerats mot PDF-filerna; ingen extern verifieringslänk utlovas.", issuer: "Utfärdare", year: "År", view: "Visa certifikat", previewAlt: "Förhandsvisning av certifikat", verifiedPdf: "Metadata kontrollerad mot tillhandahållen PDF" },
    contact: { eyebrow: "Kontakt", titleA: "Låt oss bygga", titleB: "något användbart", intro: "För roller, samarbeten eller givande tekniska samtal kan du använda formuläret eller kontakta mig direkt.", panelTitle: "Inled ett samtal", panelText: "Berätta vad du arbetar med, var jag kan bidra eller vilken del av min erfarenhet som fångade ditt intresse.", direct: "Direktkontakt", name: "Ditt namn", email: "Din e-postadress", message: "Ditt meddelande", namePlaceholder: "Ditt namn", emailPlaceholder: "du@exempel.se", messagePlaceholder: "Vad vill du diskutera?", send: "Skicka meddelande", sending: "Skickar…", required: "Fyll i samtliga fält.", invalidEmail: "Ange en giltig e-postadress.", error: "Meddelandet kunde inte skickas. Försök igen eller använd den direkta e-postlänken.", success: "Meddelandet har skickats", accepted: "Din förfrågan har tagits emot. Jag svarar så snart jag kan.", again: "Skicka ett nytt meddelande", delivery: "Förfrågan accepterades av den konfigurerade e-posttjänsten; bekräftelsen garanterar inte leverans." },
    footer: { intro: "Mjukvaruingenjör i Linköping som bygger tillförlitliga backendsystem, datapipelines och tillämpade AI-produkter.", navigation: "Navigering", connect: "Kontakt", rights: "Alla rättigheter förbehållna.", built: "Designad och byggd med React", toTop: "Till toppen" },
    meta: {
      home: { title: "Shaik Ibtihajulla Sha — Mjukvaruingenjör", description: "Portfölj för Shaik Ibtihajulla Sha, mjukvaruingenjör i Linköping med fokus på backendsystem, datateknik och tillämpad AI." },
      about: { title: "Om mig — Shaik Ibtihajulla Sha", description: "Om Shaik Ibtihajulla Sha: mjukvaruutveckling, utbildning, språk och arbetsmetod." },
      experience: { title: "Erfarenhet — Shaik Ibtihajulla Sha", description: "Yrkeserfarenhet och utbildning inom backendutveckling, AI och datateknik." },
      research: { title: "Forskning och rapporter — Shaik Ibtihajulla Sha", description: "Forskning och tekniska rapporter om probabilistisk modellering, RAG, molnskalning, programvara och tillämpad AI." },
      certificates: { title: "Certifikat — Shaik Ibtihajulla Sha", description: "Certifikat inom molntjänster, Linux, cybersäkerhet, databaser och webbutveckling." },
      contact: { title: "Kontakt — Shaik Ibtihajulla Sha", description: "Kontakta Shaik Ibtihajulla Sha om roller och samarbeten inom mjukvaruutveckling." },
    },
  },
} as const;

type Dictionary = typeof dictionary.en | typeof dictionary.sv;
type I18nContextValue = { locale: Locale; setLocale: (locale: Locale) => void; t: Dictionary; formatDate: (value: string) => string };
const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const saved = localStorage.getItem("portfolio-locale");
    return saved === "sv" ? "sv" : "en";
  });

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    localStorage.setItem("portfolio-locale", next);
  };

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<I18nContextValue>(() => ({
    locale,
    setLocale,
    t: dictionary[locale] as Dictionary,
    formatDate: (value: string) => {
      if (!/^\d{4}(-\d{2})?$/.test(value)) return value;
      const [year, month = 1] = value.split("-").map(Number);
      return new Intl.DateTimeFormat(locale === "sv" ? "sv-SE" : "en-GB", { year: "numeric", ...(value.includes("-") ? { month: "short" } : {}) }).format(new Date(Date.UTC(year, month - 1, 1)));
    },
  }), [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const value = useContext(I18nContext);
  if (!value) throw new Error("useI18n must be used within I18nProvider");
  return value;
}

export function assertTranslationParity() {
  const flatten = (value: unknown, prefix = ""): string[] => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return [prefix];
    return Object.entries(value).flatMap(([key, child]) => flatten(child, prefix ? `${prefix}.${key}` : key));
  };
  const en = flatten(dictionary.en).sort();
  const sv = flatten(dictionary.sv).sort();
  return en.length === sv.length && en.every((key, index) => key === sv[index]);
}
