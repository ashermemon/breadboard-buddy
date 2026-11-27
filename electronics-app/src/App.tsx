import { useState } from "react";
import FragmentedProgressBar from "./components/fragmentedprogbar";
import { X, Flame } from "lucide-react";

function App() {
  const [filled, setFilled] = useState(0);
  const [streak, setStreak] = useState(0);
  return (
    <div className="background">
      <div className="topbar">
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
      <h2 className="text">BreadBoard Buddy</h2>
      <p>MVP</p>
    </div>
  );
}

export default App;
