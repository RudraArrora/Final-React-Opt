import React, { useRef, useState } from "react";

function RenderCount({ name }) {
  const c = useRef(0);
  c.current++;
  return (
    <span className="badge">
      {name}:{c.current}
    </span>
  );
}

const Child = React.memo(function Child({ label }) {
    console.log("Now i am not re rendering ")
  const start = performance.now();
  while (performance.now() - start < 5) {}
  return (
    <div className="card">
      <div className="row">
        <b>{label}</b>
        <RenderCount name={label}></RenderCount>
      </div>
    </div>
  );
});

export default function Day1After() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h3>Day 1 (After): Children don’t rerender</h3>
      <div className="row">
        <button className="btn" onClick={() => setCount((c) => c + 1)}>
          + Count
        </button>
        <span className="badge">count: {count}</span>
        <RenderCount name="Page" />
      </div>
      <hr />
      <Child label="Card A"></Child>
      <Child label="Card B"></Child>
      <Child label="Card C"></Child>
      <div className="small">Verify: child counters stay stable.</div>
    </div>
  );
}
