"use client";

import { useEffect, type RefObject } from "react";

function prepareVideo(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  video.controls = false;
}

async function tryPlay(video: HTMLVideoElement) {
  prepareVideo(video);

  if (video.readyState < 2) {
    video.load();
  }

  try {
    await video.play();
  } catch {
    // Autoplay policies may block until user gesture — retried on interaction.
  }
}

export function useForceVideoPlay(
  ref: RefObject<HTMLVideoElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    if (!enabled) return;

    const video = ref.current;
    if (!video) return;

    const play = () => {
      void tryPlay(video);
    };

    play();

    video.addEventListener("loadeddata", play);
    video.addEventListener("canplay", play);
    document.addEventListener("visibilitychange", play);
    window.addEventListener("pageshow", play);
    window.addEventListener("touchstart", play, { once: true, passive: true });
    window.addEventListener("click", play, { once: true });

    return () => {
      video.removeEventListener("loadeddata", play);
      video.removeEventListener("canplay", play);
      document.removeEventListener("visibilitychange", play);
      window.removeEventListener("pageshow", play);
    };
  }, [enabled, ref]);
}