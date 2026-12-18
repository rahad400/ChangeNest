import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlertCircle, ArrowRight, CalendarDays, RefreshCw } from "lucide-react";
import { fetchAllEvents } from "@/app/lib/events";
import UpcomingEventsExplorer from "@/components/events/UpcomingEventsExplorer";

export const metadata: Metadata = {
  title: "Upcoming Events | ChangeNest",
  description:
    "Explore upcoming community volunteer events, filter by cause or city, and join hands with neighbours to create meaningful local change.",
};

// Reference er moto tree planting volunteer photo — free-license Pexels.
const heroImage =
  "https://images.pexels.com/photos/5029929/pexels-photo-5029929.jpeg?auto=compress&cs=tinysrgb&w=1600";

export default async function UpcomingEventPage() {
  // Sob event ani — upcoming na thakle explorer sotyi kore Recent dekhay.
  const { events, failed } = await fetchAllEvents();

  if (failed) {
    return (
      <main className="home-theme mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="mx-auto max-w-lg rounded-[2.5rem] border border-red-500/20 bg-surface p-10 text-center shadow-lg shadow-forest/5 sm:p-14">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-red-500/10 text-red-600">
            <AlertCircle aria-hidden="true" className="h-8 w-8" />
          </span>
          <h1 className="mt-5 font-serif text-3xl tracking-tight text-ink sm:text-4xl">
            Could not load events
          </h1>
          <p className="mt-3 text-sm leading-6 text-stone">
            We are having trouble communicating with the events service.
            Please try refreshing the page in a moment.
          </p>
          <div className="mt-8 flex justify-center">
            <Link
              href="/upcoming-event"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-bold text-forest-deep shadow-lg shadow-gold/25 transition hover:bg-[#f0c678] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-leaf focus-visible:ring-offset-2"
            >
              <RefreshCw aria-hidden="true" className="h-4 w-4" />
              Try again
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="home-theme min-h-screen bg-canvas">
      {/* Split hero — dark forest panel + tree planting photo, home design er sathe miliye. */}
      <section className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <div className="rise-in grid overflow-hidden rounded-[2rem] bg-forest-deep shadow-xl shadow-forest/20 lg:grid-cols-2">
          <div className="relative flex flex-col justify-center px-6 py-12 sm:px-10 lg:py-16">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full border border-cream/10"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-10 h-64 w-64 rounded-full border border-cream/10"
            />
            <p className="relative inline-flex w-fit items-center gap-2 rounded-full bg-leaf px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
              <CalendarDays aria-hidden="true" className="h-3.5 w-3.5" />
              Upcoming Events
            </p>
            <h1 className="relative mt-5 font-serif text-5xl leading-[1.05] tracking-tight text-cream sm:text-6xl">
              Upcoming <span className="italic text-gold">Events</span>
            </h1>
            <p className="relative mt-4 max-w-md text-sm leading-7 text-cream/80 sm:text-base">
              Discover meaningful events, join our community, and be part of
              the change.
            </p>
            <p className="relative mt-5 font-serif text-xl italic text-gold sm:text-2xl">
              Together We Grow. Together We Change.
            </p>
          </div>

          <div className="relative min-h-72 lg:min-h-full">
            <Image
              src={heroImage}
              alt="Volunteers planting a tree together"
              fill
              priority
              quality={75}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-forest-deep/60 via-transparent to-transparent lg:bg-gradient-to-r"
            />
          </div>
        </div>
      </section>

      <UpcomingEventsExplorer initialEvents={events} />

      {/* CTA band — reference er Be the Reason for Change. */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest px-6 py-10 shadow-lg shadow-forest/20 sm:px-10">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 -top-16 h-56 w-56 rounded-full border border-cream/10"
          />
          <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-serif text-3xl tracking-tight text-cream sm:text-4xl">
                Be the Reason for <span className="italic text-gold">Change</span>
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-cream/80">
                Join ChangeNest and help build a better, kinder, and greener
                community.
              </p>
            </div>
            <Link
              href="/create-event"
              className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-bold text-forest-deep shadow-lg shadow-gold/25 transition hover:-translate-y-0.5 hover:bg-[#f0c678] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream motion-reduce:transform-none"
            >
              Join Our Community
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
