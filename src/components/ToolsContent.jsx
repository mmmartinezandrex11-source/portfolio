"use client";

import { useLanguage } from "./LanguageContext";

const categories = [
  { name: "Development", nameEs: "Desarrollo", items: [
    { name: "Python", icon: "python" }, { name: "HTML5", icon: "html5" }, { name: "JavaScript", icon: "javascript" }, { name: "React", icon: "react" }, { name: "Next.js", icon: "nextdotjs" }, { name: "Tailwind CSS", icon: "tailwindcss" }, { name: "Git", icon: "git" }, { name: "GitHub", icon: "github" }, { name: "CSS", mark: "CSS", color: "#663399" },
  ]},
  { name: "Cybersecurity & operations", nameEs: "Ciberseguridad y operaciones", items: [
    { name: "CyberForce 2026", nameEs: "CyberForce 2026", mark: "CF", color: "#0F766E" },
    { name: "Email server operations", nameEs: "Operaciones de servidor de correo", mark: "@", color: "#2563EB" },
    { name: "Cyber forensics", nameEs: "Análisis forense digital", mark: "DF", color: "#7C3AED" },
  ]},
  { name: "Hardware", nameEs: "Hardware", items: [{ name: "Raspberry Pi", icon: "raspberrypi" }] },
  { name: "Design & productivity", nameEs: "Diseño y productividad", items: [
    { name: "Whimsical", mark: "W", color: "#6B4EFF" }, { name: "Microsoft Word", mark: "W", color: "#185ABD" }, { name: "PowerPoint", mark: "P", color: "#C43E1C" }, { name: "Excel Associate", nameEs: "Excel Associate", mark: "X", color: "#107C41" },
  ]},
  { name: "Languages", nameEs: "Idiomas", items: [
    { name: "English", nameEs: "Inglés", mark: "EN", color: "#0F766E" }, { name: "Spanish", nameEs: "Español", mark: "ES", color: "#B45309" },
  ]},
];

export default function ToolsContent() {
  const es = useLanguage().language === "es";
  return (
    <main className="page uses-page">
      <header className="uses-intro">
        <h1 className="uses-title">{es ? "Herramientas que uso para aprender, crear y comunicarme." : "Tools I use to learn, build, and communicate."}</h1>
        <p className="uses-item-description">
          {es ? (
            <>
              Estas herramientas y experiencias me ayudan a descubrir mis fortalezas y avanzar hacia mi futuro profesional en tecnología y ciberseguridad. Tengo experiencia con Git y GitHub, y colaboré en la creación de <a href="https://phishhook.lol/" target="_blank" rel="noreferrer">PhishHook</a> para el hackatón Ensign Build. En la competencia CyberForce 2026 estuve a cargo del servidor de correo. También obtuve la certificación Excel Associate de Microsoft 365 Apps y me capacité en <a href="https://www.linkedin.com/feed/update/urn:li:activity:7514079668174696448/" target="_blank" rel="noreferrer">análisis forense digital</a> con el club de ciberseguridad de Ensign College, aprendiendo a rastrear actividad en una computadora.
            </>
          ) : (
            <>
              These tools and experiences help me discover my strengths and move toward my future career in technology and cybersecurity. I have experience with Git and GitHub and helped create <a href="https://phishhook.lol/" target="_blank" rel="noreferrer">PhishHook</a> for Ensign Build's hackathon. At the 2026 CyberForce competition, I was responsible for the email server. I also earned the Excel Associate certification for Microsoft 365 Apps and trained in <a href="https://www.linkedin.com/feed/update/urn:li:activity:7514079668174696448/" target="_blank" rel="noreferrer">digital forensics</a> with Ensign College's Cybersecurity Club, learning to trace activity on a computer.
            </>
          )}
        </p>
      </header>
      <div className="uses-categories">
        {categories.map((category) => <section className="uses-category" key={category.name}>
          <h2 className="uses-category-title">{es ? category.nameEs : category.name}</h2>
          <ul className="uses-list">{category.items.map((item) => <li className="uses-item" key={item.name}>
            <span className="uses-logo-tile" aria-hidden="true">
              {item.icon ? <img className="uses-logo" src={`/portfolio/tools/${item.icon}.svg`} alt="" width="26" height="26" />
                : <span style={{ color: item.color, fontSize: item.mark.length > 1 ? 11 : 17, fontWeight: 700 }}>{item.mark}</span>}
            </span>
            <div className="uses-item-copy"><h3 className="uses-item-title">{es ? item.nameEs || item.name : item.name}</h3></div>
          </li>)}</ul>
        </section>)}
      </div>
    </main>
  );
}
