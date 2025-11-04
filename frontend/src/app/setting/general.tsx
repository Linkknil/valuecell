import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import type { StockColorMode } from "@/store/settings-store";
import { useSettingsActions, useStockColorMode } from "@/store/settings-store";
import { useI18n } from "@/hooks/use-i18n";
import LanguageSelector from "./components/language-selector";

export default function GeneralPage() {
  const { t } = useI18n();
  const stockColorMode = useStockColorMode();
  const { setStockColorMode } = useSettingsActions();

  return (
    <div className="flex flex-col gap-5 px-16 py-10">
      <div className="flex flex-col gap-1.5">
        <h1 className="font-bold text-gray-950 text-xl">
          {t("settings.general")}
        </h1>
        <p className="text-base text-gray-400 leading-[22px]">
          {t("settings.general_description")}
        </p>
      </div>

      <div className="space-y-6">
        <div className="space-y-4">
          <LanguageSelector />
        </div>

        <div className="space-y-4">
          <h3 className="font-medium text-foreground text-sm">
            {t("settings.quotes_color")}
          </h3>

          <RadioGroup
            value={stockColorMode}
            onValueChange={(value) =>
              setStockColorMode(value as StockColorMode)
            }
          >
            <Label
              htmlFor="green-up"
              className="flex cursor-pointer items-center space-x-3 rounded-lg border border-input p-4 hover:bg-accent/50"
            >
              <RadioGroupItem value="GREEN_UP_RED_DOWN" id="green-up" />
              <span className="flex-1">
                {t("settings.green_up_red_down")}
              </span>
            </Label>

            <Label
              htmlFor="red-up"
              className="flex cursor-pointer items-center space-x-3 rounded-lg border border-input p-4 hover:bg-accent/50"
            >
              <RadioGroupItem value="RED_UP_GREEN_DOWN" id="red-up" />
              <span className="flex-1">
                {t("settings.red_up_green_down")}
              </span>
            </Label>
          </RadioGroup>
        </div>
      </div>
    </div>
  );
}
