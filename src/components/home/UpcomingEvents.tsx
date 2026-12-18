"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  MapPin,
  SearchX,
  UsersRound,
} from "lucide-react";
import {
  getEventCategoryLabel,
  getEventImageUrl,
  getEventLocation,
  getEventTimeRange,
} from "@/app/lib/event-display";
import type { IEvent } from "@/types";
import { categories } from "./data";
import { useHomeSearch } from "./HomeSearch";
import { SectionHeading } from "./ui";

type UpcomingEventsProps = {
  events: IEvent[];
  failed: boolean;
};

const monthNames = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

const getDateBadge = (date: string): { day: string; month: string } => {
  const parts = date.split("-");
  const monthIndex = Number(parts[1]) - 1;
  return {
    day: parts[2] ? String(Number(parts[2])) : "--",
    month: monthNames[monthIndex] ?? "",
  };
};

// Premium event card: date badge, category pill, location, spots, Join button.
const EventCard = ({ event }: { event: IEvent }) => {
  const { values } = event;
  const imageUrl = getEventImageUrl(event.image);
  const badge = getDateBadge(values.date);
  const capacity = Number(values.capacity);
  const hasCapacity =
    Number.isFinite(capacity) && capacity > 0 && capacity <= 500;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-sm shadow-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/10 motion-reduce:transform-none">
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-moss/15">
        {imageUrl ? (
          <Image
            src={imageUrl}
            alt={`${values.title} community event`}
            fill
            unoptimized
            loading="lazy"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.04] motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <CalendarDays aria-hidden="true" className="h-12 w-12 text-leaf/50" />
          </div>
        )}

        <span className="absolute left-3 top-3 flex flex-col items-center rounded-2xl bg-surface/95 px-3 py-1.5 text-forest shadow-md backdrop-blur dark:text-moss">
          <span className="font-serif text-xl leading-none">{badge.day}</span>
          <span className="text-[10px] font-bold uppercase tracking-wider">
            {badge.month}
          </span>
        </span>

        <span className="absolute bottom-3 right-3 rounded-full bg-forest/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-cream backdrop-blur">
          {getEventCategoryLabel(values.categoryId)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="flex items-start gap-1.5 text-xs font-medium text-stone">
          <MapPin aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-leaf" />
          <span className="line-clamp-1">
            {getEventLocation(values.venue, values.city)}
          </span>
        </p>

        <h3 className="mt-2 line-clamp-2 font-serif text-[1.35rem] leading-snug text-ink">
          <Link
            href={`/upcoming-event/${event._id}`}
            className="transition-colors hover:text-leaf focus-visible:outline-none focus-visible:underline dark:hover:text-moss"
          >
            {values.title}
          </Link>
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-6 text-stone">
          {values.description}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-stone">
            <span className="inline-flex items-center gap-1.5">
              <Clock3 aria-hidden="true" className="h-3.5 w-3.5 text-leaf" />
              {getEventTimeRange(values.startTime, values.endTime)}
            </span>
            {hasCapacity ? (
              <span className="inline-flex items-center gap-1.5">
                <UsersRound aria-hidden="true" className="h-3.5 w-3.5 text-leaf" />
                Up to {capacity} volunteers
              </span>
            ) : null}
          </div>

          <Link
            href={`/upcoming-event/${event._id}`}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-4 py-3 text-sm font-bold text-cream transition hover:bg-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 active:scale-[0.98] dark:bg-moss dark:text-forest-deep dark:hover:bg-gold"
          >
            View &amp; Join Event
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
};

