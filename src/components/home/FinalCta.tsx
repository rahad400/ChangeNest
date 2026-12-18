import Link from "next/link";
import { ArrowRight, Check, Sprout } from "lucide-react";

const marqueeWords = [
  "Volunteer",
  "Give",
  "Connect",
  "Grow",
  "Volunteer",
  "Give",
  "Connect",
  "Grow",
] as const;

// Final CTA: wave marquee line + boro headline + Join button.
const FinalCta = () => {
  return (
    <section aria-labelledby="final-cta-heading" className="bg-canvas pb-16 pt-4 sm:pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest text-center text-cream shadow-2xl shadow-forest/25 dark:bg-forest-deep">
          {/* Marquee strip — CSS transform animation, page slow kore na. */}
          <div
            aria-hidden="true"
            className="relative -rotate-1 scale-[1.02] overflow-hidden border-y border-gold/25 bg-forest-deep/60 py-2.5"
          >
            <div className="marquee-track flex w-max items-center gap-8 pr-8">
              {[...marqueeWords, ...marqueeWords].map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="inline-flex items-center gap-8 font-serif text-lg italic tracking-wide text-gold"
                >
                  {word}
                  <Sprout className="h-4 w-4 text-moss" />
                </span>
              ))}
            </div>
          </div>

          <div className="relative px-6 py-14 sm:px-10 sm:py-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-leaf/25 blur-3xl"
            />
            <h2
              id="final-cta-heading"
              className="relative mx-auto max-w-2xl font-serif text-4xl leading-[1.12] sm:text-5xl"
            >
              Ready to Make a{" "}
              <span className="italic text-gold">Difference?</span>
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-sm leading-7 text-cream/75 sm:text-base">
              Your time, skills and heart can change lives. Join ChangeNest
              today and be part of something bigger.
            </p>

            <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/sign-up"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-forest-deep shadow-lg shadow-gold/25 transition hover:-translate-y-0.5 hover:bg-[#f0c678] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest motion-reduce:transform-none"
              >
                Join ChangeNest — It&apos;s Free
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
              <Link
                href="/upcoming-event"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/35 px-7 py-3.5 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest motion-reduce:transform-none"
              >
                Explore Events
              </Link>
            </div>

            <ul className="relative mt-7 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-semibold text-cream/75">
              {["Free to join", "No experience needed", "Cancel anytime"].map(
                (point) => (
                  <li key={point} className="inline-flex items-center gap-1.5">
                    <Check aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                    {point}
                  </li>
                ),
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCta;
