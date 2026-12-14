import Reveal from "../components/Reveal";

export default function Product1() {
  return (
    <section
      id="product-1"
      className="relative min-h-dvh w-full overflow-hidden bg-[#171717] pb-[env(safe-area-inset-bottom)] text-white"
    >
      {/* CORNER LOGO */}
      <Reveal direction="left" className="absolute left-5 top-5 z-40">
        <h2 className="text-2xl font-black tracking-tighter">U.</h2>
      </Reveal>

      {/* TOP RIGHT TEXT */}
      <Reveal direction="right" className="absolute right-5 top-5 z-40">
        <div className="text-right text-[8px] uppercase leading-tight tracking-wider">
          <p>Built For</p>
          <p>Extreme</p>
          <p>Territory.</p>
        </div>
      </Reveal>

      {/* BACKGROUND TEXT */}
      <div className="absolute left-1/2 top-[12%] z-10 w-full -translate-x-1/2 text-center">
        <Reveal direction="left">
          <h1 className="font-montserrat text-[11vw] font-black uppercase leading-[0.82] tracking-[-0.07em] md:text-[9.5vw]">
            WE BUILD
          </h1>
        </Reveal>
        <Reveal direction="right" delay={120}>
          <h1 className="font-montserrat text-[11vw] font-black uppercase leading-[0.82] tracking-[-0.07em] md:text-[9.5vw]">
            ARMOR FOR
          </h1>
        </Reveal>
        <Reveal direction="left" delay={240}>
          <h1 className="font-montserrat text-[11vw] font-black uppercase leading-[0.82] tracking-[-0.07em] md:text-[9.5vw]">
            EVERY WINTER.
          </h1>
        </Reveal>
      </div>

      {/* PRODUCT MODEL */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <Reveal direction="up" delay={200} className="flex h-full w-full items-center justify-center">
          <img
            src="/images/produk_1.png"
            alt="UNFRAME Winter Puffer Jacket"
            loading="lazy"
            className="h-[80%] w-full object-contain object-center sm:h-[85%] md:w-[65%]"
          />
        </Reveal>
      </div>

      {/* PRODUCT DESCRIPTION */}
      <Reveal
        direction="left"
        delay={300}
        className="absolute bottom-8 left-4 z-40 max-w-[150px] sm:left-5 sm:max-w-[180px] md:left-10"
      >
        <div>
          <h3 className="mb-2 text-[9px] font-bold uppercase">Winter Collection / 001</h3>
          <p className="text-[8px] uppercase leading-relaxed text-white/70">
            Designed for the coldest days.
            These pieces deliver durability,
            performance and bold identity.
          </p>
        </div>
      </Reveal>

      {/* BOTTOM RIGHT */}
      <Reveal
        direction="right"
        delay={300}
        className="absolute bottom-8 right-4 z-40 sm:right-5 md:right-10"
      >
        <div className="text-right">
          <p className="text-[9px] font-bold uppercase">Product 01</p>
          <p className="mt-1 text-[8px] uppercase text-white/50">Extreme Winter Jacket</p>
        </div>
      </Reveal>

      {/* CORNER DECORATIONS */}
      <div className="absolute bottom-5 left-5 hidden text-xl md:block">◉</div>
      <div className="absolute bottom-5 right-5 hidden text-xl md:block">◉</div>
    </section>
  );
}
