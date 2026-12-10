import React, { useEffect, useState, type RefObject } from "react";
import ControlButton from "./controlbutton";
import { Pause, Play, RotateCcw } from "lucide-react";

type Props = {
  peaks: number[];
  audioRef: RefObject<HTMLAudioElement | null>;
};

export default function AudioPlayer({ peaks, audioRef }: Props) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    setPlaying(!audio.paused);
    let frame = 0;

    const tick = () => {
      if (audio.duration) setProgress(audio.currentTime / audio.duration);
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      setPlaying(true);
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
    };
    const pause = () => {
      stop();
      setPlaying(false);
    };
    const reset = () => {
      pause();
      setProgress(1);
    };
    const sync = () => {
      if (audio.duration) setProgress(audio.currentTime / audio.duration);
    };
    audio.addEventListener("seeked", sync);
    audio.addEventListener("timeupdate", sync);
    audio.addEventListener("play", start);
    audio.addEventListener("pause", pause);
    audio.addEventListener("ended", reset);
    return () => {
      stop();
      audio.removeEventListener("seeked", sync);
      audio.removeEventListener("timeupdate", sync);
      audio.removeEventListener("play", start);
      audio.removeEventListener("pause", pause);
      audio.removeEventListener("ended", reset);
    };
  }, [audioRef]);

  const jump = (event: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio?.duration) return;
    const box = event.currentTarget.getBoundingClientRect();
    audio.currentTime =
      ((event.clientX - box.left) / box.width) * audio.duration;
    setProgress(audio.currentTime / audio.duration);
  };

  const waveform = (
    <div onClick={jump} className="waveform">
      {peaks.map((h, i) => {
        const fill = Math.min(1, Math.max(0, progress * peaks.length - i));
        return (
          <span
            key={i}
            className="bar"
            style={
              {
                height: `${h * 100}%`,
                "--fill": `${fill * 100}%`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );

  return (
    <div
      style={{
        flexDirection: "row",
        display: "flex",
        gap: "0.9rem",
        alignItems: "center",
        width: "100%",
        justifyContent: "space-between",
      }}
    >
      <ControlButton
        active={playing}
        Icon={playing ? Pause : Play}
        onPress={() =>
          audioRef.current?.paused
            ? audioRef.current?.play()
            : audioRef.current?.pause()
        }
      ></ControlButton>
      {waveform}
      <ControlButton
        onPress={() => {
          if (audioRef.current) audioRef.current.currentTime = 0;
        }}
        Icon={RotateCcw}
      ></ControlButton>
    </div>
  );
}
