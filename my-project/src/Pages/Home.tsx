import Reveal from "../components/Reveal";

export default function Home() {
  return (
    <main className="relative min-h-dvh w-full overflow-hidden bg-[#aaa] font-sans text-black">
      {/* HERO SECTION */}
      <section
        id="home"
        className="relative flex min-h-dvh items-center justify-center overflow-hidden pt-14 pb-[env(safe-area-inset-bottom)]"
      >
        {/* BACKGROUND TEXT */}
        <div className="pointer-events-none absolute left-1/2 top-[22%] z-10 w-full -translate-x-1/2 sm:top-[25%] md:top-[27%]">
          <Reveal direction="left">
            <h1 className="whitespace-nowrap text-center text-[17vw] font-black uppercase leading-none tracking-[-0.09em] text-[#555555]">
              NOBOUND
            </h1>
          </Reveal>
        </div>

        {/* MODEL IMAGE */}
        <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
          <Reveal direction="up" delay={150} className="flex h-full w-full items-center justify-center">
            <img
              src="/images/hero-model.png"
              alt="Fashion Model"
              fetchPriority="high"
              className="h-[110%] w-[150%] object-contain object-center mix-blend-multiply grayscale contrast-125 sm:h-[115%] sm:w-[130%] md:h-[120%] md:w-[110%]"
            />
          </Reveal>
        </div>

        {/* FOREGROUND TEXT */}
        <div className="pointer-events-none absolute left-1/2 top-[22%] z-30 w-full -translate-x-1/2 sm:top-[25%] md:top-[27%]">
          <Reveal direction="right" delay={200}>
            <h2 className="whitespace-nowrap text-center text-[17vw] font-black uppercase leading-none tracking-[-0.09em] text-white/90 mix-blend-screen">
              BOUN
            </h2>
          </Reveal>
        </div>

        {/* CENTER CONTENT */}
        <div className="absolute left-1/2 top-[54%] z-40 w-[180px] -translate-x-1/2 sm:top-[56%] sm:w-[200px] md:top-[58%] md:w-[210px]">
          <Reveal direction="up" delay={450}>
            <div className="text-center">
              <a
                href="#product-1"
                className="inline-block bg-white px-6 py-2 text-[9px] font-bold uppercase tracking-wide transition-all hover:bg-black hover:text-white"
              >
                Explore The Shop
              </a>

              <p className="mt-3 text-[8px] uppercase leading-relaxed text-white/80">
                Discover a new perspective of fashion.
                Express your identity through timeless
                pieces and redefine your own boundaries.
              </p>
            </div>
          </Reveal>
        </div>

        {/* LEFT THUMBNAIL */}
        <Reveal
          direction="left"
          delay={500}
          className="absolute bottom-6 left-4 z-40 w-[64px] sm:bottom-8 sm:left-5 sm:w-[75px] md:left-10 md:w-[100px]"
        >
          <img
            src="/images/model-left.png"
            alt="Fashion Collection"
            loading="lazy"
            className="aspect-square w-full object-cover grayscale"
          />
        </Reveal>

        {/* RIGHT DESCRIPTION */}
        <Reveal
          direction="right"
          delay={500}
          className="absolute bottom-20 right-4 z-40 max-w-[78px] sm:bottom-24 sm:right-5 sm:max-w-[90px] md:right-12 md:max-w-[130px]"
        >
          <div className="text-[7px] uppercase leading-relaxed md:text-[8px]">
            <p className="mb-2 font-bold">Unrestricted Identity</p>
            <p>
              Fashion is not about following boundaries.
              It is about creating your own identity.
            </p>
          </div>
        </Reveal>

        {/* RIGHT THUMBNAIL */}
        <Reveal
          direction="right"
          delay={600}
          className="absolute bottom-6 right-4 z-40 w-[64px] sm:bottom-8 sm:right-5 sm:w-[75px] md:right-10 md:w-[100px]"
        >
          <img
            src="/images/model-right.png"
            alt="Fashion Editorial"
            loading="lazy"
            className="aspect-square w-full object-cover grayscale"
          />
        </Reveal>
      </section>
    </main>
  );
}
