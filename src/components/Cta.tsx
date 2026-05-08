import Reveal from "./Reveal";

export default function Cta() {
  return (
    <section id="reservations" className="relative min-h-[620px] overflow-hidden">
      <img
        src="/images/ramen-hero.png"
        alt="Dark cinematic ramen table"
        className="absolute inset-0 h-full w-full object-cover object-[70%_50%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,13,13,.94),rgba(13,13,13,.70)),radial-gradient(circle_at_68%_52%,rgba(139,36,30,.30),transparent_30%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-line" />
      <div className="relative z-10 mx-auto grid min-h-[620px] max-w-5xl place-items-center px-5 text-center sm:px-8">
        <Reveal>
          <p className="eyebrow">Dinner service begins at 18:00</p>
          <h2 className="font-display text-[clamp(4rem,9vw,8.5rem)] uppercase leading-[0.84] text-paper">
            Reserve
            <span className="block text-gold">Your Table</span>
          </h2>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-8 text-muted">
            We recommend booking a table in advance.
          </p>
          <a href="mailto:reservations@yumeramen.ch" className="btn-primary mt-10 inline-flex">
            Reserve Now
          </a>
        </Reveal>
      </div>
    </section>
  );
}
