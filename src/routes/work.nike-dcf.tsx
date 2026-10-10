import { createFileRoute } from "@tanstack/react-router";
import { meta, NextLink, PageHero, Prose, Section } from "@/components/site";
import sensitivity from "@/assets/nike-sensitivity.png.asset.json";
import valuation from "@/assets/nike-valuation.png.asset.json";
import model from "@/assets/nike-model.png.asset.json";

export const Route = createFileRoute("/work/nike-dcf")({
  head: () =>
    meta(
      "Nike DCF Valuation — Vivaan Gulati",
      "An independent five-year FCFF discounted cash flow model estimating Nike's intrinsic value at $43.55 per share in the base case.",
    ),
  component: Nike,
});

const flow = ["Revenue forecast", "EBIT forecast", "NOPAT", "FCFF", "Discount at WACC", "Terminal value", "Enterprise value", "Equity value", "Implied share price"];

function Nike() {
  return (
    <>
      <PageHero
        eyebrow="Case study 02 — Finance"
        title="Nike DCF Valuation"
        subtitle="Estimating intrinsic value through a discounted cash flow model."
        meta={["Independent finance project", "2026"]}
      />

      <Section label="01" title="Objective">
        <Prose><p>Estimate Nike's intrinsic value using a five-year FCFF discounted cash flow model.</p></Prose>
      </Section>

      <Section label="02" title="Model">
        <ol className="max-w-md">
          {flow.map((f, i) => (
            <li key={f}>
              <div className={`flex items-baseline gap-4 border px-5 py-3 ${i === flow.length - 1 ? "border-foreground bg-foreground text-background" : "border-border"}`}>
                <span className="font-mono text-xs opacity-60">{String(i + 1).padStart(2, "0")}</span>
                <span>{f}</span>
              </div>
              {i < flow.length - 1 && <div className="ml-8 h-5 w-px bg-border" aria-hidden />}
            </li>
          ))}
        </ol>
      </Section>

      <Section label="03" title="Key assumptions">
        <dl className="grid gap-px border border-border bg-border sm:grid-cols-3">
          {[["9.2%", "WACC"], ["2.5%", "Terminal growth"], ["$43.55", "Base-case implied value / share"]].map(([v, k], i) => (
            <div key={k} className="bg-background p-6">
              <dd className={`display text-5xl ${i === 2 ? "text-navy" : ""}`}>{v}</dd>
              <dt className="eyebrow mt-3">{k}</dt>
            </div>
          ))}
        </dl>
      </Section>

      <Section label="04" title="Scenarios">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-foreground"><th className="eyebrow py-3 font-normal">Case</th><th className="eyebrow py-3 font-normal">Implied value / share</th><th className="eyebrow py-3 font-normal">Notes</th></tr>
          </thead>
          <tbody>
            <tr className="border-b border-border"><td className="py-4">Bear</td><td className="py-4 text-muted-foreground">—</td><td className="py-4 text-muted-foreground">—</td></tr>
            <tr className="border-b border-border"><td className="py-4 font-medium">Base</td><td className="py-4 font-medium">$43.55</td><td className="py-4 text-muted-foreground">WACC 9.2%, terminal growth 2.5%</td></tr>
            <tr className="border-b border-border"><td className="py-4">Bull</td><td className="py-4 text-muted-foreground">—</td><td className="py-4 text-muted-foreground">—</td></tr>
          </tbody>
        </table>
        <p className="eyebrow mb-4 mt-14">Sensitivity analysis — WACC × terminal growth</p>
        <img src={sensitivity.url} alt="Implied share price sensitivity table by WACC and terminal growth rate" className="h-auto w-full" loading="lazy" />
        <p className="eyebrow mb-4 mt-14">Valuation summary</p>
        <img src={valuation.url} alt="Nike valuation summary including market price, base value and scenario values" className="h-auto w-full" loading="lazy" />
        <p className="eyebrow mb-4 mt-14">Model screenshots</p>
        <img src={model.url} alt="Nike DCF key assumptions and five-year financial forecast" className="h-auto w-full" loading="lazy" />
      </Section>
      <NextLink to="/work/scarcity-marketing" label="Scarcity Marketing" />
    </>
  );
}
