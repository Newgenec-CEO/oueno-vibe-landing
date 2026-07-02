import Hero from "@/components/sections/Hero";

export default function Home() {
  return (
    <main className="relative">
      <Hero />

      <section
        id="next-section"
        className="flex min-h-screen items-center justify-center bg-bg-secondary px-6"
      >
        <p className="font-heading text-center text-lg tracking-wide text-text-secondary">
          Next sections coming soon — Sound Design, AI Digital Art, Web Vibe
          Coding, NFT Web3
        </p>
      </section>
    </main>
  );
}