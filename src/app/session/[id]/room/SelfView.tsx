"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLocalParticipant } from "@livekit/components-react";
import { Track } from "livekit-client";
import { useT } from "@/lib/i18n";
import { AVATAR_COLORS, initialOf } from "@/lib/avatar";

export default function SelfView({ color }: { color?: string }) {
  const t = useT();
  const { localParticipant, cameraTrack } = useLocalParticipant();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [cameraOn, setCameraOn] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const track = cameraTrack?.track;
    const on =
      !!track &&
      cameraTrack?.source === Track.Source.Camera &&
      !cameraTrack.isMuted;
    if (on && track) {
      track.attach(video);
      setCameraOn(true);
      return () => {
        track.detach(video);
      };
    }
    video.srcObject = null;
    setCameraOn(false);
  }, [cameraTrack, localParticipant]);

  const displayName = localParticipant?.name || t("you");

  return (
    <div className="self-view">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="self-view-video"
        style={{ display: cameraOn ? "block" : "none" }}
      />
      {!cameraOn && (
        <div
          className="self-view-empty"
          style={{ "--avatar": color ?? AVATAR_COLORS[0] } as CSSProperties}
        >
          <span className="self-view-avatar" aria-hidden>
            {initialOf(displayName)}
          </span>
          <span className="self-view-name">{displayName}</span>
        </div>
      )}
    </div>
  );
}
