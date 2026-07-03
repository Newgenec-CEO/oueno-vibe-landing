/** Shared props for autoplaying muted background/logo videos. */
export const VIDEO_PROPS = {
  autoPlay: true,
  muted: true,
  loop: true,
  playsInline: true,
  preload: "auto" as const,
  controls: false,
  disablePictureInPicture: true,
  disableRemotePlayback: true,
} as const;