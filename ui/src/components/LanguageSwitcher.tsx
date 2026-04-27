import { useTranslation } from "react-i18next";
import { Languages } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SUPPORTED_LOCALES, type SupportedLocale } from "../i18n";

const LOCALE_LABELS: Record<SupportedLocale, string> = {
  en: "English",
  "zh-TW": "繁體中文",
};

export function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  const current = (SUPPORTED_LOCALES as readonly string[]).includes(i18n.resolvedLanguage ?? "")
    ? (i18n.resolvedLanguage as SupportedLocale)
    : "en";

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <Languages className="h-4 w-4 text-muted-foreground" />
        <Label htmlFor="language-switcher">{t("settings.language")}</Label>
      </div>
      <Select
        value={current}
        onValueChange={(value) => {
          void i18n.changeLanguage(value);
        }}
      >
        <SelectTrigger id="language-switcher" className="w-60">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {SUPPORTED_LOCALES.map((locale) => (
            <SelectItem key={locale} value={locale}>
              {LOCALE_LABELS[locale]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <p className="text-xs text-muted-foreground">{t("settings.languageDescription")}</p>
    </div>
  );
}
