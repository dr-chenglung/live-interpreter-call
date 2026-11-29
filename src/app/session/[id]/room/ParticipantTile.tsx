"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  useIsSpeaking,
  useParticipantAttributes,
} from "@livekit/components-react";
import { Track, type RemoteParticipant } from "livekit-client";
import { NATIVE_LANG, PARTICIPANT_LANG_ATTR } from "@/lib/config";
import { langName } from "@/lib/languages";
import { useT } from "@/lib/i18n";
import { AVATAR_COLORS, initialOf } from "@/lib/avatar";
import { MicOffIcon } from "./icons";

export default function ParticipantTile({
  participant,
  color,
  myLang,
  hearOriginal,
}: {
  participant: RemoteParticipant;
  color?: string;
  myLang: string;
  hearOriginal: boolean;
}) {
  const t = useT();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraOn, setCameraOn] = useState(false);
  const [micOn, setMicOn] = useState(false);
  const isSpeaking = useIsSpeaking(participant);
  const { attributes } = useParticipantAttributes({ participant });
  const speakerLang = attributes?.[PARTICIPANT_LANG_ATTR];

  // True iff this speaker's language differs from ours, so the agent
  // translates them for us.
  const needsTranslation =
    myLang !== NATIVE_LANG && !!speakerLang && speakerLang !== myLang;
  // True iff what we hear from them right now is the AI interpreter's voice,
  // not their own (the "聽原聲" switch turns this off).
  const hearingTranslation = needsTranslation && !hearOriginal;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const sync = () => {
      let cam = false;
      let mic = false;
      for (const pub of participant.videoTrackPublications.values()) {
        if (pub.source === Track.Source.Camera && pub.track && !pub.isMuted) {
          pub.track.attach(video);
          cam = true;
        }
      }
      for (const pub of participant.audioTrackPublications.values()) {
        if (pub.source === Track.Source.Microphone && !pub.isMuted) {
          mic = true;
        }
      }
      if (!cam) video.srcObject = null;
      setCameraOn(cam);
      setMicOn(mic);
    };

    sync();
    participant.on("trackSubscribed", sync);
    participant.on("trackUnsubscribed", sync);
    participant.on("trackPublished", sync);
    participant.on("trackUnpublished", sync);
    participant.on("trackMuted", sync);
    participant.on("trackUnmuted", sync);
    return () => {
      participant.off("trackSubscribed", sync);
      participant.off("trackUnsubscribed", sync);
      participant.off("trackPublished", sync);
      participant.off("trackUnpublished", sync);
      participant.off("trackMuted", sync);
      participant.off("trackUnmuted", sync);
      for (const pub of participant.videoTrackPublications.values()) {
        if (pub.track) pub.track.detach(video);
      }
    };
  }, [participant]);

  const displayName = participant.name || participant.identity;
  const initial = initialOf(displayName);
  const avatarStyle = { "--avatar": color ?? AVATAR_COLORS[0] } as CSSProperties;

  return (
    <div
      className={`tile${isSpeaking && micOn ? " tile-speaking" : ""}${cameraOn ? "" : " tile--no-camera"}`}
    >
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="tile-video"
        style={{ display: cameraOn ? "block" : "none" }}
      />
      {!cameraOn && (
        <div className="tile-placeholder" style={avatarStyle}>
          <span className="tile-avatar" aria-hidden>
            {initial}
          </span>
        </div>
      )}

      {!micOn && (
        <div className="tile-mic-off" title={t("micOffTitle")}>
          <MicOffIcon />
        </div>
      )}

      {/* Top-left, so the self-view in the bottom-right corner never
          covers it. */}
      {speakerLang && (
        <div className="tile-badge-corner">
          <TileBadge
            speakerLang={speakerLang}
            myLang={myLang}
            needsTranslation={needsTranslation}
            hearingTranslation={hearingTranslation}
            speaking={isSpeaking && micOn}
          />
        </div>
      )}

      <div className="tile-name">
        <span className="tile-name-text">{displayName}</span>
      </div>
    </div>
  );
}

/** Tells the listener whose voice they are hearing for this speaker.
 *  The AI badge is dark while the speaker is quiet and turns red only while
 *  they speak, so a room full of foreign speakers does not look all red. */
function TileBadge({
  speakerLang,
  myLang,
  needsTranslation,
  hearingTranslation,
  speaking,
}: {
  speakerLang: string;
  myLang: string;
  needsTranslation: boolean;
  hearingTranslation: boolean;
  speaking: boolean;
}) {
  const t = useT();
  const src = langName(speakerLang);
  const tgt = langName(myLang);
  if (hearingTranslation) {
    return (
      <span
        className={`tile-badge tile-badge--tx${speaking ? " tile-badge--live" : ""}`}
        title={t("badgeAiTitle", { src, tgt })}
      >
        <span aria-hidden>🔊</span>
        <span className="label-long">{t("badgeAi", { src, tgt })}</span>
        <span className="label-short">{t("badgeAiShort")}</span>
      </span>
    );
  }
  return (
    <span
      className="tile-badge"
      title={needsTranslation ? t("badgeOrigTxTitle") : t("badgeSameTitle")}
    >
      <span className="label-long">{t("badgeOriginal", { src })}</span>
      <span className="label-short">{t("badgeOriginalShort")}</span>
    </span>
  );
}
