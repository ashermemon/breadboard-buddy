import { createElement } from "react";
import "@wokwi/elements";

type Props = {
  element: string;
  elementProps?: Record<string, string>;
  text: string;
  quantity: number;
};

export default function MaterialTag({
  quantity,
  element,
  elementProps,
  text,
}: Props) {
  return (
    <div className={`elevated-btn action-btn active material-tag`}>
      <div
        style={{
          backgroundColor: "var(--cloud)",
          height: "90%",
          aspectRatio: 1,
          borderRadius: "var(--radius-xs)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        {createElement(element, { ...elementProps, style: { zoom: 0.95 } })}
      </div>
      <div
        style={{
          flexDirection: "column",
          gap: ".3rem",
          display: "flex",
        }}
      >
        <h3
          style={{
            margin: 0,
            padding: 0,
            lineHeight: 1,
            color: "var(--black)",
          }}
        >
          {quantity + "x"}
        </h3>
        <h6
          style={{
            margin: 0,
            padding: 0,
            lineHeight: 1,
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </h6>
      </div>
    </div>
  );
}
