import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0); // time in seconds
  const intervalRef = useRef(null);

  // Start Timer
  const handleStart = () => {
    if (intervalRef.current !== null) return; // prevent multiple intervals

    intervalRef.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  // Pause Timer
  const handlePause = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  // Reset Timer
  const handleReset = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setTime(0);
  };

  return (
    <div className="container">
      <h1>Stopwatch</h1>

      <h2 className="time">{time}s</h2>

      <div className="buttons">
        <button onClick={handleStart}>Start</button>
        <button onClick={handlePause}>Pause</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

export default App;