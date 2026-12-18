import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  LayoutGrid,
  MapPin,
  Plus,
  Sprout,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import storyTeam from "@/app/assets/home/story-3.jpg";
import type { HomeStats } from "./stats";

type ImpactStatsProps = {
  stats: HomeStats;
  eyebrow?: string;
  accent?: string;
  linkHref?: string;
  linkLabel?: string;
};

type StatItem = {
  value: string;
  label: string;
  icon: LucideIcon;
};

const whyChooseUs = [
  {
    title: "Verified events & organizers",
    answer:
      "Every listing shows the organizer, venue, date, and what volunteers should expect — clear before you join.",
  },
  {
    title: "Flexible & local opportunities",
    answer:
      "Filter by cause and city to find events that fit your schedule, from a single morning to a full day.",
  },
  {
    title: "Track your impact",
    answer:
      "Your joined events stay in your dashboard, so you can see the community work you have been part of.",
  },
  {
    title: "Community of changemakers",
    answer:
      "Meet neighbours who care about the same causes and turn one afternoon into lasting connections.",
  },
] as const;

// Dark Impact section: real stats, arch photo, Why Choose Us accordion.
const ImpactStats = ({
  stats,
  eyebrow = "Our impact",
  accent = "Big Change.",
  linkHref = "/about-us",
  linkLabel = "See our story",
}: ImpactStatsProps) => {
  const items: StatItem[] = [
    {
      value: String(stats.totalEvents),
      label: "Events listed",
      icon: CalendarDays,
    },
    {
      value: `${stats.volunteerSpots}+`,
      label: "Volunteer spots",
      icon: UsersRound,
    },
    {
      value: String(stats.categories),
      label: "Causes covered",
      icon: LayoutGrid,
    },
    {
      value: String(stats.cities),
      label: "Cities reached",
      icon: MapPin,
    },
  ];

  return (
    <section aria-labelledby="impact-heading" className="bg-canvas py-6 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest text-cream shadow-2xl shadow-forest/25 dark:bg-forest-deep">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border border-gold/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 right-1/3 h-80 w-80 rounded-full bg-leaf/20 blur-3xl"
          />

          <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.8fr_1fr] lg:gap-12 lg:p-12">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                <span aria-hidden="true" className="h-px w-6 bg-gold" />
                {eyebrow}
              </p>
              <h2
                id="impact-heading"
                className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl"
              >
                Small Actions.
                <span className="block italic text-gold">{accent}</span>
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-cream/75 sm:text-base">
                Every hour volunteered brings us closer to a kinder, greener
                and stronger world — one event, one connection, one community
                at a time.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-6">
                {items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label}>
                      <dt className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-cream/60">
                        <Icon aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                        {item.label}
                      </dt>
                      <dd className="mt-1 font-serif text-4xl text-cream">
                        {item.value}
                      </dd>
                    </div>
                  );
                })}
              </dl>

              <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-xs font-semibold text-cream/80">
                {["Free to join", "No experience needed", "Events near you"].map(
                  (point) => (
                    <li key={point} className="inline-flex items-center gap-1.5">
                      <Check aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                      {point}
                    </li>
                  ),
                )}
              </ul>
            </div>

            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              <div className="relative aspect-[4/4.6] overflow-hidden rounded-t-[999px] rounded-b-[1.75rem] ring-1 ring-cream/20">
                <Image
                  src={storyTeam}
                  alt="Volunteers smiling together during a community event."
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 28vw, 80vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-4 left-1/2 w-[88%] -translate-x-1/2 rounded-2xl bg-cream p-4 text-forest shadow-xl">
                <p className="flex items-center gap-2 text-sm font-bold">
                  <Sprout aria-hidden="true" className="h-4 w-4 text-leaf" />
                  Together we grow
                </p>
                <p className="mt-0.5 text-xs text-stone">
                  Planting hope, one event at a time.
                </p>
              </div>
            </div>

            <div className="pt-4 lg:pt-0">
              <h3 className="font-serif text-2xl">Why Choose Us</h3>
              <p className="mt-2 text-sm leading-6 text-cream/70">
                Everything you need to volunteer with confidence.
              </p>

              <div className="mt-5 divide-y divide-cream/15 border-y border-cream/15">
                {whyChooseUs.map((item, index) => (
                  <details key={item.title} open={index === 0} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-left text-sm font-bold transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold [&::-webkit-details-marker]:hidden">
                      {item.title}
                      <span className="faq-plus flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-cream/25 transition-transform duration-300">
                        <Plus aria-hidden="true" className="h-4 w-4" />
                      </span>
                    </summary>
                    <p className="pb-4 text-sm leading-6 text-cream/70">
                      {item.answer}
                    </p>
                  </details>
                ))}
              </div>

              <Link
                href={linkHref}
                className="group mt-6 inline-flex items-center gap-2 rounded-full border border-cream/30 px-5 py-2.5 text-sm font-bold transition hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                {linkLabel}
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ImpactStats;
