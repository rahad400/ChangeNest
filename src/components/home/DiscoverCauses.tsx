import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Heart, Leaf, Sprout } from "lucide-react";
import activityGarden from "@/app/assets/home/activity-garden.jpg";
import eventCommunity from "@/app/assets/home/event-community.jpg";
import eventEducation from "@/app/assets/home/event-education.jpg";

// Discover Causes: tilted photo stack + honest checklist (fake match % na).
const DiscoverCauses = () => {
  const points = [
    "Curated by cause, city, and schedule",
    "Clear venue, time, and volunteer spots",
    "Meet like-minded people near you",
  ] as const;

  return (
    <section aria-labelledby="discover-heading" className="overflow-hidden bg-canvas py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-10 lg:px-8">
        <div className="relative mx-auto h-[22rem] w-full max-w-xl sm:h-[26rem]">
          <div className="absolute left-0 top-6 w-[62%] -rotate-3 overflow-hidden rounded-[1.5rem] shadow-xl shadow-forest/15 ring-4 ring-surface">
            <div className="relative aspect-[4/3]">
              <Image
                src={activityGarden}
                alt="Volunteers caring for a community garden."
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 30vw, 60vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="absolute right-0 top-0 w-[52%] rotate-2 overflow-hidden rounded-[1.5rem] shadow-xl shadow-forest/15 ring-4 ring-surface">
            <div className="relative aspect-[4/3]">
              <Image
                src={eventEducation}
                alt="A volunteer reading with children at a learning event."
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 26vw, 50vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="absolute bottom-0 left-[22%] w-[56%] -rotate-1 overflow-hidden rounded-[1.5rem] shadow-xl shadow-forest/15 ring-4 ring-surface">
            <div className="relative aspect-[16/10]">
              <Image
                src={eventCommunity}
                alt="Neighbours volunteering together in their community."
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 28vw, 55vw"
                className="object-cover"
              />
            </div>
          </div>

          <span
            aria-hidden="true"
            className="absolute -left-2 top-0 flex h-11 w-11 items-center justify-center rounded-full bg-forest text-gold shadow-lg dark:bg-moss dark:text-forest-deep"
          >
            <Leaf className="h-5 w-5" />
          </span>
          <span
            aria-hidden="true"
            className="absolute bottom-16 right-2 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-forest-deep shadow-lg"
          >
            <Heart className="h-5 w-5" />
          </span>

          <div className="absolute bottom-6 left-0 rounded-2xl border border-line bg-surface px-4 py-3 shadow-lg shadow-forest/10">
            <p className="flex items-center gap-2 text-xs font-bold text-forest dark:text-moss">
              <Sprout aria-hidden="true" className="h-4 w-4 text-leaf" />
              New events added by the community
            </p>
          </div>
        </div>

        <div>
          <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-leaf dark:text-moss">
            <span aria-hidden="true" className="h-px w-6 bg-gold" />
            Personalized for you
          </p>
          <h2
            id="discover-heading"
            className="mt-4 font-serif text-4xl leading-[1.1] text-ink sm:text-5xl"
          >
            Discover Causes That{" "}
            <span className="italic text-leaf dark:text-moss">Match You</span>
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-7 text-stone sm:text-base">
            Tell us what you care about by choosing a cause and city — we will
            show volunteer opportunities that fit your interests and your
            schedule.
          </p>

          <ul className="mt-6 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm font-medium text-ink/80">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-moss/20 text-leaf dark:text-moss">
                  <Check aria-hidden="true" className="h-3 w-3" />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/upcoming-event"
              className="group inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:bg-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 motion-reduce:transform-none dark:bg-moss dark:text-forest-deep"
            >
              Find My Matches
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <span className="text-xs font-semibold text-stone">
              No commitment · Free to join
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DiscoverCauses;
