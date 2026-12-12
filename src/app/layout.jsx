import Link from "next/link";
import ThemeProvider from "../components/ThemeContext";
import LanguageProvider from "../components/LanguageContext";
import Navbar from "../components/Navbar";
import ThemeSwitcher from "../components/ThemeSwitcher";
import LanguageSwitcher from "../components/LanguageSwitcher";
import Footer from "../components/Footer";
import "./globals.css";

export const metadata = {
  title: "Andre Martinez | Portfolio",
  description: "Portfolio of Andre Martinez: studies, projects, experience, and tools.",
};

const footerLinks = [
  { title: "GitHub", url: "https://github.com/mmmartinezandrex11-source" },
  { title: "LinkedIn", url: "https://linkedin.com/in/andresebastianmartinezvasquez" },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <LanguageProvider>
            <header className="site-header">
              <Link href="/" className="shrink-0 text-sm font-semibold tracking-tight text-zinc-900 dark:text-white" aria-label="Andre Martinez home">
                Andre Martinez<span className="text-teal-600 dark:text-teal-300">.</span>
              </Link>
              <div className="flex items-center gap-2 sm:gap-3">
                <Navbar />
                <LanguageSwitcher />
                <ThemeSwitcher />
              </div>
            </header>
            {children}
            <Footer links={footerLinks} />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
