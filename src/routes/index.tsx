import { createFileRoute } from "@tanstack/react-router";
import { GaugeMark } from "@/components/site/GaugeMark";
import brandonPhoto from "@/assets/brandon-founder.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Truegauge AI | AI Automation Consultancy, South Africa" },
      {
        name: "description",
        content:
          "Truegauge AI designs and implements measurable AI automation and workflow systems for South African businesses. Launching soon.",
      },
      { property: "og:title", content: "Truegauge AI | AI Automation Consultancy" },
      {
        property: "og:description",
        content:
          "Measured AI automation and workflow implementation for South African businesses. Launching soon.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-charcoal px-6 py-20 text-center text-primary-foreground">
      <div className="dial-ring pointer-events-none absolute -right-32 -top-32 h-[24rem] w-[24rem] opacity-50" />
      <div className="dial-ring pointer-events-none absolute -bottom-32 -left-32 h-[20rem] w-[20rem] opacity-30" />

      <div className="relative z-10 flex max-w-2xl flex-col items-center">
        <GaugeMark className="h-16 w-16 text-accent" />

        <p className="mt-8 flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
          <span className="h-px w-8 bg-accent" />
          South Africa · AI implementation
          <span className="h-px w-8 bg-accent" />
        </p>

        <h1 className="mt-6 font-display text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-6xl">
          Measured to the decimal.
        </h1>

        <p className="mt-6 text-lg leading-relaxed text-primary-foreground/70">
          Launching Soon. Truegauge AI helps South African businesses implement automation and AI
          workflows that are proven, not promised.
        </p>

        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <a
            href="mailto:brandon@truegauge-ai.co.za"
            className="inline-flex h-12 items-center gap-2 rounded-md bg-accent px-6 text-sm font-semibold text-accent-foreground transition-colors hover:bg-teal"
          >
            brandon@truegauge-ai.co.za
          </a>
          <a
            href="tel:+27703866837"
            className="inline-flex h-12 items-center rounded-md border border-primary-foreground/25 px-6 text-sm font-medium text-primary-foreground/85 transition-colors hover:border-primary-foreground/50"
          >
            +27 70 386 6837
          </a>
        </div>

        <section className="mt-16 w-full rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.03] p-6 text-left sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.22em] text-accent">About</p>
          <h2 className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
            The person behind the gauge.
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-[140px_minmax(0,1fr)]">
            <div>
              <img
                src={brandonPhoto.url}
                alt="Brandon, founder of Truegauge AI"
                width={800}
                height={800}
                loading="lazy"
                className="aspect-square w-32 rounded-xl object-cover sm:w-full"
              />
              <p className="mt-3 text-sm font-medium">Brandon</p>
              <p className="text-xs text-primary-foreground/55">Founder, Truegauge AI</p>
            </div>
            <div className="space-y-4 text-[15px] leading-relaxed text-primary-foreground/70">
              <p className="text-primary-foreground">Hi, I'm Brandon, founder of Truegauge AI.</p>
              <p>
                I've spent my career inside operations, where systems change, data gets messy, and
                capable people lose hours to re-typing, chasing and checking.
              </p>
              <p>
                I didn't start Truegauge to sell AI. I started it to automate the repetitive workflows that quietly slow a business down: capturing orders and documents, drafting routine replies, reconciling records, building reports. The aim is simple: hours back for your team, fewer errors, and work that moves faster. Every engagement starts with a baseline and ends with a before-and-after, because if we can't measure the difference, we haven't made one.
              </p>
              <p>
                When you work with Truegauge, you work with me directly. I scope it, build it, and
                stay on call until it sticks.
              </p>
            </div>
          </div>
        </section>

        <p className="mt-12 text-sm text-primary-foreground/50">Cape Town, South Africa</p>
      </div>
    </div>
  );
}
