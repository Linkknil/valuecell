import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

// Import language resources
import enUS from "@/locales/en-US.json";
import zhHans from "@/locales/zh-Hans.json";
import zhHant from "@/locales/zh-Hant.json";

// Language resources
const resources = {
  "en-US": {
    translation: enUS,
  },
  "zh-Hans": {
    translation: zhHans,
  },
  "zh-Hant": {
    translation: zhHant,
  },
};

// Default language
const DEFAULT_LANGUAGE = "en-US";

// Get language from localStorage or detect from browser
const getInitialLanguage = (): string => {
  const savedLanguage = localStorage.getItem("i18n_language");
  if (savedLanguage && resources[savedLanguage as keyof typeof resources]) {
    return savedLanguage;
  }
  return DEFAULT_LANGUAGE;
};

// Initialize i18n
i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: DEFAULT_LANGUAGE,
    lng: getInitialLanguage(),
    interpolation: {
      escapeValue: false, // React already escapes values
    },
    detection: {
      order: ["localStorage", "navigator"],
      caches: ["localStorage"],
      lookupLocalStorage: "i18n_language",
    },
  });

// Change language function
export const changeLanguage = async (language: string): Promise<void> => {
  await i18n.changeLanguage(language);
  localStorage.setItem("i18n_language", language);
  
  // Sync with backend API
  try {
    const { setLanguage: setBackendLanguage } = await import("@/api/i18n");
    await setBackendLanguage(language);
  } catch (error) {
    console.warn("Failed to sync language with backend:", error);
  }
};

export default i18n;
