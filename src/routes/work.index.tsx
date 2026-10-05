import { createFileRoute } from "@tanstack/react-router";
import { meta, PageHero } from "@/components/site";
import { WorkList } from "./index";

export const Route = createFileRoute("/work/")({
  head: () => meta("Work — Vivaan Gulati", "Brands built, companies valued and markets researched by Vivaan Gulati."),
  component: () => (
    <>
      <PageHero eyebrow="Work" title="Selected work" subtitle="A collection of things I've built, analysed and researched." />
      <div className="container-site"><WorkList /></div>
    </>
  ),
});
