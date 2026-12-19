import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Lang = 'ja' | 'en' | 'zh' | 'ko';
export const LANGS: { code: Lang; label: string; native: string }[] = [
  { code: 'ja', label: '日本語', native: '日本語' },
  { code: 'en', label: 'English', native: 'EN' },
  { code: 'zh', label: '中文', native: '中文' },
  { code: 'ko', label: '한국어', native: '한국어' },
];

const detectLang = (): Lang => {
  try {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q && ['ja', 'en', 'zh', 'ko'].includes(q)) return q as Lang;
    const saved = localStorage.getItem('mb_lang');
    if (saved && ['ja', 'en', 'zh', 'ko'].includes(saved)) return saved as Lang;
    const nav = (navigator.language || 'ja').toLowerCase();
    if (nav.startsWith('zh')) return 'zh';
    if (nav.startsWith('ko')) return 'ko';
    if (nav.startsWith('en')) return 'en';
    return 'ja';
  } catch {
    return 'ja';
  }
};

interface LangCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
}

const Ctx = createContext<LangCtx>({ lang: 'ja', setLang: () => {} });

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLangState] = useState<Lang>(detectLang);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem('mb_lang', l);
      const url = new URL(window.location.href);
      url.searchParams.set('lang', l);
      window.history.replaceState(null, '', url.toString());
    } catch {
      /* noop */
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  }, [lang]);

  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>;
};

export const useLang = () => useContext(Ctx);

// Convenience selector for translation dictionaries shaped as { key: { ja, en, zh, ko } }
export const pick = (dict: Record<Lang, string> | undefined, lang: Lang): string =>
  dict?.[lang] ?? dict?.en ?? dict?.ja ?? '';

export const dict = <T extends Record<string, Record<Lang, string>>>(bundle: T) => bundle;
