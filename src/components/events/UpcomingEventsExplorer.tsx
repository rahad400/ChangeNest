"use client";

import Link from "next/link";
import { useId, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CalendarPlus,
  ChevronDown,
  GraduationCap,
  HandHeart,
  HeartPulse,
  LayoutGrid,
  Leaf,
  MapPin,
  Megaphone,
  PawPrint,
  RotateCcw,
  Search,
  SearchX,
  ShieldAlert,
  UsersRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { eventCategories } from "@/app/lib/event-form";
import { getEventCategoryLabel } from "@/app/lib/event-display";
import UpcomingEventsCard from "@/components/events/UpcomingEeventCard";
import type { IEvent } from "@/types";

type UpcomingEventsExplorerProps = {
  initialEvents: IEvent[];
};

const PAGE_SIZE = 9;

// Category tile icon — reference er moto, shudhu real category gulo dekhay.
const categoryIcons: Record<string, LucideIcon> = {
  environment: Leaf,
  education: GraduationCap,
  healthcare: HeartPulse,
  "animal-welfare": PawPrint,
  charity: HandHeart,
  "community-service": UsersRound,
  "disaster-relief": ShieldAlert,
  "social-awareness": Megaphone,
};

const UpcomingEventsExplorer = ({ initialEvents }: UpcomingEventsExplorerProps) => {
  const searchInputId = useId();
  const categorySelectId = useId();
  const locationSelectId = useId();
  const resultsRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedCity, setSelectedCity] = useState<string>("all");
  const [page, setPage] = useState(1);

  // Upcoming thakle upcoming-i, na thakle sotyi kore recent — past event ke upcoming boli na.
  const today = new Date().toISOString().slice(0, 10);
  const upcomingEvents = useMemo(
    () =>
      initialEvents
        .filter((event) => event.values.date >= today)
        .sort((a, b) => a.values.date.localeCompare(b.values.date)),
    [initialEvents, today],
  );
  const hasUpcoming = upcomingEvents.length > 0;
  const baseEvents = useMemo(
    () =>
      hasUpcoming
        ? upcomingEvents
        : [...initialEvents].sort((a, b) =>
            b.values.date.localeCompare(a.values.date),
          ),
    [hasUpcoming, upcomingEvents, initialEvents],
  );

  // Category tile: shudhu jekhane real event ache, real count shoho.
  const categoryTiles = useMemo(
    () =>
      eventCategories
        .map((category) => ({
          ...category,
          count: baseEvents.filter(
            (event) => event.values.categoryId === category.id,
          ).length,
        }))
        .filter((category) => category.count > 0),
    [baseEvents],
  );

  const availableCities = useMemo(() => {
    const citySet = new Set<string>();
    for (const event of baseEvents) {
      const city = event.values.city.trim();
      // Junk lomba city bad — shudhu real city name.
      if (city && city.length <= 40) citySet.add(city);
    }
    return Array.from(citySet).sort();
  }, [baseEvents]);

  // Instant filter — cached data thekei, extra fetch na, tai fast.
  const filteredEvents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return baseEvents.filter((event) => {
      if (query) {
        const haystack = [
          event.values.title,
          event.values.city,
          event.values.venue,
          event.values.description,
          getEventCategoryLabel(event.values.categoryId),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      if (
        selectedCategory !== "all" &&
        event.values.categoryId !== selectedCategory
      ) {
        return false;
      }
      if (
        selectedCity !== "all" &&
        event.values.city.trim().toLowerCase() !== selectedCity.toLowerCase()
      ) {
        return false;
      }
      return true;
    });
  }, [baseEvents, searchQuery, selectedCategory, selectedCity]);

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageEvents = filteredEvents.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 ||
    selectedCategory !== "all" ||
    selectedCity !== "all";

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedCity("all");
    setPage(1);
  };

  const pickCategory = (categoryId: string) => {
    setSelectedCategory((current) =>
      current === categoryId ? "all" : categoryId,
    );
    setPage(1);
  };

  const scrollToResults = () => {
    resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const goToPage = (nextPage: number) => {
    setPage(nextPage);
    scrollToResults();
  };

  const inputStyles =
    "h-12 w-full rounded-full border border-line bg-surface text-sm text-ink shadow-sm shadow-forest/5 outline-none transition placeholder:text-stone/70 focus:border-leaf focus:ring-2 focus:ring-leaf/25";

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Search bar — type korlei instant filter, button results-e niye jay. */}
      <section
        aria-label="Search and filter events"
        className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_auto]"
      >
        <div className="relative">
          <label htmlFor={searchInputId} className="sr-only">
            Search events
          </label>
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
          />
          <input
            id={searchInputId}
            type="search"
            value={searchQuery}
            onChange={(event) => {
              setSearchQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Search events..."
            className={`${inputStyles} pl-11 pr-10`}
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-stone transition hover:bg-cream hover:text-ink dark:hover:bg-surface"
            >
              <X aria-hidden="true" className="h-4 w-4" />
            </button>
          ) : null}
        </div>

        <div className="relative">
          <label htmlFor={categorySelectId} className="sr-only">
            Category
          </label>
          <LayoutGrid
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
          />
          <select
            id={categorySelectId}
            value={selectedCategory}
            onChange={(event) => {
              setSelectedCategory(event.target.value);
              setPage(1);
            }}
            className={`${inputStyles} appearance-none pl-11 pr-10 font-medium`}
          >
            <option value="all">All Categories</option>
            {categoryTiles.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label} ({category.count})
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
          />
        </div>

        <div className="relative">
          <label htmlFor={locationSelectId} className="sr-only">
            Location
          </label>
          <MapPin
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
          />
          <select
            id={locationSelectId}
            value={selectedCity}
            onChange={(event) => {
              setSelectedCity(event.target.value);
              setPage(1);
            }}
            className={`${inputStyles} appearance-none pl-11 pr-10 font-medium`}
          >
            <option value="all">All Locations</option>
            {availableCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone"
          />
        </div>

        <button
          type="button"
          onClick={scrollToResults}
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-gold px-6 text-sm font-bold text-forest-deep shadow-lg shadow-gold/25 transition hover:bg-[#f0c678] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 sm:col-span-2 lg:col-span-1"
        >
          Search Events
          <ArrowRight
            aria-hidden="true"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
          />
        </button>
      </section>

      {/* Browse by Category — real count shoho icon tile. */}
      {categoryTiles.length > 0 ? (
        <section aria-labelledby="browse-category-heading" className="mt-12">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="browse-category-heading"
                className="font-serif text-3xl tracking-tight text-ink sm:text-4xl"
              >
                Browse by <span className="italic text-leaf dark:text-moss">Category</span>
              </h2>
              <p className="mt-1.5 text-sm text-stone">
                Find events that match your interests.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("all");
                setPage(1);
              }}
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-leaf transition hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf dark:text-moss"
            >
              View All Categories
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </button>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {categoryTiles.map((category) => {
              const Icon = categoryIcons[category.id] ?? Leaf;
              const active = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => pickCategory(category.id)}
                  aria-pressed={active}
                  className={`flex flex-col items-center gap-1.5 rounded-[1.25rem] border px-3 py-5 text-center transition duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf motion-reduce:transform-none ${
                    active
                      ? "border-forest bg-forest text-cream shadow-lg shadow-forest/20 dark:border-leaf dark:bg-leaf dark:text-forest-deep"
                      : "border-line bg-moss/10 text-ink hover:border-leaf/40 hover:bg-moss/20 dark:bg-surface"
                  }`}
                >
                  <Icon
                    aria-hidden="true"
                    className={`h-7 w-7 ${active ? "text-gold" : "text-leaf dark:text-moss"}`}
                  />
                  <span className="text-sm font-bold leading-tight">
                    {category.label}
                  </span>
                  <span
                    className={`text-xs font-semibold ${active ? "text-cream/80 dark:text-forest-deep/80" : "text-stone"}`}
                  >
                    ({category.count})
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* Event grid — upcoming thakle upcoming, na thakle honest Recent. */}
      <section aria-labelledby="events-heading" className="mt-14 pb-16">
        <div ref={resultsRef} className="scroll-mt-28">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="events-heading"
                className="font-serif text-3xl tracking-tight text-ink sm:text-4xl"
              >
                {hasUpcoming ? (
                  <>
                    Featured Upcoming{" "}
                    <span className="italic text-leaf dark:text-moss">Events</span>
                  </>
                ) : (
                  <>
                    Recent <span className="italic text-leaf dark:text-moss">Events</span>
                  </>
                )}
              </h2>
              <p className="mt-1.5 max-w-xl text-sm leading-6 text-stone">
                {hasUpcoming
                  ? "Join these exciting events and make a difference."
                  : "No upcoming events are scheduled right now — here is what our community did recently. Create the next one!"}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold text-stone">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-leaf" />
                Showing {filteredEvents.length} of {baseEvents.length}{" "}
                {baseEvents.length === 1 ? "event" : "events"}
              </p>
              {hasActiveFilters ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-4 py-1.5 text-xs font-semibold text-stone transition hover:border-leaf/50 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
                >
                  <RotateCcw aria-hidden="true" className="h-3.5 w-3.5 text-leaf" />
                  Clear filters
                </button>
              ) : null}
            </div>
          </div>
        </div>

        {pageEvents.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pageEvents.map((event) => (
              <UpcomingEventsCard key={event._id} event={event} />
            ))}
          </div>
        ) : baseEvents.length === 0 ? (
          <div className="mt-10 rounded-[2.5rem] border border-dashed border-line bg-surface p-10 text-center sm:p-16">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-moss/15 text-leaf dark:text-moss">
              <CalendarDays aria-hidden="true" className="h-8 w-8" />
            </span>
            <h3 className="mt-5 font-serif text-3xl tracking-tight text-ink">
              No events yet
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone">
              There are no volunteer events listed yet. Be the first to inspire
              change in your neighbourhood!
            </p>
            <Link
              href="/create-event"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-forest-deep shadow-lg shadow-gold/25 transition hover:bg-[#f0c678]"
            >
              <CalendarPlus aria-hidden="true" className="h-4 w-4" />
              Create your first event
            </Link>
          </div>
        ) : (
          <div className="mt-10 rounded-[2.5rem] border border-dashed border-line bg-surface p-10 text-center sm:p-16">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-moss/15 text-leaf dark:text-moss">
              <SearchX aria-hidden="true" className="h-8 w-8" />
            </span>
            <h3 className="mt-5 font-serif text-3xl tracking-tight text-ink">
              No events match your search
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-stone">
              Try a different keyword, category, or location — or clear the
              filters to see everything.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-line bg-canvas px-6 py-3 text-sm font-bold text-ink transition hover:border-leaf hover:text-leaf"
            >
              <RotateCcw aria-hidden="true" className="h-4 w-4" />
              Reset all filters
            </button>
          </div>
        )}

        {/* Pagination — 9 tar beshi event thaklei dekhay, dead control na. */}
        {totalPages > 1 ? (
          <nav
            aria-label="Event pages"
            className="mt-10 flex items-center justify-center gap-2"
          >
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink transition enabled:hover:border-leaf/50 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (pageNumber) => (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => goToPage(pageNumber)}
                  aria-current={pageNumber === currentPage ? "page" : undefined}
                  className={`h-10 min-w-10 rounded-lg px-3 text-sm font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf ${
                    pageNumber === currentPage
                      ? "bg-forest text-cream shadow-md shadow-forest/20 dark:bg-leaf dark:text-forest-deep"
                      : "border border-line bg-surface text-ink hover:border-leaf/50"
                  }`}
                >
                  {pageNumber}
                </button>
              ),
            )}
            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-ink transition enabled:hover:border-leaf/50 disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf"
            >
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </button>
          </nav>
        ) : null}
      </section>
    </div>
  );
};

export default UpcomingEventsExplorer;
