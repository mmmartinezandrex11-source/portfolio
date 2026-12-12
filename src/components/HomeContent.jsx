"use client";

import Link from "next/link";
import ArticleCard from "./ArticleCard";
import CurrentFocusWidget from "./CurrentFocusWidget";
import WorkWidget from "./WorkWidget";
import SkillsWidget from "./SkillsWidget";
import { experiences } from "../data/experience";
import { useLanguage } from "./LanguageContext";

const articles = [
  { date: "Nov 2026", dateTime: "2026-11", title: "CyberForce Competition", titleEs: "Competencia CyberForce", content: "I joined Ensign College Team 49 for a hands-on cybersecurity challenge. Our team scored 5,758 of 10,000 points and placed 58th of 96 teams.", contentEs: "Participé con el Equipo 49 de Ensign College en un desafío práctico de ciberseguridad. El equipo obtuvo 5,758 de 10,000 puntos y quedó en el puesto 58 de 96 equipos.", link: "/projects" },
  { date: "2026", dateTime: "2026", title: "Learning through projects", titleEs: "Aprender creando proyectos", content: "I am building my software engineering skills through coursework and projects with Python, React, Next.js, and front-end development.", contentEs: "Estoy desarrollando mis habilidades de ingeniería de software con cursos y proyectos de Python, React, Next.js y desarrollo de interfaces.", link: "/projects" },
  { date: "Ongoing", dateTime: "2026", title: "Communication across languages", titleEs: "Comunicación entre idiomas", content: "English and Spanish are part of my studies and community work, including translating documents and helping people find the right information.", contentEs: "El inglés y el español forman parte de mis estudios y servicio comunitario, donde traduzco documentos y ayudo a las personas a encontrar información.", link: "/about" },
];
const skills = ["Python", "Raspberry Pi", "React", "Next.js", "Tailwind CSS", "Microsoft Word", "PowerPoint", "English & Spanish"];

export default function HomeContent() {
  const es = useLanguage().language === "es";
  const localizedExperiences = experiences.map((item, i) => ({ ...item, jobTitle: es ? ["Traductor", "Empleado estudiantil · Operaciones de correo", "Voluntario · Perú"][i] : item.jobTitle, organization: es && i === 2 ? "Servicio comunitario" : item.organization }));
  const localizedSkills = skills.map((name) => es && name === "English & Spanish" ? "Inglés y español" : name);
  return (
    <main className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-12 px-5 pb-16 pt-3 sm:px-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14 lg:px-10">
      <section className="min-w-0" aria-labelledby="intro-title">
        <div className="mb-12 flex flex-col items-start">
          <img className="mb-5 h-20 w-20 rounded-full border-2 border-white object-cover shadow-sm dark:border-zinc-800" src="/portfolio/andre-martinez.jpeg" alt="Andre Sebastian Martinez Vasquez" width="80" height="80" />
          <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">{es ? "Estudiante de ingeniería de software · Ensign College" : "Software engineering student · Ensign College"}</p>
          <h1 id="intro-title" className="max-w-2xl text-left text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">Andre Martinez</h1>
          <p className="mt-4 max-w-2xl text-left text-base leading-7 text-zinc-600 dark:text-zinc-300">
            {es ? "Soy un estudiante responsable y detallista al que le gusta resolver problemas y ayudar a las personas. Estoy desarrollando mis habilidades de ingeniería de software y aporto experiencia en comunicación bilingüe, atención al cliente y servicio comunitario." : "I am a dependable, detail-oriented student who enjoys solving problems and helping people. I am building my software engineering skills while bringing experience in bilingual communication, customer service, and community work."}
          </p>
          <nav className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm" aria-label={es ? "Enlaces del perfil" : "Profile links"}>
            <a className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="https://github.com/mmmartinezandrex11-source" target="_blank" rel="noreferrer">GitHub</a>
            <a className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="https://linkedin.com/in/andresebastianmartinezvasquez" target="_blank" rel="noreferrer">LinkedIn</a>
            <Link className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="/about">{es ? "Sobre mí" : "About me"}</Link>
          </nav>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400"><span>{es ? "Inglés y español" : "English & Spanish"}</span><span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">•</span><span>Python · React · {es ? "Interfaces web" : "Front-end"}</span></div>
        </div>
        <section aria-labelledby="latest-title">
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <h2 id="latest-title" className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">{es ? "Novedades" : "Latest"}</h2>
            <Link className="text-sm font-medium text-teal-700 transition hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-200" href="/projects">{es ? "Ver proyectos" : "View projects"} <span aria-hidden="true">↗</span></Link>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-white/10">{articles.map((article) => <ArticleCard key={article.title} date={es && article.date === "Ongoing" ? "En curso" : article.date} dateTime={article.dateTime} title={es ? article.titleEs : article.title} content={es ? article.contentEs : article.content} link={article.link} readMore={es ? "Leer más" : "Read more"} />)}</div>
        </section>
      </section>
      <aside className="min-w-0 space-y-5" aria-label={es ? "Detalles del portafolio" : "Portfolio details"}>
        <CurrentFocusWidget title={es ? "En qué estoy" : "What I’m doing"} content={es ? "Estudio ingeniería de software en Ensign College y desarrollo habilidades prácticas con cursos, proyectos y trabajo en equipo." : "Studying software engineering at Ensign College and building practical skills through coursework, projects, and teamwork."} link="/projects" />
        <WorkWidget title={es ? "Experiencia" : "Experience"} content={es ? "Experiencias de servicio, traducción y comunidad que me han ayudado a crecer." : "Service, translation, and community roles that have helped me grow."} experiences={localizedExperiences} />
        <SkillsWidget title={es ? "Habilidades" : "Skills"} content={es ? "Herramientas y fortalezas que desarrollo con mis estudios y proyectos." : "Tools and strengths I am developing through school and projects."} skills={localizedSkills} />
      </aside>
    </main>
  );
}
