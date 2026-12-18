import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  LayoutGrid,
  MapPin,
  Plus,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import eventCleanup from "@/app/assets/home/event-cleanup.jpg";
import eventCommunity from "@/app/assets/home/event-community.jpg";
import eventEducation from "@/app/assets/home/event-education.jpg";
import eventHealth from "@/app/assets/home/event-health.jpg";
import type { HomeStats } from "./home/stats";

type BannerProps = {
  stats: HomeStats;
};

type StatItem = {
  value: string;
  label: string;
  detail: string;
  icon: LucideIcon;
};

// Reference-er moto golden-hour beach cleanup photo (Pexels, free license).
const heroImageUrl =
  "https://images.pexels.com/photos/36713500/pexels-photo-36713500/free-photo-of-volunteers-cleaning-beach-shoreline-at-sunset.jpeg?auto=compress&cs=tinysrgb&w=1920";

// Design 2 hero: full-bleed photo, centered serif headline, stats strip overlap.
const Banner = ({ stats }: BannerProps) => {
  const statItems: StatItem[] = [
    {
      value: `${stats.volunteerSpots}+`,
      label: "Volunteer Spots",
      detail: "Opened by organizers",
      icon: UsersRound,
    },
    {
      value: String(stats.totalEvents),
      label: "Events",
      detail: "Listed by the community",
      icon: CalendarDays,
    },
    {
      value: String(stats.cities),
      label: "Cities",
      detail: "Across Bangladesh",
      icon: MapPin,
    },
    {
      value: String(stats.categories),
      label: "Causes",
      detail: "Ways to get involved",
      icon: LayoutGrid,
    },
  ];

  const thumbs = [eventCleanup, eventEducation, eventHealth, eventCommunity];

  return (
    <section aria-labelledby="hero-heading" className="relative bg-canvas">
      <div className="relative isolate overflow-hidden bg-forest-deep">
        <Image
          src={heroImageUrl}
          alt="Volunteers cleaning litter from a sandy beach shoreline at golden hour, carrying trash bags."
          fill
          priority
          sizes="100vw"
          quality={75}
          className="object-cover object-center"
        />
        {/* Dark green overlay — text readable, photo still visible. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-forest-deep/45 to-forest-deep/80"
        />

        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 pb-32 pt-36 text-center sm:px-6 sm:pb-36 sm:pt-44 lg:pb-40 lg:pt-48">
          <span className="rise-in inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-deep/50 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-gold backdrop-blur sm:text-[11px]">
            <span aria-hidden="true" className="text-gold">★</span>
            Volunteers for a Better Tomorrow
          </span>

          <h1
            id="hero-heading"
            className="rise-in mt-7 font-serif text-[2.9rem] font-normal leading-[1.05] tracking-tight text-cream [animation-delay:80ms] sm:text-6xl lg:text-7xl"
          >
            Together We Grow.
            <span className="block">
              Together We{" "}
              <span className="italic text-gold">Change.</span>
            </span>
          </h1>

          <p className="rise-in mt-6 max-w-2xl text-base leading-7 text-cream/85 [animation-delay:160ms] sm:text-lg sm:leading-8">
            Find meaningful volunteer events near you and be part of a
            community creating lasting impact — one act of kindness at a time.
          </p>

          <div className="rise-in mt-9 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
            <Link
              href="/upcoming-event"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-bold text-forest-deep shadow-lg shadow-gold/25 transition hover:-translate-y-0.5 hover:bg-[#f0c678] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest-deep motion-reduce:transform-none"
            >
              Explore Events
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              href="/create-event"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/60 bg-cream/10 px-7 py-3.5 text-sm font-bold text-cream backdrop-blur transition hover:-translate-y-0.5 hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest-deep motion-reduce:transform-none"
            >
              <Plus aria-hidden="true" className="h-4 w-4" />
              Create Event
            </Link>
          </div>

          <div className="rise-in mt-9 flex flex-col items-center gap-3 [animation-delay:320ms] sm:flex-row sm:gap-4">
            <span className="flex -space-x-3">
              {thumbs.map((thumb, index) => (
                <span
                  key={index}
                  className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-cream"
                >
                  <Image
                    src={thumb}
                    alt=""
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </span>
              ))}
            </span>
            <span className="text-left text-sm text-cream/85">
              <span className="block font-bold text-cream">
                Joined by volunteers across Bangladesh
              </span>
              <span className="inline-flex items-center gap-1.5 text-cream/70">
                <Clock3 aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                Free to join · No experience needed
              </span>
            </span>
          </div>
        </div>
      </div>

      {/* Stats strip — hero-r niche overlap, real data. */}
      <div className="relative z-10 mx-auto -mt-20 max-w-6xl px-4 sm:-mt-24 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-y-6 rounded-[1.75rem] border border-line bg-surface px-6 py-6 shadow-2xl shadow-forest/15 lg:grid-cols-4 lg:divide-x lg:divide-line">
          {statItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className="flex items-center gap-4 lg:justify-center"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-moss/15 text-leaf dark:text-moss">
                  <Icon aria-hidden="true" className="h-6 w-6" />
                </span>
                <span>
                  <dd className="font-serif text-3xl leading-none text-forest dark:text-moss">
                    {item.value}
                  </dd>
                  <dt className="mt-1.5 text-xs font-bold uppercase tracking-wide text-ink">
                    {item.label}
                  </dt>
                  <dd className="text-xs text-stone">{item.detail}</dd>
                </span>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
};

export default Banner;
