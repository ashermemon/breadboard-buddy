import type { LucideIcon } from "lucide-react";

type Props = {
  Icon: LucideIcon;
  active?: boolean;
  onPress?: () => void;
  darkColor?: boolean;
};

export default function ControlButton(props: Props) {
  return (
    <button
      className={`elevated-btn action-btn ${props.active ? "active" : ""} ${
        props.darkColor ? "dark-color-btn" : ""
      }`}
      onClick={props.onPress}
    >
      <props.Icon
        size={22}
        strokeWidth={2.5}
        fill={props.darkColor ? "var(--white)" : "none"}
        color={
          props.darkColor
            ? "var(--white)"
            : props.active
              ? "var(--aquadark)"
              : "var(--graphite)"
        }
      ></props.Icon>
    </button>
  );
}
