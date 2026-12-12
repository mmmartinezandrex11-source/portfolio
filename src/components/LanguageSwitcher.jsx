"use client";

import { useLanguage } from "./LanguageContext";

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage();
  const next = language === "en" ? "es" : "en";
  return (
    <button type="button" className="language-toggle" onClick={toggleLanguage}
      aria-label={language === "en" ? "Cambiar idioma a español" : "Change language to English"}
      title={language === "en" ? "Cambiar a español" : "Switch to English"}>
      {language === "en" ? "ES" : "EN"}
    </button>
  );
}
