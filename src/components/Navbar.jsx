"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar({ options }) {
  const pathname = (usePathname() || "/").replace(/^\/portfolio(?=\/|$)/, "") || "/";
  const isActive = (path) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  return (
    <nav className="navbar-pill" data-testid="nav" aria-label="Main navigation">
      <ul className="navbar-links">
        {options.map((option) => (
          <li key={option.path}>
            <Link className={`nav-link${isActive(option.path) ? " active" : ""}`} href={option.path} aria-current={isActive(option.path) ? "page" : undefined}>
              {option.label}
            </Link>
          </li>
        ))}
      </ul>
      <details className="nav-menu">
        <summary>Menu</summary>
        <ul className="nav-menu-list">
          {options.map((option) => <li key={option.path}><Link href={option.path}>{option.label}</Link></li>)}
        </ul>
      </details>
    </nav>
  );
}
