"use client";

import { CSSProperties, Suspense, ViewTransition } from "react";

/** Add your relevant code here for the issue to reproduce */
export default function Home() {
  return (
    <ViewTransition>
      <div style={{ "--a": "0px" } as CSSProperties}>
        <div style={{ "--b": "0px" } as CSSProperties}>test</div>
        <ViewTransition>
          <Suspense>
            <div
              style={{ "--c": "calc(var(--a) + var(--b))" } as CSSProperties}
            >
              test
            </div>
          </Suspense>
        </ViewTransition>
        {/* trigger intentional hydration mismatch to identify  */}
        {Math.random()}
      </div>
    </ViewTransition>
  );
}
