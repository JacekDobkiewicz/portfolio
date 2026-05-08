export default function HomePage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/10 via-black to-black" />

        <div className="relative z-10 max-w-5xl px-6 text-center">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
            Full Stack Developer • Freediver • Creator
          </p>

          <h1 className="text-6xl font-bold leading-tight md:text-8xl">
            Building modern web experiences inspired by the ocean.
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-zinc-400">
            MERN stack, Next.js, TypeScript and cinematic underwater storytelling.
          </p>

          <div className="mt-10 flex justify-center gap-4">
            <button className="rounded-full bg-white px-6 py-3 text-black transition hover:scale-105">
              View Projects
            </button>

            <button className="rounded-full border border-white/20 px-6 py-3 backdrop-blur-md transition hover:bg-white/10">
              Watch Videos
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}