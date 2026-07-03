"use client";

import {
  motion,
  useScroll,
  useTransform,
  type Variants,
} from "framer-motion";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  shouldUseBackgroundVideo,
  shouldUseLogoVideo,
} from "@/lib/device";
import { useForceVideoPlay } from "@/lib/useForceVideoPlay";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 48 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.1,
      delay: 0.4 + i * 0.18,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

const keywords = ["motion art", "magic flow", "ai vibe"];

const logoClassName = "logo-glow h-auto w-48 md:w-64 lg:w-72";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);
  const logoVideoRef = useRef<HTMLVideoElement>(null);

  const [logoIsVideo, setLogoIsVideo] = useState(false);
  const [bgIsVideo, setBgIsVideo] = useState(false);

  useLayoutEffect(() => {
    setLogoIsVideo(shouldUseLogoVideo());
    setBgIsVideo(shouldUseBackgroundVideo());
  }, []);

  useForceVideoPlay(bgVideoRef, bgIsVideo);
  useForceVideoPlay(logoVideoRef, logoIsVideo);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const videoScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const scrollToNext = () => {
    document
      .getElementById("next-section")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-screen w-full overflow-hidden bg-bg-primary"
    >
      <motion.div
        style={{ scale: videoScale }}
        className="absolute inset-0"
      >
        {bgIsVideo ? (
          <video
            ref={bgVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            className="hero-video h-full w-full object-cover"
            aria-hidden="true"
          >
            <source src="/assets/oueno-vibe-hero.mp4" type="video/mp4" />
            <source src="/assets/oueno-vibe-hero.webm" type="video/webm" />
          </video>
        ) : (
          <div className="hero-bg-fallback h-full w-full" aria-hidden="true" />
        )}
      </motion.div>

      <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/85" />
      <div className="grain-overlay pointer-events-none absolute inset-0 z-1" />

      <div className="pointer-events-none absolute inset-0 z-1">
        <div className="absolute top-1/4 -left-32 h-96 w-96 rounded-full bg-accent-cyan/5 blur-[120px]" />
        <div className="absolute right-0 bottom-1/4 h-80 w-80 rounded-full bg-accent-magenta/5 blur-[100px]" />
      </div>

      <motion.div
        custom={0}
        initial="hidden"
        animate="visible"
        variants={fadeUp}
        className="fixed top-6 left-1/2 z-50 -translate-x-1/2 md:top-8"
      >
        {logoIsVideo ? (
          <video
            ref={logoVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            controls={false}
            disablePictureInPicture
            disableRemotePlayback
            aria-label="OUENO"
            className={cn("hero-video", logoClassName)}
          >
            <source src="/assets/oueno-logo.webm" type="video/webm" />
          </video>
        ) : (
          <Image
            src="/assets/oueno_logo.png"
            alt="OUENO"
            width={280}
            height={120}
            priority
            className={cn("logo-fallback-animate", logoClassName)}
          />
        )}
      </motion.div>

      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <motion.h1
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="font-heading max-w-4xl text-3xl leading-[1.1] font-medium tracking-[-0.04em] text-text-primary md:text-5xl lg:text-6xl"
        >
          We summon{" "}
          <span className="chromatic-text bg-linear-to-r from-accent-cyan via-text-primary to-accent-magenta bg-clip-text text-transparent">
            digital rituals
          </span>{" "}
          where sound, code &amp; AI converge
        </motion.h1>

        <motion.div
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {keywords.map((word, index) => (
            <span
              key={word}
              className={cn(
                "font-heading text-sm tracking-[0.2em] uppercase md:text-base",
                index === 0 && "text-accent-cyan",
                index === 1 && "text-accent-magenta",
                index === 2 && "text-accent-green",
              )}
            >
              {word}
            </span>
          ))}
        </motion.div>

        <motion.p
          custom={3}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-6 max-w-xl text-base leading-relaxed text-text-secondary md:text-lg"
        >
          A creative digital studio at the edge of cyber-rave aesthetics —
          immersive, hypnotic, premium.
        </motion.p>

        <motion.div
          custom={4}
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="mt-12"
        >
          <button
            type="button"
            onClick={scrollToNext}
            className={cn(
              "group relative cursor-pointer overflow-hidden rounded-full border border-accent-cyan/30",
              "bg-bg-secondary/40 px-10 py-4 backdrop-blur-sm",
              "font-heading text-sm tracking-[0.15em] text-text-primary uppercase",
              "transition-all duration-500 hover:border-accent-cyan/60 hover:scale-[1.03]",
              "cta-glow",
            )}
          >
            <span className="relative z-10">Enter the Vibe</span>
            <span className="absolute inset-0 bg-linear-to-r from-accent-cyan/0 via-accent-cyan/10 to-accent-magenta/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </button>
        </motion.div>
      </motion.div>

      <motion.button
        type="button"
        onClick={scrollToNext}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="scroll-indicator absolute bottom-8 left-1/2 z-10 -translate-x-1/2 cursor-pointer text-accent-cyan/60 transition-colors hover:text-accent-cyan"
        aria-label="Scroll to next section"
      >
        <ChevronDown className="h-6 w-6" />
      </motion.button>
    </section>
  );
}