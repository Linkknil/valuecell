import { useTranslation } from "react-i18next";
import { changeLanguage } from "@/lib/i18n";

export function useI18n() {
  const { t, i18n } = useTranslation();

  const currentLanguage = i18n.language;

  const setLanguage = async (language: string) => {
    await changeLanguage(language);
  };

  return {
    t,
    currentLanguage,
    setLanguage,
    languages: {
      "en-US": "English (US)",
      "zh-Hans": "中文（简体）",
      "zh-Hant": "中文（繁體）",
    },
  };
}
