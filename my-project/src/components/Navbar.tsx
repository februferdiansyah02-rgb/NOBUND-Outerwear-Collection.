import { useEffect, useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 bg-[#aaa]/90 text-black backdrop-blur-sm">
      <div className="flex items-center justify-between px-5 py-4 text-[9px] font-semibold uppercase tracking-wide md:px-10 md:text-[10px]">
        <a href="#home" className="text-sm font-black tracking-tighter" onClick={close}>
          NOBOUND
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="#home" className="hover:opacity-50">Home</a>
          <a href="#model" className="hover:opacity-50">Shop</a>
          <a href="#about" className="hover:opacity-50">About Us</a>
          <a href="#product-1" className="hover:opacity-50">Contact</a>
        </div>

        <div className="flex items-center gap-3 md:gap-6">
          <a href="#">Search</a>
          <a href="#" className="hidden sm:block">Wishlist</a>
          <a href="#" className="hidden sm:block">Account</a>
          <a href="#">Cart (0)</a>

          <button
            type="button"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-8 w-8 flex-col items-center justify-center gap-[5px] md:hidden"
          >
            <span
              className={`h-[2px] w-5 bg-black transition-transform duration-300 ${open ? "translate-y-[7px] rotate-45" : ""}`}
            />
            <span
              className={`h-[2px] w-5 bg-black transition-opacity duration-200 ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`h-[2px] w-5 bg-black transition-transform duration-300 ${open ? "-translate-y-[7px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      <div
        className={`overflow-hidden border-t border-black/10 transition-[max-height,opacity] duration-300 md:hidden ${
          open ? "max-h-72 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-5 pb-5 pt-2 text-[11px] uppercase tracking-widest">
          <a href="#home" onClick={close} className="py-2 hover:opacity-50">Home</a>
          <a href="#model" onClick={close} className="py-2 hover:opacity-50">Shop</a>
          <a href="#about" onClick={close} className="py-2 hover:opacity-50">About Us</a>
          <a href="#product-1" onClick={close} className="py-2 hover:opacity-50">Contact</a>
        </div>
      </div>
    </nav>
  );
}
