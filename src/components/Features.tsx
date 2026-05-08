import { LeafIcon, NoodlesIcon, PinIcon, SparkIcon } from "./Icons";
import Reveal from "./Reveal";

const features = [
  { title: "Handmade Noodles", text: "Made fresh every day in-house.", Icon: NoodlesIcon },
  { title: "Authentic Ingredients", text: "Carefully selected from Japan.", Icon: LeafIcon },
  { title: "Tradition & Innovation", text: "Combining tradition with a modern touch.", Icon: SparkIcon },
  { title: "Zurich Europaallee", text: "Reitergasse 6, 8004 Zürich.", Icon: PinIcon },
];

export default function Features() {
  return (
    <section className="section bg-ink">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-px border border-line bg-line md:grid-cols-4">
          {features.map(({ title, text, Icon }, index) => (
            <Reveal key={title} delay={index * 90}>
              <article className="feature-block">
                <Icon className="text-gold" />
                <h3 className="mt-8 font-display text-3xl text-paper">{title}</h3>
                <p className="mt-4 leading-7 text-muted">{text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
