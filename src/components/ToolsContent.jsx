"use client";

import { useLanguage } from "./LanguageContext";

const categories = [
  { name: "Development", nameEs: "Desarrollo", items: [
    { name: "Python", icon: "python" }, { name: "HTML5", icon: "html5" }, { name: "JavaScript", icon: "javascript" }, { name: "React", icon: "react" }, { name: "Next.js", icon: "nextdotjs" }, { name: "Tailwind CSS", icon: "tailwindcss" }, { name: "GitHub", icon: "github" }, { name: "CSS", mark: "CSS", color: "#663399" },
  ]},
  { name: "Hardware", nameEs: "Hardware", items: [{ name: "Raspberry Pi", icon: "raspberrypi" }] },
  { name: "Design & productivity", nameEs: "Diseño y productividad", items: [
    { name: "Whimsical", mark: "W", color: "#6B4EFF" }, { name: "Microsoft Word", mark: "W", color: "#185ABD" }, { name: "PowerPoint", mark: "P", color: "#C43E1C" },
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
        <p className="uses-item-description">{es ? "Estas son algunas herramientas y habilidades que he practicado en mis cursos y proyectos." : "These are tools and skills I have practiced through coursework and hands-on projects."}</p>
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
