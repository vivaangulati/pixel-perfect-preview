import { createFileRoute } from "@tanstack/react-router";
import { meta, NextLink, PageHero, Prose, Section } from "@/components/site";

export const Route = createFileRoute("/work/scarcity-marketing")({
  head: () =>
    meta(
      "Scarcity Marketing in Luxury Streetwear — Vivaan Gulati",
       "Work-in-progress research on how limited supply, controlled distribution and perceived exclusivity influence demand in luxury streetwear. Not yet completed.",
    ),
  component: Scarcity,
});

const room = ["Literature", "Brand examples", "Consumer psychology", "Case studies", "Findings", "References"];
const findings = [
  ["Scarcity increases perceived exclusivity", "When fewer people can own something, owning it starts to say more about the person."],
  ["Limited availability can increase urgency", "Short release windows compress decision-making and reward people who act quickly."],
  ["Brand identity determines whether scarcity feels authentic or artificial", "Scarcity works when it fits what the brand already stands for; otherwise it reads as a tactic."],
];

function Scarcity() {
  return (
    <>
      <PageHero
        eyebrow="Research paper — Work in progress — 2026"
        title="The Role of Scarcity Marketing in the Luxury Streetwear Market"
        subtitle="How limited supply, controlled distribution and perceived exclusivity influence demand. This research is a work in progress and is not yet completed."
      />
      <Section label="§1" title="Research question">
        <p className="display text-3xl md:text-4xl">How does scarcity marketing influence perceived value and consumer demand in luxury streetwear?</p>
      </Section>
      <Section label="§2" title="Why this matters">
        <Prose>
          <p>Streetwear brands such as Supreme and Corteiz have used scarcity, controlled distribution and limited releases to create demand well beyond the functional value of the product.</p>
          <p>Having tried to launch a streetwear brand myself, I wanted to understand what actually sits underneath that demand — and how much of it can be designed.</p>
        </Prose>
      </Section>
      <Section label="§3" title="Research">
        <ol className="divide-y divide-border border-y border-border">
          {room.map((r, i) => (
            <li key={r} className="flex items-baseline justify-between py-4">
              <span><span className="eyebrow mr-4">3.{i + 1}</span>{r}</span>
              <span className="eyebrow">To be added</span>
            </li>
          ))}
        </ol>
      </Section>
       <Section label="§4" title="Preliminary findings">
        <div className="space-y-10">
          {findings.map(([t, d], i) => (
            <article key={t} className="grid gap-3 border-t border-foreground pt-6 md:grid-cols-[4rem_1fr]">
              <span className="eyebrow pt-2">0{i + 1}</span>
              <div>
                <h3 className="text-2xl leading-snug tracking-tight">{t}</h3>
                <p className="mt-3 text-muted-foreground">{d}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-10 text-sm italic text-muted-foreground">These preliminary observations are part of ongoing research, not final conclusions.</p>
      </Section>
      <NextLink to="/work/shipping-markets" label="Shipping Markets" />
    </>
  );
}
