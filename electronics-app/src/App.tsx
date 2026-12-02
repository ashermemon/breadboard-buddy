import { useState, useRef } from "react";
import type { Mesh } from "three";
import FragmentedProgressBar from "./components/fragmentedprogbar";
import { X, Flame } from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";

import { OrbitControls } from "@react-three/drei";

function SpinningBox() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_state, delta) => {
    if (!meshRef.current) return;
    // meshRef.current.rotation.x += delta;
    // meshRef.current.rotation.y += delta * 0.5;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color="royalblue" />
    </mesh>
  );
}

function App() {
  const [filled, setFilled] = useState(0);
  const [streak] = useState(0);

  return (
    <div className="background">
      <div className="top-bar">
        <button className="x-btn">
          <X size={25} strokeWidth={2.5} color="var(--graphite)" />
        </button>
        <FragmentedProgressBar
          steps={10}
          setFilled={setFilled}
          filled={filled}
        ></FragmentedProgressBar>
        <button className="x-btn" style={{ gap: 10 }}>
          <Flame
            size={25}
            strokeWidth={2.5}
            color="var(--orange)"
            fill="var(--coral)"
          />
          <h2 className="streak-text">{streak}</h2>
        </button>
      </div>
      <div className="main-section">
        <div className="canvas-section">
          <Canvas>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            <SpinningBox />
            <OrbitControls />
          </Canvas>
        </div>
        <div className="chat-section">
          <h2>BreadBoard Buddy</h2>
        </div>
      </div>
      <div className="bottom-bar">
        <div>
          <h2 className="text">You are correct!</h2>
          <p className="text">
            The shorter leg of the LED is known as the cathode!
          </p>
        </div>
        <button className="elevated-btn">{`Continue→`}</button>
      </div>
    </div>
  );
}

export default App;
