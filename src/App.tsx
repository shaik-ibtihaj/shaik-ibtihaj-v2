import { useEffect, useRef, useState } from "react";
import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUp, AtSign, BookOpen, BriefcaseBusiness, Check,
  Code2, Database, Download, ExternalLink, FileText, GraduationCap,
  Mail, Menu, Network, Send, Server, Sparkles, X,
} from "lucide-react";
import { certificates, education, experiences, methodology, profile, projects, research, skillGroups } from "./content";
import type { Locale } from "./content";
import { I18nProvider, useI18n } from "./i18n";

type RouteKey = "home" | "about" | "experience" | "research" | "projects" | "certificates" | "contact";

function GithubIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon({ size = 16, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

const handleCardPointerMove = (event: React.PointerEvent<HTMLElement>) => {
  if (event.pointerType === "touch") return;
  const rect = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
};

function PageMeta({ page }: { page: RouteKey }) {
  const { t } = useI18n();
  useEffect(() => {
    document.title = t.meta[page].title;
    document.querySelector<HTMLMetaElement>('meta[name="description"]')?.setAttribute("content", t.meta[page].description);
    document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.setAttribute("content", t.meta[page].title);
    document.querySelector<HTMLMetaElement>('meta[property="og:description"]')?.setAttribute("content", t.meta[page].description);
  }, [page, t]);
  return null;
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}

function SectionHeading({ eyebrow, bright, muted, intro }: { eyebrow: string; bright: string; muted: string; intro: string }) {
  return <Reveal className="section-heading"><div className="eyebrow"><span />{eyebrow}</div><h2>{bright} {muted && <span>{muted}</span>}</h2><p>{intro}</p></Reveal>;
}

function LanguageControl() {
  const { locale, setLocale } = useI18n();
  return <div className="language-control" role="group" aria-label={locale === "en" ? "Language" : "Språk"}>{(["en", "sv"] as Locale[]).map((item) => <button key={item} type="button" className={locale === item ? "active" : ""} aria-pressed={locale === item} onClick={() => setLocale(item)} title={item === "en" ? "English" : "Svenska"}><span aria-hidden="true">{item.toUpperCase()}</span><span className="sr-only">{item === "en" ? "English" : "Svenska"}</span></button>)}</div>;
}

function Navigation() {
  const { t } = useI18n();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 40); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  useEffect(() => { if (!open) return; menuRef.current?.querySelector<HTMLElement>("a, button")?.focus(); const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") { setOpen(false); buttonRef.current?.focus(); } }; document.addEventListener("keydown", onKey); return () => document.removeEventListener("keydown", onKey); }, [open]);
  const links = [
    { key: "home", to: "/", label: t.nav.home },
    { key: "about", to: "/about", label: t.nav.about },
    { key: "experience", to: "/experience", label: t.nav.experience },
    { key: "research", to: "/research", label: t.nav.research },
    { key: "projects", to: "/projects", label: t.nav.projects },
    { key: "certificates", to: "/certificates", label: t.nav.certificates },
    { key: "contact", to: "/contact", label: t.nav.contact },
  ];
  return <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}><nav className="nav-pill" aria-label="Primary navigation"><Link to="/" className="brand-mark" aria-label={`${profile.name} — ${t.nav.home}`}>SI</Link><div className="nav-links">{links.map((link) => <Link key={link.key} to={link.to} className={location.pathname === link.to ? "active" : ""}>{link.label}</Link>)}</div><div className="nav-actions"><LanguageControl /><a className="cv-mini" href={profile.cv} target="_blank" rel="noreferrer"><Download size={13} />{t.nav.cv}</a><button ref={buttonRef} type="button" className="menu-button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t.nav.closeMenu : t.nav.menu} onClick={() => setOpen((value) => !value)}>{open ? <X /> : <Menu />}</button></div></nav>{open && <div id="mobile-menu" className="mobile-menu" ref={menuRef}>{links.map((link) => <Link key={link.key} to={link.to} onClick={() => setOpen(false)}>{link.label}<ArrowRight size={17} /></Link>)}<a href={profile.cv} target="_blank" rel="noreferrer">{t.common.downloadCv}<Download size={17} /></a><LanguageControl /></div>}</header>;
}

function SocialRail() {
  const { t } = useI18n();
  return <aside className="social-rail" aria-label={t.footer.connect}><a href={profile.github} target="_blank" rel="noreferrer" aria-label={t.common.github}><GithubIcon size={17} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label={t.common.linkedin}><LinkedinIcon size={17} /></a><a href={`mailto:${profile.email}`} aria-label={t.common.email}><Mail size={17} /></a><span /></aside>;
}

function BackToTop() {
  const { t } = useI18n(); const [visible, setVisible] = useState(false);
  useEffect(() => { const onScroll = () => setVisible(window.scrollY > 650); onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll); }, []);
  return <button type="button" className={`back-top ${visible ? "visible" : ""}`} aria-label={t.common.backTop} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ArrowUp /></button>;
}

function ScrollManager() {
  const location = useLocation();
  useEffect(() => { const state = location.state as { scrollTo?: string } | null; const target = state?.scrollTo || new URLSearchParams(location.search).get("section"); if (target) requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ behavior: "smooth" })); else window.scrollTo({ top: 0 }); }, [location.pathname, location.search, location.state]);
  return null;
}

