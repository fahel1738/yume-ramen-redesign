import Reveal from "./Reveal";

export default function Cta() {
  return (
    <section id="reservations" className="relative min-h-[620px] overflow-hidden sm:min-h-[680px]">
      <img
        src="/images/ramen-hero.png"
        alt="Dark cinematic ramen table"
        className="absolute inset-0 h-full w-full object-cover object-[70%_50%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,13,13,.96),rgba(13,13,13,.76)),radial-gradient(circle_at_68%_52%,rgba(139,36,30,.34),transparent_30%),radial-gradient(circle_at_50%_50%,rgba(200,164,106,.13),transparent_42%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent" />
      <div className="absolute inset-x-8 bottom-10 hidden h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent sm:block" />
      <div className="relative z-10 mx-auto grid min-h-[620px] max-w-5xl place-items-center px-4 py-20 text-center sm:min-h-[680px] sm:px-8">
        <Reveal className="w-full">
          <p className="eyebrow">Dinner service begins at 18:00</p>
          <h2 className="mx-auto mt-5 max-w-[10ch] font-display text-[clamp(3.55rem,17vw,8.5rem)] uppercase leading-[0.84] text-paper">
            Reserve
            <span className="block text-gold">Your Table</span>
          </h2>
          <p className="mx-auto mt-7 max-w-xl text-base leading-7 text-muted sm:mt-8 sm:text-lg sm:leading-8">
            A warm counter seat, a quiet booth, or dinner with friends. We recommend booking in advance for evening
            service.
          </p>
          <div className="mx-auto mt-9 flex max-w-md flex-col gap-3 min-[420px]:flex-row min-[420px]:justify-center sm:mt-10">
            <a href="mailto:reservations@yumeramen.ch" className="btn-primary">
              Reserve Now
            </a>
            <a href="tel:+41445550188" className="btn-secondary">
              Call Yume
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
