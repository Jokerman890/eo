'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './i18n';

const I18nContext = createContext(null);

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState('de');

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('eo_lang') : null;
    if (stored === 'de' || stored === 'ru') {
      setLangState(stored);
    }
  }, []);

  const setLang = (l) => {
    setLangState(l);
    if (typeof window !== 'undefined') {
      localStorage.setItem('eo_lang', l);
    }
  };

  const t = translations[lang];

  return (
    <I18nContext.Provider value={{ lang, setLang, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used within I18nProvider');
  return ctx;
}
