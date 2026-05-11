import Reveal from "./Reveal";

const ramen = [
  {
    name: "Yume Tonkotsu",
    description: "Silky pork broth, slow-braised chashu, ajitama, black garlic oil and spring onion.",
    price: "CHF 28",
    position: "object-[58%_50%]",
  },
  {
    name: "Shoyu Ramen",
    description: "Clear Tokyo-style soy broth, chicken aroma oil, bamboo shoots, nori and handmade noodles.",
    price: "CHF 25",
    position: "object-[68%_45%]",
  },
  {
    name: "Miso Ramen",
    description: "Deep roasted miso, corn, butter, sesame, chili thread and a warm Hokkaido finish.",
    price: "CHF 26",
    position: "object-[48%_54%]",
  },
];

export default function SignatureRamen() {
  return (
    <section id="menu" className="section bg-ink">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">Handmade. Authentic. Unforgettable.</p>
          <h2 className="section-title">Signature Ramen</h2>
        </Reveal>

        <div className="mt-11 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent sm:mt-14" />

        <div className="mt-10 grid gap-5 sm:mt-14 md:grid-cols-3 lg:gap-6">
          {ramen.map((item, index) => (
            <Reveal key={item.name} delay={index * 120}>
              <article className="ramen-card group">
                <div className="relative h-72 overflow-hidden sm:h-80">
                  <img
                    src="/images/ramen-hero.png"
                    alt={`${item.name} bowl`}
                    className={`h-full w-full object-cover ${item.position} transition duration-700 group-hover:scale-110`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                  <div className="absolute left-5 top-5 border border-gold/40 bg-black/45 px-3 py-2 text-xs uppercase tracking-[0.22em] text-gold">
                    {item.price}
                  </div>
                </div>
                <div className="p-6 sm:p-7">
                  <h3 className="font-display text-[2rem] leading-none text-paper sm:text-4xl">{item.name}</h3>
                  <p className="mt-4 text-[0.96rem] leading-7 text-muted">{item.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
