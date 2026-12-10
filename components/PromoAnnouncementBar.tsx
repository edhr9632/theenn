"use client";

import { useEffect, useState } from "react";

const GALLERY_ITEMS = [
  {
    text: "Relive Education Today summits and conference moments — browse the Event Gallery for 2026.",
    href: "https://www.educationtoday.co/events/gallery/2026",
  },
] as const;

export default function PromoAnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const item = GALLERY_ITEMS[index];

  useEffect(() => {
    if (paused || GALLERY_ITEMS.length < 2) return;
    const timer = window.setInterval(() => {
      setIndex((current) => (current + 1) % GALLERY_ITEMS.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section
      className="promo-announcement-bar"
      aria-label="Event Gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="container-fluid px-3 px-lg-4">
        <div className="promo-announcement-inner d-flex flex-wrap align-items-center justify-content-between gap-2 py-2">
          <div className="promo-announcement-copy d-flex align-items-center gap-2 gap-md-3 min-w-0">
            <span className="promo-announcement-icon flex-shrink-0" aria-hidden="true">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M6.002 5.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0" />
                <path d="M2.002 1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2zm12 1a1 1 0 0 1 1 1v6.5l-3.777-1.947a.5.5 0 0 0-.577.093l-3.71 3.71-2.66-1.772a.5.5 0 0 0-.63.062L1.002 12V3a1 1 0 0 1 1-1z" />
              </svg>
            </span>
            <span className="promo-announcement-badge">EVENT GALLERY</span>
            <div className="promo-announcement-slide" aria-live="polite">
              <p key={item.href} className="promo-announcement-text mb-0">
                {item.text}
              </p>
            </div>
          </div>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="promo-announcement-cta flex-shrink-0"
          >
            VIEW ET GALLERY <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
