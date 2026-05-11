import { useEffect, useState } from "react";

const navItems = ["Home", "Menu", "Reservations", "About", "Gallery", "Contact"];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${
        isScrolled || isOpen
          ? "border-gold/15 bg-ink/82 shadow-[0_18px_80px_rgba(0,0,0,.36)] backdrop-blur-2xl"
          : "border-white/5 bg-ink/45 backdrop-blur-xl"
      }`}
    >
      <nav className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-8">
        <a href="#home" className="group flex items-center gap-3" aria-label="Yume Ramen home">
          <span className="grid h-10 w-10 place-items-center border border-gold/50 bg-black/40 font-display text-xl text-gold shadow-[0_0_30px_rgba(200,164,106,.12)] transition group-hover:border-gold group-hover:bg-gold/10">
            夢
          </span>
          <span className="font-display text-2xl tracking-[0.08em] text-paper sm:text-[1.7rem]">YUME</span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase() === "home" ? "home" : item.toLowerCase()}`}
              className="nav-link text-sm uppercase text-muted transition hover:text-paper"
            >
              {item}
            </a>
          ))}
        </div>

        <a
          href="#reservations"
          className="hidden border border-gold/60 px-5 py-3 text-xs uppercase tracking-[0.24em] text-gold transition duration-300 hover:-translate-y-0.5 hover:bg-gold hover:text-ink hover:shadow-gold lg:inline-flex"
        >
          Reserve a Table
        </a>

        <button
          type="button"
          className="group grid h-11 w-11 place-items-center border border-gold/50 bg-black/30 text-gold transition hover:border-gold hover:bg-gold/10 lg:hidden"
          aria-label={isOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="relative h-4 w-5">
            <span
              className={`absolute left-0 top-0 h-px w-5 bg-current transition duration-300 ${
                isOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-2 h-px w-5 bg-current transition duration-300 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute left-0 top-4 h-px w-5 bg-current transition duration-300 ${
                isOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {isOpen && (
        <div className="lg:hidden">
          <div className="border-t border-gold/10 bg-ink/96 px-4 pb-6 pt-2 shadow-[0_30px_90px_rgba(0,0,0,.55)] backdrop-blur-2xl sm:px-8">
            <div className="mx-auto grid max-w-7xl gap-1">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase() === "home" ? "home" : item.toLowerCase()}`}
                  className="border-b border-white/5 py-4 font-display text-3xl text-paper transition hover:text-gold"
                  onClick={() => setIsOpen(false)}
                >
                  {item}
                </a>
              ))}
              <a href="#reservations" className="btn-primary mt-5 w-full" onClick={() => setIsOpen(false)}>
                Reserve a Table
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
