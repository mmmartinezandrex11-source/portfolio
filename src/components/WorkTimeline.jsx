"use client";

import { useLanguage } from "./LanguageContext";

export default function WorkTimeline({ experiences, limit }) {
  const es = useLanguage().language === "es";
  const items = limit ? experiences.slice(0, limit) : experiences;
  return (
    <ol className="relative ml-2 space-y-8 border-l-2 border-zinc-200 pl-8 dark:border-white/10" data-testid="workTimeline">
      {items.map((experience, index) => (
        <li className="relative" data-testid={`workTimelineItem${index}`} key={experience.organization}>
          {(experience.startYear || experience.endYear) && (
            <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              {experience.startYear && <time dateTime={experience.startYear}>{experience.startYear}</time>}
              {experience.startYear && experience.endYear && " – "}
              {experience.endYear === "current" ? (es ? "Presente" : "Present") : experience.endYear && <time dateTime={experience.endYear}>{experience.endYear}</time>}
            </p>
          )}
          <div className="mt-2">
            <h3 className="text-base font-semibold leading-snug text-zinc-950 dark:text-white">{experience.jobTitle}</h3>
            <p className="text-sm font-medium text-teal-700 dark:text-teal-300">{experience.organization}</p>
          </div>
          {experience.description && <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-600 dark:text-zinc-300">{experience.description}</p>}
        </li>
      ))}
    </ol>
  );
}
