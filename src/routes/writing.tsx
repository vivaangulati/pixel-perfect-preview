import { createFileRoute, Link } from "@tanstack/react-router";
import { meta, PageHero } from "@/components/site";
import { articles } from "@/lib/content";

export const Route = createFileRoute("/writing")({
  head: () => meta("Writing & Research — Vivaan Gulati", "Notes, research and analysis on business, finance, markets and consumer behaviour."),
  component: () => (
    <>
      <PageHero eyebrow="Writing" title="Writing & Research" subtitle="Notes, research and analysis on business, finance, markets and consumer behaviour." />
      <div className="container-site divide-y divide-border border-y border-border">
        {articles.map((a, i) => (
          <Link key={a.title} to={a.to} className="group grid gap-4 py-10 md:grid-cols-12 md:gap-12">
            <div className="flex gap-6 md:col-span-3 md:flex-col md:gap-2">
              <span className="eyebrow">No. {i + 1} — {a.category}</span>
              <span className="eyebrow">{a.year} · {a.read}</span>
            </div>
            <div className="md:col-span-8">
              <h2 className="display text-3xl transition-opacity group-hover:opacity-60 md:text-5xl">{a.title}</h2>
              <p className="mt-4 text-muted-foreground">{a.description}</p>
            </div>
            <span aria-hidden className="hidden text-2xl transition-transform group-hover:translate-x-1 md:col-span-1 md:block md:text-right">→</span>
          </Link>
        ))}
      </div>
    </>
  ),
});
