"use client";

import { useEffect, type RefObject } from "react";

function prepareVideo(video: HTMLVideoElement) {
  video.muted = true;
  video.defaultMuted = true;
  video.playsInline = true;
  video.autoplay = true;
  video.loop = true;
  video.controls = false;
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("webkit-playsinline", "");
  video.setAttribute("x-webkit-airplay", "deny");
  video.removeAttribute("controls");
}

async function tryPlay(video: HTMLVideoElement) {
  prepareVideo(video);

  if (video.readyState < 2) {
    video.load();
  }

  if (!video.paused) return;

  try {
    await video.play();
  } catch {
    // Autoplay policies may block until user gesture — retried on interaction.
  }
}

export function useForceVideoPlay(ref: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const play = () => {
      void tryPlay(video);
    };

    play();

    const mediaEvents = [
      "loadedmetadata",
      "loadeddata",
      "canplay",
      "canplaythrough",
    ] as const;

    mediaEvents.forEach((event) => video.addEventListener(event, play));

    document.addEventListener("visibilitychange", play);
    window.addEventListener("pageshow", play);
    window.addEventListener("scroll", play, { passive: true });
    window.addEventListener("touchstart", play, { passive: true });
    window.addEventListener("touchend", play, { passive: true });
    window.addEventListener("pointerdown", play, { passive: true });
    window.addEventListener("click", play);

    return () => {
      mediaEvents.forEach((event) => video.removeEventListener(event, play));
      document.removeEventListener("visibilitychange", play);
      window.removeEventListener("pageshow", play);
      window.removeEventListener("scroll", play);
      window.removeEventListener("touchstart", play);
      window.removeEventListener("touchend", play);
      window.removeEventListener("pointerdown", play);
      window.removeEventListener("click", play);
    };
  }, [ref]);
}