import React from "react";

type Props = {};

export default function BottomBar({}: Props) {
  return (
    <div className="bottom-bar">
      <div>
        <h2 className="text">You are correct!</h2>
        <p className="text">
          The shorter leg of the LED is known as the cathode!
        </p>
      </div>
      <button className="elevated-btn">{`Continue→`}</button>
    </div>
  );
}
