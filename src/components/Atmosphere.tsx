import Reveal from "./Reveal";

export default function Atmosphere() {
  return (
    <section id="about" className="section relative overflow-hidden border-y border-line bg-[#11100f]">
      <div className="absolute inset-0 bg-radial-warm opacity-70" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <Reveal className="relative z-10">
          <p className="eyebrow">Warm Tokyo ramen bar atmosphere</p>
          <h2 className="section-title text-left">A Place to Enjoy</h2>
          <p className="mt-8 max-w-xl text-lg leading-8 text-muted">
            A cozy and authentic atmosphere inspired by the ramen bars of Tokyo. Perfect for a casual lunch, dinner with
            friends or a special night out.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-px border border-line bg-line">
            {["Lantern glow", "Wood counter", "Handmade broth", "Quiet luxury"].map((item) => (
              <div key={item} className="bg-ink/70 p-5 font-display text-2xl text-paper">
                {item}
              </div>
            ))}
          </div>
        </Reveal>

        <div id="gallery" className="relative z-10 grid gap-5 sm:grid-cols-5">
          <Reveal className="sm:col-span-3">
            <div className="gallery-frame h-[520px]">
              <img
                src="/images/ramen-interior.png"
                alt="Warm Japanese ramen bar interior"
                className="parallax-image h-[118%] w-full object-cover"
              />
            </div>
          </Reveal>
          <div className="grid gap-5 sm:col-span-2">
            <Reveal delay={120}>
              <div className="gallery-frame h-60">
                <img src="/images/ramen-hero.png" alt="Steaming ramen bowl" className="h-full w-full object-cover object-[68%_45%]" />
              </div>
            </Reveal>
            <Reveal delay={220}>
              <div className="gallery-note h-[240px] border border-gold/30 bg-black/40 p-7">
                <span className="font-display text-6xl text-gold">夢</span>
                <p className="mt-8 font-display text-3xl leading-tight text-paper">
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
