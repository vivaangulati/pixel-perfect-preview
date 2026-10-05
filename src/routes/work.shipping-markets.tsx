import { createFileRoute } from "@tanstack/react-router";
import { meta, NextLink, PageHero, Placeholder, Prose, Section } from "@/components/site";

export const Route = createFileRoute("/work/shipping-markets")({
  head: () =>
    meta(
      "Shipping Markets — Vivaan Gulati",
      "Understanding the connection between physical commodities and financial markets: shipbroking, freight, the Baltic Exchange, futures and FFAs.",
    ),
  component: Shipping,
});

const topics = [
  ["What shipbrokers do", "Brokers sit between shipowners and charterers, matching cargo with vessels and negotiating the terms."],
  ["Freight markets", "The price of moving goods by sea, which moves with supply of ships and demand for cargo."],
  ["Baltic Exchange", "Publishes the benchmark freight indices that much of the market prices against."],
  ["Futures", "Contracts that let participants take a view on, or protect against, future price moves."],
  ["FFAs", "Forward Freight Agreements — derivatives settled against freight indices, used to hedge freight exposure."],
  ["Tanker markets", "The segment moving crude oil and refined products, closely tied to energy markets."],
  ["Physical vs financial", "How the physical movement of goods and the paper markets built on top of it influence each other."],
];

function Shipping() {
  return (
    <>
      <PageHero
        eyebrow="Article — Markets — 2026"
        title="Shipping Markets"
        subtitle="Understanding the connection between physical commodities and financial markets."
      />
      <div className="container-site pb-16"><Placeholder label="Shipping / market imagery" ratio="aspect-[16/8]" /></div>
      <Section label="01" title="The landscape">
        <dl className="divide-y divide-border border-y border-border">
          {topics.map(([t, d]) => (
            <div key={t} className="grid gap-2 py-5 md:grid-cols-[14rem_1fr] md:gap-8">
              <dt className="font-medium">{t}</dt>
              <dd className="text-muted-foreground">{d}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section label="02" title="What I learned">
        <Prose>
          <p>These are observations from a week spent around a futures and shipping desk — not the view of a trader.</p>
          <p>[Personal observations to be added: what stood out about how brokers, traders and clients interact, and how physical and financial markets connect in practice.]</p>
        </Prose>
        <a href="#" className="link-quiet mt-10 text-sm" title="Link to full SSY article to be added">Read the full article →</a>
      </Section>
      <NextLink to="/work/celestial-paradise" label="Celestial Paradise" />
    </>
  );
}
