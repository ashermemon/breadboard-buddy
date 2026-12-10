import React from "react";
import ControlButton from "./controlbutton";
import {
  ArrowBigRight,
  ArrowUp,
  CornerDownLeft,
  Mic,
  Send,
  SendHorizonal,
} from "lucide-react";

type Props = {};

export default function Chatbox({}: Props) {
  return (
    <div
      style={{
        flexDirection: "row",
        display: "flex",
        gap: "0.95rem",
        alignItems: "flex-start",
        width: "100%",
        justifyContent: "space-between",
      }}
    >
      <div className="input-wrap">
        <input placeholder="Ask a question" className="input-bar" />
        <button className="input-mic-btn" aria-label="Dictate">
          <Mic size={22} strokeWidth={2.5} color="var(--pebble)" />
        </button>
      </div>
      <ControlButton
        darkColor
        onPress={() => {}}
        Icon={ArrowBigRight}
      ></ControlButton>
    </div>
  );
}
