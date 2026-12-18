import type { ReactNode } from "react";
import { HeartHandshake, Search, UsersRound, type LucideIcon } from "lucide-react";
import { SectionHeading } from "./ui";

type Step = {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  highlighted: boolean;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Find an Event",
    description:
      "Browse by cause, city, or the kind of afternoon you want to have. Every listing shows time, venue, and spots.",
    icon: Search,
    highlighted: false,
  },
  {
    number: "02",
    title: "Join as Volunteer",
    description:
      "Sign up in seconds, join the event, and arrive knowing exactly what to expect and what to bring.",
    icon: UsersRound,
    highlighted: true,
  },
  {
    number: "03",
    title: "Make an Impact",
    description:
      "Show up as you are, lend a hand, and leave with a story — plus a community that remembers you.",
    icon: HeartHandshake,
    highlighted: false,
  },
];

type HowItWorksProps = {
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
};

// How It Works: 3 step card, majher ta dark forest highlighted.
const HowItWorks = ({
  eyebrow = "How it works",
  title,
  description = "Joining a volunteer event is easy. Here is how you can get started in just a few steps.",
}: HowItWorksProps) => {
  return (
    <section aria-labelledby="how-heading" className="bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="how-heading"
          eyebrow={eyebrow}
          align="center"
          title={
            title ?? (
              <>
                Get Involved in{" "}
                <span className="italic text-leaf dark:text-moss">
                  3 Simple Steps
                </span>
              </>
            )
          }
          description={description}
        />

        <ol className="mt-12 grid gap-5 md:grid-cols-3">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <li
                key={step.number}
                className={`relative overflow-hidden rounded-[1.75rem] p-7 transition duration-300 hover:-translate-y-1 motion-reduce:transform-none ${
                  step.highlighted
                    ? "bg-forest text-cream shadow-xl shadow-forest/25 dark:bg-moss dark:text-forest-deep"
                    : "border border-line bg-surface shadow-sm shadow-forest/5"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute right-5 top-4 font-serif text-4xl ${
                    step.highlighted ? "text-gold/70" : "text-gold/60"
                  }`}
                >
                  {step.number}
                </span>
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    step.highlighted
                      ? "bg-gold text-forest-deep"
                      : "bg-moss/15 text-leaf dark:text-moss"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <h3 className="mt-5 font-serif text-2xl">{step.title}</h3>
                <p
                  className={`mt-2.5 text-sm leading-6 ${
                    step.highlighted ? "text-cream/80 dark:text-forest-deep/80" : "text-stone"
                  }`}
                >
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
};

export default HowItWorks;
