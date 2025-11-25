
import { useState } from "react";
import { useEventListener } from "../hooks/useEventListener";

export default function EventDemo() {
  const [clicks, setClicks] = useState(0);
  const [showKey, setShowKey] = useState(false);
  const [lastKey, setLastKey] = useState(null);

  useEventListener(window, "click", () => setClicks((c) => c + 1));

  useEventListener(window, "keydown", (e) => {
    if (showKey) setLastKey(e.key);
  });

  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>Лічильник кліків</h2>
      <p>Кліків по window: {clicks}</p>

      <label>
        <input
          type="checkbox"
          checked={showKey}
          onChange={(e) => setShowKey(e.target.checked)}
        />
        Показувати останню клавішу
      </label>

      {showKey && <p>Остання клавіша: {lastKey}</p>}
    </div>
  );
}
