import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Check,
  ChevronRight,
  Eye,
  Heart,
  HeartHandshake,
  Home,
  LayoutGrid,
  MapPin,
  ShieldCheck,
  Sprout,
  Target,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import activityGarden from "@/app/assets/home/activity-garden.jpg";
import eventCommunity from "@/app/assets/home/event-community.jpg";
// About hero: volunteers tree planting (Pexels, free license).
const heroImage =
  "https://images.pexels.com/photos/5029929/pexels-photo-5029929.jpeg?auto=compress&cs=tinysrgb&w=1200";
import { fetchAllEvents } from "@/app/lib/events";
import FinalCta from "@/components/home/FinalCta";
import HowItWorks from "@/components/home/HowItWorks";
import ImpactStats from "@/components/home/ImpactStats";
import { getHomeStats } from "@/components/home/stats";
import {
  arrowStyles,
  cardStyles,
  primaryButtonStyles,
  secondaryButtonStyles,
} from "@/components/home/ui";

export const metadata: Metadata = {
  title: "About Us | ChangeNest",
  description:
    "Learn how ChangeNest connects volunteers, event organizers, and communities to create positive social change.",
};

type Value = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const values: Value[] = [
  {
    title: "Community",
    description: "We grow stronger together, side by side.",
    icon: UsersRound,
  },
  {
    title: "Trust",
    description: "Clear event details, built with integrity.",
    icon: ShieldCheck,
  },
  {
    title: "Inclusivity",
    description: "Everyone is welcome — every voice belongs.",
    icon: HeartHandshake,
  },
  {
    title: "Positive Impact",
    description: "Small actions today, lasting results tomorrow.",
    icon: Sprout,
  },
];

const introPoints = [
  "Easy discovery of local events",
  "Hands-on, flexible participation",
  "Clear causes and trusted organizers",
  "A caring community that supports you",
] as const;

