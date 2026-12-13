"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "enn-xmas-preloader-v1";

export default function ChristmasPreloader() {
  const [visible, setVisible] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(STORAGE_KEY) === "1") return;
    } catch {
      /* ignore */
    }

    setVisible(true);
    const done = window.setTimeout(() => {
      setLeaving(true);
      window.setTimeout(() => {
        setVisible(false);
        try {
          window.sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {
          /* ignore */
        }
      }, 480);
    }, 2400);

    return () => window.clearTimeout(done);
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`xmas-preloader${leaving ? " is-leaving" : ""}`}
      role="status"
      aria-live="polite"
      aria-label="Christmas loading"
    >
      <div className="xmas-preloader-glow" aria-hidden="true" />
      <div className="xmas-preloader-card">
        <div className="xmas-preloader-santa-wrap" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="xmas-preloader-santa"
            src="/images/festivals/christmas-santa-peek.png"
            alt=""
            width={220}
            height={180}
            draggable={false}
          />
        </div>

        <div className="xmas-preloader-sack">
          <span className="xmas-preloader-sack-shine" aria-hidden="true" />
          <span className="xmas-preloader-flake xmas-preloader-flake--l" aria-hidden="true" />
          <p className="xmas-preloader-title mb-0">Christmas Loading...</p>
          <span className="xmas-preloader-flake xmas-preloader-flake--r" aria-hidden="true" />
          <div className="xmas-preloader-track" aria-hidden="true">
            <span className="xmas-preloader-fill" />
            <span className="xmas-preloader-tree" />
          </div>
          <span className="xmas-preloader-cord" aria-hidden="true" />
          <span className="xmas-preloader-bell xmas-preloader-bell--l" aria-hidden="true" />
          <span className="xmas-preloader-bell xmas-preloader-bell--r" aria-hidden="true" />
        </div>

        <p className="xmas-preloader-brand mb-0">Education News Network</p>
      </div>
    </div>
  );
}
