export function isIOSDevice(): boolean {
  if (typeof navigator === "undefined") return false;

  return (
    /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

export function isSafariBrowser(): boolean {
  if (typeof navigator === "undefined") return false;

  const ua = navigator.userAgent;
  return /Safari/.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|EdgiOS|OPR|Android/.test(ua);
}

export function canPlayWebM(): boolean {
  if (typeof document === "undefined") return false;

  const video = document.createElement("video");
  return !!(
    video.canPlayType('video/webm; codecs="vp9"') ||
    video.canPlayType('video/webm; codecs="vp8"') ||
    video.canPlayType("video/webm")
  );
}

export function canPlayMP4(): boolean {
  if (typeof document === "undefined") return false;

  const video = document.createElement("video");
  return !!video.canPlayType('video/mp4; codecs="avc1.42E01E"');
}

/** WebM alpha is unreliable on iOS and Safari — use PNG fallback there. */
export function shouldUseLogoVideo(): boolean {
  return canPlayWebM() && !isIOSDevice() && !isSafariBrowser();
}

/** Background WebM is unsupported on iOS; MP4 source enables playback when asset exists. */
export function shouldUseBackgroundVideo(): boolean {
  if (isIOSDevice()) return canPlayMP4();
  return canPlayWebM() || canPlayMP4();
}