const UpcomingEvents = ({ events, failed }: UpcomingEventsProps) => {
  const { query, category, city, setCategory, clearFilters, hasFilters } =
    useHomeSearch();

  const today = new Date().toISOString().slice(0, 10);
  const upcoming = events
    .filter((event) => event.values.date >= today)
    .sort((a, b) => a.values.date.localeCompare(b.values.date));

  // Upcoming na thakle recent real event dekhai — heading eo sotyi kotha boli.
  const showingRecent = upcoming.length === 0 && events.length > 0;
  const source = showingRecent
    ? [...events].sort((a, b) => b.values.date.localeCompare(a.values.date))
    : upcoming;

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = source.filter((event) => {
    const { values } = event;
    const matchesQuery =
      !normalizedQuery ||
      values.title.toLowerCase().includes(normalizedQuery) ||
      values.city.toLowerCase().includes(normalizedQuery) ||
      values.venue.toLowerCase().includes(normalizedQuery) ||
      values.description.toLowerCase().includes(normalizedQuery);
    const matchesCategory =
      category === "all" || values.categoryId === category;
    const matchesCity = city === "all" || values.city.trim() === city;
    return matchesQuery && matchesCategory && matchesCity;
  });

  const visible = filtered.slice(0, 6);

  return (
    <section
      id="upcoming-events"
      aria-labelledby="upcoming-heading"
      className="scroll-mt-28 bg-canvas pb-16 pt-2 sm:pb-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="upcoming-heading"
          eyebrow={showingRecent ? "From the community" : "Upcoming events"}
          title={
            showingRecent ? (
              <>
                Recent Events From{" "}
                <span className="italic text-leaf dark:text-moss">
                  Our Community
                </span>
              </>
            ) : (
              <>
                Find Events That{" "}
                <span className="italic text-leaf dark:text-moss">
                  Inspire You
                </span>
              </>
            )
          }
          description={
            showingRecent
              ? "New dates are being planned. See what the community has been doing — and host the next one."
              : "Join an event near you and make a difference in your community."
          }
          action={
            <Link
              href="/upcoming-event"
              className="group inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:text-leaf dark:text-moss"
            >
              View all events
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          }
        />

        {/* Category filter tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filter events by category"
        >
          <button
            type="button"
            aria-pressed={category === "all"}
            onClick={() => setCategory("all")}
            className={`rounded-full px-4 py-2 text-xs font-bold transition active:scale-[0.97] ${
              category === "all"
                ? "bg-forest text-cream dark:bg-moss dark:text-forest-deep"
                : "border border-line bg-surface text-ink/70 hover:border-leaf/50"
            }`}
          >
            All
          </button>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition active:scale-[0.97] ${
                category === item.id
                  ? "bg-forest text-cream dark:bg-moss dark:text-forest-deep"
                  : "border border-line bg-surface text-ink/70 hover:border-leaf/50"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {failed ? (
          <div className="mt-10 rounded-[1.75rem] border border-gold/40 bg-gold/10 p-8 text-center">
            <p className="font-serif text-2xl text-ink">
              Events could not be loaded right now.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone">
              Please refresh the page in a moment, or browse the events page.
            </p>
            <Link
              href="/upcoming-event"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-bold text-cream transition hover:bg-leaf dark:bg-moss dark:text-forest-deep"
            >
              Open events page
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        ) : visible.length > 0 ? (
          <>
            <p className="mt-6 text-sm text-stone" aria-live="polite">
              Showing {visible.length} of {filtered.length} event
              {filtered.length === 1 ? "" : "s"}
            </p>
            <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {visible.map((event) => (
                <li key={event._id}>
                  <EventCard event={event} />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="mt-10 rounded-[1.75rem] border border-dashed border-line bg-surface p-10 text-center">
            <SearchX aria-hidden="true" className="mx-auto h-10 w-10 text-leaf/60" />
            <p className="mt-4 font-serif text-2xl text-ink">
              No events match your search yet.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone">
              Try a different keyword or category — or create the event your
              community needs.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {hasFilters ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-full border border-forest/25 px-6 py-3 text-sm font-bold text-forest transition hover:bg-forest hover:text-cream dark:border-moss/40 dark:text-moss"
                >
                  Clear filters
                </button>
              ) : null}
              <Link
                href="/create-event"
                className="rounded-full bg-gold px-6 py-3 text-sm font-bold text-forest-deep transition hover:bg-[#f0c678]"
              >
                Create an event
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default UpcomingEvents;
