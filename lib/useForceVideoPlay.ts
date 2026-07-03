"use client";

import { useEffect, type RefObject } from "react";

const MIN_ATTEMPT_INTERVAL_MS = 1500;
const MAX_PLAY_ATTEMPTS = 8;
const MAX_ERROR_RELOADS = 1;

type PlayState = {
  isPlaying: boolean;
  gaveUp: boolean;
  playAttempts: number;
  errorReloads: number;
  lastAttemptAt: number;
  playInFlight: boolean;
};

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

function shouldStopRetrying(video: HTMLVideoElement, state: PlayState): boolean {
  if (state.gaveUp || state.isPlaying) return true;

  if (state.playAttempts >= MAX_PLAY_ATTEMPTS) {
    state.gaveUp = true;
    console.warn(
      "[oueno-video] Max play attempts reached:",
      video.currentSrc || video.src,
    );
    return true;
  }

  return false;
}

async function tryPlay(
  video: HTMLVideoElement,
  state: PlayState,
): Promise<boolean> {
  if (state.gaveUp || state.isPlaying || state.playInFlight) {
    return state.isPlaying;
  }

  const now = Date.now();
  if (now - state.lastAttemptAt < MIN_ATTEMPT_INTERVAL_MS) {
    return false;
  }

  if (shouldStopRetrying(video, state)) {
    return false;
  }

  state.lastAttemptAt = now;
  state.playAttempts += 1;
  state.playInFlight = true;

  prepareVideo(video);

  if (!video.paused && !video.ended) {
    state.isPlaying = true;
    state.playInFlight = false;
    return true;
  }

  if (video.readyState < HTMLMediaElement.HAVE_FUTURE_DATA) {
    state.playInFlight = false;
    return false;
  }

  try {
    await video.play();
    state.isPlaying = true;
    return true;
  } catch (error) {
    if (error instanceof DOMException) {
      switch (error.name) {
        case "NotAllowedError":
          break;
        case "AbortError":
          break;
        case "NotSupportedError":
          state.gaveUp = true;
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
  } finally {
    state.playInFlight = false;
  }
}

const GESTURE_EVENTS = ["touchstart", "touchend", "pointerdown", "click"] as const;

export function useForceVideoPlay(ref: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    const state: PlayState = {
      isPlaying: false,
      gaveUp: false,
      playAttempts: 0,
      errorReloads: 0,
      lastAttemptAt: 0,
      playInFlight: false,
    };

    let gestureCleanup: (() => void) | null = null;

    const removeGestureListeners = () => {
      if (!gestureCleanup) return;
      gestureCleanup();
      gestureCleanup = null;
    };

    const addGestureListeners = () => {
      const onGesture = () => {
        void tryPlay(video, state).then((success) => {
          if (success) removeGestureListeners();
        });
      };

      GESTURE_EVENTS.forEach((event) => {
        window.addEventListener(event, onGesture, { passive: true });
      });

      gestureCleanup = () => {
        GESTURE_EVENTS.forEach((event) => {
          window.removeEventListener(event, onGesture);
        });
      };
    };

    const attemptPlay = () => {
      void tryPlay(video, state).then((success) => {
        if (success) removeGestureListeners();
      });
    };

    const onCanPlay = () => {
      if (!state.isPlaying && !state.gaveUp) {
        attemptPlay();
      }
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

      if (state.gaveUp) return;

      if (
        error?.code === MediaError.MEDIA_ERR_SRC_NOT_SUPPORTED ||
        error?.code === MediaError.MEDIA_ERR_DECODE
      ) {
        state.gaveUp = true;
        return;
      }

      if (state.errorReloads >= MAX_ERROR_RELOADS) {
        state.gaveUp = true;
        return;
      }

      state.errorReloads += 1;
      state.lastAttemptAt = 0;

      try {
        video.load();
      } catch (err) {
        state.gaveUp = true;
        console.warn("[oueno-video] Reload failed:", err);
      }
    };

    prepareVideo(video);
    addGestureListeners();
    attemptPlay();

    video.addEventListener("canplay", onCanPlay);
    video.addEventListener("error", onError);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !state.isPlaying && !state.gaveUp) {
          attemptPlay();
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(video);

    const onVisibilityChange = () => {
      if (
        document.visibilityState === "visible" &&
        !state.isPlaying &&
        !state.gaveUp
      ) {
        state.playAttempts = 0;
        state.lastAttemptAt = 0;
        attemptPlay();
      }
    };

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pageshow", onVisibilityChange);

    return () => {
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("error", onError);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pageshow", onVisibilityChange);
      removeGestureListeners();
      observer.disconnect();
    };
  }, [ref]);
}