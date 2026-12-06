import React, { useState } from "react";
import ControlButton from "./controlbutton";
import { Pause, Play, RotateCcw } from "lucide-react";

type Props = {};

export default function AudioPlayer({}: Props) {
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);

  function resetPlayer() {
    setTime(0);
  }

  return (
    <div style={{ flexDirection: "row", display: "flex" }}>
      <ControlButton
        active={playing}
        Icon={playing ? Pause : Play}
        onPress={() => setPlaying((prev: boolean) => !prev)}
      ></ControlButton>
      <WaveForm></WaveForm>
      <ControlButton onPress={resetPlayer} Icon={RotateCcw}></ControlButton>
    </div>
  );
}

function WaveForm() {
  return <div className="waveform"></div>;
}
