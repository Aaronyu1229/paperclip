import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import zhTW from "./locales/zh-TW.json";
import issuesEn from "./locales/issues.en.json";
import issuesZhTW from "./locales/issues.zh-TW.json";
import settingsPagesEn from "./locales/settingsPages.en.json";
import settingsPagesZhTW from "./locales/settingsPages.zh-TW.json";
import workTrackingEn from "./locales/workTracking.en.json";
import workTrackingZhTW from "./locales/workTracking.zh-TW.json";
import accessAuthEn from "./locales/accessAuth.en.json";
import accessAuthZhTW from "./locales/accessAuth.zh-TW.json";
import sharedUiEn from "./locales/sharedUi.en.json";
import sharedUiZhTW from "./locales/sharedUi.zh-TW.json";
import issuesExtraEn from "./locales/issuesExtra.en.json";
import issuesExtraZhTW from "./locales/issuesExtra.zh-TW.json";
import agentsOrgEn from "./locales/agentsOrg.en.json";
import agentsOrgZhTW from "./locales/agentsOrg.zh-TW.json";

export const SUPPORTED_LOCALES = ["en", "zh-TW"] as const;
export type SupportedLocale = (typeof SUPPORTED_LOCALES)[number];

const enResources = {
  ...en,
  ...issuesEn,
  ...settingsPagesEn,
  ...workTrackingEn,
  ...accessAuthEn,
  ...sharedUiEn,
  ...issuesExtraEn,
  ...agentsOrgEn,
};
const zhTWResources = {
  ...zhTW,
  ...issuesZhTW,
  ...settingsPagesZhTW,
  ...workTrackingZhTW,
  ...accessAuthZhTW,
  ...sharedUiZhTW,
  ...issuesExtraZhTW,
  ...agentsOrgZhTW,
};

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
