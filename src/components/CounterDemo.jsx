import { useState } from "react";

function CounterDemo() {
  const [count, setCount] = useState(0);

  return (
    <div className="counter-demo">
      <div className="counter-display">
        <span className="counter-label">NILAI SAAT INI</span>
        <strong aria-live="polite">{count}</strong>
      </div>
      <div className="counter-actions">
        <button
          className="icon-button"
          type="button"
          aria-label="Kurangi nilai"
          onClick={() => setCount((currentCount) => currentCount - 1)}
        >
          −
        </button>
        <button
          className="reset-button"
          type="button"
          onClick={() => setCount(0)}
        >
          Reset
        </button>
        <button
          className="icon-button icon-button-primary"
          type="button"
          aria-label="Tambah nilai"
          onClick={() => setCount((currentCount) => currentCount + 1)}
        >
          +
        </button>
      </div>
      <p className="code-hint">
        Update aman berdasarkan nilai sebelumnya:{" "}
        <code>setCount(current =&gt; current + 1)</code>
      </p>
    </div>
  );
}

export default CounterDemo;
