"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  DEFAULT_LANG,
  SUPPORTED_LANGUAGES,
  langFromBrowser,
  normalizeLang,
} from "@/lib/languages";
import { localeFor, makeT } from "@/lib/i18n";

const STORAGE_KEY_NAME = "lt.displayName";
const STORAGE_KEY_LANG = "lt.lang";

export default function PreFlightPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const [displayName, setDisplayName] = useState("");
  const [lang, setLang] = useState<string>(DEFAULT_LANG);
  const [shareCopied, setShareCopied] = useState(false);

  // Restore last-used name + language so returning users skip retyping.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const savedName = window.sessionStorage.getItem(STORAGE_KEY_NAME);
    const savedLang = window.sessionStorage.getItem(STORAGE_KEY_LANG);
    if (savedName) setDisplayName(savedName);
    // No saved language yet: guess from the browser, so a guest whose
    // browser is in English sees this page in English from the start.
    setLang(
      savedLang ? normalizeLang(savedLang) : langFromBrowser(navigator.language),
    );
  }, []);

  // The page text follows the language picked below, so it switches as
  // soon as someone picks theirs.
  const t = makeT(localeFor(lang));

  function handleJoin() {
    if (!displayName.trim()) return;
    window.sessionStorage.setItem(STORAGE_KEY_NAME, displayName.trim());
    window.sessionStorage.setItem(STORAGE_KEY_LANG, lang);
    router.push(`/session/${id}/room`);
  }

  async function copyInviteLink() {
    const url = `${window.location.origin}/session/${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setShareCopied(true);
      setTimeout(() => setShareCopied(false), 2000);
    } catch {
      // ignored
    }
  }

  return (
    <div className="page">
      <div className="container">
        <h1 className="display display-lg enter" style={{ marginBottom: 8 }}>
          {t("joinTitle")}
        </h1>
        <p
          className="body enter-d1"
          style={{ marginBottom: 32 }}
        >
          {t("joinIntro")}
        </p>

        <div className="enter-d2" style={{ display: "flex", flexDirection: "column", gap: 20, marginBottom: 32 }}>
          <label className="label" style={{ display: "block" }}>
            {t("nameLabel")}
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder={t("namePlaceholder")}
              autoFocus
              className="select-field"
              style={{ marginTop: 8, backgroundImage: "none", paddingRight: 16 }}
              maxLength={40}
            />
          </label>

          <label className="label" style={{ display: "block" }}>
            {t("langLabel")}
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value)}
              className="select-field"
              style={{ marginTop: 8 }}
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="enter-d3" style={{ display: "flex", gap: 12, flexDirection: "column" }}>
          <button
            className="btn btn-dark"
            onClick={handleJoin}
            disabled={!displayName.trim()}
            id="join-btn"
          >
            {t("join")}
          </button>
          <button
            className="btn btn-outline"
            onClick={copyInviteLink}
          >
            {shareCopied ? t("linkCopied") : t("copyLink")}
          </button>
        </div>

        <p className="mono enter-d4" style={{ marginTop: 32 }}>
          {t("mediaNote")}
        </p>
      </div>
    </div>
  );
}
