import React from "react";

type Props = {
  step: number;
  text: string;
};

export default function StepLabel({ step, text }: Props) {
  return (
    <div className={`elevated-btn action-btn step-label`}>
      <h1 color="var(--aquadarker)">{step}</h1>
      <p color="var(--graphite)">{text}</p>
    </div>
  );
}