function Hero() {
  const { t } = useI18n(); const [index, setIndex] = useState(0);
  useEffect(() => { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; const timer = window.setInterval(() => setIndex((value) => (value + 1) % t.hero.specialties.length), 2400); return () => window.clearInterval(timer); }, [t.hero.specialties.length]);
  return <section className="hero" id="home"><PageMeta page="home" /><div className="ambient" aria-hidden="true"><i /><i /><i /><i /></div><div className="hero-content"><p className="hero-eyebrow">{t.hero.eyebrow}</p><h1><strong>{profile.firstName}</strong><span>{profile.secondName}</span></h1><p className="hero-role">{t.hero.role}</p><div className="specialty" aria-hidden="true"><span>{t.hero.specialties[index]}</span><i /></div><span className="sr-only">{t.hero.specialtiesLabel}: {t.hero.specialties.join(", ")}</span><p className="hero-intro">{t.hero.intro} <em>{t.hero.based}.</em></p><div className="hero-actions"><a className="button button-primary" href="#projects">{t.common.viewProjects}<ArrowDown size={16} /></a><a className="button button-ghost" href={profile.cv} target="_blank" rel="noreferrer">{t.common.downloadCv}<Download size={16} /></a></div></div><a className="scroll-cue" href="#projects"><span>{t.hero.scroll}</span><i /></a></section>;
}

function ProjectCard({ project, index }: { project: typeof projects[number]; index: number }) {
  const { locale, t } = useI18n();
  return <motion.article onPointerMove={handleCardPointerMove} onClick={() => window.open(profile.github, "_blank", "noopener,noreferrer")} style={{ cursor: "pointer" }} className="project-card" id={project.id} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.5, delay: (index % 2) * 0.07 }}><div className="project-top"><span className="pill">{project.category[locale]}</span><span className="project-number">0{index + 1}</span></div><div className="project-preview"><img src={project.image} alt="" loading="lazy" /></div><h3>{project.title}</h3><p className="project-role">{project.role[locale]}</p><div className="tech-row" aria-label="Technologies">{project.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><p className="project-description">{project.description[locale]}</p><h4>{t.home.contribution}</h4><ul>{project.contributions[locale].map((item) => <li key={item}><ArrowRight size={13} />{item}</li>)}</ul><div className="project-footer"><span title={t.home.projectLinkNote}>{project.category[locale]}</span><a href={profile.github} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}><GithubIcon size={14} />{t.home.profileOnly}<ExternalLink size={14} /></a></div></motion.article>;
}

