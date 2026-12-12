"use client";

import Link from "next/link";
import { useLanguage } from "./LanguageContext";

export default function Footer({ links }) {
  const language = useLanguage().language;
  const pageLinks = language === "es"
    ? [{ label: "Inicio", href: "/" }, { label: "Sobre mí", href: "/about" }, { label: "Proyectos", href: "/projects" }, { label: "Herramientas", href: "/uses" }]
    : [{ label: "Home", href: "/" }, { label: "About", href: "/about" }, { label: "Projects", href: "/projects" }, { label: "Tools", href: "/uses" }];
  return (
    <footer className="footer" data-testid="footer">
      <nav className="mb-3" aria-label={language === "es" ? "Navegación del pie de página" : "Footer navigation"}>
        <ul className="m-0 flex list-none flex-wrap gap-x-[18px] gap-y-2 p-0">
          {pageLinks.map(({ label, href }) => <li key={href}><Link href={href} className="text-sm text-[color:var(--text-secondary)] transition-colors hover:text-teal-600 dark:hover:text-teal-300">{label}</Link></li>)}
        </ul>
      </nav>
      <ul className="footer-links">{links.map((link) => <li key={link.url}><a href={link.url}>{link.title}</a></li>)}</ul>
      <p className="copyright">© {new Date().getFullYear()} Andre Martinez</p>
    </footer>
  );
}