// About page: home page er-i design system, real event data diye stats.
export default async function AboutUsPage() {
  const { events, failed } = await fetchAllEvents();
  const today = new Date().toISOString().slice(0, 10);
  const stats = getHomeStats(events, today);

  const statItems = [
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

  return (
    <main className="home-theme bg-canvas">
      {/* Hero: badge, serif headline, arch photo, floating pill tag. */}
      <section aria-labelledby="about-heading" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-24 h-72 w-72 rounded-full bg-moss/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-14 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:px-8 lg:pb-20 lg:pt-20">
          <div className="max-w-2xl">
            <p className="rise-in inline-flex items-center gap-2 rounded-full border border-leaf/25 bg-surface px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-leaf shadow-sm shadow-forest/5 dark:text-moss">
              <Sprout aria-hidden="true" className="h-3.5 w-3.5" />
              About ChangeNest
            </p>

            <h1
              id="about-heading"
              className="rise-in mt-6 font-serif text-5xl font-normal leading-[1.05] tracking-tight text-ink [animation-delay:80ms] sm:text-6xl lg:text-7xl"
            >
              Together, We Can Make a{" "}
              <span className="italic text-ochre dark:text-gold">Difference.</span>
            </h1>

            <p className="rise-in mt-6 max-w-xl text-base leading-7 text-stone [animation-delay:160ms] sm:text-lg sm:leading-8">
              ChangeNest connects passionate people with meaningful causes.
              We believe small actions, when done together, create lasting
              change for our communities and the planet.
            </p>

            <div className="rise-in mt-8 flex flex-col gap-3 [animation-delay:240ms] sm:flex-row">
              <Link href="/upcoming-event" className={primaryButtonStyles}>
                Explore Events
                <ArrowRight aria-hidden="true" className={arrowStyles} />
              </Link>
              <Link href="/contact" className={secondaryButtonStyles}>
                Contact Us
                <ArrowRight aria-hidden="true" className={arrowStyles} />
              </Link>
            </div>

            <nav aria-label="Breadcrumb" className="mt-8">
              <ol className="flex items-center gap-1.5 text-sm font-semibold text-stone">
                <li>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-1.5 transition hover:text-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf dark:hover:text-moss"
                  >
                    <Home aria-hidden="true" className="h-4 w-4" />
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-4 w-4" />
                </li>
                <li aria-current="page" className="text-ochre dark:text-gold">
                  About
                </li>
              </ol>
            </nav>
          </div>

          <div className="relative mx-auto w-full max-w-xl">
            <div className="relative aspect-[4/3.4] overflow-hidden rounded-t-[999px] rounded-b-[2rem] shadow-2xl shadow-forest/20 ring-1 ring-line sm:aspect-[4/3]">
              <Image
                src={heroImage}
                alt="Volunteers planting a young tree together."
                fill
                priority
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="object-cover"
              />
            </div>

            <span className="float-soft absolute left-3 top-10 inline-flex items-center gap-2.5 rounded-2xl bg-surface/95 px-4 py-3 shadow-xl shadow-forest/15 backdrop-blur sm:-left-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-moss/15 text-leaf dark:text-moss">
                <Heart aria-hidden="true" className="h-4.5 w-4.5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-ink">Caring</span>
                <span className="block text-xs text-stone">Real impact</span>
              </span>
            </span>

            <span className="float-soft absolute -bottom-5 right-3 inline-flex items-center gap-2.5 rounded-2xl bg-surface/95 px-4 py-3 shadow-xl shadow-forest/15 backdrop-blur [animation-delay:1.2s] sm:-right-2">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold/20 text-ochre dark:text-gold">
                <UsersRound aria-hidden="true" className="h-4.5 w-4.5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-ink">Community</span>
                <span className="block text-xs text-stone">
                  {failed
                    ? "Volunteers across Bangladesh"
                    : `${stats.totalEvents} events listed so far`}
                </span>
              </span>
            </span>

            {!failed ? (
              <div className="absolute -bottom-5 left-3 rounded-2xl bg-surface/95 px-5 py-4 shadow-xl shadow-forest/15 backdrop-blur sm:-left-6">
                <p className="font-serif text-3xl leading-none text-forest dark:text-moss">
                  {stats.volunteerSpots}+
                </p>
                <p className="mt-1 text-xs font-semibold text-stone">
                  Volunteer spots opened
                </p>
              </div>
            ) : null}
          </div>
        </div>

        {/* Stats strip: home er motoi, real backend data. */}
        <div className="relative mx-auto max-w-6xl px-4 pb-4 pt-8 sm:px-6 lg:px-8">
          {failed ? (
            <p className={`${cardStyles} px-6 py-5 text-center text-sm font-semibold text-stone`}>
              Live community numbers are taking a short break — events are
              still open to explore.
            </p>
          ) : (
            <dl className="grid grid-cols-2 gap-y-6 rounded-[1.75rem] border border-line bg-surface px-6 py-6 shadow-xl shadow-forest/10 lg:grid-cols-4 lg:divide-x lg:divide-line">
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
          )}
        </div>
      </section>

      {/* 01 Introduction */}
      <section aria-labelledby="intro-heading" className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl shadow-forest/15 ring-1 ring-line">
              <Image
                src={eventCommunity}
                alt="ChangeNest volunteers talking and laughing together at a community meetup."
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="object-cover"
              />
            </div>
            <figure className="absolute -bottom-6 left-5 max-w-[16rem] rounded-2xl bg-surface p-5 shadow-xl shadow-forest/15">
              <blockquote className="font-serif text-lg leading-snug text-ink">
                “A community that shows up for each other.”
              </blockquote>
              <figcaption className="mt-2 text-xs font-semibold text-stone">
                — ChangeNest Community
              </figcaption>
            </figure>
          </div>

          <div className="pt-6 lg:pt-0">
            <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-leaf dark:text-moss">
              <span className="font-serif text-base normal-case tracking-normal text-ochre dark:text-gold">
                01
              </span>
              <span aria-hidden="true" className="h-px w-6 bg-gold" />
              Introduction
            </p>
            <h2
              id="intro-heading"
              className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl"
            >
              What is{" "}
              <span className="italic text-leaf dark:text-moss">ChangeNest?</span>
            </h2>
            <p className="mt-5 leading-7 text-stone">
              ChangeNest is a volunteering and community platform built to
              make giving back simple, joyful and accessible. We bring
              together people, organizers and local causes in one place — so
              anyone can discover events, join hands-on activities and grow a
              stronger, kinder world.
            </p>
            <p className="mt-4 leading-7 text-stone">
              From tree planting and cleanups to food drives and mentoring,
              every action matters — and every person belongs here.
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {introPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-semibold text-ink"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-moss/20 text-leaf dark:text-moss">
                    <Check aria-hidden="true" className="h-3 w-3" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>

            <Link
              href="/upcoming-event"
              className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-leaf transition hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf dark:text-moss dark:hover:text-cream"
            >
              See the community in action
              <ArrowRight aria-hidden="true" className={arrowStyles} />
            </Link>
          </div>
        </div>
      </section>

      {/* 02 Mission & Vision */}
      <section aria-labelledby="purpose-heading" className="pb-16 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-leaf dark:text-moss">
                <span className="font-serif text-base normal-case tracking-normal text-ochre dark:text-gold">
                  02
                </span>
                <span aria-hidden="true" className="h-px w-6 bg-gold" />
                Mission &amp; Vision
              </p>
              <h2
                id="purpose-heading"
                className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl"
              >
                Our Purpose, Our{" "}
                <span className="italic text-ochre dark:text-gold">Promise.</span>
              </h2>
              <p className="mt-4 max-w-xl leading-7 text-stone">
                We exist to turn good intentions into real, everyday action.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                <article className={`${cardStyles} p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-forest/10 motion-reduce:transform-none`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-moss/15 text-leaf dark:text-moss">
                    <Target aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl text-ink">Our Mission</h3>
                  <p className="mt-2.5 text-sm leading-6 text-stone">
                    To empower everyone to create positive change by
                    connecting people with volunteer opportunities that are
                    easy to find, join and love.
                  </p>
                  <p className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-leaf dark:text-moss">
                    <Sprout aria-hidden="true" className="h-3.5 w-3.5" />
                    Action. Connection. Impact.
                  </p>
                </article>

                <article className={`${cardStyles} p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-forest/10 motion-reduce:transform-none`}>
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/20 text-ochre dark:text-gold">
                    <Eye aria-hidden="true" className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-2xl text-ink">Our Vision</h3>
                  <p className="mt-2.5 text-sm leading-6 text-stone">
                    A world where every community is greener, kinder and
                    stronger — powered by people who care and take small
                    actions together.
                  </p>
                  <p className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-ochre dark:text-gold">
                    <Sprout aria-hidden="true" className="h-3.5 w-3.5" />
                    Greener. Kinder. Stronger.
                  </p>
                </article>
              </div>
            </div>

            <div className="relative min-h-72 overflow-hidden rounded-[2rem] shadow-xl shadow-forest/15 ring-1 ring-line lg:min-h-full">
              <Image
                src={activityGarden}
                alt="Hands holding soil with a young green seedling growing."
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-forest-deep/70 via-transparent to-transparent"
              />
              <p className="absolute bottom-6 left-6 font-serif text-3xl italic leading-tight text-cream">
                Greener,
                <span className="block">Kinder,</span>
                <span className="block">Stronger</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 03 Values */}
      <section aria-labelledby="values-heading" className="pb-6 sm:pb-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-moss/15 px-6 py-12 dark:bg-surface sm:px-10">
            <div className="text-center">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-leaf dark:text-moss">
                <span className="font-serif text-base normal-case tracking-normal text-ochre dark:text-gold">
                  03
                </span>
                <span aria-hidden="true" className="h-px w-6 bg-gold" />
                Our Values
                <span aria-hidden="true" className="h-px w-6 bg-gold" />
              </p>
              <h2
                id="values-heading"
                className="mt-4 font-serif text-4xl leading-[1.1] tracking-tight text-ink sm:text-5xl"
              >
                The Values That{" "}
                <span className="italic text-leaf dark:text-moss">Guide Us</span>
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-stone sm:text-base">
                Everything we do at ChangeNest is rooted in what we believe.
              </p>
            </div>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <li
                    key={value.title}
                    className="rounded-[1.5rem] bg-surface p-6 shadow-sm shadow-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-forest/10 motion-reduce:transform-none"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-moss/15 text-leaf dark:text-moss">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </span>
                    <h3 className="mt-4 font-serif text-xl text-ink">{value.title}</h3>
                    <p className="mt-1.5 text-sm leading-6 text-stone">
                      {value.description}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* 04 How ChangeNest Works — home component reuse. */}
      <HowItWorks
        eyebrow="04 · How ChangeNest works"
        title={
          <>
            Simple Steps.{" "}
            <span className="italic text-leaf dark:text-moss">Real Change.</span>
          </>
        }
        description="Joining us takes less than a minute — and your impact starts right away."
      />

      {/* 05 Impact — home dark section reuse, real stats. */}
      <ImpactStats
        stats={stats}
        eyebrow="05 · Our impact"
        accent="Real Impact."
        linkHref="/upcoming-event"
        linkLabel="Explore events"
      />

      {/* 06 Join Our Community — honest, fake team/count nai. */}
      <section aria-labelledby="community-heading" className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-10 text-cream shadow-2xl shadow-forest/25 dark:bg-forest-deep sm:px-10 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-leaf/25 blur-3xl"
            />
            <div className="relative max-w-2xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-gold">
                <span className="font-serif text-base normal-case tracking-normal">
                  06
                </span>
                <span aria-hidden="true" className="h-px w-6 bg-gold" />
                Our Community
              </p>
              <h2
                id="community-heading"
                className="mt-4 font-serif text-4xl leading-[1.1] sm:text-5xl"
              >
                Join Our{" "}
                <span className="italic text-gold">Community</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-cream/75 sm:text-base">
                Be part of a movement of kind, driven people creating a
                better tomorrow — one event at a time.
                {!failed
                  ? ` Right now ${stats.totalEvents} events across ${stats.cities} cities are waiting for helping hands.`
                  : ""}
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href="/sign-up"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-forest-deep shadow-lg shadow-gold/25 transition hover:-translate-y-0.5 hover:bg-[#f0c678] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest motion-reduce:transform-none"
                >
                  Become a Volunteer
                  <ArrowRight aria-hidden="true" className={arrowStyles} />
                </Link>
                <Link
                  href="/sign-in"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/35 px-6 py-3.5 text-sm font-bold text-cream transition hover:-translate-y-0.5 hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-forest motion-reduce:transform-none"
                >
                  Already a member? Sign in
                </Link>
              </div>
            </div>

            <ul className="relative mt-10 grid shrink-0 gap-3 text-sm font-semibold text-cream/85 lg:mt-0">
              {[
                "Free to join, always",
                "No experience needed",
                "Organize your own event",
                "Track joined events in your dashboard",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold/20 text-gold">
                    <Check aria-hidden="true" className="h-3.5 w-3.5" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FinalCta />
    </main>
  );
}
