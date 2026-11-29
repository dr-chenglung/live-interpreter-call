"use client";

import { useState } from "react";
import {
  useLocalParticipant,
  useRoomContext,
} from "@livekit/components-react";
import { Track } from "livekit-client";
import { useT } from "@/lib/i18n";
import {
  CamOffIcon,
  CamOnIcon,
  CaptionsIcon,
  LeaveIcon,
  LinkIcon,
  MicOffIcon,
  MicOnIcon,
} from "./icons";

export default function ControlBar({
  onLeave,
  inviteUrl,
  captionsOpen,
  onToggleCaptions,
}: {
  onLeave: () => void;
  inviteUrl: string;
  captionsOpen: boolean;
  onToggleCaptions: () => void;
}) {
  const { localParticipant, microphoneTrack, cameraTrack } = useLocalParticipant();
  const room = useRoomContext();
  const t = useT();
  const [copied, setCopied] = useState(false);

  const micOn = !!microphoneTrack && !microphoneTrack.isMuted;
  const camOn =
    !!cameraTrack &&
    cameraTrack.source === Track.Source.Camera &&
    !cameraTrack.isMuted;

  async function toggleMic() {
    await localParticipant.setMicrophoneEnabled(!micOn);
  }
  async function toggleCam() {
    await localParticipant.setCameraEnabled(!camOn);
  }
  async function copyInvite() {
    try {
      await navigator.clipboard.writeText(inviteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignored
    }
  }
  async function leave() {
    await room.disconnect();
    onLeave();
  }

  return (
    <div className="control-bar">
      <CtrlButton
        active={micOn}
        onClick={toggleMic}
        label={micOn ? t("micOn") : t("micOff")}
        icon={micOn ? <MicOnIcon /> : <MicOffIcon />}
      />
      <CtrlButton
        active={camOn}
        onClick={toggleCam}
        label={camOn ? t("camOn") : t("camOff")}
        icon={camOn ? <CamOnIcon /> : <CamOffIcon />}
      />
      <CtrlButton
        active={captionsOpen}
        onClick={onToggleCaptions}
        label={t("captions")}
        icon={<CaptionsIcon />}
      />
      <CtrlButton
        active={false}
        onClick={copyInvite}
        label={copied ? t("copied") : t("invite")}
        icon={<LinkIcon />}
      />
      <button
        className="ctrl ctrl--warning ctrl-leave"
        onClick={leave}
        title={t("leaveTitle")}
        aria-label={t("leave")}
      >
        <span className="ctrl-icon">
          <LeaveIcon />
        </span>
        <span>{t("leave")}</span>
      </button>
    </div>
  );
}

function CtrlButton({
  active,
  onClick,
  label,
  icon,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <button
      className={`ctrl${active ? " ctrl--active" : ""}`}
      onClick={onClick}
      title={label}
      aria-label={label}
    >
      <span className="ctrl-icon">{icon}</span>
      <span>{label}</span>
    </button>
  );
}
