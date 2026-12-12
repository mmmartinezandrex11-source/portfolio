"use client";

import ProjectCard from "./ProjectCard";
import { useLanguage } from "./LanguageContext";

const projects = [
  { name: "PhishHook · Ensign Build", content: "Contributed to creating the PhishHook website as part of the Ensign Build hackathon team.", contentEs: "Colaboré con el equipo de Ensign Build en la creación del sitio web PhishHook.", link: "https://phishhook.lol/" },
  { name: "CyberForce Competition 2026", nameEs: "Competencia CyberForce 2026", content: "Participated with Ensign College Team 49 and was responsible for the email server during the competition.", contentEs: "Participé con el Equipo 49 de Ensign College y estuve a cargo del servidor de correo durante la competencia." },
  { name: "Digital forensics training", nameEs: "Capacitación en análisis forense digital", content: "Training with Ensign College's Cybersecurity Club, learning concepts for tracing activity recorded on a computer.", contentEs: "Capacitación con el club de ciberseguridad de Ensign College para aprender conceptos de rastreo de actividad en una computadora.", link: "https://www.linkedin.com/feed/update/urn:li:activity:7514079668174696448/" },
  { name: "Excel Associate · Microsoft 365 Apps", content: "Earned the Excel Associate certification for Microsoft 365 Apps.", contentEs: "Obtuve la certificación Excel Associate de Microsoft 365 Apps." },
  { name: "React Project Card", content: "A reusable React component that presents a project logo, details, and a clear link in a responsive layout.", contentEs: "Componente reutilizable de React que presenta el logo, los detalles y un enlace del proyecto en un diseño adaptable.", link: "https://github.com/Ensign-College/CS220-CC-17-mmmartinezandrex11-source" },
  { name: "React Theme Switcher", content: "A small interface for switching between light and dark themes with React state and CSS.", contentEs: "Interfaz sencilla para cambiar entre temas claro y oscuro usando el estado de React y CSS.", link: "https://github.com/Ensign-College/CS220-CC-16-mmmartinezandrex11-source" },
  { name: "React Article Card", content: "A responsive article card component that organizes a date, headline, summary, and link.", contentEs: "Componente adaptable de tarjeta de artículo que organiza una fecha, un título, un resumen y un enlace.", link: "https://github.com/Ensign-College/CS220-CC-11-mmmartinezandrex11-source" },
];

export default function ProjectsContent() {
  const es = useLanguage().language === "es";
  return (
    <main className="page">
      <section className="hero projects-hero">
        <h1 className="hero-title">{es ? "Proyectos y experiencias" : "Projects & experience"}</h1>
        <p className="hero-subtitle">{es ? "Proyectos académicos, trabajo colaborativo y experiencias prácticas que reflejan mi camino en software y ciberseguridad." : "Coursework, collaborative builds, and hands-on experiences that reflect my path in software and cybersecurity."}</p>
      </section>
      <section className="card-grid">{projects.map(({ contentEs, nameEs, ...project }) => <ProjectCard key={project.name} {...project} name={es ? nameEs || project.name : project.name} content={es ? contentEs : project.content} linkLabel={es ? (project.name.startsWith("PhishHook") ? "Visitar sitio" : project.name.startsWith("Digital forensics") ? "Ver publicación" : "Ver proyecto") : (project.name.startsWith("PhishHook") ? "Visit site" : project.name.startsWith("Digital forensics") ? "View post" : "View project")} />)}</section>
    </main>
  );
}
