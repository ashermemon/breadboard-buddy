import { useRef } from "react";
import AudioPlayer from "./audioplayer";

type Props = {
  src: string;
  peaks: number[];
};

export default function TranscriptContainer({ src, peaks }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null);
  return (
    <>
      <p className="chat-text">
        An LED only lets current flow one way. The longer leg is the anode (+).
        The shorter leg is the cathode (−), and it goes toward ground.
      </p>
      <audio ref={audioRef} src={src} autoPlay />
      <AudioPlayer audioRef={audioRef} peaks={peaks} />
      <div className="line"></div>
    </>
  );
}
