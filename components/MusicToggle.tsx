"use client";

import { useEffect, useRef, useState } from "react";

// Put your music file at public/audio/theme.mp3 (or change the path here).
const MUSIC_SRC = "/audio/theme.mp3";
const VOLUME = 0.4; // 0 = silent, 1 = full volume
const STORAGE_KEY = "merch-music-v2"; // set to "off" when a visitor mutes it

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false); // true if the music file can't be loaded

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = VOLUME;

    // If the visitor turned the music off before, leave it off.
    try {
      if (localStorage.getItem(STORAGE_KEY) === "off") return;
    } catch {}

    let cancelled = false;
    let stopListening: (() => void) | undefined;

    // Try to start straight away. Most browsers refuse to play sound before
    // the visitor has clicked or tapped something, so if that happens we
    // start the music at their very first click, tap or keypress instead.
    audio
      .play()
      .then(() => {
        if (!cancelled) setPlaying(true);
      })
      .catch(() => {
        if (cancelled) return;
        const events = ["pointerdown", "pointerup", "click", "keydown", "touchend"];
        const stop = () =>
          events.forEach((e) => window.removeEventListener(e, onFirstInteraction));
        function onFirstInteraction(e: Event) {
          const target = e.target as HTMLElement | null;
          if (target?.closest("[data-music-toggle]")) {
            stop(); // the button handles itself
            return;
          }
          audio!
            .play()
            .then(() => {
              setPlaying(true);
              stop();
            })
            .catch(() => {});
        }
        events.forEach((e) => window.addEventListener(e, onFirstInteraction));
        stopListening = stop;
      });

    return () => {
      cancelled = true;
      stopListening?.();
    };
  }, []);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      setPlaying(false);
      try {
        localStorage.setItem(STORAGE_KEY, "off");
      } catch {}
    } else {
      try {
        await audio.play();
        setPlaying(true);
        try {
          localStorage.removeItem(STORAGE_KEY);
        } catch {}
      } catch {
        // file missing or blocked by the browser: stay off
      }
    }
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        loop
        preload="auto"
        onError={() => {
          setFailed(true);
          console.warn(
            `Music file could not be loaded from ${MUSIC_SRC}. Check that the file exists in the public folder and is a real MP3.`
          );
        }}
      />
      <button
        data-music-toggle
        onClick={toggle}
        aria-label={playing ? "Turn music off" : "Turn music on"}
        aria-pressed={playing}
        title={
          failed
            ? "Music file not found: check public/audio/theme.mp3"
            : playing
            ? "Music: on"
            : "Music: off"
        }
        className={`group relative flex h-9 w-9 items-center justify-center transition-all duration-200 hover:scale-110 ${
          playing ? "text-cyan-accent" : "text-white/90 hover:text-cyan-accent"
        }`}
      >
        {playing && (
          <span className="pointer-events-none absolute inset-0 animate-pulse rounded-full bg-cyan-accent/25 blur-md" />
        )}
        <svg
          className="relative"
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 5 6 9H3v6h3l5 4V5z" />
          {playing ? (
            <>
              <path d="M15.5 8.5a5 5 0 0 1 0 7" />
              <path d="M18.5 5.5a9 9 0 0 1 0 13" />
            </>
          ) : (
            <>
              <path d="M16 9l5 6" />
              <path d="M21 9l-5 6" />
            </>
          )}
        </svg>
      </button>
    </>
  );
}
