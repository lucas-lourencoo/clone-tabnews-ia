"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Decorative, so it stays out of the initial bundle and loads after hydration.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export function Confetti() {
  // The window size is only known in the browser, so nothing renders on the server.
  const [size, setSize] = useState<{ width: number; height: number }>();
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;

    const updateSize = () =>
      setSize({ width: window.innerWidth, height: window.innerHeight });

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [done]);

  // Unmounting at the end frees the full-screen canvas.
  if (!size || done) return null;

  return (
    <ReactConfetti
      width={size.width}
      height={size.height}
      numberOfPieces={400}
      recycle={false}
      onConfettiComplete={() => setDone(true)}
      style={{ position: "fixed" }}
      aria-hidden
    />
  );
}