function ProjectsSection() {
  const { t } = useI18n();
  return <section className="section projects-section" id="projects"><div className="container"><div className="split-heading"><SectionHeading eyebrow={t.home.projectsEyebrow} bright={t.home.projectsTitleA} muted={t.home.projectsTitleB} intro={t.home.projectsIntro} /><p className="evidence-note"><Sparkles size={15} />{t.home.evidence}</p></div><div className="projects-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div></div></section>;
}

const skillIcons = [Code2, Server, Network, Database, Sparkles, BriefcaseBusiness];
function SkillsSection() {
  const { locale, t } = useI18n();
  return <section className="section skills-section" id="skills"><div className="container"><SectionHeading eyebrow={t.home.skillsEyebrow} bright={t.home.skillsTitleA} muted={t.home.skillsTitleB} intro={t.home.skillsIntro} /><div className="skills-grid">{skillGroups.flatMap((group, groupIndex) => group.items.map((item, itemIndex) => { const Icon = skillIcons[groupIndex]; return <Reveal className="skill-tile" key={item} delay={(itemIndex % 4) * 0.025}><div onPointerMove={handleCardPointerMove} style={{ height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}><Icon aria-hidden="true" /><strong>{item}</strong><span>{group.label[locale]}</span></div></Reveal>; }))}</div></div></section>;
}

function JourneyPreview() {
  const { locale, t } = useI18n();
  return <section className="section journey-preview" id="experience-preview"><div className="container"><SectionHeading eyebrow={t.home.journeyEyebrow} bright={t.home.journeyTitleA} muted={t.home.journeyTitleB} intro={t.home.journeyIntro} /><div className="journey-cards"><Link to="/experience" className="journey-card" onPointerMove={handleCardPointerMove}><span>01</span><BriefcaseBusiness /><strong>{t.home.currentRole}</strong><p>{experiences[0].role} · {experiences[0].organization}</p><ArrowRight /></Link><Link to="/experience" className="journey-card" onPointerMove={handleCardPointerMove}><span>02</span><GraduationCap /><strong>{t.home.exchange}</strong><p>{education.institution} · {locale === "sv" ? "juni 2026" : education.period}</p><ArrowRight /></Link><Link to="/research" className="journey-card" onPointerMove={handleCardPointerMove}><span>03</span><BookOpen /><strong>{t.home.reports}</strong><p>AI · ML · Cloud · Software engineering</p><ArrowRight /></Link></div><Link to="/experience" className="text-link">{t.home.viewExperience}<ArrowRight size={15} /></Link></div></section>;
}

function HomePage() { return <><Hero /><JourneyPreview /><SkillsSection /><ProjectsSection /></>; }

function ProjectsPage() {
  const { t } = useI18n();
  return <><PageHero page="projects" eyebrow={t.home.projectsEyebrow} bright={t.home.projectsTitleA} muted={t.home.projectsTitleB} intro={t.home.projectsIntro} /><ProjectsSection /></>;
}

function PageHero({ page, eyebrow, bright, muted, intro }: { page: RouteKey; eyebrow: string; bright: string; muted: string; intro: string }) {
  return <section className="page-hero"><PageMeta page={page} /><div className="page-glow" aria-hidden="true" /><div className="container"><div className="eyebrow"><span />{eyebrow}</div><h1>{bright} <span>{muted}</span></h1><p>{intro}</p></div></section>;
}

function AboutPage() {
  const { locale, t } = useI18n();
  return <><PageHero page="about" eyebrow={t.about.eyebrow} bright={t.about.titleA} muted={t.about.titleB} intro={t.about.lead} /><section className="section about-content"><div className="container about-grid"><Reveal className="about-copy"><p className="lead-copy">{t.about.body}</p><div className="languages-card"><h2>{t.about.languages}</h2><div><span onPointerMove={handleCardPointerMove}>{t.about.english}<b>{t.about.fluent}</b></span><span onPointerMove={handleCardPointerMove}>{t.about.swedish}<b>{t.about.intermediate}</b></span></div></div></Reveal><Reveal className="identity-panel" delay={0.08}><div className="portrait-container" onPointerMove={handleCardPointerMove}><img src="/photos/Ibtihaj profile pic.jpeg" alt={profile.name} className="portrait-img" loading="lazy" /><span className="portrait-tag">LINKÖPING · SE</span></div><div className="education-card" onPointerMove={handleCardPointerMove}><GraduationCap /><div><small>{t.about.education}</small><h2>{education.title[locale]}</h2><p>{education.institution}<br />{locale === "sv" ? "juni 2026" : education.period}</p><em>{t.about.educationNote}</em></div></div></Reveal></div></section><section className="section method-section"><div className="container"><SectionHeading eyebrow={t.about.methods} bright={t.about.methods} muted="" intro={t.about.methodsIntro} /><div className="method-grid">{methodology.map((item, index) => <Reveal className="method-card" key={item.id} delay={index * .05}><div onPointerMove={handleCardPointerMove} style={{ height: "100%" }}><span>0{index + 1}</span><h3>{item.title[locale]}</h3><p>{item.text[locale]}</p></div></Reveal>)}</div></div></section></>;
}

function ExperiencePage() {
  const { locale, t, formatDate } = useI18n();
  return <><PageHero page="experience" eyebrow={t.experience.eyebrow} bright={t.experience.titleA} muted={t.experience.titleB} intro={t.experience.intro} /><section className="section"><div className="container"><h2 className="subsection-title">{t.experience.professional}</h2><div className="timeline">{experiences.map((item, index) => <Reveal className="timeline-item" key={item.id} delay={index * .05}><span className="timeline-dot" /><div className="timeline-meta"><time>{formatDate(item.start)} — {item.end[locale]}</time><span>{item.location[locale]}</span></div><div className="timeline-body" onPointerMove={handleCardPointerMove}><h2>{item.role}</h2><h3>{item.organization}</h3><div className="tech-row">{item.technologies.map((tech) => <span key={tech}>{tech}</span>)}</div><ul>{item.highlights[locale].map((highlight) => <li key={highlight}><ArrowRight size={13} />{highlight}</li>)}</ul></div></Reveal>)}</div></div></section><section className="section education-section"><div className="container"><h2 className="subsection-title">{t.experience.education}</h2><article className="education-wide" onPointerMove={handleCardPointerMove}><GraduationCap /><div><time>{locale === "sv" ? "juni 2026" : education.period}</time><h2>{education.title[locale]}</h2><h3>{education.institution} · {education.location[locale]}</h3><p>{t.experience.coursework}</p><div className="tech-row">{education.coursework.map((item) => <span key={item}>{item}</span>)}</div></div></article></div></section></>;
}

function ResearchPage() {
  const { locale, t } = useI18n();
  return <><PageHero page="research" eyebrow={t.research.eyebrow} bright={t.research.titleA} muted={t.research.titleB} intro={t.research.intro} /><section className="section"><div className="container reports-grid">{research.map((item, index) => <Reveal className="report-card" key={item.id} delay={(index % 3) * .05}><div onPointerMove={handleCardPointerMove} onClick={() => window.open(item.pdf, "_blank", "noopener,noreferrer")} style={{ cursor: "pointer" }}><div className="report-image"><img src={item.image} alt="" loading="lazy" /><span><FileText />PDF</span></div><div className="report-body"><small>{t.research.type}</small><h2>{item.title}</h2><p>{item.summary[locale]}</p><div className="tech-row">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><a href={item.pdf} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()}>{t.research.read}<ExternalLink size={14} /></a></div></div></Reveal>)}</div></section></>;
}

