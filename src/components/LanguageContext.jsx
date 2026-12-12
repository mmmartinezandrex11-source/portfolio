"use client";

import { createContext, useContext, useEffect, useState } from "react";

const LanguageContext = createContext({ language: "en", toggleLanguage: () => {} });
export const useLanguage = () => useContext(LanguageContext);

export default function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("language");
      if (saved === "en" || saved === "es") setLanguage(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    try { window.localStorage.setItem("language", language); } catch {}
  }, [language]);

  const toggleLanguage = () => setLanguage((current) => current === "en" ? "es" : "en");
  return <LanguageContext.Provider value={{ language, toggleLanguage }}>{children}</LanguageContext.Provider>;
}
