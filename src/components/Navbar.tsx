const navItems = ["Home", "Menu", "Reservations", "About", "Gallery", "Contact"];

export default function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-ink/55 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-3" aria-label="Yume Ramen home">
          <span className="grid h-10 w-10 place-items-center border border-gold/50 bg-black/40 font-display text-xl text-gold transition group-hover:border-gold">
            夢
          </span>
          <span className="font-display text-2xl tracking-[0.08em] text-paper">YUME</span>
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
          className="hidden border border-gold/60 px-5 py-3 text-xs uppercase tracking-[0.24em] text-gold transition hover:bg-gold hover:text-ink sm:inline-flex"
        >
          Reserve a Table
        </a>

        <a href="#reservations" className="border border-gold/60 px-4 py-2 text-xs uppercase tracking-[0.18em] text-gold sm:hidden">
          Reserve
        </a>
      </nav>
    </header>
  );
}
