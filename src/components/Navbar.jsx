"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageContext";

export default function Navbar() {
  const language = useLanguage().language;
  const pathname = (usePathname() || "/").replace(/^\/portfolio(?=\/|$)/, "") || "/";
  const options = language === "es"
    ? [{ label: "Inicio", path: "/" }, { label: "Sobre mí", path: "/about" }, { label: "Proyectos", path: "/projects" }, { label: "Herramientas", path: "/uses" }]
    : [{ label: "Home", path: "/" }, { label: "About", path: "/about" }, { label: "Projects", path: "/projects" }, { label: "Tools", path: "/uses" }];
  const isActive = (path) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  return (
    <nav className="navbar-pill" data-testid="nav" aria-label={language === "es" ? "Navegación principal" : "Main navigation"}>
      <ul className="navbar-links">
        {options.map((option) => <li key={option.path}><Link className={`nav-link${isActive(option.path) ? " active" : ""}`} href={option.path} aria-current={isActive(option.path) ? "page" : undefined}>{option.label}</Link></li>)}
      </ul>
      <details className="nav-menu">
        <summary>{language === "es" ? "Menú" : "Menu"}</summary>
        <ul className="nav-menu-list">{options.map((option) => <li key={option.path}><Link href={option.path}>{option.label}</Link></li>)}</ul>
      </details>
    </nav>
  );
}
