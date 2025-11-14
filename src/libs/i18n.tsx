import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { vi } from "../locales/vi";
import { en } from "../locales/en";

export type LocaleCode = "vi" | "en";

type Messages = typeof vi;

interface I18nContextValue {
  lang: LocaleCode;
  setLang: (locale: LocaleCode) => void;
  t: (key: string) => string;
  messages: Messages;
}

const translations: Record<LocaleCode, Messages> = {
  vi,
  en,
};

const I18nContext = createContext<I18nContextValue>({
  lang: "vi",
  setLang: () => undefined,
  t: (key: string) => key,
  messages: translations.vi,
});

const resolvePath = (obj: Record<string, unknown>, path: string): string => {
  return path.split(".").reduce((acc: unknown, segment) => {
    if (acc && typeof acc === "object" && segment in acc) {
      return (acc as Record<string, unknown>)[segment];
    }
    return path;
  }, obj) as string;
};

export const I18nProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<LocaleCode>("vi");

  const messages = translations[lang];

  const t = useCallback(
    (key: string) =>
      resolvePath(messages as unknown as Record<string, unknown>, key),
    [messages]
  );

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
      messages,
    }),
    [lang, messages, t]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

export const useI18n = () => useContext(I18nContext);
