'use client';

import React, { useEffect, useState } from 'react';

export const MetroLoader: React.FC = () => {
  const [fading, setFading] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 480);
    const doneTimer = setTimeout(() => setDone(true), 820);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-[120] flex flex-col items-center justify-center gap-4 bg-[var(--bg)] text-[var(--ink)] transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="text-2xl font-extralight tracking-tight">faturnangin</div>
      <div className="metro-progress-dots" role="status" aria-label="Loading">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
    </div>
  );
};
