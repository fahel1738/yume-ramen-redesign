import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="home" className="hero relative min-h-screen overflow-hidden">
      <img
        src="/images/ramen-hero.png"
        alt="A cinematic bowl of ramen in warm lantern light"
        className="absolute inset-0 h-full w-full object-cover object-[62%_center]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,13,13,.96)_0%,rgba(13,13,13,.72)_38%,rgba(13,13,13,.26)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_66%_38%,rgba(200,164,106,.22),transparent_28%),linear-gradient(180deg,rgba(13,13,13,.08),#0D0D0D_98%)]" />
      <div className="steam steam-one" />
      <div className="steam steam-two" />
      <div className="steam steam-three" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-16 pt-28 sm:px-8">
        <Reveal className="max-w-3xl">
          <div className="mb-8 flex items-center gap-4 text-xs uppercase tracking-[0.34em] text-gold">
            <span className="h-px w-14 bg-gold" />
            Zurich Europaallee
          </div>
          <h1 className="font-display text-[clamp(4.4rem,12vw,10.5rem)] font-semibold uppercase leading-[0.76] text-paper">
            Authentic
            <span className="block text-gold">Tokyo</span>
            Ramen
            <span className="block text-[.46em] leading-none text-muted">in Zurich</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted sm:text-xl">
            Yume Ramen brings the soul of Tokyo to the heart of Zurich. Traditional recipes, handmade every day with
            passion and the finest ingredients.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#reservations" className="btn-primary">Reserve a Table</a>
            <a href="#menu" className="btn-secondary">Explore Menu</a>
          </div>
        </Reveal>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-3 text-xs uppercase tracking-[0.32em] text-muted md:flex">
        <span className="h-px w-12 bg-line" />
        Scroll
        <span className="h-px w-12 bg-line" />
      </div>
    </section>
  );
}
