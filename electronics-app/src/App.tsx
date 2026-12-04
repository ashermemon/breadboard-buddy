import { useState, useRef, Suspense } from "react";
import { LineLoop, type Mesh } from "three";
import FragmentedProgressBar from "./components/fragmentedprogbar";
import {
  X,
  Flame,
  Zap,
  Cpu,
  Tag,
  ListRestart,
  ArrowDownCircle,
  RotateCcw,
} from "lucide-react";
import { Canvas, useFrame } from "@react-three/fiber";

import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import TopBar from "./components/topbar";
import BottomBar from "./components/bottombar";
import ControlButton from "./components/controlbutton";

useGLTF.preload("/models/placeholder-models/scene.gltf");

function BreadBoard() {
  const { scene } = useGLTF("/models/placeholder-models/scene.gltf");

  return <primitive object={scene} scale={1} position={[0, 0, 0]} />;
}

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
  const [streak, setStreak] = useState(0);
  const [showLabels, setShowLabels] = useState(false);
  const [flowVisible, setFlowVisible] = useState(false);

  return (
    <div className="background">
      <TopBar setFilled={setFilled} filled={filled} streak={streak}></TopBar>
      <div className="main-section">
        <div className="canvas-section">
          <Canvas camera={{ near: 0.01, far: 10 }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            {/* <SpinningBox /> */}
            <Suspense fallback={null}>
              <BreadBoard />
              <Environment preset="warehouse" />
            </Suspense>
            <OrbitControls minDistance={0.09} maxDistance={0.15} />
          </Canvas>
          <div className="canvas-overlay">
            <div className="action-btn-container">
              <ControlButton Icon={RotateCcw}></ControlButton>
              <ControlButton
                active={showLabels}
                onPress={() => setShowLabels((prev) => !prev)}
                Icon={Tag}
              ></ControlButton>
              <ControlButton
                active={flowVisible}
                onPress={() => setFlowVisible((prev) => !prev)}
                Icon={Zap}
              ></ControlButton>
            </div>
          </div>
        </div>
        <div className="chat-section">
          <h2>BreadBoard Buddy</h2>
        </div>
      </div>
      <BottomBar></BottomBar>
    </div>
  );
}

export default App;
