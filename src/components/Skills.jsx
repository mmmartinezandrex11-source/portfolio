const SKILLS = ["Python", "Raspberry Pi", "React", "Next.js", "Tailwind CSS", "Microsoft Word", "PowerPoint", "English & Spanish"];

export default function Skills() {
  return (
    <section className="mb-4 rounded-xl border border-[color:var(--border-card)] bg-[var(--bg-card)] p-5 shadow-sm" data-testid="skillsSection">
      <h2 className="mb-1 text-lg font-bold">Skills</h2>
      <p className="mb-4 text-sm text-[color:var(--text-secondary)]">Tools and strengths I am developing through school and projects.</p>
      <ul className="flex flex-wrap gap-2">
        {SKILLS.map((skill) => (
          <li key={skill} className="rounded-full border border-[color:var(--border-input)] px-3 py-1.5 text-sm">{skill}</li>
        ))}
      </ul>
    </section>
  );
}
