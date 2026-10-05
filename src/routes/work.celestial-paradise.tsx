import { createFileRoute } from "@tanstack/react-router";
import { meta, NextLink, PageHero, Placeholder, Prose, Section } from "@/components/site";

export const Route = createFileRoute("/work/celestial-paradise")({
  head: () =>
    meta(
      "Celestial Paradise — Case study · Vivaan Gulati",
      "Building a luxury-minimal streetwear brand from the ground up — the idea, the build, the first drop and what it taught me.",
    ),
  component: CP,
});

const gallery = ["Logo", "Product designs", "Packaging", "Website", "Social media", "Product photography", "Manufacturing samples"];
const steps = ["Concept", "Identity", "Product", "Manufacturing", "Launch", "Learn"];
const work = ["Brand positioning", "Logo development", "Typography", "Product design", "Manufacturer communication", "Sampling", "Packaging", "Social media", "E-commerce", "Product launch"];
const lessons = [
  "Demand matters more than excitement around an idea.",
  "Inventory carries real risk.",
  "MOQ decisions affect the economics of a young brand.",
  "Product positioning has to match the audience.",
  "A strong visual identity cannot compensate for weak product-market fit.",
];

function CP() {
  return (
    <>
      <PageHero
        eyebrow="Case study 01 — Entrepreneurship"
        title="Celestial Paradise"
        subtitle="Building a luxury-minimal streetwear brand from the ground up."
        meta={["Founder", "2025–2026", "Dubai"]}
      />
      <div className="container-site pb-16"><Placeholder label="CP — hero product photography" ratio="aspect-[16/9]" /></div>

      <Section label="01" title="The idea">
        <Prose>
          <p>Celestial Paradise was created as a luxury-minimal streetwear brand aimed at young people who value discipline, ambition, presence and intentionality.</p>
          <p>The concept was deliberately positioned away from loud hype culture.</p>
        </Prose>
        <blockquote className="display mt-12 border-l border-foreground pl-6 text-4xl md:text-5xl">Move quietly and intentionally.</blockquote>
      </Section>

      <div className="container-site grid grid-cols-2 gap-3 pb-16 md:grid-cols-4 md:gap-4">
        {gallery.map((g, i) => (
          <Placeholder key={g} label={g} ratio={i === 0 ? "aspect-square md:aspect-auto md:h-full" : "aspect-square"} className={i === 0 ? "col-span-2 row-span-2" : ""} />
        ))}
      </div>

      <Section label="02" title="Building the brand">
        <ol className="mb-12 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm">
          {steps.map((s, i) => (
            <li key={s} className="flex items-center gap-3">
              <span>{s}</span>
              {i < steps.length - 1 && <span className="text-muted-foreground">→</span>}
            </li>
          ))}
        </ol>
        <Prose><p>Almost every part of the brand was done by hand, which meant learning each step as it came up:</p></Prose>
        <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
          {work.map((w) => <li key={w} className="border-b border-border py-3 text-sm">{w}</li>)}
        </ul>
      </Section>

      <Section label="03" title="First drop">
        <dl className="grid gap-px border border-border bg-border sm:grid-cols-3">
          {[["8", "Orders"], ["AED 985", "Revenue"], ["7 + 1", "Hoodies + tee remaining"]].map(([v, k]) => (
            <div key={k} className="bg-background p-6">
              <dd className="display text-5xl">{v}</dd>
              <dt className="eyebrow mt-3">{k}</dt>
            </div>
          ))}
        </dl>
        <div className="mt-10"><Prose>
          <p>The first drop didn't perform the way I expected. Eight orders and AED 985 in revenue, with seven hoodies and one tee left in stock.</p>
          <p>That gap between what I hoped would happen and what actually happened turned out to be the most useful part of the whole project.</p>
        </Prose></div>
      </Section>

      <Section label="04" title="What I learned">
        <ol className="divide-y divide-border border-y border-border">
          {lessons.map((l, i) => (
            <li key={l} className="flex gap-6 py-6">
              <span className="eyebrow pt-2">0{i + 1}</span>
              <p className="text-xl leading-snug md:text-2xl">{l}</p>
            </li>
          ))}
        </ol>
      </Section>
      <NextLink to="/work/nike-dcf" label="Nike DCF Valuation" />
    </>
  );
}
