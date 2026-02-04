import React from "react";

function Buttons({onIncrease,onDecrease,onReset}) {
  return (
    <div className="buttons">
      <button className="btn decrease" onClick={onDecrease}>
        <span className="icon">−</span>
        <span className="text">Decrease</span>
      </button>

      <button className="btn reset" onClick={onReset}>
        <span className="icon">↻</span>
        <span className="text">Reset</span>
      </button>

      <button className="btn increase" onClick={onIncrease}>
        <span className="icon">+</span>
        <span className="text">Increase</span>
      </button>
    </div>
  );
}

export default Buttons;
