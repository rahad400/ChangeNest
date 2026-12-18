"use client";

import type { FormEvent } from "react";
import { LayoutGrid, MapPin, Search, X } from "lucide-react";
import type { CategoryId, IEvent } from "@/types";
import { categories } from "./data";
import { useHomeSearch } from "./HomeSearch";

type EventSearchProps = {
  events: IEvent[];
};

// Search bar card: search / location / category — type korlei list filter hoy.
const EventSearch = ({ events }: EventSearchProps) => {
  const {
    query,
    category,
    city,
    hasFilters,
    setQuery,
    setCategory,
    setCity,
    clearFilters,
    scrollToEvents,
  } = useHomeSearch();

  const cities = Array.from(
    new Set(
      events
        .map((event) => event.values.city.trim())
        .filter((name) => name.length > 0 && name.length <= 40),
    ),
  ).sort();

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    scrollToEvents();
  };

  const fieldLabel =
    "block text-[10px] font-bold uppercase tracking-[0.14em] text-stone";
  const fieldInput =
    "w-full bg-transparent text-sm font-medium text-ink outline-none placeholder:text-stone/70";

  return (
    <section aria-label="Search volunteer events" className="bg-canvas">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <form
          onSubmit={onSubmit}
          className="grid gap-3 rounded-[1.75rem] border border-line bg-surface p-3 shadow-xl shadow-forest/5 md:grid-cols-[1.4fr_1fr_1fr_auto] md:items-center md:gap-0 md:rounded-full md:py-2 md:pl-6 md:pr-2"
        >
          <label className="flex items-center gap-3 px-3 py-1 md:px-0">
            <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-leaf" />
            <span className="min-w-0 flex-1">
              <span className={fieldLabel}>Search events</span>
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Tree planting, cleanup..."
                aria-label="Search events by name or place"
                className={fieldInput}
              />
            </span>
          </label>

          <label className="flex items-center gap-3 border-line px-3 py-1 md:border-l md:px-5">
            <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-leaf" />
            <span className="min-w-0 flex-1">
              <span className={fieldLabel}>Location</span>
              <select
                value={city}
                onChange={(event) => setCity(event.target.value)}
                aria-label="Filter by city"
                className={`${fieldInput} cursor-pointer`}
              >
                <option value="all">All locations</option>
                {cities.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </span>
          </label>

          <label className="flex items-center gap-3 border-line px-3 py-1 md:border-l md:px-5">
            <LayoutGrid
              aria-hidden="true"
              className="h-5 w-5 shrink-0 text-leaf"
            />
            <span className="min-w-0 flex-1">
              <span className={fieldLabel}>Category</span>
              <select
                value={category}
                onChange={(event) =>
                  setCategory(event.target.value as CategoryId | "all")
                }
                aria-label="Filter by category"
                className={`${fieldInput} cursor-pointer`}
              >
                <option value="all">All categories</option>
                {categories.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </span>
          </label>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-7 py-3.5 text-sm font-bold text-cream transition hover:bg-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 active:scale-[0.98] dark:bg-moss dark:text-forest-deep"
          >
            <Search aria-hidden="true" className="h-4 w-4" />
            Search
          </button>
        </form>

        {/* Popular category chips — click korlei filter + scroll. */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
          <span className="text-xs font-semibold text-stone">Popular:</span>
          {categories.slice(0, 5).map((item) => {
            const Icon = item.icon;
            const active = category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCategory(active ? "all" : item.id);
                  scrollToEvents();
                }}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition active:scale-[0.97] ${
                  active
                    ? "border-forest bg-forest text-cream dark:border-moss dark:bg-moss dark:text-forest-deep"
                    : "border-line bg-surface text-ink/70 hover:border-leaf/50 hover:text-forest dark:hover:text-moss"
                }`}
              >
                <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
          {hasFilters ? (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-bold text-ochre transition hover:bg-gold/15"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
              Clear filters
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default EventSearch;
