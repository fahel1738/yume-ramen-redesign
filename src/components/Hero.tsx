import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="home" className="hero relative min-h-[100svh] overflow-hidden min-[431px]:min-h-[680px] sm:min-h-screen">
      <img
        src="/images/ramen-hero.png"
        alt="A cinematic bowl of ramen in warm lantern light"
        className="absolute inset-0 h-full w-full object-cover object-[64%_center]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,13,13,.98)_0%,rgba(13,13,13,.80)_42%,rgba(13,13,13,.34)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_68%_38%,rgba(200,164,106,.22),transparent_28%),radial-gradient(circle_at_18%_72%,rgba(139,36,30,.20),transparent_30%),linear-gradient(180deg,rgba(13,13,13,.04),#0D0D0D_98%)]" />
      <div className="steam steam-one" />
      <div className="steam steam-two" />
      <div className="steam steam-three" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl items-center px-4 pb-10 pt-24 min-[431px]:min-h-[680px] min-[431px]:pb-14 min-[431px]:pt-28 sm:min-h-screen sm:px-8 sm:pb-16">
        <Reveal className="w-full max-w-[21rem] min-[431px]:max-w-3xl">
          <div className="mb-5 flex items-center gap-3 text-[0.64rem] uppercase tracking-[0.2em] text-gold min-[431px]:mb-7 min-[431px]:text-[0.68rem] min-[431px]:tracking-[0.28em] sm:mb-8 sm:gap-4 sm:text-xs sm:tracking-[0.34em]">
            <span className="h-px w-8 shrink-0 bg-gold min-[431px]:w-10 sm:w-14" />
            Zürich Europaallee
          </div>
          <h1 className="max-w-[9.4ch] font-display text-[clamp(2.95rem,14.8vw,3.95rem)] font-semibold uppercase leading-[0.84] text-paper min-[431px]:max-w-[11ch] min-[431px]:text-[clamp(3.65rem,19vw,10.5rem)] min-[431px]:leading-[0.78] sm:leading-[0.76]">
            Authentic
            <span className="block text-gold">Tokyo</span>
            Ramen
            <span className="block text-[.46em] leading-[0.95] text-muted min-[431px]:text-[.43em] min-[431px]:leading-none sm:text-[.46em]">in Zürich</span>
          </h1>
          <p className="mt-5 max-w-[19.5rem] text-[0.96rem] leading-6 text-muted min-[431px]:mt-7 min-[431px]:max-w-2xl min-[431px]:text-base min-[431px]:leading-7 sm:mt-8 sm:text-xl sm:leading-8">
            Yume Ramen brings the soul of Tokyo to the heart of Zürich. Traditional recipes, handmade every day with
            passion and the finest ingredients.
          </p>
          <div className="mt-7 flex w-full max-w-[19.5rem] flex-col gap-3 min-[431px]:mt-9 min-[431px]:max-w-none min-[431px]:flex-row sm:mt-10 sm:gap-4">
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
