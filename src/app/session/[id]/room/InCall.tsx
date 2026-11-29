"use client";

import { useEffect, useMemo, useState } from "react";
import {
  useLocalParticipant,
  useRemoteParticipants,
  useRoomContext,
} from "@livekit/components-react";
import { ConnectionState, ParticipantKind, RoomEvent } from "livekit-client";
import { PARTICIPANT_LANG_ATTR } from "@/lib/config";
import { langName } from "@/lib/languages";
import { LocaleContext, localeFor, makeT, useT } from "@/lib/i18n";
import { assignAvatarColors } from "@/lib/avatar";
import { useTranslationRouting } from "./useTranslationRouting";
import VideoGrid from "./VideoGrid";
import SelfView from "./SelfView";
import ControlBar from "./ControlBar";
import LanguagePill from "./LanguagePill";
import CaptionsSidebar from "./CaptionsSidebar";
import HearModeToggle from "./HearModeToggle";

// The listener's "聽原聲" choice, kept for the browser tab like name + lang.
const STORAGE_KEY_HEAR_ORIGINAL = "lt.hearOriginal";

export default function InCall({
  initialLang,
  onLeave,
}: {
  initialLang: string;
  onLeave: () => void;
}) {
  const room = useRoomContext();
  const { localParticipant } = useLocalParticipant();
  const remotes = useRemoteParticipants();
  const [lang, setLang] = useState(initialLang);
  const [captionsOpen, setCaptionsOpen] = useState(false);
  const [hearOriginal, setHearOriginal] = useState(
    () =>
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(STORAGE_KEY_HEAR_ORIGINAL) === "true",
  );

  function changeHearOriginal(value: boolean) {
    setHearOriginal(value);
    window.sessionStorage.setItem(STORAGE_KEY_HEAR_ORIGINAL, String(value));
  }

  // Push the local lang into participant attributes so the agent + peers see
  // it. setAttributes is silently dropped before the room is connected, so we
  // both fire on `lang` change and re-fire when the connection becomes ready.
  useEffect(() => {
    if (!localParticipant || !room) return;
    const apply = () => {
      if (room.state === ConnectionState.Connected) {
        localParticipant.setAttributes({ [PARTICIPANT_LANG_ATTR]: lang });
      }
    };
    apply();
    room.on(RoomEvent.Connected, apply);
    return () => {
      room.off(RoomEvent.Connected, apply);
    };
  }, [room, localParticipant, lang]);

  useTranslationRouting(lang, hearOriginal);

  const humanRemotes = useMemo(
    () => remotes.filter((p) => p.kind !== ParticipantKind.AGENT),
    [remotes],
  );
  const peerLangs = useMemo(() => {
    const map = new Map<string, string | undefined>();
    for (const p of humanRemotes) {
      map.set(p.identity, p.attributes?.[PARTICIPANT_LANG_ATTR]);
    }
    return map;
  }, [humanRemotes]);

  // One colour per person for the name circles, the same in every browser.
  const avatarColors = useMemo(
    () =>
      assignAvatarColors(
        [localParticipant, ...humanRemotes].map((p) => ({
          identity: p.identity,
          joinedAt: p.joinedAt?.getTime() ?? 0,
        })),
      ),
    [localParticipant, humanRemotes],
  );

  const locale = localeFor(lang);
  const t = makeT(locale);
  // The translator agent joins every room as an AGENT participant. If it is
  // missing, nobody gets AI speech or captions, so say so instead of
  // failing silently.
  const agentPresent = remotes.some((p) => p.kind === ParticipantKind.AGENT);

  const inviteUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/session/${room.name}`
      : "";

  return (
    <LocaleContext.Provider value={locale}>
    <div
      className={`room-shell${captionsOpen ? " room-shell--captions-open" : ""}`}
    >
      <div className="room">
        {/* Top chrome */}
        <header className="room-chrome">
          <div className="chrome-meta">
            <span
              className={`agent-status${agentPresent ? "" : " agent-status--off"}`}
              title={agentPresent ? undefined : t("agentOffTitle")}
            >
              <span className="agent-status-dot" aria-hidden />
              {agentPresent ? t("agentOn") : t("agentOff")}
            </span>
            <span className="divider">·</span>
            <span>{t("people", { n: humanRemotes.length + 1 })}</span>
            <span className="divider chrome-meta-wide">·</span>
            <span className="chrome-meta-wide">
              {hearOriginal ? t("metaOriginal") : t("metaTranslated")}{" "}
              <strong style={{ color: "var(--fg)", fontWeight: 500 }}>
                {langName(lang)}
              </strong>
            </span>
          </div>
          <div className="chrome-actions">
            <HearModeToggle
              hearOriginal={hearOriginal}
              onChange={changeHearOriginal}
            />
            <LanguagePill value={lang} onChange={setLang} />
          </div>
        </header>

        {/* Stage */}
        <main className="room-stage">
          {humanRemotes.length === 0 ? (
            <EmptyStage inviteUrl={inviteUrl} />
          ) : (
            <VideoGrid
              participants={humanRemotes}
              avatarColors={avatarColors}
              myLang={lang}
              hearOriginal={hearOriginal}
            />
          )}
          <SelfView color={avatarColors.get(localParticipant.identity)} />
        </main>

        {/* Control bar */}
        <ControlBar
          onLeave={onLeave}
          inviteUrl={inviteUrl}
          captionsOpen={captionsOpen}
          onToggleCaptions={() => setCaptionsOpen((v) => !v)}
        />
      </div>

      {/* Captions — sibling column of .room so the room is pushed, not covered */}
      <CaptionsSidebar
        open={captionsOpen}
        onClose={() => setCaptionsOpen(false)}
        myLang={lang}
        peerLangs={peerLangs}
      />
    </div>
    </LocaleContext.Provider>
  );
}

function EmptyStage({ inviteUrl }: { inviteUrl: string }) {
  const t = useT();
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignored
    }
  }

  return (
    <div className="empty-stage enter">
      <span className="empty-stage-eyebrow">{t("alone")}</span>
      <h2 className="display display-lg" style={{ marginBottom: 12 }}>
        {t("waiting")}
      </h2>
      <p className="body">{t("shareHint")}</p>
      <div className="invite-card">
        <div className="invite-card-url">{inviteUrl}</div>
        <button className="invite-card-btn" onClick={copy}>
          {copied ? t("copied") : t("copy")}
        </button>
      </div>
    </div>
  );
}
