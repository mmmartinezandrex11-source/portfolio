"use client";

import ProjectCard from "./ProjectCard";
import { useLanguage } from "./LanguageContext";

const projects = [
  { name: "React Project Card", content: "A reusable React component that presents a project logo, details, and a clear link in a responsive layout.", contentEs: "Componente reutilizable de React que presenta el logo, los detalles y un enlace del proyecto en un diseño adaptable.", link: "https://github.com/Ensign-College/CS220-CC-17-mmmartinezandrex11-source" },
  { name: "React Theme Switcher", content: "A small interface for switching between light and dark themes with React state and CSS.", contentEs: "Interfaz sencilla para cambiar entre temas claro y oscuro usando el estado de React y CSS.", link: "https://github.com/Ensign-College/CS220-CC-16-mmmartinezandrex11-source" },
  { name: "React Article Card", content: "A responsive article card component that organizes a date, headline, summary, and link.", contentEs: "Componente adaptable de tarjeta de artículo que organiza una fecha, un título, un resumen y un enlace.", link: "https://github.com/Ensign-College/CS220-CC-11-mmmartinezandrex11-source" },
];

export default function ProjectsContent() {
  const es = useLanguage().language === "es";
  return (
    <main className="page">
      <section className="hero projects-hero">
        <h1 className="hero-title">{es ? "Proyectos" : "Projects"}</h1>
        <p className="hero-subtitle">{es ? "Selección de trabajos académicos donde he practicado React, componentes reutilizables, diseños adaptables e interacción de interfaces." : "Selected coursework where I have practiced React, reusable components, responsive layouts, and interface state."}</p>
      </section>
      <section className="card-grid">{projects.map(({ contentEs, ...project }) => <ProjectCard key={project.name} {...project} content={es ? contentEs : project.content} linkLabel={es ? "Ver proyecto" : "View project"} />)}</section>
    </main>
  );
}
