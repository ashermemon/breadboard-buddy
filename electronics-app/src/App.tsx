import { useState, useRef, useEffect, Suspense } from "react";
import gsap from "gsap";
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
  Lightbulb,
  Camera,
} from "lucide-react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";

import { Environment, OrbitControls, useGLTF } from "@react-three/drei";
import TopBar from "./components/topbar";
import BottomBar from "./components/bottombar";
import ControlButton from "./components/controlbutton";
import MaterialTag from "./components/materialtag";
import StepLabel from "./components/steplabel";
import AudioPlayer from "./components/audioplayer";
import { getPeaks } from "./utils/getPeaks";

useGLTF.preload("/models/placeholder-models/scene.gltf");

function BreadBoard() {
  const { scene } = useGLTF("/models/placeholder-models/scene.gltf");

  return <primitive object={scene} scale={1} position={[0, 0, 0]} />;
}

function SpinningBox() {
  const meshRef = useRef<Mesh>(null);

  useFrame((_state, delta) => {
    if (!meshRef.current) return;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[1.5, 1.5, 1.5]} />
      <meshStandardMaterial color="royalblue" />
    </mesh>
  );
}

const cam_pos: [number, number, number] = [-1, 2, 0.1];
const cam_look: [number, number, number] = [0, 0, 0];

function CameraController({ trigger }: { trigger: number }) {
  const camera = useThree((state) => state.camera);
  const controls = useThree((state) => state.controls) as any;

  useEffect(() => {
    if (trigger === 0 || !controls) return;
    controls.enabled = false;
    gsap.to(camera.position, {
      x: cam_pos[0],
      y: cam_pos[1],
      z: cam_pos[2],
      duration: 1,
      ease: "power2.inOut",
    });
    gsap.to(controls.target, {
      x: cam_look[0],
      y: cam_look[1],
      z: cam_look[2],
      duration: 1,
      ease: "power2.inOut",
      onUpdate: () => controls.update(),
      onComplete: () => {
        controls.enabled = true;
      },
    });
  }, [trigger]);

  return null;
}

function App() {
  const [filled, setFilled] = useState(0);
  const [streak, setStreak] = useState(0);
  const [showLabels, setShowLabels] = useState(false);
  const [flowVisible, setFlowVisible] = useState(false);
  const [resetCount, setResetCount] = useState(0);

  const audioRef = useRef<HTMLAudioElement>(null);
  const [peaks, setPeaks] = useState<number[]>([]);
  const [src, setSrc] = useState("");

  // TEMP: local test clip instead of ElevenLabs. Swap back to /api/tts later.
  async function speak(_text: string) {
    const res = await fetch("/test-audio/sample.wav");
    const data = await res.arrayBuffer();
    setPeaks(await getPeaks(data));
    setSrc(URL.createObjectURL(new Blob([data], { type: "audio/wav" })));
  }

  useEffect(() => {
    speak("test");
  }, []);

  return (
    <div className="background">
      <TopBar setFilled={setFilled} filled={filled} streak={streak}></TopBar>
      <div className="main-section">
        <div className="canvas-section">
          <Canvas
            camera={{
              near: 0.01,
              far: 10,
              position: cam_pos,
            }}
          >
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1} />
            {/* <SpinningBox /> */}
            <Suspense fallback={null}>
              <BreadBoard />
              <Environment preset="warehouse" />
            </Suspense>
            <CameraController trigger={resetCount} />
            <OrbitControls
              target={cam_look}
              minDistance={0.09}
              maxDistance={0.15}
              makeDefault
            />
          </Canvas>
          <div className="canvas-overlay">
            <div className="overlay-top">
              <StepLabel step={4} text="Connect the LED"></StepLabel>
              <div className="material-tags">
                <MaterialTag
                  text={"Red LED"}
                  quantity={1}
                  element="wokwi-led"
                  elementProps={{ color: "red" }}
                ></MaterialTag>
              </div>
            </div>
            <div className="action-btn-container">
              <ControlButton
                onPress={() => setResetCount((c) => c + 1)}
                Icon={Camera}
              ></ControlButton>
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
          <h2 style={{ margin: 0, padding: 0 }}>Chat and Transcript</h2>
          <p className="chat-text">
            An LED only lets current flow one way. The longer leg is the anode
            (+). The shorter leg is the cathode (−), and it goes toward ground.
          </p>
          <audio ref={audioRef} src={src} autoPlay />
          <AudioPlayer audioRef={audioRef} peaks={peaks}></AudioPlayer>
          <div className={"line"}></div>
        </div>
      </div>
      <BottomBar></BottomBar>
    </div>
  );
}

export default App;
