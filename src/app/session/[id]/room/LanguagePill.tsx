"use client";

import { SUPPORTED_LANGUAGES, getLanguageByCode } from "@/lib/languages";
import { useT } from "@/lib/i18n";
import { ChevronDownIcon } from "./icons";

export default function LanguagePill({
  value,
  onChange,
}: {
  value: string;
  onChange: (lang: string) => void;
}) {
  const t = useT();
  const current = getLanguageByCode(value);

  return (
    <label className="lang-pill">
      <span className="lang-pill-prefix">{t("myLang")}</span>
      <span className="lang-pill-name">{current?.name ?? t("chooseLang")}</span>
      <span className="lang-pill-chevron" aria-hidden>
        <ChevronDownIcon />
      </span>
      <select
        className="lang-pill-select"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={t("langAria")}
      >
        {SUPPORTED_LANGUAGES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.name}
          </option>
        ))}
      </select>
    </label>
  );
}
