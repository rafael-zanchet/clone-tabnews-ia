"use client";

import { useEffect, useState } from "react";

export default function Confetti() {
  const [ConfettiCanvas, setConfettiCanvas] = useState(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    let cancelled = false;
    let idleCallbackId;
    let timeoutId;

    const updateSize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };

    const loadConfetti = () => {
      import("react-confetti").then(({ default: ReactConfetti }) => {
        if (!cancelled) setConfettiCanvas(() => ReactConfetti);
      });
    };

    updateSize();
    window.addEventListener("resize", updateSize);

    if (window.requestIdleCallback) {
      idleCallbackId = window.requestIdleCallback(loadConfetti, {
        timeout: 500,
      });
    } else {
      timeoutId = window.setTimeout(loadConfetti, 250);
    }

    return () => {
      cancelled = true;
      if (idleCallbackId !== undefined) {
        window.cancelIdleCallback(idleCallbackId);
      }
      window.clearTimeout(timeoutId);
      window.removeEventListener("resize", updateSize);
    };
  }, []);

  if (!ConfettiCanvas) return null;

  return (
    <ConfettiCanvas
      width={size.width}
      height={size.height}
      numberOfPieces={240}
      recycle={false}
      tweenDuration={8000}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}
    />
  );
}
