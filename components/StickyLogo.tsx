"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useForceVideoPlay } from "@/lib/useForceVideoPlay";

const logoClassName = "logo-glow h-auto w-48 md:w-64 lg:w-72";

const videoProps = {
  autoPlay: true,
  muted: true,
  loop: true,
  playsInline: true,
  preload: "auto" as const,
  controls: false,
  disablePictureInPicture: true,
  disableRemotePlayback: true,
};

export default function StickyLogo() {
  const logoVideoRef = useRef<HTMLVideoElement>(null);

  useForceVideoPlay(logoVideoRef);

  return (
    <div className="sticky-logo pointer-events-none">
      <video
        ref={logoVideoRef}
        {...videoProps}
        aria-label="OUENO"
        className={cn("hero-video hero-logo-video", logoClassName)}
        tabIndex={-1}
      >
        <source src="/assets/oueno-logo.webm" type="video/webm" />
      </video>
    </div>
  );
}