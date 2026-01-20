import React, { Suspense, useState } from "react";

const BigWidget = React.lazy(() => import("./BigWidget")); // for now this line would not be executed

export default function Day5After() {
  const [open, setOpen] = useState(false);

  return (
    <div className="card">
      <h3>Day 5 (After): Lazy load only when needed</h3>
      <button className="btn" onClick={() => setOpen(true)}>
        Open Big Widget
      </button>
      <hr />

      {open ? (
        <Suspense fallback={<div className="badge">Loading .......</div>}>
          <BigWidget></BigWidget>
        </Suspense>
      ) : (
        <div className="small">Verify: BigWiget runs only after click </div>
      )}
    </div>
  );
}
