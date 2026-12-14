"use client";

import dynamic from "next/dynamic";

/* La scène WebGL lit window/document : elle n'est rendue que dans le navigateur. */
const SpaceScene = dynamic(() => import("./SpaceScene"), { ssr: false });

export function SpaceBackground() {
  return (
    <div className="space" aria-hidden="true">
      <div className="space__fallback" />
      <SpaceScene />
      <div className="space__veil" />
    </div>
  );
}
