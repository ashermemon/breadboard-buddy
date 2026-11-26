import { useState } from "react";
import FragmentedProgressBar from "./components/fragmentedprogbar";

function App() {
  const [filled, setFilled] = useState(0);
  return (
    <div className="background">
      <div className="topbar">
        <FragmentedProgressBar
          steps={50}
          setFilled={setFilled}
          filled={filled}
        ></FragmentedProgressBar>
      </div>
      <h2 className="text">BreadBoard Buddy</h2>
      <p>MVP</p>
    </div>
  );
}

export default App;
