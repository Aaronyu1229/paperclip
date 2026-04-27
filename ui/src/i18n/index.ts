import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import zhTW from "./locales/zh-TW.json";
import issuesEn from "./locales/issues.en.json";
import issuesZhTW from "./locales/issues.zh-TW.json";
import settingsPagesEn from "./locales/settingsPages.en.json";
import settingsPagesZhTW from "./locales/settingsPages.zh-TW.json";

export const SUPPORTED_LOCALES = ["en", "zh-TW"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

const enResources = { ...en, ...issuesEn, ...settingsPagesEn };
const zhTWResources = { ...zhTW, ...issuesZhTW, ...settingsPagesZhTW };

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: { translation: enResources },
      "zh-TW": { translation: zhTWResources },
    },
    fallbackLng: "en",
    supportedLngs: SUPPORTED_LOCALES,
    interpolation: { escapeValue: false },
    detection: {
      order: ["localStorage", "navigator"],
      lookupLocalStorage: "paperclip.locale",
      caches: ["localStorage"],
    },
  });

export default i18n;
