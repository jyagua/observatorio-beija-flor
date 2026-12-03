"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore } from "react";
import { content } from "@/lib/content";

const LanguageContext = createContext({ lang: "pt", setLang: () => {}, t: content.pt });

const listeners = new Set();

function subscribe(callback) {
  listeners.add(callback);
  window.addEventListener("storage", callback); // acompanha mudanças feitas em outra aba
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function getSnapshot() {
  try {
    return window.localStorage.getItem("lang") === "en" ? "en" : "pt";
  } catch {
    return "pt";
  }
}

const getServerSnapshot = () => "pt";

export function LanguageProvider({ children }) {
  const lang = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setLang = useCallback((next) => {
    try {
      window.localStorage.setItem("lang", next);
    } catch {}
    listeners.forEach((callback) => callback());
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: content[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}