import Link from "next/link";
import ArticleCard from "../components/ArticleCard";
import CurrentFocusWidget from "../components/CurrentFocusWidget";
import WorkWidget from "../components/WorkWidget";
import SkillsWidget from "../components/SkillsWidget";
import { experiences } from "../data/experience";

export const metadata = {
  title: "Andre Martinez | Portfolio",
  description: "Andre Martinez's software engineering portfolio, projects, studies, and experience.",
};

const articles = [
  {
    date: "Nov 2026",
    dateTime: "2026-11",
    title: "CyberForce Competition",
    content:
      "I joined Ensign College Team 49 for a hands-on cybersecurity challenge. Our team scored 5,758 of 10,000 points and placed 58th of 96 teams.",
    link: "/projects",
  },
  {
    date: "2026",
    dateTime: "2026",
    title: "Learning through projects",
    content:
      "I am building my software engineering skills through coursework and projects with Python, React, Next.js, and front-end development.",
    link: "/projects",
  },
  {
    date: "Ongoing",
    dateTime: "2026",
    title: "Communication across languages",
    content:
      "English and Spanish are part of my studies and community work, including translating documents and helping people find the right information.",
    link: "/about",
  },
];

const skills = [
  { name: "Python" },
  { name: "Raspberry Pi" },
  { name: "React" },
  { name: "Next.js" },
  { name: "Tailwind CSS" },
  { name: "Microsoft Word" },
  { name: "PowerPoint" },
  { name: "English & Spanish" },
];

export default function Home() {
  return (
    <main className="mx-auto grid w-full max-w-[1100px] grid-cols-1 gap-12 px-5 pb-16 pt-3 sm:px-8 lg:grid-cols-[minmax(0,1fr)_17rem] lg:gap-14 lg:px-10">
      <section className="min-w-0" aria-labelledby="intro-title">
        <div className="mb-12 flex flex-col items-start">
          <img
            className="mb-5 h-20 w-20 rounded-full border-2 border-white object-cover shadow-sm dark:border-zinc-800"
            src="/portfolio/andre-martinez.jpeg"
            alt="Andre Sebastian Martinez Vasquez"
            width="80"
            height="80"
          />
          <p className="mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400">
            Software engineering student · Ensign College
          </p>
          <h1 id="intro-title" className="max-w-2xl text-left text-4xl font-bold tracking-tight text-zinc-950 dark:text-white sm:text-5xl">
            Andre Martinez
          </h1>
          <p className="mt-4 max-w-2xl text-left text-base leading-7 text-zinc-600 dark:text-zinc-300">
            I am a dependable, detail-oriented student who enjoys solving problems and helping people. I am building my
            software engineering skills while bringing experience in bilingual communication, customer service, and
            community work.
          </p>
          <nav className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm" aria-label="Profile links">
            <a className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="https://github.com/mmmartinezandrex11-source" target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="https://linkedin.com/in/andresebastianmartinezvasquez" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <Link className="font-medium text-zinc-600 underline decoration-zinc-300 underline-offset-4 transition hover:text-teal-700 dark:text-zinc-300 dark:decoration-zinc-600 dark:hover:text-teal-300" href="/about">
              About me
            </Link>
          </nav>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-zinc-500 dark:text-zinc-400">
            <span>English & Spanish</span>
            <span aria-hidden="true" className="text-zinc-300 dark:text-zinc-600">•</span>
            <span>Python · React · Front-end</span>
          </div>
        </div>

        <section aria-labelledby="latest-title">
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <h2 id="latest-title" className="text-xl font-semibold tracking-tight text-zinc-950 dark:text-white">Latest</h2>
            <Link className="text-sm font-medium text-teal-700 transition hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-200" href="/projects">
              View projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="divide-y divide-zinc-200 dark:divide-white/10">
            {articles.map((article) => <ArticleCard key={article.title} {...article} />)}
          </div>
        </section>
      </section>

      <aside className="min-w-0 space-y-5" aria-label="Portfolio details">
        <CurrentFocusWidget
          title="What I’m doing"
          content="Studying software engineering at Ensign College and building practical skills through coursework, projects, and teamwork."
          link="/projects"
        />
        <WorkWidget title="Experience" content="Service, translation, and community roles that have helped me grow." experiences={experiences} />
        <SkillsWidget title="Skills" content="Tools and strengths I am developing through school and projects." skills={skills} />
      </aside>
    </main>
  );
}
