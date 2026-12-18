import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Clock3,
  MapPin,
  UsersRound,
} from "lucide-react";
import {
  getEventCategoryLabel,
  getEventCapacityLabel,
  getEventDateLabel,
  getEventImageUrl,
  getEventTimeRange,
} from "@/app/lib/event-display";
import type { IEvent } from "@/types";

interface UpcomingEventsCardProps {
  event: IEvent;
}

// Premium event card — reference er moto category pill image er niche overlap kore.
const UpcomingEventsCard = ({ event }: UpcomingEventsCardProps) => {
  const { values, image } = event;

  const eventImage = getEventImageUrl(image);
  const categoryLabel = getEventCategoryLabel(values.categoryId);
  const dateLabel = getEventDateLabel(values.date);
  const timeRangeLabel = getEventTimeRange(values.startTime, values.endTime);
  const capacityLabel = getEventCapacityLabel(values.capacity);
  const detailsHref = `/upcoming-event/${event._id}`;
  const venue = values.venue.trim();
  const city = values.city.trim();

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface shadow-sm shadow-forest/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/10 motion-reduce:transform-none">
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-gradient-to-br from-moss/30 via-cream to-surface">
        {eventImage ? (
          <Image
            src={eventImage}
            alt={`${values.title} community event`}
            fill
            unoptimized
            loading="lazy"
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
          />
        ) : (
          <div className="flex h-full items-center justify-center">
            <CalendarDays aria-hidden="true" className="h-12 w-12 text-leaf/50" />
          </div>
        )}
        <span className="absolute bottom-3 left-3 inline-flex max-w-[calc(100%-1.5rem)] items-center truncate rounded-full bg-moss px-3 py-1 text-[11px] font-bold text-forest-deep shadow-sm">
          {categoryLabel}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="line-clamp-2 font-serif text-[1.35rem] leading-snug tracking-tight text-ink">
          <Link
            href={detailsHref}
            className="outline-none transition-colors hover:text-leaf focus-visible:underline"
          >
            {values.title}
          </Link>
        </h3>

        <ul className="mt-3 space-y-1.5 text-[13px] leading-5 text-stone">
          <li className="flex items-center gap-2">
            <CalendarDays aria-hidden="true" className="h-4 w-4 shrink-0 text-leaf" />
            <span>
              {dateLabel}
              {timeRangeLabel ? (
                <span className="inline-flex items-center gap-1">
                  {" · "}
                  <Clock3 aria-hidden="true" className="h-3.5 w-3.5" />
                  {timeRangeLabel}
                </span>
              ) : null}
            </span>
          </li>
          {city ? (
            <li className="flex items-center gap-2">
              <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-leaf" />
              <span className="line-clamp-1">{city}</span>
            </li>
          ) : null}
          {venue ? (
            <li className="flex items-center gap-2">
              <Building2 aria-hidden="true" className="h-4 w-4 shrink-0 text-leaf" />
              <span className="line-clamp-1">{venue}</span>
            </li>
          ) : null}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
          <p className="flex items-center gap-1.5 text-xs font-semibold text-stone">
            <UsersRound aria-hidden="true" className="h-4 w-4 shrink-0 text-leaf" />
            {capacityLabel}
          </p>
          <Link
            href={detailsHref}
            className="group/btn inline-flex shrink-0 items-center gap-1.5 rounded-full bg-forest px-4 py-2.5 text-xs font-bold text-cream transition hover:bg-leaf focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2 dark:bg-leaf dark:text-forest-deep dark:hover:bg-moss"
          >
            View Details
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 motion-reduce:transform-none"
            />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default UpcomingEventsCard;
