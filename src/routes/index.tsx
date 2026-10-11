import { createFileRoute, Link } from "@tanstack/react-router";
import { meta } from "@/components/site";
import { projects } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () =>
    meta(
      "Vivaan Gulati — Founder, Student & Independent Researcher",
      "Vivaan Gulati is a Dubai-based student and founder exploring entrepreneurship, finance, markets and consumer behaviour through independent projects and research.",
    ),
  component: Home,
});

const currently = [
  ["Building", "Exploring business, brand strategy and product development through personal projects."],
  ["Studying", "GCSEs, mathematics, economics and finance, with a long-term interest in markets and investment."],
  ["Researching", "Consumer behaviour, scarcity marketing, valuation and the strategies businesses use to create demand."],
];

function Home() {
  return (
    <>
      <section className="container-site pb-20 pt-20 md:pb-32 md:pt-36">
        <p className="eyebrow reveal mb-8">16. Founder. Student. — Dubai</p>
        <h1 className="display reveal text-[clamp(4rem,14vw,12rem)]">Vivaan Gulati</h1>
        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <p className="reveal text-2xl leading-snug tracking-tight md:col-span-6 md:text-3xl" style={{ animationDelay: "120ms" }}>
            Building businesses. Studying markets. Learning by doing.
          </p>
          <div className="reveal md:col-span-5 md:col-start-8" style={{ animationDelay: "220ms" }}>
            <p className="leading-relaxed text-muted-foreground">
              I'm a Year 11 student based in Dubai, interested in entrepreneurship, finance and the way businesses create
              value. I've built consumer brands, studied company valuation, researched consumer behaviour and spent time
              around real markets — mostly by doing the work and seeing what happens.
            </p>
            <div className="mt-8 flex gap-8 text-sm">
              <Link to="/work" className="link-quiet">View my work →</Link>
              <Link to="/about" className="link-quiet">About me →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-site border-t border-border py-16 md:py-20" aria-labelledby="currently">
        <h2 id="currently" className="eyebrow mb-10">Currently</h2>
        <dl className="grid gap-10 md:grid-cols-3 md:gap-12">
          {currently.map(([k, v]) => (
            <div key={k}>
              <dt className="display mb-3 text-3xl">{k}</dt>
              <dd className="leading-relaxed text-muted-foreground">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="container-site border-t border-border pt-20 md:pt-28">
        <div className="mb-16 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="display text-5xl md:text-7xl">Selected work</h2>
          <p className="max-w-sm text-muted-foreground">A collection of things I've built, analysed and researched.</p>
        </div>
        <WorkList />
      </section>
    </>
  );
}

export function WorkList() {
  return (
    <div className="divide-y divide-border border-y border-border">
      {projects.map((p, i) => (
        <Link key={p.n} to={p.to} className="group grid gap-8 py-12 md:grid-cols-12 md:gap-12 md:py-16">
          <div className={`md:col-span-5 ${i % 2 ? "md:order-2 md:col-start-8" : ""}`}>
            <div className="flex items-baseline justify-between">
              <span className="eyebrow">{p.n}</span>
              <span className="eyebrow">{p.year}</span>
            </div>
            <p className="eyebrow mt-8">{p.category}</p>
            <h3 className="display mt-3 text-4xl transition-opacity group-hover:opacity-70 md:text-5xl">{p.title}</h3>
            <p className="mt-5 leading-relaxed text-muted-foreground">{p.description}</p>
            <span className="link-quiet mt-8 text-sm">{p.cta} →</span>
          </div>
          <div className={`md:col-span-6 ${i % 2 ? "md:order-1" : "md:col-start-7"}`}>
            {"figure" in p ? (
              <div className="flex aspect-[4/3] flex-col justify-between border border-border p-6 md:p-8">
                <span className="eyebrow">Base-case implied value</span>
                <p className="display text-7xl text-navy md:text-8xl">
                  {p.figure}
                  <span className="ml-2 font-sans text-base text-muted-foreground">/ share</span>
                </p>
                <span className="eyebrow">WACC 9.2% · Terminal growth 2.5%</span>
              </div>
            ) : "image" in p ? (
              <img
                src={p.image}
                alt={p.imageAlt}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.01]"
              />
            ) : (
              <div className="flex aspect-[4/3] flex-col justify-between border border-border p-6 md:p-8">
                <span className="eyebrow">Research question</span>
                <p className="display text-3xl md:text-4xl">
                  "How does scarcity marketing influence perceived value and consumer demand?"
                </p>
                <span className="eyebrow">Independent paper</span>
              </div>
            )}
          </div>
        </Link>
      ))}
    </div>
  );
}
