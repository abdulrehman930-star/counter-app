import { useState } from "react";
import "./Counter.css"; 
export default function Counter() {
  const [count, setCount] = useState(0);
  const increment = () => setCount(c => c + 1);
  const decrement = () => setCount(c => c - 1);
  const reset = () => setCount(0);
  return (
    <div className="wrapper">
      <div className="container">
        <h2 className="heading">React Counter</h2>
        <div className="display">{count}</div>
        <div className="buttons">
          <button className="btn" onClick={decrement}>−</button>
          <button className="btn reset" onClick={reset}>Reset</button>
          <button className="btn" onClick={increment}>+</button>
        </div>
      </div>
    </div>
  );
}
