import ProjectCard from "../../components/ProjectCard";

export const metadata = {
  title: "Projects | Andre Martinez",
  description: "Selected coursework and projects by Andre Martinez.",
};

const projects = [
  {
    name: "React Project Card",
    content: "A reusable React component that presents a project logo, details, and a clear link in a responsive layout.",
    link: "https://github.com/Ensign-College/CS220-CC-17-mmmartinezandrex11-source",
  },
  {
    name: "React Theme Switcher",
    content: "A small interface for switching between light and dark themes with React state and CSS.",
    link: "https://github.com/Ensign-College/CS220-CC-16-mmmartinezandrex11-source",
  },
  {
    name: "React Article Card",
    content: "A responsive article card component that organizes a date, headline, summary, and link.",
    link: "https://github.com/Ensign-College/CS220-CC-11-mmmartinezandrex11-source",
  },
];

export default function Projects() {
  return (
    <main className="page">
      <section className="hero projects-hero">
        <h1 className="hero-title">Projects</h1>
        <p className="hero-subtitle">
          Selected coursework where I have practiced React, reusable components, responsive layouts, and interface state.
        </p>
      </section>
      <section className="card-grid">
        {projects.map((project) => <ProjectCard key={project.name} {...project} />)}
      </section>
    </main>
  );
}
