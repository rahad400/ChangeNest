import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import eventAnimals from "@/app/assets/home/event-animals.jpg";
import eventAwareness from "@/app/assets/home/event-awareness.jpg";
import eventCleanup from "@/app/assets/home/event-cleanup.jpg";
import eventCommunity from "@/app/assets/home/event-community.jpg";
import eventDisaster from "@/app/assets/home/event-disaster.jpg";
import eventEducation from "@/app/assets/home/event-education.jpg";
import eventHealth from "@/app/assets/home/event-health.jpg";
import heroInset from "@/app/assets/home/hero-inset.jpg";
import type { CategoryId, IEvent } from "@/types";
import { categories } from "./data";
import { SectionHeading } from "./ui";

type CategoryGridProps = {
  events: IEvent[];
};

const categoryImages: Record<CategoryId, StaticImageData> = {
  environment: eventCleanup,
  healthcare: eventHealth,
  education: eventEducation,
  charity: heroInset,
  "community-service": eventCommunity,
  "disaster-relief": eventDisaster,
  "animal-welfare": eventAnimals,
  "social-awareness": eventAwareness,
};

// Explore by Category: image card, real event count, click -> category page.
const CategoryGrid = ({ events }: CategoryGridProps) => {
  const counts = new Map<string, number>();
  for (const event of events) {
    counts.set(
      event.values.categoryId,
      (counts.get(event.values.categoryId) ?? 0) + 1,
    );
  }

  return (
    <section aria-labelledby="categories-heading" className="bg-canvas py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="categories-heading"
          eyebrow="Browse causes"
          title={
            <>
              Explore by{" "}
              <span className="italic text-leaf dark:text-moss">Category</span>
            </>
          }
          description="Find the cause closest to your heart and start making a difference today."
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

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {categories.map((category) => {
            const count = counts.get(category.id) ?? 0;
            const Icon = category.icon;
            return (
              <li key={category.id}>
                <Link
                  href={`/categories/${category.id}`}
                  className="group relative block aspect-[4/4.6] overflow-hidden rounded-[1.5rem] shadow-sm shadow-forest/10 ring-1 ring-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf motion-reduce:transform-none sm:aspect-[4/4.2]"
                >
                  <Image
                    src={categoryImages[category.id]}
                    alt=""
                    fill
                    loading="lazy"
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover transition duration-500 group-hover:scale-105 motion-reduce:transform-none"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/20 to-transparent"
                  />
                  <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-cream/90 text-forest transition group-hover:bg-gold">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 p-4 text-cream sm:p-5">
                    <span className="flex items-center gap-2">
                      <Icon aria-hidden="true" className="h-4 w-4 text-gold" />
                      <span className="font-serif text-xl leading-tight sm:text-2xl">
                        {category.label}
                      </span>
                    </span>
                    <span className="mt-1 block text-xs font-medium text-cream/80">
                      {count > 0
                        ? `${count} event${count === 1 ? "" : "s"} listed`
                        : "Be the first to host one"}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default CategoryGrid;
