"use client";

import { useT } from "@/lib/i18n";

/**
 * The listener's choice between the AI interpreter's voice and the speaker's
 * own voice. Only this browser changes: the agent keeps translating either
 * way, so translated captions keep coming when "聽原聲" is on.
 */
export default function HearModeToggle({
  hearOriginal,
  onChange,
}: {
  hearOriginal: boolean;
  onChange: (hearOriginal: boolean) => void;
}) {
  const t = useT();
  return (
    <div className="hear-toggle" role="radiogroup" aria-label={t("hearAria")}>
      <button
        role="radio"
        aria-checked={!hearOriginal}
        className={`hear-toggle-opt${!hearOriginal ? " hear-toggle-opt--on" : ""}`}
        onClick={() => onChange(false)}
        title={t("hearAiTitle")}
      >
        <span aria-hidden>🔊</span>{" "}
        <span className="label-long">{t("hearAi")}</span>
        <span className="label-short">{t("hearAiShort")}</span>
      </button>
      <button
        role="radio"
        aria-checked={hearOriginal}
        className={`hear-toggle-opt${hearOriginal ? " hear-toggle-opt--on" : ""}`}
        onClick={() => onChange(true)}
        title={t("hearOriginalTitle")}
      >
        <span aria-hidden>🎙</span>{" "}
        <span className="label-long">{t("hearOriginal")}</span>
        <span className="label-short">{t("hearOriginalShort")}</span>
      </button>
    </div>
  );
}
