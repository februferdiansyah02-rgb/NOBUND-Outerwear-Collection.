export default function Product1() {
  return (
    <section
      id="product-1"
      className="relative min-h-screen w-full overflow-hidden bg-[#171717] text-white"
    >

      {/* CORNER LOGO */}
      <div className="absolute top-5 left-5 z-40">
        <h2 className="text-2xl font-black tracking-tighter">
          U.
        </h2>
      </div>

      {/* TOP RIGHT TEXT */}
      <div className="absolute top-5 right-5 z-40 text-right text-[8px] leading-tight uppercase tracking-wider">
        <p>Built For</p>
        <p>Extreme</p>
        <p>Territory.</p>
      </div>

      {/* BACKGROUND TEXT */}
      <div className="absolute top-[12%] left-1/2 z-10 w-full -translate-x-1/2 text-center">

        <h1 className="text-[11vw] md:text-[9.5vw] font-montserrat font-black leading-[0.82] tracking-[-0.07em] uppercase">
          WE BUILD
          <br />
          ARMOR FOR
          <br />
          EVERY WINTER.
        </h1>

      </div>

      {/* PRODUCT MODEL */}
      <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">

        <img
          src="/images/produk_1.png"
          alt="UNFRAME Winter Puffer Jacket"
          className="h-[85%] w-full md:w-[65%] object-contain object-center"
        />

      </div>

      {/* PRODUCT DESCRIPTION */}
      <div className="absolute bottom-8 left-5 md:left-10 z-40 max-w-[180px]">

        <h3 className="text-[9px] font-bold uppercase mb-2">
          Winter Collection / 001
        </h3>

        <p className="text-[8px] leading-relaxed uppercase text-white/70">
          Designed for the coldest days.
          These pieces deliver durability,
          performance and bold identity.
        </p>

      </div>

      {/* BOTTOM RIGHT */}
      <div className="absolute bottom-8 right-5 md:right-10 z-40 text-right">

        <p className="text-[9px] font-bold uppercase">
          Product 01
        </p>

        <p className="text-[8px] text-white/50 uppercase mt-1">
          Extreme Winter Jacket
        </p>

      </div>

      {/* CORNER DECORATIONS */}
      <div className="absolute bottom-5 left-5 text-xl">
        ◉
      </div>

      <div className="absolute bottom-5 right-5 text-xl">
        ◉
      </div>

    </section>
  );
}