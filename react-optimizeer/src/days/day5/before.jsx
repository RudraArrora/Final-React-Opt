import React, { useRef } from "react";

function RenderCount({ name }) {
  const c = useRef(0);
  c.current++;
  return (
    <span className="badge">
      {name}:{c.current}
    </span>
  );
}

function BigWidget() {
  console.log("You loaded this even after i do not wanted it");
  const start = performance.now(); // a mock heavy object
  while (performance.now() - start < 20) {}
  return <div className="card">BigWidget Loaded</div>;
}

{
  /* */
}
export default function Day5Before() {
  return (
    <div className="card">
      <h3>Day 5 (Before): Big widget loads immediately</h3>
      <RenderCount></RenderCount>
      <hr />
      <BigWidget></BigWidget>
      <div className="small">
        Problem: heavy code runs even if user doesn’t open it.
      </div>
    </div>
  );
}
