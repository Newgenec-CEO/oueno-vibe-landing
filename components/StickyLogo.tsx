"use client";

import { useRef } from "react";
import { ASSETS } from "@/lib/assets";
import { cn } from "@/lib/utils";
import { useForceVideoPlay } from "@/lib/useForceVideoPlay";
import { VIDEO_PROPS } from "@/lib/video";

const logoClassName = "logo-glow h-auto w-48 md:w-64 lg:w-72";

export default function StickyLogo() {
  const logoVideoRef = useRef<HTMLVideoElement>(null);

  useForceVideoPlay(logoVideoRef);

  return (
    <div className="sticky-logo pointer-events-none">
      <video
        ref={logoVideoRef}
        src={ASSETS.logoVideo}
        {...VIDEO_PROPS}
        aria-label="OUENO"
        className={cn("hero-video hero-logo-video", logoClassName)}
        tabIndex={-1}
      />
    </div>
  );
}