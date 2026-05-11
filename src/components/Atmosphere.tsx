import Reveal from "./Reveal";

export default function Atmosphere() {
  return (
    <section id="about" className="section relative overflow-hidden border-y border-line bg-[#11100f]">
      <div className="absolute inset-0 bg-radial-warm opacity-70" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/35 to-transparent" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-12">
        <Reveal className="relative z-10">
          <p className="eyebrow">Warm Tokyo ramen bar atmosphere</p>
          <h2 className="section-title text-left">A Place to Enjoy</h2>
          <p className="mt-7 max-w-xl text-base leading-7 text-muted sm:mt-8 sm:text-lg sm:leading-8">
            A cozy and authentic atmosphere inspired by the ramen bars of Tokyo. Perfect for a casual lunch, dinner with
            friends or a special night out.
          </p>
          <div className="mt-9 grid gap-px border border-line bg-line min-[420px]:grid-cols-2 sm:mt-10">
            {["Lantern glow", "Wood counter", "Handmade broth", "Quiet luxury"].map((item) => (
              <div
                key={item}
                className="bg-ink/70 p-5 font-display text-[1.65rem] leading-tight text-paper transition duration-300 hover:bg-black/35 hover:text-gold sm:text-2xl"
              >
                {item}
              </div>
            ))}
          </div>
        </Reveal>

        <div id="gallery" className="relative z-10 grid gap-4 sm:grid-cols-5 sm:gap-5">
          <Reveal className="sm:col-span-3">
            <div className="gallery-frame h-[360px] sm:h-[520px]">
              <img
                src="/images/ramen-interior.png"
                alt="Warm Japanese ramen bar interior"
                className="parallax-image h-[118%] w-full object-cover"
              />
            </div>
          </Reveal>
          <div className="grid gap-4 sm:col-span-2 sm:gap-5">
            <Reveal delay={120}>
              <div className="gallery-frame h-56 sm:h-60">
                <img
                  src="/images/ramen-hero.png"
                  alt="Steaming ramen bowl"
                  className="h-full w-full object-cover object-[68%_45%] transition duration-700 hover:scale-105"
                />
              </div>
            </Reveal>
            <Reveal delay={220}>
              <div className="gallery-note min-h-[220px] border border-gold/30 bg-black/40 p-6 sm:h-[240px] sm:p-7">
                <span className="font-display text-6xl text-gold">夢</span>
                <p className="mt-7 font-display text-[1.75rem] leading-tight text-paper sm:mt-8 sm:text-3xl">
                  Built around broth, craft and the hush of warm evening light.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
