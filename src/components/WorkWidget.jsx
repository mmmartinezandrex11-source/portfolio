"use client";

import { useLanguage } from "./LanguageContext";

export default function WorkWidget({ title, content, experiences }) {
  const es = useLanguage().language === "es";
  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-zinc-900" data-testid="workWidget">
      <h2 className="text-base font-semibold text-zinc-950 dark:text-white" data-testid="workWidgetTitle">{title}</h2>
      <p className="mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400" data-testid="workWidgetContent">{content}</p>
      <ul className="mt-3">
        {experiences.map((experience, index) => (
          <li className="flex items-center gap-3 border-t border-zinc-100 py-3 first:border-0 dark:border-white/10" key={experience.organization} data-testid={`workWidgetItem${index}`}>
            <span aria-hidden="true" className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-teal-50 text-xs font-semibold text-teal-800 dark:bg-teal-950 dark:text-teal-200">{experience.organization.slice(0, 2).toUpperCase()}</span>
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold text-zinc-900 dark:text-zinc-100" data-testid={`workWidgetItemTitle${index}`}>{experience.organization}</h3>
              <div className="mt-0.5 flex flex-wrap gap-x-2 text-xs leading-5 text-zinc-500 dark:text-zinc-400">
                <span data-testid={`workWidgetItemContent${index}`}>{experience.jobTitle}</span>
                {(experience.startYear || experience.endYear) && <span data-testid={`workWidgetItemDates${index}`}>{experience.startYear || ""}{experience.startYear && experience.endYear ? " – " : ""}{experience.endYear === "current" ? (es ? "Presente" : "Present") : experience.endYear || ""}</span>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
