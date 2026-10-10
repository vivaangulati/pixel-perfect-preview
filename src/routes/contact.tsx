import { createFileRoute } from "@tanstack/react-router";
import { meta } from "@/components/site";

export const Route = createFileRoute("/contact")({
  head: () => meta("Contact — Vivaan Gulati", "Get in touch with Vivaan Gulati about projects, conversations or opportunities."),
  component: () => (
    <section className="container-site pb-16 pt-20 md:pt-32">
      <h1 className="display reveal text-6xl md:text-9xl">Let's connect.</h1>
      <p className="reveal mt-8 text-lg text-muted-foreground">For projects, conversations or opportunities:</p>
      <dl className="mt-16 max-w-xl divide-y divide-border border-y border-border">
        <div className="flex flex-wrap justify-between gap-4 py-6"><dt className="eyebrow">LinkedIn</dt><dd><a href="https://www.linkedin.com/in/vivaangulatidubai/" target="_blank" rel="noopener noreferrer" className="link-quiet">Vivaan Gulati</a></dd></div>
      </dl>
    </section>
  ),
});
