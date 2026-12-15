"use client";

import { useEffect } from "react";

export default function SizeChartModal({
  image,
  open,
  onClose,
}: {
  image: string;
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[1100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Size chart"
    >
      <div
        className="relative max-h-[90vh] w-full max-w-[720px] overflow-auto rounded-[16px] border border-cyan-accent/50 bg-space-card p-5 shadow-[0_0_50px_rgba(57,255,136,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close size chart"
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-[18px] text-white transition hover:text-cyan-accent"
        >
          ✕
        </button>
        <p className="mb-4 text-[16px] font-bold tracking-[1px] text-white">
          SIZE CHART
        </p>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={image} alt="Size chart" className="h-auto w-full rounded-[8px]" />
      </div>
    </div>
  );
}
