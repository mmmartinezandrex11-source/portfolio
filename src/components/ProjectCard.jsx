export default function ProjectCard({ logo, name, content, link }) {
  return (
    <article className="card project-card" data-testid="projectCard">
      {logo && <img className="project-logo" src={logo} alt="" />}
      <h2 className="project-title" data-testid="projectCardName">{name}</h2>
      <p className="article-body" data-testid="projectCardContent">{content}</p>
      <a className="article-link" href={link} target="_blank" rel="noreferrer" data-testid="projectCardLink">
        View project →
      </a>
    </article>
  );
}
