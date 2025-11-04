import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useI18n } from "@/hooks/use-i18n";

export default function LanguageSelector() {
  const { t, currentLanguage, setLanguage, languages } = useI18n();

  return (
    <div className="space-y-2">
      <Label htmlFor="language-select">{t("settings.language")}</Label>
      <Select
        value={currentLanguage}
        onValueChange={(value) => {
          setLanguage(value);
        }}
      >
        <SelectTrigger id="language-select" className="w-full">
          <SelectValue>
            {languages[currentLanguage as keyof typeof languages] || currentLanguage}
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {Object.entries(languages).map(([code, name]) => (
            <SelectItem key={code} value={code}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
