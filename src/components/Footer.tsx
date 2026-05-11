const footerLinks = ["Home", "Menu", "Reservations", "About", "Gallery", "Contact"];
const socials = ["IG", "FB", "TT"];

export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line bg-ink px-4 py-12 sm:px-8 sm:py-14">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_.9fr_.9fr_.7fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center border border-gold/50 font-display text-xl text-gold">
              夢
            </span>
            <span className="font-display text-[1.9rem] tracking-[0.08em] text-paper sm:text-3xl">YUME RAMEN</span>
          </div>
          <p className="mt-5 max-w-sm leading-7 text-muted">
            Modern Tokyo ramen, handmade daily in the heart of Zürich.
          </p>
        </div>

        <div>
          <h3 className="footer-heading">Navigation</h3>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-1">
            {footerLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase() === "home" ? "home" : link.toLowerCase()}`} className="footer-link">
                {link}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="footer-heading">Opening Hours</h3>
          <p className="mt-5 leading-7 text-muted">
            Mon - Fri: 11:30 - 14:30 / 18:00 - 22:30
            <br />
            Sat - Sun: 12:00 - 23:00
          </p>
          <h3 className="footer-heading mt-8">Address</h3>
          <p className="mt-5 leading-7 text-muted">Reitergasse 6, 8004 Zürich</p>
        </div>

        <div>
          <h3 className="footer-heading">Social</h3>
          <div className="mt-5 flex gap-3">
            {socials.map((item) => (
              <a key={item} href="#contact" className="social-link" aria-label={item}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
