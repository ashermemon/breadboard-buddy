import type { LucideIcon } from "lucide-react";
import React from "react";

type Props = {
  Icon: LucideIcon;
};

export default function materialtag({ Icon }: Props) {
  return (
    <div
      className={`elevated-btn action-btn active`}
      style={{ aspectRatio: 2 }}
    >
      <Icon size={22} strokeWidth={2.5} color={"var(--aquadark)"}></Icon>
    </div>
  );
}
