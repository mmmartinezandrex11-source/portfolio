"use client";

import Link from "next/link";
import ArticleCard from "./ArticleCard";
import CurrentFocusWidget from "./CurrentFocusWidget";
import WorkWidget from "./WorkWidget";
import SkillsWidget from "./SkillsWidget";
import { experiences } from "../data/experience";
import { useLanguage } from "./LanguageContext";

const articles = [
  { date: "Nov 2026", dateTime: "2026-11", title: "CyberForce Competition", titleEs: "Competencia CyberForce", content: "I joined Ensign College Team 49 and was responsible for the email server during the 2026 CyberForce competition.", contentEs: "Participé con el Equipo 49 de Ensign College y estuve a cargo del servidor de correo durante la competencia CyberForce 2026.", link: "/projects" },
  { date: "2026", dateTime: "2026", title: "Ensign Build Hackathon", titleEs: "Hackatón Ensign Build", content: "I contributed to creating the PhishHook website with a team, gaining experience with Git, GitHub, and collaborative web development.", contentEs: "Colaboré con un equipo en la creación del sitio PhishHook y gané experiencia con Git, GitHub y el desarrollo web en equipo.", link: "/projects" },
  { date: "2026", dateTime: "2026", title: "Certification and cybersecurity training", titleEs: "Certificación y capacitación en ciberseguridad", content: "I earned the Excel Associate certification for Microsoft 365 Apps and trained in cyber forensics with Ensign College's Cybersecurity Club.", contentEs: "Obtuve la certificación Excel Associate de Microsoft 365 Apps y participé en capacitación de análisis forense digital con el club de ciberseguridad de Ensign College.", link: "/about" },
];
const skills = ["Python", "Git", "GitHub", "React", "Next.js", "Excel Associate", "Digital forensics", "English & Spanish"];

export default function HomeContent() {
  const es = useLanguage().language === "es";
  const localizedExperiences = experiences.map((item, i) => ({ ...item, jobTitle: es ? ["Traductor", "Empleado estudiantil · Operaciones de correo", "Voluntario · Perú"][i] : item.jobTitle, organization: es && i === 2 ? "Servicio comunitario" : item.organization }));
  const localizedSkills = skills.map((name) => es ? ({
    "Digital forensics": "Análisis forense digital",
    "Excel Associate": "Excel Associate",
    "English & Spanish": "Inglés y español",
  }[name] || name) : name);
  return (
    <main className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-12 px-5 pb-16 pt-3 sm:px-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14 lg:px-10">
      <section className="min-w-0" aria-labelledby="intro-title">
        <div className="mb-12 flex flex-col items-start">
          <img className="mb-5 h-20 w-20 rounded-full border-2 border-white object-cover shadow-sm dark:border-zinc-800" src="/portfolio/andre-martinez.jpeg" alt="Andre Sebastian Martinez Vasquez" width="80" height="80" />
          <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">{es ? "Estudiante de ingeniería de software · Ensign College" : "Software engineering student · Ensign College"}</p>
          <h1 id="intro-title" className="max-w-2xl text-left text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">Andre Martinez</h1>
          <p className="mt-4 max-w-2xl text-left text-base leading-7 text-zinc-600 dark:text-zinc-300">
            {es ? "Soy estudiante de Ingeniería de Software en Ensign College y estoy construyendo mi camino hacia una carrera en tecnología y ciberseguridad. He aplicado mis conocimientos de Git y GitHub en proyectos, colaboré en la creación de PhishHook para Ensign Build y estuve a cargo del servidor de correo en CyberForce 2026." : "I am a Software Engineering student at Ensign College, building a path toward a career in technology and cybersecurity. I have experience with Git and GitHub, helped create PhishHook for Ensign Build, and was responsible for the email server during CyberForce 2026."}
          </p>
          <nav className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm" aria-label={es ? "Enlaces del perfil" : "Profile links"}>
            <a className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="https://github.com/mmmartinezandrex11-source" target="_blank" rel="noreferrer">GitHub</a>
            <a className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="https://linkedin.com/in/andresebastianmartinezvasquez" target="_blank" rel="noreferrer">LinkedIn</a>
            <Link className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="/about">{es ? "Sobre mí" : "About me"}</Link>
          </nav>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400"><span>{es ? "Inglés y español" : "English & Spanish"}</span><span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">•</span><span>Git · GitHub · React · {es ? "Ciberseguridad" : "Cybersecurity"}</span></div>
        </div>
        <section aria-labelledby="latest-title">
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <h2 id="latest-title" className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">{es ? "Novedades" : "Latest"}</h2>
            <Link className="text-sm font-medium text-teal-700 transition hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-200" href="/projects">{es ? "Ver proyectos" : "View projects"} <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-white/10">{articles.map((article) => <ArticleCard key={article.title} date={article.date} dateTime={article.dateTime} title={es ? article.titleEs : article.title} content={es ? article.contentEs : article.content} link={article.link} readMore={es ? "Leer más" : "Read more"} />)}</div>
        </section>
      </section>
      <aside className="min-w-0 space-y-5" aria-label={es ? "Detalles del portafolio" : "Portfolio details"}>
        <CurrentFocusWidget title={es ? "En qué estoy" : "What I’m doing"} content={es ? "Desarrollo habilidades de software y ciberseguridad mediante cursos, proyectos y experiencias prácticas en equipo." : "Building software and cybersecurity skills through coursework, projects, and hands-on teamwork."} link="/projects" />
        <WorkWidget title={es ? "Experiencia" : "Experience"} content={es ? "Experiencias de servicio, traducción y comunidad que me han ayudado a crecer." : "Service, translation, and community roles that have helped me grow."} experiences={localizedExperiences} />
        <SkillsWidget title={es ? "Habilidades" : "Skills"} content={es ? "Conocimientos y herramientas que estoy desarrollando para mi futuro profesional." : "Skills and tools I am developing for my future career."} skills={localizedSkills} />
      </aside>
    </main>
  );
}
