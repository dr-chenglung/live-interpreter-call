export interface Language {
  /** BCP-47 code sent to Gemini as `targetLanguageCode`. */
  code: string;
  /** Name written in the language itself, so every speaker can find theirs. */
  name: string;
}

// The default language for a new participant.
export const DEFAULT_LANG = "zh-TW";

// No flag emoji: Windows does not draw flag emoji, it shows two letters
// ("US English"). Each language is written in its own script instead.
//
// "zh-TW" asks Gemini for Traditional Chinese. Gemini still sometimes writes
// Simplified characters, so the agent converts zh-TW captions with OpenCC
// (translator/src/session.py).
export const SUPPORTED_LANGUAGES: Language[] = [
  { code: "zh-TW", name: "中文（繁體）" },
  { code: "en", name: "English" },
  { code: "ja", name: "日本語" },
  { code: "ko", name: "한국어" },
  { code: "es", name: "Español" },
  { code: "fr", name: "Français" },
  { code: "de", name: "Deutsch" },
  { code: "it", name: "Italiano" },
  { code: "pt", name: "Português" },
  { code: "ar", name: "العربية" },
  { code: "hi", name: "हिन्दी" },
  { code: "ru", name: "Русский" },
  { code: "tr", name: "Türkçe" },
  { code: "nl", name: "Nederlands" },
  { code: "pl", name: "Polski" },
  { code: "sv", name: "Svenska" },
];

export function getLanguageByCode(code: string): Language | undefined {
  return SUPPORTED_LANGUAGES.find((lang) => lang.code === code);
}

/** A saved language that is no longer offered (e.g. the old "zh" or "none")
 *  falls back to the default. */
export function normalizeLang(code: string | null | undefined): string {
  return code && getLanguageByCode(code) ? code : DEFAULT_LANG;
}

/** The display name of a language code, or the code itself if unknown. */
export function langName(code: string | undefined): string {
  if (!code) return "";
  return getLanguageByCode(code)?.name ?? code;
}

/** A first guess at someone's language from their browser (e.g. "en-US"),
 *  used before they pick one. */
export function langFromBrowser(browserLang: string): string {
  const lower = browserLang.toLowerCase();
  if (lower.startsWith("zh")) return "zh-TW";
  const base = lower.split("-")[0];
  return getLanguageByCode(base) ? base : "en";
}
