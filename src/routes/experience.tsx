import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero } from "@/components/site";

export const Route = createFileRoute("/experience")({
  head: () => meta("Experience — Vivaan Gulati", "Ventures, desk experience, simulations and programmes that have shaped how Vivaan thinks about business and markets."),
  component: Experience,
});

const items = [
  ["Celestial Paradise", "Founder", "2025–2026", "Built and launched a luxury-minimal streetwear brand, working across branding, product development, manufacturing, marketing and e-commerce."],
  ["Vantoni", "Founder", "Early venture", "An earlier consumer brand project that introduced me to product development, e-commerce and paid social advertising."],
  ["SSY", "Futures / Shipping desk experience", "2026", "Spent a week learning how brokers, traders and clients interact across shipping and futures markets."],
  ["StoneX", "Dubai financial markets experience", "2026", "Exposure to financial markets and professional market environments."],
  ["Bank of America", "Investment banking simulation", "2026", "Completed a simulation involving investment banking analysis and financial modelling."],
  ["Goldman Sachs", "Wealth management operations simulation", "2026", "Completed a job simulation focused on wealth management operations."],
  ["InvestIN", "Young Business & Finance Programme", "2026", "Participated in a business and finance programme at Heriot-Watt University Dubai."],
  ["Harvard Leadership & Entrepreneurship Accelerator", "Programme", "2026", "Completed a leadership and entrepreneurship programme."],
];

function Experience() {
  return (
    <>
      <PageHero eyebrow="Experience" title="Experience" subtitle="Experiences that have shaped how I think about business, finance and markets." />
      <ol className="container-site">
        {items.map(([org, role, year, desc]) => (
          <li key={org} className="grid gap-3 border-t border-border py-10 md:grid-cols-12 md:gap-12">
            <p className="eyebrow md:col-span-2 md:pt-3">{year}</p>
            <div className="md:col-span-5">
              <h2 className="display text-3xl md:text-4xl">{org}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{role}</p>
            </div>
            <p className="leading-relaxed text-foreground/80 md:col-span-5 md:pt-2">{desc}</p>
          </li>
        ))}
      </ol>
    </>
  );
}
