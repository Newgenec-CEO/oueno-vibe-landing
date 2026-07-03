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

async function tryPlay(video: HTMLVideoElement): Promise<boolean> {
  prepareVideo(video);

  if (video.error) {
    try {
      video.load();
    } catch (err) {
      console.warn("[oueno-video] Reload after media error failed:", err);
      return false;
    }
  }

  if (video.readyState < HTMLMediaElement.HAVE_CURRENT_DATA) {
    try {
      video.load();
    } catch {
      // Source may still be buffering.
    }
  }

  if (!video.paused && !video.ended) {
    return true;
  }

  try {
    await video.play();
    return true;
  } catch (error) {
    if (error instanceof DOMException) {
      switch (error.name) {
        case "NotAllowedError":
          // Autoplay policy — retry on user gesture.
          break;
        case "AbortError":
          // Interrupted by new load — safe to retry.
          break;
        case "NotSupportedError":
          console.warn(
            "[oueno-video] Format not supported:",
            video.currentSrc || video.src,
          );
          break;
        default:
          console.warn(
            "[oueno-video] play() failed:",
            error.name,
            error.message,
          );
      }
    } else {
      console.warn("[oueno-video] Unexpected play error:", error);
    }
    return false;
  }
}

const GESTURE_EVENTS = ["touchstart", "touchend", "pointerdown", "click"] as const;

const MEDIA_EVENTS = [
  "loadedmetadata",
  "loadeddata",
  "canplay",
  "canplaythrough",
] as const;

export function useForceVideoPlay(ref: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    let gestureCleanup: (() => void) | null = null;

    const attemptPlay = () => {
      void tryPlay(video).then((success) => {
        if (success && gestureCleanup) {
          gestureCleanup();
          gestureCleanup = null;
        }
      });
    };

    const onGesture = () => attemptPlay();

    const removeGestureListeners = () => {
      GESTURE_EVENTS.forEach((event) => {
        window.removeEventListener(event, onGesture);
      });
    };

    const addGestureListeners = () => {
      GESTURE_EVENTS.forEach((event) => {
        window.addEventListener(event, onGesture, { passive: true });
      });
      gestureCleanup = removeGestureListeners;
    };

    const onError = () => {
      const { error } = video;
      if (error) {
        console.warn(
          "[oueno-video] Media error:",
          error.code,
          error.message,
          video.currentSrc || video.src,
        );
      }
      attemptPlay();
    };

    addGestureListeners();
    attemptPlay();

    MEDIA_EVENTS.forEach((event) => video.addEventListener(event, attemptPlay));
    video.addEventListener("error", onError);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            attemptPlay();
          }
        });
      },
      { threshold: 0.01, rootMargin: "50px" },
    );

    observer.observe(video);

    document.addEventListener("visibilitychange", attemptPlay);
    window.addEventListener("pageshow", attemptPlay);
    window.addEventListener("scroll", attemptPlay, { passive: true });

    return () => {
      MEDIA_EVENTS.forEach((event) =>
        video.removeEventListener(event, attemptPlay),
      );
      video.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", attemptPlay);
      window.removeEventListener("pageshow", attemptPlay);
      window.removeEventListener("scroll", attemptPlay);
      gestureCleanup?.();
      observer.disconnect();
    };
  }, [ref]);
}