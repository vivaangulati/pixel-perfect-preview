import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero, Prose } from "@/components/site";

export const Route = createFileRoute("/about")({
  head: () => meta("About — Vivaan Gulati", "A 16-year-old student in Dubai, learning about entrepreneurship, finance and consumer behaviour by doing the work."),
  component: About,
});

const interests = [
  ["Entrepreneurship", "Building products, brands and businesses and understanding why people choose to buy them."],
  ["Finance", "Understanding valuation, financial statements, markets and how investors think about businesses."],
  ["Consumer behaviour", "Understanding how positioning, scarcity, branding and psychology influence demand."],
];

function About() {
  return (
    <>
      <PageHero eyebrow="About" title="A student building in public." />
      <section className="container-site grid gap-12 pb-24 md:grid-cols-12">
        <div className="md:col-span-7 md:col-start-5">
          <Prose>
            <p className="text-xl leading-relaxed text-foreground">I'm Vivaan — a 16-year-old student based in Dubai with an interest in entrepreneurship, finance and how businesses create value.</p>
            <p>I've always been more interested in building and testing things than simply reading about them. That has led me to start consumer brands, experiment with e-commerce, study company valuation and research the psychology behind demand.</p>
            <p>My projects aren't meant to suggest that I've already figured everything out. They're ways of learning by actually doing the work.</p>
          </Prose>
        </div>
      </section>
      <section className="container-site border-t border-border py-20">
        <h2 className="eyebrow mb-12">What interests me</h2>
        <div className="grid gap-12 md:grid-cols-3">
          {interests.map(([t, d]) => (
            <div key={t}>
              <h3 className="display mb-4 text-4xl">{t}</h3>
              <p className="leading-relaxed text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-foreground text-background">
        <div className="container-site grid gap-10 py-24 md:grid-cols-12 md:py-36">
          <h2 className="display text-6xl md:col-span-5 md:text-8xl">Learn by doing.</h2>
          <div className="space-y-5 text-lg leading-relaxed opacity-80 md:col-span-6 md:col-start-7">
            <p>The things I learn most from are usually the things that don't go exactly as planned.</p>
            <p>Building businesses has taught me about uncertainty, inventory, customers and execution. Financial modelling has taught me to question assumptions. Research has taught me to separate an interesting idea from evidence that actually supports it.</p>
            <p>I want this website to document that process.</p>
          </div>
        </div>
      </section>
    </>
  );
}
