import type { LucideIcon } from "lucide-react";

type Props = {
  Icon: LucideIcon;
  active?: boolean;
  onPress?: () => void;
};

export default function ControlButton(props: Props) {
  return (
    <button
      className={`elevated-btn action-btn ${props.active ? "active" : ""}`}
      onClick={props.onPress}
    >
      <props.Icon
        size={22}
        strokeWidth={2.5}
        color={props.active ? "var(--aquadark)" : "var(--graphite)"}
      ></props.Icon>
    </button>
  );
}
