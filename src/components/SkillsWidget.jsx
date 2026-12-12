export default function SkillsWidget({ title, content, skills }) {
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900" data-testid="skillsWidget">
      <h2 className="text-base font-semibold text-zinc-950 dark:text-white" data-testid="skillsWidgetTitle">{title}</h2>
      <p className="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400" data-testid="skillsWidgetContent">{content}</p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {skills.map((skill) => {
          const name = typeof skill === "string" ? skill : skill.name;
          return (
            <li key={name} className="rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-white/15 dark:text-zinc-200">
              {name}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
