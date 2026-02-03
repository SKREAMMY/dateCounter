import React, { useState } from "react";

function Counter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState(0);
  const [baseDate] = useState(new Date()); // original date

  // Calculate resulting date based on count
  const resultDate = new Date(baseDate.getTime() + count * 24 * 60 * 60 * 1000);
  const now = new Date();

  // Decide message
  const dateMessage =
    count === 0
      ? `Current date is ${baseDate.toLocaleString()}`
      : resultDate < now
        ? `Previous date is ${resultDate.toLocaleString()}`
        : `Upcoming date is ${resultDate.toLocaleString()}`;

  return (
    <>
      <div className="stepWrapper">
        <label>Step:</label>
        <button onClick={() => setStep((s) => s - 1)}>-</button>
        <span>{step}</span>
        <button onClick={() => setStep((s) => s + 1)}>+</button>
      </div>

      <div className="countWrapper">
        <label>Count:</label>
        <button onClick={() => setCount((c) => c - step)}>-</button>
        <span>{count}</span>
        <button onClick={() => setCount((c) => c + step)}>+</button>
      </div>

      <div className="dateCounterWrapper">
        <p>{dateMessage}</p>
      </div>
    </>
  );
}

export default Counter;
