export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#aaa] text-black font-sans">

      {/* NAVBAR */}
      <nav className="relative z-50 flex items-center justify-between px-5 md:px-10 py-4 text-[9px] md:text-[10px] font-semibold uppercase tracking-wide">

        <h1 className="text-sm font-black tracking-tighter">
          NOBOUND
        </h1>

        <div className="hidden md:flex items-center gap-8">
            <a href="#" className="hover:opacity-50">Home</a>
          <a href="#" className="hover:opacity-50">Shop</a>
          <a href="#" className="hover:opacity-50">About Us</a>
          <a href="#" className="hover:opacity-50">Contact</a>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <a href="#">Search</a>
          <a href="#" className="hidden sm:block">Wishlist</a>
          <a href="#" className="hidden sm:block">Account</a>
          <a href="#">Cart (0)</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative flex min-h-[calc(100vh-55px)] items-center justify-center">

        {/* BACKGROUND TEXT */}
        <h1 className="absolute z-10 top-[27%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[17vw]  font-black tracking-[-0.09em] leading-none text-[#555555] uppercase">
             NOBOUND
            </h1>   

        {/* MODEL IMAGE */}
        <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">

            <img
                src="/images/hero-model.png"
                alt="Fashion Model"
                className="h-[120%] w-[120%] md:w-[110%] object-contain object-center grayscale contrast-125 mix-blend-multiply"
            />

            </div>

        {/* FOREGROUND TEXT */}
        <h2 className="absolute z-30 top-[27%] left-1/2 -translate-x-1/2 whitespace-nowrap text-[17vw]  font-black tracking-[-0.09em] leading-none text-white/90 uppercase mix-blend-screen pointer-events-none">
            BOUN
           </h2>

        {/* CENTER CONTENT */}
        <div className="absolute z-40 top-[58%] left-1/2 -translate-x-1/2 w-[180px] md:w-[210px] text-center">

          <a
            href="#shop"
            className="inline-block bg-white px-6 py-2 text-[9px] font-bold uppercase tracking-wide transition-all hover:bg-black hover:text-white"
          >
            Explore The Shop
          </a>

          <p className="mt-3 text-[8px] leading-relaxed text-white/80 uppercase">
            Discover a new perspective of fashion.
            Express your identity through timeless
            pieces and redefine your own boundaries.
          </p>

        </div>

        {/* LEFT THUMBNAIL */}
        <div className="absolute z-40 bottom-8 left-5 md:left-10 w-[75px] md:w-[100px]">

          <img
            src="/images/model-left.png"
            alt="Fashion Collection"
            className="w-full aspect-square object-cover grayscale"
          />

        </div>

        {/* RIGHT DESCRIPTION */}
        <div className="absolute z-40 bottom-24 right-5 md:right-12 max-w-[90px] md:max-w-[130px] text-[7px] md:text-[8px] leading-relaxed uppercase">

          <p className="font-bold mb-2">
            Unrestricted Identity
          </p>

          <p>
            Fashion is not about following boundaries.
            It is about creating your own identity.
          </p>

        </div>

        {/* RIGHT THUMBNAIL */}
        <div className="absolute z-40 bottom-8 right-5 md:right-10 w-[75px] md:w-[100px]">

          <img
            src="/images/model-right.png"
            alt="Fashion Editorial"
            className="w-full aspect-square object-cover grayscale"
          />

        </div>

      </section>
    </main>
  );
}