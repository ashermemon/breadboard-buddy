import React from "react";
import FragmentedProgressBar from "./fragmentedprogbar";
import { Flame, X } from "lucide-react";

type Props = {
  streak: number;
  filled: number;
  setFilled: React.Dispatch<React.SetStateAction<number>>;
};

export default function TopBar({ setFilled, streak, filled }: Props) {
  return (
    <div className="top-bar">
      <button className="x-btn">
        <X size={25} strokeWidth={2.5} color="var(--graphite)" />
      </button>
      <FragmentedProgressBar
        steps={10}
        setFilled={setFilled}
        filled={filled}
      ></FragmentedProgressBar>
      <button className="x-btn" style={{ gap: "0.6rem" }}>
        <Flame
          size={25}
          strokeWidth={2.5}
          color="var(--orange)"
          fill="var(--coral)"
        />
        <h2 className="streak-text">{streak}</h2>
      </button>
    </div>
  );
}
