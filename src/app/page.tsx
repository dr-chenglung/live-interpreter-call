"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { localeFor, makeT, useBrowserLanguage } from "@/lib/i18n";

// The session id doubles as the LiveKit room name, and the URL is the only
// thing gating who can join the call — so it has to be unguessable.
//
// crypto.randomUUID is gated behind a secure context and goes missing when the
// dev server is reached over plain HTTP on a LAN IP. crypto.getRandomValues is
// not gated, so fall back to building an RFC 4122 v4 UUID from its bytes rather
// than dropping to Math.random(), which is not a CSPRNG.
function newSessionId(): string {
  if (typeof crypto !== "undefined" && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40; // version 4
  bytes[8] = (bytes[8] & 0x3f) | 0x80; // variant 10xx
  const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join("-");
}

export default function Home() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const t = makeT(localeFor(useBrowserLanguage()));

  function createSession() {
    setLoading(true);
    router.push(`/session/${newSessionId()}`);
  }

  return (
    <div className="page">
      <div className="container" style={{ textAlign: "center" }}>
        {/* Title */}
        <h1 className="display display-xl enter" style={{ marginBottom: 24 }}>
          <em>Live</em> Interpreter
        </h1>

        {/* Subtitle */}
        <p
          className="body enter-d1"
          style={{ maxWidth: 340, margin: "0 auto 48px" }}
        >
          {t("tagline")}
        </p>

        {/* CTA */}
        <div className="enter-d2">
          <button
            className="btn btn-dark"
            onClick={createSession}
            disabled={loading}
            id="create-session-btn"
          >
            {loading ? (
              <>
                <span className="spinner" /> {t("creating")}
              </>
            ) : (
              t("create")
            )}
          </button>
        </div>

        {/* Steps */}
        <div
          className="enter-d3"
          style={{
            marginTop: 80,
            display: "flex",
            flexDirection: "column",
            gap: 0,
            textAlign: "left",
          }}
        >
          <hr className="rule" />
          {[
            t("step1"),
            t("step2"),
            t("step3"),
          ].map((text, i) => (
            <div key={i}>
              <div
                style={{
                  display: "flex",
                  gap: 16,
                  padding: "18px 0",
                  alignItems: "baseline",
                }}
              >
                <span className="mono" style={{ flexShrink: 0 }}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="body-sm" style={{ color: "var(--fg-secondary)" }}>
                  {text}
                </p>
              </div>
              <hr className="rule" />
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="mono enter-d4" style={{ marginTop: 48 }}>
          {t("poweredBy")}
        </p>
      </div>
    </div>
  );
}
