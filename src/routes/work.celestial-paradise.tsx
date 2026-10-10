import { createFileRoute } from "@tanstack/react-router";
import { meta, NextLink, PageHero, Prose, Section } from "@/components/site";
import logo from "@/assets/cp-logo.png.asset.json";
import design from "@/assets/cp-product-design.png.asset.json";
import photo from "@/assets/cp-product-photo.png.asset.json";

export const Route = createFileRoute("/work/celestial-paradise")({
  head: () =>
    meta(
      "Celestial Paradise — Case study · Vivaan Gulati",
      "Building a luxury-minimal streetwear brand from the ground up — the idea, the build, the first drop and what it taught me.",
    ),
  component: CP,
});

const gallery = [
  { label: "Logo", asset: logo },
  { label: "Product designs", asset: design },
  { label: "Product photography", asset: photo },
];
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
      <div className="container-site grid gap-6 pb-16 md:grid-cols-3">
        {gallery.map(({ label, asset }) => (
          <figure key={label}>
            <img src={asset.url} alt={`Celestial Paradise — ${label}`} className="aspect-square w-full object-contain" />
            <figcaption className="eyebrow mt-3">{label}</figcaption>
          </figure>
        ))}
      </div>

      <Section label="01" title="Building the brand">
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

      <Section label="02" title="First drop">
        <Prose>
          <p>The first drop didn't perform the way I expected.</p>
          <p>That gap between what I hoped would happen and what actually happened turned out to be the most useful part of the whole project.</p>
        </Prose>
      </Section>

      <Section label="03" title="What I learned">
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
