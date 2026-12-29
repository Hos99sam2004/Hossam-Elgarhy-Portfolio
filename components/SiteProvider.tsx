"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CONTENT, type Lang, type SiteContent } from "@/lib/content";

const STORAGE_KEY = "hossam-portfolio-lang";

export interface VideoState {
  url: string;
  title: string;
}

interface SiteContextValue {
  lang: Lang;
  content: SiteContent;
  ready: boolean;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  toast: string | null;
  notify: (message: string) => void;
  copyText: (text: string, message?: string) => void;
  video: VideoState | null;
  openVideo: (video: VideoState) => void;
  closeVideo: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

function resolveInitialLang(): Lang {
  if (typeof window === "undefined") return "ar";
  try {
    const query = new URLSearchParams(window.location.search).get("lang");
    if (query === "ar" || query === "en") return query;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
    const nav = (navigator.language || "").toLowerCase();
    return nav.startsWith("ar") ? "ar" : "en";
  } catch {
    return "ar";
  }
}

export function SiteProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ar");
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [video, setVideo] = useState<VideoState | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setLangState(resolveInitialLang());
    setReady(true);
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";
    root.classList.remove("lang-ar", "lang-en");
    root.classList.add(`lang-${lang}`);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage may be unavailable */
    }
  }, [lang, ready]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "ar" ? "en" : "ar"));
  }, []);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2300);
  }, []);

  const copyText = useCallback(
    (text: string, message?: string) => {
      const done = () => notify(message ?? CONTENT[lang].contact.copied);
      const fallback = () => {
        try {
          const area = document.createElement("textarea");
          area.value = text;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
          done();
        } catch {
          /* ignore */
        }
      };
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else {
        fallback();
      }
    },
    [lang, notify],
  );

  const openVideo = useCallback((next: VideoState) => setVideo(next), []);
  const closeVideo = useCallback(() => setVideo(null), []);

  const value = useMemo<SiteContextValue>(
    () => ({
      lang,
      content: CONTENT[lang],
      ready,
      setLang,
      toggleLang,
      toast,
      notify,
      copyText,
      video,
      openVideo,
      closeVideo,
    }),
    [lang, ready, setLang, toggleLang, toast, notify, copyText, video, openVideo, closeVideo],
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used inside SiteProvider");
  return ctx;
}
