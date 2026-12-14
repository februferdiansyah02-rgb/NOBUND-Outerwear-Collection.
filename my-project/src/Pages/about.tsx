import Reveal from "../components/Reveal";

const images = [
  "/images/model-left.png",
  "/images/model-right.png",
  "/images/model-1.jpeg",
  "/images/modei-2.jpeg",
  "/images/model-3.jpeg",
  "/images/hero-model.png",
];

export default function About() {
  return (
    <section id="about" className="relative min-h-dvh w-full overflow-hidden bg-[#191919] pb-[env(safe-area-inset-bottom)] text-white">
      {/* HEADER */}
      <header className="flex items-start justify-between px-5 py-5 sm:px-6 md:px-12">
        <Reveal direction="left">
          <div className="flex items-center gap-2">
            <img src="/images/model-1.jpeg" className="h-9 w-9 object-cover grayscale" />
            <img src="/images/model-right.png" className="h-9 w-9 object-cover grayscale" />
            <span className="ml-2 text-[7px] font-bold tracking-widest">NOBUND</span>
          </div>
        </Reveal>

        <Reveal direction="right" delay={100} className="hidden md:block">
          <div className="flex gap-20 text-[7px] uppercase leading-tight tracking-wider">
            <p>
              Conceptualized
              <br />
              For Structured
              <br />
              Outerwear
            </p>
            <p>
              Uniform
              <br />
              Republic
              <br />
              Trends
            </p>
          </div>
        </Reveal>
      </header>

      {/* MAIN CONTENT */}
      <main className="mx-auto flex min-h-[65vh] max-w-5xl flex-col items-center justify-center px-5 pb-24 pt-12 sm:pb-28 sm:pt-16">
        <div className="text-center text-[clamp(22px,6vw,55px)] font-light leading-[0.95] tracking-[-0.055em]">
          <Reveal direction="left">
            <p>we turn oversized</p>
          </Reveal>

          <Reveal direction="right" delay={80}>
            <div className="flex items-center justify-center gap-2 sm:gap-4">
              <span>silhouettes into</span>
              <img src="/images/modei-2.jpeg" loading="lazy" className="h-9 w-8 object-cover grayscale sm:h-12 sm:w-10 md:h-14 md:w-12" />
            </div>
          </Reveal>

          <Reveal direction="left" delay={160}>
            <p>structured statements</p>
          </Reveal>
          <Reveal direction="right" delay={220}>
            <p>that never repeat the</p>
          </Reveal>
          <Reveal direction="left" delay={280}>
            <p>same shape twice. every</p>
          </Reveal>
          <Reveal direction="right" delay={340}>
            <p>piece starts with a raw</p>
          </Reveal>
          <Reveal direction="left" delay={400}>
            <p>concept before the fabric and</p>
          </Reveal>
          <Reveal direction="right" delay={460}>
            <p>cut crafted to stand far apart</p>
          </Reveal>
          <Reveal direction="left" delay={520}>
            <p>from generic streetwear</p>
          </Reveal>
        </div>

        {/* DESCRIPTION */}
        <Reveal direction="up" delay={600}>
          <div className="mt-10 text-center text-[7px] uppercase leading-[1.6] tracking-wider text-white/70 sm:mt-16">
            <p>Outerwear Design</p>
            <p>Structured Volume</p>
            <p>Limited Production</p>
            <p>Concept Direction</p>
          </div>
        </Reveal>
      </main>

      {/* BOTTOM IMAGE GALLERY */}
      <div className="absolute bottom-5 left-0 flex w-full items-end justify-between px-3 sm:bottom-7 sm:px-4 md:px-6">
        <Reveal direction="left" delay={200}>
          <img src={images[3]} loading="lazy" className="h-9 w-12 object-cover grayscale sm:h-10 sm:w-16 md:h-12 md:w-[75px]" />
        </Reveal>
        <Reveal direction="up" delay={300}>
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
            <img src={images[4]} loading="lazy" className="h-9 w-12 object-cover grayscale sm:h-10 sm:w-16 md:h-12 md:w-[75px]" />
            <img src={images[5]} loading="lazy" className="h-9 w-12 object-cover grayscale sm:h-10 sm:w-16 md:h-12 md:w-[75px]" />
          </div>
        </Reveal>
        <Reveal direction="right" delay={200}>
          <img src={images[0]} loading="lazy" className="h-9 w-12 object-cover grayscale sm:h-10 sm:w-16 md:h-12 md:w-[75px]" />
        </Reveal>
      </div>
    </section>
  );
}
