import { Link } from "@tanstack/react-router";
import { CalendarClock, Inbox, PenLine } from "lucide-react";
import { GaugeMark } from "@/components/site/GaugeMark";
import { SiteHeader } from "@/components/site/SiteHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import gaugeHero from "@/assets/gauge-hero.jpg";
import brandonPhoto from "@/assets/brandon-founder.png.asset.json";


const services = [
  {
    icon: Inbox,
    title: "Capture",
    oneLiner:
      "An AI assistant that reads incoming orders and documents and turns them into clean records, for your team to check.",
    description:
      "Orders, forms and documents arrive by email and land as structured records, with missing paperwork chased automatically and everything filed where it belongs. Anything that doesn't match is flagged for a person, never guessed.",
  },
  {
    icon: PenLine,
    title: "Respond",
    oneLiner:
      "An AI assistant that sorts your inbox and drafts every reply for your team to approve.",
    description:
      "Incoming emails are sorted by type and urgency, and routine replies are drafted and waiting. Your team reviews and sends, and anything urgent is flagged to the right person straight away. Nothing goes to a customer without a person seeing it first.",
  },
  {
    icon: CalendarClock,
    title: "Follow up",
    oneLiner: "Automatic reminders and checks, so nothing slips through the cracks.",
    description:
      "Unanswered quotes, missing documents and overdue payments are chased on schedule, in your words and at the times you choose. Invoices are checked against orders and delivery notes, and mismatches are flagged before they cost you.",
  },
];

const approach = [
  {
    step: "01",
    title: "Calibrate",
    description:
      "We start with a two-week audit to map your workflows, find the bottlenecks, and set a measurable baseline.",
  },
  {
    step: "02",
    title: "Build",
    description:
      "We design and implement the automation using the right tools for your stack — no unnecessary complexity.",
  },
  {
    step: "03",
    title: "Measure",
    description:
      "We track the same metrics we captured at baseline, so you can see the difference in hours, errors, and speed.",
  },
  {
    step: "04",
    title: "Hand over",
    description:
      "We document everything and train your team, then stay on call until the new way of working sticks.",
  },
];

/** Full marketing site, hidden behind the splash page until launch. */
export function FullSite({ homePath = "/" }: { homePath?: "/" | "/full-site" }) {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader homePath={homePath} />

      {/* Hero */}
      <section className="relative overflow-hidden bg-charcoal text-primary-foreground">
        <div className="dial-ring pointer-events-none absolute -right-48 -top-48 h-[36rem] w-[36rem] opacity-60" />
        <div className="dial-ring pointer-events-none absolute -bottom-48 -left-48 h-[28rem] w-[28rem] opacity-40" />

        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 lg:grid-cols-2 lg:py-32">
          <div className="relative z-10">
            <p className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              South Africa · AI implementation
            </p>
            <h1 className="mt-7 font-display text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-[3.4rem]">
              Measured to the decimal.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/70">
              Truegauge AI helps South African businesses implement automation and AI workflows that
              are proven, not promised. We set the baseline, build the system, and measure the result.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-teal">
                <a href="mailto:brandon@truegauge-ai.co.za?subject=Two-week%20audit%20enquiry">
                  Book an audit
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-accent text-accent-foreground hover:bg-teal"
              >
                <Link
                  to="/measure"
                  search={homePath === "/full-site" ? { preview: true } : {}}
                >See how we measure</Link>
              </Button>
            </div>

            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-4 border-t border-primary-foreground/10 pt-8">
              <div>
                <p className="font-display text-2xl font-semibold text-accent">2 weeks</p>
                <p className="text-sm text-primary-foreground/60">to baseline</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-accent">SA-based</p>
                <p className="text-sm text-primary-foreground/60">implementation</p>
              </div>
              <div>
                <p className="font-display text-2xl font-semibold text-accent">Measured</p>
                <p className="text-sm text-primary-foreground/60">before & after</p>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-center lg:justify-end">
            <div className="relative w-full max-w-lg">
              <img
                src={gaugeHero}
                alt="Minimal teal analog gauge dial"
                className="rounded-2xl shadow-elevated"
                width={640}
                height={640}
              />
              <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-primary-foreground/10" />
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
              Services
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
              Three ways to take admin off your team's plate.
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              We start with the paperwork and messages that eat up hours every week, then measure the difference.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <Card
                key={service.title}
                className="group border-border/70 bg-card shadow-card transition-shadow hover:shadow-elevated"
              >
                <CardContent className="flex flex-col gap-4 p-6">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <service.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg font-semibold">{service.title}</h3>
                  <p className="text-sm font-medium leading-relaxed text-foreground">
                    {service.oneLiner}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="border-t border-border bg-sand/40 py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
              Approach
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
              Audit. Build. Measure. Hand over.
            </h2>
          </div>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {approach.map((stage) => (
              <div key={stage.title} className="relative">
                <span className="font-display text-5xl font-semibold text-primary/15">
                  {stage.step}
                </span>
                <h3 className="mt-3 font-display text-xl font-semibold">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-background py-24 lg:py-32">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">About</p>
            <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
              The person behind the gauge.
            </h2>
            <div className="mt-8 max-w-sm">
              <img
                src={brandonPhoto.url}
                alt="Brandon, founder of Truegauge AI"
                width={800}
                height={800}
                loading="lazy"
                className="aspect-square w-full rounded-2xl object-cover shadow-elevated"
              />
              <div className="mt-4">
                <p className="font-medium text-foreground">Brandon</p>
                <p className="text-sm text-muted-foreground">Founder, Truegauge AI</p>
              </div>
            </div>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p className="text-foreground">Hi, I'm Brandon, founder of Truegauge AI.</p>
            <p>
              I've spent my career inside operations, where systems change, data gets messy, and
              capable people lose hours to re-typing, chasing and checking.
            </p>
            <p>
              I didn't start Truegauge to sell AI. I started it to automate the repetitive workflows that quietly slow a business down: capturing orders and documents, drafting routine replies, reconciling records, building reports. The aim is simple: hours back for your team, fewer errors, and work that moves faster. Every engagement starts with a baseline and ends with a before-and-after, because if we can't measure the difference, we haven't made one.
            </p>
            <p>
              When you work with Truegauge, you work with me directly. I scope it, build it, and stay
              on call until it sticks.
            </p>
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="bg-background py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-primary">
              Results
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold sm:text-4xl">
              We measure what matters.
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-lg text-muted-foreground">
              Every engagement starts with a baseline and ends with a comparison. You see the
              reduction in hours, errors, and response time — not vague promises.
            </p>
            <Button asChild className="mt-8 bg-primary text-primary-foreground hover:bg-teal-deep">
              <Link
                  to="/measure"
                  search={homePath === "/full-site" ? { preview: true } : {}}
                >Try the measurement demo</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-charcoal py-24 text-primary-foreground lg:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="flex items-center justify-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              Get in touch
              <span className="h-px w-8 bg-accent" />
            </p>
            <h2 className="mt-6 font-display text-3xl font-semibold sm:text-4xl">
              Start with a two-week audit.
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/70">
              We'll map your workflows, identify the highest-friction opportunities, and give you a
              clear baseline before any build begins.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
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

            <p className="mt-10 text-sm text-primary-foreground/50">
              Cape Town, South Africa
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <GaugeMark className="h-5 w-5 text-primary" />
            <span className="font-display font-semibold text-foreground">Truegauge AI</span>
          </div>
          <p>Cape Town, South Africa · © {new Date().getFullYear()} Truegauge AI</p>
        </div>
      </footer>
    </div>
  );
}
