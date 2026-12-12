export default function ProjectCard({ logo, name, content, link, linkLabel = "View project" }) {
  return (
    <article className="card project-card" data-testid="projectCard">
      {logo && <img className="project-logo" src={logo} alt="" />}
      <h2 className="project-title" data-testid="projectCardName">{name}</h2>
      <p className="article-body" data-testid="projectCardContent">{content}</p>
      {link && <a className="article-link" href={link} target="_blank" rel="noreferrer" data-testid="projectCardLink">{linkLabel} →</a>}
    </article>
  );
}