function CertificatesPage() {
  const { locale, t } = useI18n();
  const [selectedCert, setSelectedCert] = useState<typeof certificates[number] | null>(null);

  return (
    <>
      <PageHero page="certificates" eyebrow={t.certificates.eyebrow} bright={t.certificates.titleA} muted={t.certificates.titleB} intro={t.certificates.intro} />
      <section className="section">
        <div className="container certificate-grid">
          {certificates.map((item, index) => (
            <Reveal className="certificate-card" key={item.id} delay={(index % 4) * 0.04}>
              <div
                className="certificate-card-inner"
                onPointerMove={handleCardPointerMove}
                onClick={() => setSelectedCert(item)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { setSelectedCert(item); } }}
              >
                <div className="certificate-preview">
                  <img src={item.preview} alt={`${t.certificates.previewAlt}: ${item.title}`} loading="lazy" />
                  <span>{t.common.englishDocument}</span>
                </div>
                <div className="certificate-body">
                  <span className="pill">{item.category[locale]}</span>
                  <h2>{item.title}</h2>
                  <dl>
                    <div><dt>{t.certificates.issuer}</dt><dd>{item.issuer}</dd></div>
                    <div><dt>{t.certificates.year}</dt><dd>{item.year}</dd></div>
                  </dl>
                  <p><Check size={13} />{t.certificates.verifiedPdf}</p>
                  <div className="certificate-body-footer">
                    <span>{t.certificates.issuer}</span>
                    <button
                      type="button"
                      className="view-pdf-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(item.pdf, "_blank", "noopener,noreferrer");
                      }}
                    >
                      {t.certificates.view}<ExternalLink size={13} />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {selectedCert && (
        <div className="modal-overlay" onClick={() => setSelectedCert(null)} role="dialog" aria-modal="true">
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setSelectedCert(null)} aria-label="Close modal">
              <X size={18} />
            </button>
            <div className="modal-img-container">
              <img src={selectedCert.preview} alt={selectedCert.title} />
            </div>
            <div className="modal-body">
              <div className="modal-info">
                <h3>{selectedCert.title}</h3>
                <p>{selectedCert.issuer} · {selectedCert.year}</p>
              </div>
              <a
                href={selectedCert.pdf}
                target="_blank"
                rel="noreferrer"
                className="button button-primary"
                onClick={(e) => e.stopPropagation()}
              >
                {t.certificates.view}<ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function ContactPage() {
  const { locale, t } = useI18n();
  const [form, setForm] = useState({ name: "", email: "", message: "" }); const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle"); const [validation, setValidation] = useState("");
  const update = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((current) => ({ ...current, [field]: event.target.value }));
  const submit = async (event: React.FormEvent) => { event.preventDefault(); setValidation(""); if (!form.name.trim() || !form.email.trim() || !form.message.trim()) { setValidation(t.contact.required); return; } if (!/^\S+@\S+\.\S+$/.test(form.email)) { setValidation(t.contact.invalidEmail); return; } setStatus("sending"); try { await emailjs.send(import.meta.env.VITE_EMAILJS_SERVICE_ID, import.meta.env.VITE_EMAILJS_TEMPLATE_ID, { from_name: form.name.trim(), from_email: form.email.trim(), message: form.message.trim(), reply_to: form.email.trim(), submission_date: new Intl.DateTimeFormat(locale === "sv" ? "sv-SE" : "en-GB", { dateStyle: "medium", timeStyle: "short" }).format(new Date()), website_name: "Portfolio" }, import.meta.env.VITE_EMAILJS_PUBLIC_KEY); setStatus("success"); setForm({ name: "", email: "", message: "" }); } catch { setStatus("error"); } };
  return <><PageHero page="contact" eyebrow={t.contact.eyebrow} bright={t.contact.titleA} muted={t.contact.titleB} intro={t.contact.intro} /><section className="section contact-section"><div className="container contact-grid"><div className="contact-panel" onPointerMove={handleCardPointerMove}><AtSign /><h2>{t.contact.panelTitle}</h2><p>{t.contact.panelText}</p><div className="contact-links"><a className="contact-social-link" href={`mailto:${profile.email}`}><Mail size={16} />{profile.email}<ArrowRight size={15} style={{ marginLeft: "auto" }} /></a><a className="contact-social-link" href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon size={16} />{t.common.linkedin}<ExternalLink size={14} style={{ marginLeft: "auto" }} /></a><a className="contact-social-link" href={profile.github} target="_blank" rel="noreferrer"><GithubIcon size={16} />{t.common.github}<ExternalLink size={14} style={{ marginLeft: "auto" }} /></a></div></div><div className="form-card" onPointerMove={handleCardPointerMove}>{status === "success" ? <div className="success-state" role="status"><span><Check /></span><h2>{t.contact.success}</h2><p>{t.contact.accepted}</p><small>{t.contact.delivery}</small><button className="button button-ghost" type="button" onClick={() => setStatus("idle")}>{t.contact.again}</button></div> : <form onSubmit={submit} noValidate><div className="form-head"><h2>{t.contact.direct}</h2><p>{profile.email}</p></div><label>{t.contact.name}<input autoComplete="name" value={form.name} onChange={update("name")} placeholder={t.contact.namePlaceholder} disabled={status === "sending"} /></label><label>{t.contact.email}<input type="email" autoComplete="email" value={form.email} onChange={update("email")} placeholder={t.contact.emailPlaceholder} disabled={status === "sending"} /></label><label>{t.contact.message}<textarea rows={6} value={form.message} onChange={update("message")} placeholder={t.contact.messagePlaceholder} disabled={status === "sending"} /></label>{validation && <p className="form-error" role="alert">{validation}</p>}{status === "error" && <p className="form-error" role="alert">{t.contact.error}</p>}<button className="button button-primary submit-button" disabled={status === "sending"}>{status === "sending" ? t.contact.sending : t.contact.send}<Send size={15} /></button></form>}</div></div></section></>;
}

function Footer() {
  const { t } = useI18n(); const links = [{ to: "/", label: t.nav.home }, { to: "/about", label: t.nav.about }, { to: "/experience", label: t.nav.experience }, { to: "/research", label: t.nav.research }, { to: "/projects", label: t.nav.projects }, { to: "/certificates", label: t.nav.certificates }, { to: "/contact", label: t.nav.contact }];
  return <footer className="footer"><div className="container footer-grid"><div><Link to="/" className="footer-brand">SHAIK<br /><span>IBTIHAJULLA SHA</span></Link><p>{t.footer.intro}</p></div><div><h2>{t.footer.navigation}</h2>{links.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}</div><div><h2>{t.footer.connect}</h2><a href={`mailto:${profile.email}`} style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><Mail size={14} />{profile.email}</a><a href={profile.github} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><GithubIcon size={14} />{t.common.github}</a><a href={profile.linkedin} target="_blank" rel="noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><LinkedinIcon size={14} />{t.common.linkedin}</a></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} {profile.name}. {t.footer.rights}</span><span>{t.footer.built}</span></div></footer>;
}

function LegacyRedirect({ target }: { target: string }) { return <Navigate to="/" replace state={{ scrollTo: target }} />; }

function AppShell() {
  const { t } = useI18n();

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      document.documentElement.style.setProperty("--mouse-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--mouse-y", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return <div className="app-shell"><a href="#main-content" className="skip-link">{t.common.skip}</a><Navigation /><SocialRail /><ScrollManager /><main id="main-content"><Routes><Route path="/" element={<HomePage />} /><Route path="/about" element={<AboutPage />} /><Route path="/experience" element={<ExperiencePage />} /><Route path="/research" element={<ResearchPage />} /><Route path="/projects" element={<ProjectsPage />} /><Route path="/certificates" element={<CertificatesPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="/work" element={<LegacyRedirect target="projects" />} /><Route path="/resume" element={<LegacyRedirect target="experience-preview" />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes></main><Footer /><BackToTop /></div>;
}

export default function App() { return <I18nProvider><AppShell /></I18nProvider>; }
